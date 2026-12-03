// Edge Function "biblioteca": gestione del catalogo e dei prestiti, solo per il personale.
// Deploy con verify_jwt=false (i controlli sono qui dentro). Nessun segreto nuovo: la sessione e' quella dell'Aula
// (stessa firma di aula-accesso e studio-genera), quindi chi e' gia' entrato nell'Aula non deve rifare l'accesso.
// Si accetta una sessione solo se l'indirizzo e':
//   1) ancora abilitato in lingue_docenti (la revoca dall'Aula vale subito anche qui), e
//   2) attivo in biblioteca_gestori.
// Azioni (tutte con {sessione}):
//   chi                                  -> {ok, email, nome}
//   cerca_isbn {isbn}                    -> {ok, dati|null}  (dati del libro da SBN, Open Library, Google Libri)
//   dati                                 -> {ok, libri, copie, prestiti, impostazioni, gestori}
//   salva_libro {libro, copie?}          -> {ok, id}      (nuovo se manca libro.id; copie = quante copie creare)
//   elimina_libro {id}                   -> {ok}          (solo se nessuna copia e' in prestito)
//   aggiungi_copia {libro_id, inventario?} -> {ok, copia}
//   stato_copia {id, stato, note?}       -> {ok}
//   presta {copia_id, lettore, tipo, classe?, scadenza?, note?, forza?} -> {ok, prestito} | 409 limite
//   restituisci {id}                     -> {ok}
//   rinnova {id, scadenza?}              -> {ok, scadenza}
//   impostazioni {durata_giorni, max_prestiti, preavviso_giorni, conserva_mesi} -> {ok}
//   gestore {email, nome?, attivo}       -> {ok}
import { createClient } from "npm:@supabase/supabase-js@2";

const DOMINI = ["@alberghierorieti.it", "@alberghierorieti.edu.it"];
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const risposta = (corpo: unknown, stato = 200) =>
  new Response(JSON.stringify(corpo), { status: stato, headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" } });

function b64u(b: Uint8Array) { let s = ""; b.forEach((x) => s += String.fromCharCode(x)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function deb64u(t: string) { t = t.replace(/-/g, "+").replace(/_/g, "/"); while (t.length % 4) t += "="; return Uint8Array.from(atob(t), (c) => c.charCodeAt(0)); }
async function hmac(chiave: string, testo: string) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(chiave), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64u(new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(testo))));
}
export async function leggiSessione(chiave: string, t: unknown, adesso: number) {
  const [dati, firma] = String(t || "").split(".");
  if (!dati || !firma || !chiave || firma !== await hmac(chiave, dati)) return null;
  try { const o = JSON.parse(new TextDecoder().decode(deb64u(dati))); return o.s > adesso && typeof o.e === "string" ? o.e as string : null; } catch { return null; }
}
const varianti = (e: string) => { const u = e.split("@")[0]; return DOMINI.map((d) => u + d); };
const mailValida = (e: string) => /^[a-z0-9._-]{1,64}@/.test(e) && DOMINI.some((d) => e.endsWith(d));
const nomeDaMail = (e: string) => e.split("@")[0].split(/[._-]+/).filter(Boolean).map((p) => p[0].toUpperCase() + p.slice(1)).join(" ").slice(0, 80);

// ── pulizia dei dati in arrivo ──
const testo = (v: unknown, max: number) => { const s = String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max); return s || null; };
const lungo = (v: unknown, max: number) => { const s = String(v ?? "").trim().slice(0, max); return s || null; };
const intero = (v: unknown, min: number, max: number) => { const n = parseInt(String(v ?? ""), 10); return Number.isFinite(n) && n >= min && n <= max ? n : null; };
const elenco = (v: unknown, max: number, lun: number) =>
  Array.from(new Set((Array.isArray(v) ? v : String(v ?? "").split(/[;\n]/)).map((x) => testo(x, lun)).filter(Boolean) as string[])).slice(0, max);
const data = (v: unknown) => /^\d{4}-\d{2}-\d{2}$/.test(String(v || "")) && !isNaN(Date.parse(String(v))) ? String(v) : null;
export function isbnPulito(v: unknown) {
  const s = String(v ?? "").toUpperCase().replace(/[^0-9X]/g, "");
  if (s.length === 13 && /^\d{13}$/.test(s)) return s;
  if (s.length === 10 && /^\d{9}[\dX]$/.test(s)) { // ISBN-10 -> ISBN-13
    const b = "978" + s.slice(0, 9); let t = 0;
    for (let i = 0; i < 12; i++) t += (+b[i]) * (i % 2 ? 3 : 1);
    return b + ((10 - t % 10) % 10);
  }
  return null;
}
const giorno = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const piuGiorni = (iso: string, g: number) => giorno(Date.parse(iso + "T12:00:00Z") + g * 86400000);

// ── dati di un libro da ISBN ──
// 1) OPAC SBN (catalogo nazionale delle biblioteche italiane): titolo, autore, editore, anno, pagine, lingua.
// 2) Open Library e 3) Google Libri (senza chiave: spesso esaurito, si usa solo se risponde) per descrizione, argomenti e copertina.
// Si chiamano da qui e non dal browser: SBN non lo permette ai browser, e chi cataloga non manda il proprio indirizzo a nessuno.
const LINGUE_SBN: Record<string, string> = { ITALIANO: "it", INGLESE: "en", FRANCESE: "fr", TEDESCO: "de", SPAGNOLO: "es", LATINO: "la", PORTOGHESE: "pt", RUSSO: "ru", GRECO: "el" };
const LINGUE_OL: Record<string, string> = { ita: "it", eng: "en", fre: "fr", ger: "de", spa: "es", lat: "la", por: "pt" };
const nomeDritto = (n: string) => { const p = String(n || "").replace(/\s+/g, " ").trim().split(/,\s*/); return p.length === 2 ? `${p[1]} ${p[0]}` : p.join(" "); };
export function daSbn(breve: any, completo: any) {
  // i record SBN contengono i segni di "parola da non ordinare" (caratteri di controllo 0x88/0x89) e asterischi: si tolgono
  const via = (t: unknown) => String(t ?? "").replace(/[\u0000-\u001f\u0080-\u009f*]/g, "");
  const grezzo = { ...(breve || {}), ...(completo || {}) };
  const r: any = {};
  for (const k of Object.keys(grezzo)) r[k] = Array.isArray(grezzo[k]) ? grezzo[k].map((x: unknown) => typeof x === "string" ? via(x) : x) : typeof grezzo[k] === "string" ? via(grezzo[k]) : grezzo[k];
  if (!r.titolo) return null;
  const [tit, resp = ""] = String(r.titolo).split(" / ");
  const pulito = tit.replace(/^\[[^\]]*\]\s*:?\s*/, "").trim();
  const i = pulito.indexOf(" : ");
  const pub = String(r.pubblicazione || "");
  const anno = (pub.match(/(1[4-9]\d\d|20\d\d)/g) || []).pop();
  const ed = pub.split(" : ").slice(1).join(" : ").replace(/,?\s*\[?\d{4}\]?.*$/, "").replace(/[[\]]/g, "").trim();
  const pag = (String(r.descrizioneFisica || "").match(/(\d+)\s*p\./g) || []).map((x) => parseInt(x, 10)).pop();
  const primo = resp.split(" ; ")[0].toLowerCase();
  const altri = (r.nomi || []).filter((n: string) => !/^\[/.test(n)).filter((n: string) => primo.includes(String(n).split(",")[0].trim().toLowerCase()));
  const autori = Array.from(new Set([r.autorePrincipale, ...altri].filter(Boolean).map(nomeDritto)));
  return {
    titolo: i > 0 ? pulito.slice(0, i) : pulito, sottotitolo: i > 0 ? pulito.slice(i + 3) : "",
    autori, editore: ed, anno: anno ? +anno : null, pagine: pag || null,
    lingua: LINGUE_SBN[String(r.linguaPubblicazione || "").toUpperCase()] || "",
  };
}

export function crea(db: any, env: Record<string, string | undefined>, ora = () => Date.now(), scarica: typeof fetch = fetch) {
  const firma = env.FIRMA || "";
  async function json(url: string) {
    try {
      const r = await scarica(url, { headers: { "Accept": "application/json", "User-Agent": "Biblioteca-Convitto/1.0" }, signal: AbortSignal.timeout(8000) });
      return r.ok ? await r.json() : null;
    } catch { return null; }
  }
  async function cercaIsbn(isbn: string) {
    const [sbn, ol, g] = await Promise.all([
      json(`https://opac.sbn.it/opacmobilegw/search.json?isbn=${isbn}`),
      json(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`),
      json(`https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}&maxResults=1`),
    ]);
    const brevi = (sbn && sbn.briefRecords) || [];
    const breve = brevi.find((b: any) => String(b.isbn || "").replace(/\D/g, "") === isbn) || brevi[0];
    const completo = breve && breve.codiceIdentificativo ? await json(`https://opac.sbn.it/opacmobilegw/full.json?bid=${encodeURIComponent(breve.codiceIdentificativo)}`) : null;
    const s = breve ? daSbn(breve, completo) : null;
    const o = (ol && ol[`ISBN:${isbn}`]) || null;
    const v = (g && g.items && g.items[0] && g.items[0].volumeInfo) || null;
    if (!s && !o && !v) return null;
    const anno = (t: unknown) => { const m = /(1[4-9]\d\d|20\d\d)/.exec(String(t || "")); return m ? +m[1] : null; };
    const pieno = (...x: unknown[]) => x.find((y) => y !== undefined && y !== null && y !== "" && !(Array.isArray(y) && !y.length));
    return {
      isbn,
      titolo: pieno(s?.titolo, v?.title, o?.title) || "",
      sottotitolo: pieno(s?.sottotitolo, v?.subtitle, o?.subtitle) || "",
      autori: pieno(s?.autori, v?.authors, (o?.authors || []).map((a: any) => a.name)) || [],
      editore: pieno(s?.editore, v?.publisher, o?.publishers?.[0]?.name) || "",
      anno: pieno(s?.anno, anno(v?.publishedDate), anno(o?.publish_date)) || null,
      pagine: pieno(s?.pagine, v?.pageCount, o?.number_of_pages) || null,
      lingua: pieno(s?.lingua, v?.language, LINGUE_OL[String(o?.languages?.[0]?.key || "").split("/").pop() || ""]) || "",
      categorie: [...(v?.categories || []), ...((o?.subjects || []).slice(0, 8).map((x: any) => x.name))],
      descrizione: String(v?.description || "").replace(/<[^>]+>/g, "").slice(0, 4000),
      copertina: String(pieno(o?.cover?.medium, v?.imageLinks?.thumbnail) || "").replace(/^http:/, "https:"),
      fonte: [s ? "catalogo SBN" : "", o ? "Open Library" : "", v ? "Google Libri" : ""].filter(Boolean).join(", "),
    };
  }

  async function gestore(email: string) {
    const { data: doc } = await db.from("lingue_docenti").select("email,attivo").in("email", varianti(email));
    if (!doc || !doc.length || doc.some((r: any) => !r.attivo)) return null;
    const { data: g } = await db.from("biblioteca_gestori").select("email,nome,attivo").in("email", varianti(email));
    if (!g || !g.length || g.some((r: any) => !r.attivo)) return null;
    return { email, nome: g[0].nome || nomeDaMail(email) };
  }
  async function impostazioni() {
    const { data } = await db.from("biblioteca_impostazioni").select("*").eq("id", 1).maybeSingle();
    return data || { durata_giorni: 30, max_prestiti: 3, preavviso_giorni: 3, conserva_mesi: 12 };
  }
  // dopo conserva_mesi dalla restituzione il nome del lettore si cancella
  async function dimentica(mesi: number, adesso: number) {
    const limite = giorno(adesso - mesi * 30.44 * 86400000);
    await db.from("biblioteca_prestiti").update({ lettore: "(cancellato)", classe: null, note: null })
      .not("restituito", "is", null).lt("restituito", limite).neq("lettore", "(cancellato)");
  }
  async function prossimoInventario() {
    const { data } = await db.from("biblioteca_copie").select("inventario").order("id", { ascending: false }).limit(500);
    let max = 0;
    (data || []).forEach((r: any) => { const n = parseInt(String(r.inventario).replace(/\D/g, ""), 10); if (n > max) max = n; });
    return max + 1;
  }
  const inv = (n: number) => "B" + String(n).padStart(4, "0");

  return async function gestisci(req: Request): Promise<Response> {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (req.method !== "POST") return risposta({ ok: false, errore: "metodo" }, 405);
    let c: any;
    try { c = await req.json(); } catch { return risposta({ ok: false, errore: "richiesta" }, 400); }
    if (!firma) return risposta({ ok: false, errore: "configurazione" }, 503);
    const adesso = ora();
    const email = await leggiSessione(firma, c.sessione, adesso);
    if (!email) return risposta({ ok: false, errore: "sessione" }, 401);
    const io = await gestore(email);
    if (!io) return risposta({ ok: false, errore: "non-abilitato" }, 403);
    const oggi = giorno(adesso);

    try {
      if (c.azione === "chi") return risposta({ ok: true, ...io });

      if (c.azione === "cerca_isbn") {
        const isbn = isbnPulito(c.isbn);
        if (!isbn) return risposta({ ok: false, errore: "isbn" }, 400);
        return risposta({ ok: true, dati: await cercaIsbn(isbn) });
      }

      if (c.azione === "dati") {
        const imp = await impostazioni();
        await dimentica(imp.conserva_mesi, adesso);
        const [libri, copie, aperti, chiusi, gestori] = await Promise.all([
          db.from("biblioteca_libri").select("*").order("titolo").limit(20000),
          db.from("biblioteca_copie").select("*").order("id").limit(40000),
          db.from("biblioteca_prestiti").select("*").is("restituito", null).order("scadenza").limit(5000),
          db.from("biblioteca_prestiti").select("*").not("restituito", "is", null).order("restituito", { ascending: false }).limit(3000),
          db.from("biblioteca_gestori").select("email,nome,attivo").order("nome"),
        ]);
        const err = [libri, copie, aperti, chiusi, gestori].find((r: any) => r.error);
        if (err) throw err.error;
        return risposta({ ok: true, oggi, io, impostazioni: imp, libri: libri.data, copie: copie.data,
          prestiti: [...aperti.data, ...chiusi.data], gestori: gestori.data });
      }

      if (c.azione === "salva_libro") {
        const l = c.libro || {};
        const riga: Record<string, unknown> = {
          isbn: l.isbn ? isbnPulito(l.isbn) : null,
          titolo: testo(l.titolo, 300), sottotitolo: testo(l.sottotitolo, 300),
          autori: elenco(l.autori, 12, 120), editore: testo(l.editore, 160),
          anno: intero(l.anno, 1400, 2100), pagine: intero(l.pagine, 1, 20000),
          lingua: testo(l.lingua, 40), generi: elenco(l.generi, 12, 60),
          descrizione: lungo(l.descrizione, 4000), collocazione: testo(l.collocazione, 80),
          copertina: /^https:\/\/[^\s"'<>]{1,500}$/.test(String(l.copertina || "")) ? String(l.copertina) : null,
          note: lungo(l.note, 1000), aggiornato: new Date(adesso).toISOString(),
        };
        if (!riga.titolo) return risposta({ ok: false, errore: "titolo" }, 400);
        if (l.isbn && !riga.isbn) return risposta({ ok: false, errore: "isbn" }, 400);
        if (riga.isbn) {
          const { data: doppio } = await db.from("biblioteca_libri").select("id,titolo").eq("isbn", riga.isbn).maybeSingle();
          if (doppio && String(doppio.id) !== String(l.id || "")) return risposta({ ok: false, errore: "doppione", id: doppio.id, titolo: doppio.titolo }, 409);
        }
        if (l.id) {
          const { error } = await db.from("biblioteca_libri").update(riga).eq("id", l.id);
          if (error) throw error;
          return risposta({ ok: true, id: l.id });
        }
        const { data: nuovo, error } = await db.from("biblioteca_libri").insert({ ...riga, creato_da: email }).select("id").single();
        if (error) throw error;
        const n = intero(c.copie, 0, 50) ?? 1;
        let k = await prossimoInventario();
        const righe = Array.from({ length: n }, () => ({ libro_id: nuovo.id, inventario: inv(k++) }));
        if (righe.length) { const r = await db.from("biblioteca_copie").insert(righe); if (r.error) throw r.error; }
        return risposta({ ok: true, id: nuovo.id });
      }

      if (c.azione === "elimina_libro") {
        const { data: cp } = await db.from("biblioteca_copie").select("id").eq("libro_id", c.id);
        const ids = (cp || []).map((r: any) => r.id);
        if (ids.length) {
          const { count } = await db.from("biblioteca_prestiti").select("id", { count: "exact", head: true }).in("copia_id", ids).is("restituito", null);
          if (count) return risposta({ ok: false, errore: "in-prestito" }, 409);
        }
        const { error } = await db.from("biblioteca_libri").delete().eq("id", c.id);
        if (error) throw error;
        return risposta({ ok: true });
      }

      if (c.azione === "aggiungi_copia") {
        const { data: libro } = await db.from("biblioteca_libri").select("id").eq("id", c.libro_id).maybeSingle();
        if (!libro) return risposta({ ok: false, errore: "libro" }, 404);
        const codice = testo(c.inventario, 30) || inv(await prossimoInventario());
        const { data, error } = await db.from("biblioteca_copie").insert({ libro_id: libro.id, inventario: codice }).select("*").single();
        if (error) return risposta({ ok: false, errore: error.code === "23505" ? "inventario-doppio" : "server" }, error.code === "23505" ? 409 : 500);
        return risposta({ ok: true, copia: data });
      }

      if (c.azione === "stato_copia") {
        if (!["attiva", "smarrita", "ritirata"].includes(c.stato)) return risposta({ ok: false, errore: "stato" }, 400);
        if (c.stato !== "attiva") {
          const { count } = await db.from("biblioteca_prestiti").select("id", { count: "exact", head: true }).eq("copia_id", c.id).is("restituito", null);
          if (count && c.stato === "ritirata") return risposta({ ok: false, errore: "in-prestito" }, 409);
        }
        const { error } = await db.from("biblioteca_copie").update({ stato: c.stato, note: lungo(c.note, 500) }).eq("id", c.id);
        if (error) throw error;
        return risposta({ ok: true });
      }

      if (c.azione === "presta") {
        const imp = await impostazioni();
        const lettore = testo(c.lettore, 120);
        if (!lettore) return risposta({ ok: false, errore: "lettore" }, 400);
        const tipo = ["convittore", "semiconvittore", "personale", "altro"].includes(c.tipo) ? c.tipo : "convittore";
        const { data: copia } = await db.from("biblioteca_copie").select("id,stato").eq("id", c.copia_id).maybeSingle();
        if (!copia) return risposta({ ok: false, errore: "copia" }, 404);
        if (copia.stato !== "attiva") return risposta({ ok: false, errore: "copia-non-attiva" }, 409);
        const prestato = data(c.prestato) && c.prestato <= oggi ? c.prestato : oggi;
        const scadenza = data(c.scadenza) && c.scadenza >= prestato ? c.scadenza : piuGiorni(prestato, imp.durata_giorni);
        if (!c.forza) {
          const { data: suoi } = await db.from("biblioteca_prestiti").select("id,scadenza").is("restituito", null).ilike("lettore", lettore.replace(/[%_\\]/g, (m) => "\\" + m));
          const n = (suoi || []).length, ritardi = (suoi || []).filter((p: any) => p.scadenza < oggi).length;
          if (n >= imp.max_prestiti || ritardi) return risposta({ ok: false, errore: "limite", aperti: n, ritardi, max: imp.max_prestiti }, 409);
        }
        const { data: p, error } = await db.from("biblioteca_prestiti").insert({
          copia_id: copia.id, lettore, tipo, classe: testo(c.classe, 20), prestato, scadenza, note: lungo(c.note, 500), registrato_da: email,
        }).select("*").single();
        if (error) return risposta({ ok: false, errore: error.code === "23505" ? "gia-in-prestito" : "server" }, error.code === "23505" ? 409 : 500);
        return risposta({ ok: true, prestito: p });
      }

      if (c.azione === "restituisci") {
        const quando = data(c.data) && c.data <= oggi ? c.data : oggi;
        const { data: p } = await db.from("biblioteca_prestiti").select("id,prestato,restituito").eq("id", c.id).maybeSingle();
        if (!p || p.restituito) return risposta({ ok: false, errore: "prestito" }, 404);
        const { error } = await db.from("biblioteca_prestiti").update({ restituito: quando < p.prestato ? p.prestato : quando, chiuso_da: email }).eq("id", c.id);
        if (error) throw error;
        return risposta({ ok: true });
      }

      if (c.azione === "rinnova") {
        const imp = await impostazioni();
        const { data: p } = await db.from("biblioteca_prestiti").select("id,scadenza,rinnovi,restituito,prestato").eq("id", c.id).maybeSingle();
        if (!p || p.restituito) return risposta({ ok: false, errore: "prestito" }, 404);
        const base = p.scadenza > oggi ? p.scadenza : oggi;
        const scadenza = data(c.scadenza) && c.scadenza >= p.prestato ? c.scadenza : piuGiorni(base, imp.durata_giorni);
        const { error } = await db.from("biblioteca_prestiti").update({ scadenza, rinnovi: (p.rinnovi || 0) + 1 }).eq("id", c.id);
        if (error) throw error;
        return risposta({ ok: true, scadenza });
      }

      if (c.azione === "impostazioni") {
        const riga = {
          durata_giorni: intero(c.durata_giorni, 1, 365), max_prestiti: intero(c.max_prestiti, 1, 50),
          preavviso_giorni: intero(c.preavviso_giorni, 0, 60), conserva_mesi: intero(c.conserva_mesi, 1, 120),
        };
        if (Object.values(riga).some((v) => v === null)) return risposta({ ok: false, errore: "valori" }, 400);
        const { error } = await db.from("biblioteca_impostazioni").upsert({ id: 1, ...riga });
        if (error) throw error;
        return risposta({ ok: true });
      }

      if (c.azione === "gestore") {
        const e = String(c.email || "").trim().toLowerCase();
        if (!mailValida(e)) return risposta({ ok: false, errore: "email" }, 400);
        if (varianti(e).includes(email) && c.attivo === false) return risposta({ ok: false, errore: "se-stesso" }, 400);
        const { error } = await db.from("biblioteca_gestori").upsert({ email: e, nome: testo(c.nome, 80) || nomeDaMail(e), attivo: c.attivo !== false });
        if (error) throw error;
        const { data: doc } = await db.from("lingue_docenti").select("email,attivo").in("email", varianti(e));
        return risposta({ ok: true, aula: !!doc && doc.length > 0 && !doc.some((r: any) => !r.attivo) });
      }
    } catch (e) {
      console.error("biblioteca", c.azione, e);
      return risposta({ ok: false, errore: "server" }, 500);
    }
    return risposta({ ok: false, errore: "azione" }, 400);
  };
}

const D: any = (globalThis as any).Deno;
if (D && D.serve && D.env) {
  const db = createClient(D.env.get("SUPABASE_URL")!, D.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  // stessa firma di aula-accesso e studio-genera: vale la sessione dell'Aula
  D.serve(crea(db, { FIRMA: "studio-sessione:" + D.env.get("SUPABASE_SERVICE_ROLE_KEY") }));
}
