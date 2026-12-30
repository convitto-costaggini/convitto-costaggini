/* ═══════════════════════════════════════════════════
   CONVITTO "COSTAGGINI" — RIETI
   shared.js — header, footer, drawer, reveal
═══════════════════════════════════════════════════ */

(function () {

  /* ── Inietta Footer ── */
  const footerHTML = `
<footer>
  <div class="fw">
    <div class="ftop">

      <div class="fbrand">
        <p class="fn">Convitto "Costaggini"<br><span style="font-size:.72rem;font-weight:400;opacity:.7">IPSSEOA "R. A. Costaggini" · Rieti</span></p>
        <p>Residenza educativa di eccellenza per la formazione professionale nell'ospitalità e nelle arti culinarie. Ente pubblico — vigilanza MIM.</p>
        <div style="margin-top:1rem;display:flex;flex-direction:column;gap:.3rem">
          <p style="font-family:var(--fu);font-size:.62rem;color:rgba(245,240,232,.65);line-height:1.7">
            <strong style="color:rgba(245,240,232,.6)">C.F.</strong> 80008130579 &nbsp;·&nbsp;
            <strong style="color:rgba(245,240,232,.6)">Cod. mecc.</strong> RIRH010007<br>
            <strong style="color:rgba(245,240,232,.6)">PEC</strong> <a href="mailto:rirh010007@pec.istruzione.it" style="color:var(--oro2)">rirh010007@pec.istruzione.it</a><br>
            <strong style="color:rgba(245,240,232,.6)">Email</strong> <a href="mailto:rirh010007@istruzione.it" style="color:var(--oro2)">rirh010007@istruzione.it</a><br>
            <strong style="color:rgba(245,240,232,.6)">Convitto</strong> <a href="mailto:convitto@alberghierorieti.it" style="color:var(--oro2)">convitto@alberghierorieti.it</a>
          </p>
        </div>
      </div>

      <div class="fcols">

        <div class="fc"><h2>Il Convitto</h2><ul>
          <li><a href="il-convitto.html">Chi siamo</a></li>
          <li><a href="educatori.html">Gli Educatori</a></li>
          <li><a href="giornata-tipo.html">Giornata tipo</a></li>
          <li><a href="servizi.html">Servizi</a></li>
          <li><a href="tour-virtuale.html">🏛️ Tour Virtuale</a></li>
          <li><a href="semiconvitto.html">🌅 Semiconvitto (senza pernottamento)</a></li>
          <li><a href="alumni.html"><em>Alumni</em></a></li>
          <li><a href="ricordi.html">🕯️ Muro dei Ricordi</a></li>
        </ul></div>

        <div class="fc"><h2>Servizi &amp; Ammissione</h2><ul>
          <li><a href="openday.html">🗓 Open Day e visite</a></li>
          <li><a href="in-2-minuti.html">❓ Domande frequenti</a></li>
          <li><a href="ammissione.html">Come iscriversi</a></li>
          <li><a href="domanda-ammissione.html">📋 Domanda al Convitto (entro luglio)</a></li>
          <li><a href="ammissione.html#tariffe">Tariffe e rette</a></li>
          <li><a href="scopri-talento.html">✨ Scopri il tuo Talento</a></li>
          <li><a href="come-arrivare.html">🚌 Come arrivare</a></li>
          <li><a href="da-roma.html">🏠 Da Roma al Convitto</a></li>
        <li><a href="contatti.html">Contattaci</a></li>
        <li><a href="contatti.html?oggetto=segnalazione-tecnica">🛠️ Segnala un problema</a></li>
        </ul></div>

        <div class="fc"><h2>Contatti Uffici</h2><ul>
          <li style="font-size:.7rem;color:rgba(245,240,232,.65);line-height:1.6">
            <strong style="color:rgba(245,240,232,.7);display:block">Centralino</strong>
            <a href="tel:+390746201113" style="color:var(--oro2)">0746 201113</a>
          </li>
          <li style="font-size:.7rem;color:rgba(245,240,232,.65);line-height:1.6;margin-top:.4rem">
            <strong style="color:rgba(245,240,232,.7);display:block">Convitto</strong>
            <a href="tel:+390746296862" style="color:var(--oro2)">0746 296862</a>
          </li>
          <li style="font-size:.7rem;color:rgba(245,240,232,.65);line-height:1.6;margin-top:.4rem">
            <strong style="color:rgba(245,240,232,.7);display:block">Segreteria Istituto</strong>
            <a href="contatti.html#segreteria" style="color:var(--oro2)">Orari di ricevimento →</a>
          </li>
          <li style="font-size:.7rem;color:rgba(245,240,232,.65);line-height:1.6;margin-top:.4rem">
            <strong style="color:rgba(245,240,232,.7);display:block">Convitto (Open Day, accoglienza)</strong>
            Via Salaria s.n.c. — Rieti
          </li>
          <li style="font-size:.7rem;color:rgba(245,240,232,.65);line-height:1.6;margin-top:.4rem">
            <strong style="color:rgba(245,240,232,.7);display:block">Uffici amministrativi (sede centrale)</strong>
            Via dei Salici, 62 — Rieti
          </li>
        </ul></div>

        <div class="fc"><h2>Amministrazione</h2><ul>
          <li><a href="trasparenza.html">Amministrazione Trasparente</a></li>
          <li><a href="organizzazione.html">Organizzazione</a></li>
          <li><a href="ptof-guida.html">Il PTOF spiegato</a></li>
          <li><a href="regolamento.html">Regolamento di Convitto</a></li>
          <li><a href="privacy.html">Privacy &amp; GDPR</a></li>
          <li><a href="privacy-moduli.html">Informative e moduli privacy</a></li>
          <li><a href="cookie-policy.html">Cookie Policy</a></li>
          <li><a href="trasparenza.html#accessibilita">Accessibilità</a></li>
          <li><a href="mappa-sito.html">🗺️ Mappa del Sito</a></li>
        </ul></div>

      </div>
    </div>
    <div class="fbot">
      <p>© 2026 Convitto Annesso — IPSSEOA "R. A. Costaggini" — Via Salaria s.n.c. — 02100 Rieti (RI) — C.F. 80008130579 — Cod. mecc. RIRH010007</p>
     <p><a href="https://form.agid.gov.it/istsc_rirh010007/sito_convitto_ipsseoa_costaggini/dichiarazione" target="_blank" rel="noopener">Dichiarazione di Accessibilità</a> · <a href="privacy.html">Privacy</a> · <a href="privacy-moduli.html">Informative e moduli privacy</a> · <a href="cookie-policy.html">Cookie Policy</a> · <a href="trasparenza.html">Amm. Trasparente</a> · <a href="mappa-sito.html">Mappa del Sito</a></p>
      <p style="font-size:.68rem;color:rgba(245,240,232,.65);margin-top:.35rem;font-style:italic">I contenuti sono autentici e prodotti dall'IPSSEOA "Costaggini" di Rieti.</p>
    </div>
  </div>
</footer>`;

  /* ── Inserimento nel DOM ── */
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  (function(){
    const GALLERY_SELECTOR = '.ss-slide img, .mus-slide img';
    if (!document.querySelector(GALLERY_SELECTOR)) return; // pagina senza gallery, nessun overhead

    const lbStyle = document.createElement('style');
    lbStyle.textContent = `
      .lightbox { display:none; position:fixed; inset:0; z-index:9999;
        background:rgba(10,15,10,.94); align-items:center; justify-content:center;
        padding:3rem 1.25rem; -webkit-tap-highlight-color:transparent; }
      .lightbox.open { display:flex; }
      .lightbox img { max-width:100%; max-height:100%; object-fit:contain;
        border-radius:6px; box-shadow:0 20px 60px rgba(0,0,0,.6); touch-action:pinch-zoom; }
      .lightbox-close { position:absolute; top:1rem; right:1.1rem;
        width:44px; height:44px; border-radius:50%; border:1.5px solid rgba(245,240,232,.35);
        background:rgba(10,15,10,.55); color:#F5F0E8; font-size:1.5rem; line-height:1;
        display:flex; align-items:center; justify-content:center; cursor:pointer; }
      .lightbox-close:hover { background:rgba(245,240,232,.15); }
      [class$="-slide"] img[data-lb], .ss-slide img, .mus-slide img { cursor:zoom-in; }
    `;
    document.head.appendChild(lbStyle);

    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Foto ingrandita');
    lb.innerHTML = '<button type="button" class="lightbox-close" aria-label="Chiudi">&times;</button><img alt=""/>';
    document.body.appendChild(lb);
    const lbImg = lb.querySelector('img');
    let lastFocus = null;

    function openLightbox(src, alt){
      lastFocus = document.activeElement;
      lbImg.src = src;
      lbImg.alt = alt || '';
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
      lb.querySelector('.lightbox-close').focus();
    }
    function closeLightbox(){
      lb.classList.remove('open');
      document.body.style.overflow = '';
      lbImg.src = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }
    lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
    lb.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) closeLightbox(); });

    document.addEventListener('click', function(e){
      const img = e.target.closest(GALLERY_SELECTOR);
      if (!img) return;
      openLightbox(img.currentSrc || img.src, img.alt);
    });
  })();

  let chatbotLoaded = false;
  function loadChatbot(reopenOnLoad) {
    if (chatbotLoaded) return;
    chatbotLoaded = true;
    const cbScript = document.createElement('script');
    cbScript.src = 'chatbot.js';
    if (reopenOnLoad) {
      cbScript.onload = function () {
        const fab = document.getElementById('cc-fab');
        if (fab) fab.click();
      };
    }
    document.body.appendChild(cbScript);
  }
  function armChatbotFab() {
    const fab = document.getElementById('cc-fab');
    if (fab) fab.addEventListener('click', function () { loadChatbot(true); }, { once: true });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', armChatbotFab);
  } else {
    armChatbotFab();
  }
  // L'assistente (e il suo indice) si scarica solo quando qualcuno lo apre: pagine più leggere.

  /* Inietta modale PEC */
  const pecModal = document.createElement('div');
  pecModal.id = 'pec-modal';
  pecModal.setAttribute('role','dialog');
  pecModal.setAttribute('aria-modal','true');
  pecModal.setAttribute('aria-label','Indirizzo PEC');
  pecModal.style.cssText = 'display:none;position:fixed;inset:0;z-index:9999;align-items:flex-start;justify-content:flex-end;padding:68px 1rem 0;pointer-events:none';
  pecModal.innerHTML = `
    <div style="pointer-events:auto;background:#1a2e1b;border:1px solid rgba(184,146,42,.35);border-radius:10px;padding:1.25rem 1.5rem;min-width:280px;box-shadow:0 12px 36px rgba(0,0,0,.45);animation:pecIn .2s ease both">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem">
        <span style="font-family:var(--fu);font-size:.58rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--oro2)">📧 Indirizzo PEC</span>
        <button onclick="document.getElementById('pec-modal').style.display='none'" style="background:none;border:none;color:rgba(245,240,232,.65);cursor:pointer;font-size:1rem;line-height:1">✕</button>
      </div>
      <p style="font-family:var(--fu);font-size:.92rem;font-weight:600;color:#fff;margin-bottom:.35rem">rirh010007@pec.istruzione.it</p>
      <p style="font-family:var(--fu);font-size:.65rem;color:rgba(245,240,232,.65);line-height:1.5">Posta Elettronica Certificata<br>IPSSEOA "R. A. Costaggini" — Rieti</p>
      <a href="mailto:rirh010007@pec.istruzione.it" style="display:inline-block;margin-top:.85rem;font-family:var(--fu);font-size:.62rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--oro2);text-decoration:none;border-bottom:1px solid rgba(184,146,42,.3);padding-bottom:1px">Copia indirizzo →</a>
    </div>
  `;
  document.body.appendChild(pecModal);
  // Chiudi cliccando fuori
  pecModal.addEventListener('click', e => { if(e.target===pecModal) pecModal.style.display='none'; });
  // CSS animazione
  const pecStyle = document.createElement('style');
  pecStyle.textContent = '@keyframes pecIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}';
  document.head.appendChild(pecStyle);

  /* Admin: accessibile solo dal menu navigazione */

  /* ── Evidenzia voce di menu attiva ── */
  const page = document.body.dataset.page;
  if (page) {
    document.querySelectorAll('[data-page="' + page + '"]').forEach(el => {
      el.classList.add('active');
      el.setAttribute('aria-current', 'page');
    });
  }

  /* ── Drawer ── */
  const brg = document.getElementById('brg');
  const drw = document.getElementById('drw');
  function openD() { if(!drw||!brg) return; drw.classList.add('on'); brg.setAttribute('aria-expanded','true'); brg.setAttribute('aria-label','Chiudi menu'); document.body.style.overflow='hidden'; document.body.classList.add('drw-aperto'); }
  function closeD() { if(!drw||!brg) return; drw.classList.remove('on'); brg.setAttribute('aria-expanded','false'); brg.setAttribute('aria-label','Apri menu'); document.body.style.overflow=''; document.body.classList.remove('drw-aperto'); }
  if (brg && drw) {
    brg.addEventListener('click', () => drw.classList.contains('on') ? closeD() : openD());
    drw.querySelectorAll('a').forEach(a => a.addEventListener('click', closeD));
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeD(); });

  /* ── FAB — cerchi fissi (sul telefono raccolti nel bottone «⋯») ── */
  (function(){
    const isHome = !document.body.dataset.page || document.body.dataset.page === 'home';

    const CSS = `
      .dd-menu{max-height:calc(100vh - 80px) !important;overflow-y:auto !important;}.dd-menu::-webkit-scrollbar{width:3px}.dd-menu::-webkit-scrollbar-thumb{background:rgba(184,146,42,.3);border-radius:2px}body.drw-aperto #fab-wrap{display:none !important;}#fab-wrap{position:fixed;bottom:1.5rem;right:1.25rem;z-index:8900;display:flex;flex-direction:column;align-items:center;gap:.45rem;}
      .fab-c{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#2C3E2D,#1a3a1b);border:1.5px solid rgba(184,146,42,.35);box-shadow:0 3px 12px rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center;cursor:pointer;text-decoration:none;color:#fff;font-size:1rem;position:relative;transition:transform .18s,box-shadow .18s;-webkit-tap-highlight-color:transparent;flex-shrink:0;}
      .fab-c:hover{transform:scale(1.12);box-shadow:0 5px 18px rgba(0,0,0,.38),0 0 0 2px rgba(184,146,42,.45);}
      .fab-c svg{width:17px;height:17px;fill:#D4AA4A;flex-shrink:0;}
      .fab-c[data-tip]:hover::after{content:attr(data-tip);position:absolute;right:46px;top:50%;transform:translateY(-50%);background:rgba(12,20,13,.9);color:#D4AA4A;font-family:'Source Sans 3',sans-serif;font-size:.58rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:.25rem .55rem;border-radius:4px;white-space:nowrap;border:1px solid rgba(184,146,42,.2);pointer-events:none;}
      #fab-top{opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;transform:translateY(4px);}
      #fab-top.vis{opacity:1;pointer-events:auto;transform:translateY(0);}
      @media(max-width:700px){.fab-c[data-tip]:hover::after{display:none;}}
      @media(max-height:480px){#fab-wrap{flex-direction:row;flex-wrap:wrap-reverse;bottom:.4rem;right:.4rem;gap:.3rem;max-width:calc(100vw - .8rem);justify-content:flex-end;}.fab-c{width:32px;height:32px;}.fab-c svg{width:14px;height:14px;}}
    `;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    const wrap = document.createElement('div'); wrap.id = 'fab-wrap'; document.body.appendChild(wrap);

    // 1. Torna su — appare solo dopo scroll
    const fTop = document.createElement('button');
    fTop.id = 'fab-top'; fTop.className = 'fab-c';
    fTop.setAttribute('aria-label','Torna in cima'); fTop.setAttribute('data-tip','Torna su');
    fTop.innerHTML = '<svg viewBox="0 0 24 24"><path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg>';
    fTop.onclick = () => window.scrollTo({top:0,behavior:'smooth'});
    wrap.appendChild(fTop);
    window.addEventListener('scroll', () => fTop.classList.toggle('vis', window.scrollY > 300), {passive:true});

    // 2. Home — solo su pagine interne
    if (!isHome) {
      const fHome = document.createElement('a');
      fHome.id = 'fab-home'; fHome.className = 'fab-c';
      fHome.href = './';
      fHome.setAttribute('aria-label','Torna alla Home'); fHome.setAttribute('data-tip','Home');
      fHome.innerHTML = '<svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>';
      wrap.appendChild(fHome);
    }

    // 3. Chatbot — creato qui, usato da chatbot.js
    const fChat = document.createElement('button');
    fChat.id = 'cc-fab'; fChat.className = 'fab-c';
    fChat.setAttribute('aria-label','Apri assistente virtuale'); fChat.setAttribute('data-tip','Assistente');
    fChat.innerHTML = '💬<span id="cc-badge" style="position:absolute;top:-2px;right:-2px;width:11px;height:11px;border-radius:50%;background:#B8922A;border:2px solid #fff;display:none" aria-hidden="true"></span>';
    wrap.appendChild(fChat);

    // 4. Telefono: un solo bottone «⋯» al posto della colonna di cerchi.
    //    Toccandolo si aprono gli altri, ciascuno con la sua etichetta visibile.
    (function (w) {
      var css = document.createElement('style');
      css.textContent = '#fab-more{display:none;order:99;font-size:1.75rem;font-weight:800;line-height:1;color:#EDD98A;border-color:rgba(212,170,74,.75);}' +
        '@media(max-width:700px){#fab-more{display:flex;}'+
        /* linguetta sul bordo destro: sta nel margine e non copre testi o bottoni */
        '#fab-wrap{right:0!important;bottom:5.5rem;align-items:flex-end;}#fab-more{width:26px;height:56px;border-radius:14px 0 0 14px;border-right:0;font-size:1.4rem;}#fab-wrap>.fab-c:not(#fab-more){margin-right:.75rem;}' +
        '#fab-wrap:not(.aperto)>:not(#fab-more){display:none!important;}' +
        '#fab-wrap.aperto #fab-top{opacity:1;pointer-events:auto;transform:none;}' +
        '#fab-wrap.aperto .fab-c[data-tip]:not(#fab-more)::after{content:attr(data-tip);display:block!important;position:absolute;right:48px;top:50%;transform:translateY(-50%);background:rgba(12,20,13,.92);color:#F5F0E8;font-family:"Source Sans 3",sans-serif;font-size:.72rem;font-weight:700;letter-spacing:.04em;padding:.3rem .6rem;border-radius:6px;white-space:nowrap;border:1px solid rgba(184,146,42,.35);pointer-events:none;}}';
      document.head.appendChild(css);
      var more = document.createElement('button');
      more.id = 'fab-more'; more.type = 'button'; more.className = 'fab-c';
      more.setAttribute('aria-label', 'Altri strumenti: torna su, home, lingua, assistente' + (document.querySelector('script[src*="supporti.js"]') ? '' : ', lettura facilitata'));
      more.setAttribute('aria-expanded', 'false');
      more.textContent = '⋮';
      function chiudi() { w.classList.remove('aperto'); more.setAttribute('aria-expanded', 'false'); more.textContent = '⋮'; }
      more.addEventListener('click', function (e) {
        e.stopPropagation();
        var ap = w.classList.toggle('aperto');
        more.setAttribute('aria-expanded', ap ? 'true' : 'false');
        more.textContent = ap ? '✕' : '⋮';
      });
      w.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.fab-c') : null;
        if (b && b !== more && b.id !== 'tr-fab') chiudi();
      });
      document.addEventListener('click', function (e) { if (!w.contains(e.target)) chiudi(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') chiudi(); });
      w.appendChild(more);
    })(wrap);
  })();

  try {
    const obs = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    }), { threshold: 0.08 });
    document.querySelectorAll('.rv').forEach(el => obs.observe(el));
  } catch (err) {
    console.error('Reveal observer non disponibile, mostro i contenuti direttamente:', err);
    document.querySelectorAll('.rv').forEach(el => el.classList.add('in'));
  }



  /* ── Progress bar di lettura ── */
  (function(){
    const bar = document.createElement('div');
    bar.id = 'read-progress';
    bar.style.cssText =
      'position:fixed;top:0;left:0;z-index:9999;height:2px;width:0%;' +
      'background:linear-gradient(90deg,var(--oro2,#B8922A),var(--oro3,#D4AA4A));' +
      'transition:width .1s linear;pointer-events:none;';
    document.body.appendChild(bar);

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? (scrollTop / docH) * 100 : 0;
      bar.style.width = pct + '%';
    }, {passive:true});
  })();


  /* ── Accordion drawer mobile ── */
  document.querySelectorAll('.drw-acc').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      // chiudi tutti
      document.querySelectorAll('.drw-acc').forEach(b => {
        b.setAttribute('aria-expanded','false');
        b.nextElementSibling && b.nextElementSibling.classList.remove('open');
      });
      // apri questo se era chiuso
      if (!isOpen) {
        btn.setAttribute('aria-expanded','true');
        btn.nextElementSibling && btn.nextElementSibling.classList.add('open');
      }
    });
  });

  /* ── Menu «Il Convitto»: su touch, un tocco sulla voce apre l'elenco accanto ── */
  document.addEventListener('click', e => {
    const b = e.target.closest('.dd-sub-btn');
    document.querySelectorAll('.dd-sub-btn[aria-expanded="true"]').forEach(x => { if (x !== b) x.setAttribute('aria-expanded','false'); });
    if (b) { b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); }
  });

  /* ── Dropdown desktop: chiudi cliccando fuori ── */
  document.addEventListener('click', e => {
    if (!e.target.closest('.dd-wrap')) {
      document.querySelectorAll('.dd-btn').forEach(b => b.setAttribute('aria-expanded','false'));
    }
  });


  (function(){
    function fixNC() {
      document.querySelectorAll('#dnav a.nc, #dnav .nc').forEach(el => {
        el.addEventListener('mousedown', () => {
          el.style.color = '#ffffff';
          el.style.setProperty('color','#ffffff','important');
        });
        el.addEventListener('mouseup',   () => { el.style.color = ''; });
        el.addEventListener('mouseleave',() => { el.style.color = ''; });
        // Touch
        el.addEventListener('touchstart',() => {
          el.style.color = '#ffffff';
          el.style.setProperty('color','#ffffff','important');
        }, {passive:true});
        el.addEventListener('touchend',  () => {
          setTimeout(() => { el.style.color = ''; }, 300);
        });
      });
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fixNC);
    } else {
      fixNC();
    }
  })();

  /* ── Frecce sezione-per-sezione ── */
  (function(){
    // Attende che il DOM sia pronto
    function initSectionNav() {
      const sections = Array.from(document.querySelectorAll('main > section, main > div.page-hero, main > div[style]'))
        .filter(el => {
          // Esclude elementi troppo piccoli o non visibili
          return el.offsetHeight > 80;
        });

      if (sections.length < 2) return;

      // CSS freccia
      const style = document.createElement('style');
      style.textContent = `
        .sec-nav-arrow {
          position: absolute;
          bottom: .5rem;
          left: 50%;
          transform: translateX(-50%);
          width: 48px; height: 48px;
          border-radius: 50%;
          background: rgba(184,146,42,.15);
          border: 1.5px solid rgba(184,146,42,.35);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: background .2s, border-color .2s, transform .2s;
          animation: secBounce 2s ease-in-out 2;
          backdrop-filter: blur(4px);
        }
        .sec-nav-arrow:hover {
          background: rgba(184,146,42,.3);
          border-color: rgba(184,146,42,.7);
          animation: none;
          transform: translateX(-50%) translateY(3px);
        }
        .sec-nav-arrow svg { fill: #D4AA4A; width: 18px; height: 18px; }
        @keyframes secBounce {
          0%,100% { transform: translateX(-50%) translateY(0); }
          50%      { transform: translateX(-50%) translateY(5px); }
        }
        /* Nasconde l'ultima freccia */
        .sec-nav-arrow.last { display: none !important; }
      `;
      document.head.appendChild(style);

      // Aggiunge freccia a ogni sezione tranne l'ultima
      sections.forEach((sec, i) => {
        if (i > 0) return; // solo la prima freccia (dall'intestazione alla prima sezione): le altre affollavano la pagina
        const cs = getComputedStyle(sec);
        if (cs.position === 'static') sec.style.position = 'relative';
        // Riserva sotto il testo lo spazio della freccia (.5rem + 48px + margine), così non copre mai il contenuto
        if ((parseFloat(cs.paddingBottom) || 0) < 68) sec.style.paddingBottom = '68px';

        const arrow = document.createElement('button');
        arrow.className = 'sec-nav-arrow';
        arrow.setAttribute('aria-label', 'Sezione successiva');
        arrow.title = 'Sezione successiva';
        arrow.innerHTML = '<svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>';

        arrow.addEventListener('click', (e) => {
          e.stopPropagation();
          const next = sections[i + 1];
          if (next) {
            next.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });

        sec.appendChild(arrow);

        // Controllo sul testo reale: se la freccia sale sopra l'ultimo contenuto (caratteri ingranditi,
        // font caricato dopo, schermo stretto) si aggiunge lo spazio che manca, senza coprire nulla.
        const lascia = () => {
          let fondo = 0;
          Array.prototype.forEach.call(sec.children, (c) => {
            if (c === arrow || getComputedStyle(c).position === 'absolute') return; // sfondi e decorazioni non contano
            const r = c.getBoundingClientRect();
            if (r.height > 0) fondo = Math.max(fondo, r.bottom);
          });
          if (!fondo) return;
          const manca = fondo + 12 - arrow.getBoundingClientRect().top;
          if (manca > 0) sec.style.paddingBottom = (parseFloat(getComputedStyle(sec).paddingBottom) + Math.ceil(manca)) + 'px';
        };
        lascia();
        window.addEventListener('load', lascia);
        window.addEventListener('resize', lascia, { passive: true });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(lascia);
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initSectionNav);
    } else {
      // Piccolo delay per attendere il render delle sezioni
      setTimeout(initSectionNav, 200);
    }
  })();

  /* ── TRADUZIONE — Google Translate widget ── */
  (function(){
    const LANGS=[{code:'it',flag:'🇮🇹',name:'Italiano'},{code:'en',flag:'🇬🇧',name:'English'},{code:'es',flag:'🇪🇸',name:'Español'},{code:'ar',flag:'🇸🇦',name:'العربية'},{code:'ro',flag:'🇷🇴',name:'Română'},{code:'zh-CN',short:'ZH',flag:'🇨🇳',name:'中文（简体）'},{code:'de',flag:'🇩🇪',name:'Deutsch'},{code:'tr',flag:'🇹🇷',name:'Türkçe'}];
    const CSS=`
    /* Protegge footer e layout da Google Translate */
    .goog-te-banner-frame,.skiptranslate{display:none!important;}
    body{top:0!important;}
    footer .ftop,.footer .fcols{transform:none!important;}
    #tr-btn{position:fixed;top:176px;right:1rem;z-index:8500;@media(max-width:700px){display:none}background:linear-gradient(135deg,#2C3E2D,#1a3a1b);border:1.5px solid rgba(184,146,42,.3);border-radius:8px;padding:.38rem .7rem;display:flex;align-items:center;gap:.35rem;cursor:pointer;box-shadow:0 2px 12px rgba(0,0,0,.22);font-family:'Source Sans 3',sans-serif;font-size:.7rem;font-weight:700;color:rgba(245,240,232,.7);transition:all .2s;white-space:nowrap;}
#tr-btn:hover{border-color:rgba(184,146,42,.6);color:#fff;}
#tr-menu{position:fixed;top:210px;right:1rem;z-index:8950;background:#fff;border-radius:10px;box-shadow:0 8px 32px rgba(0,0,0,.16);border:1px solid #e5e7eb;overflow:hidden;display:none;flex-direction:column;max-height:70vh;overflow-y:auto;}@media(max-width:700px){#tr-btn{display:none!important;}#tr-menu{top:auto;bottom:1.5rem;right:4.9rem;left:auto;}}@media(min-width:701px){#tr-fab{display:none!important;}}
#tr-menu.open{display:flex;}
.tr-opt{display:flex;align-items:center;gap:.55rem;padding:.55rem .9rem;cursor:pointer;font-family:'Source Sans 3',sans-serif;font-size:.78rem;color:#374151;transition:background .15s;border-bottom:1px solid #f3f4f6;}
.tr-opt:last-child{border-bottom:none;}.tr-opt:hover{background:#f3f4f6;}.tr-opt.act{background:rgba(44,62,45,.06);color:#2C3E2D;font-weight:700;}
#tr-fab{font-size:1.05rem;}
#tr-fab.act{background:linear-gradient(135deg,#B8922A,#9a7a1f)!important;border-color:#EDD98A!important;}`;
    const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

    const btn=document.createElement('button');btn.id='tr-btn';btn.setAttribute('aria-label','IT, cambia lingua');btn.innerHTML='🌐 IT';document.body.appendChild(btn);
    const menu=document.createElement('div');menu.id='tr-menu';menu.setAttribute('role','menu');
    LANGS.forEach(l=>{
      const o=document.createElement('div');o.className='tr-opt'+(l.code==='it'?' act':'');o.setAttribute('role','menuitem');
      o.innerHTML=`<span>${l.flag}</span><span>${l.name}</span>`;
      o.onclick=()=>{selectLang(l);menu.classList.remove('open');};
      menu.appendChild(o);
    });
    document.body.appendChild(menu);

    const fab=document.createElement('button');
    fab.id='tr-fab';fab.type='button';fab.className='fab-c';
    fab.setAttribute('aria-label','Cambia lingua');fab.setAttribute('aria-haspopup','true');fab.setAttribute('aria-expanded','false');
    fab.setAttribute('data-tip','Lingua');fab.innerHTML='\uD83C\uDF10';
    fab.onclick=e=>{e.stopPropagation();const open=menu.classList.toggle('open');fab.setAttribute('aria-expanded',open?'true':'false');};
    (function(){
      const wrap=document.getElementById('fab-wrap');
      const top=document.getElementById('fab-top');
      if(top&&top.parentNode){top.parentNode.insertBefore(fab,top.nextSibling);}
      else if(wrap){wrap.insertBefore(fab,wrap.firstChild);}
      else{fab.style.cssText='position:fixed;bottom:1.5rem;right:1.25rem;z-index:8900;';document.body.appendChild(fab);}
    })();


    /* il pulsante della lingua sta sempre sotto l'intestazione, anche a inizio pagina (sotto la barra istituzionale) */
    (function(){var q=0;function pos(){q=0;var h=document.getElementById('hdr');if(!h)return;var b=Math.max(0,Math.round(h.getBoundingClientRect().bottom));btn.style.top=(b+8)+'px';menu.style.top=(b+42)+'px';}
    function pianifica(){if(!q)q=requestAnimationFrame(pos);}
    window.addEventListener('scroll',pianifica,{passive:true});window.addEventListener('resize',pianifica);pos();})();
    btn.onclick=e=>{e.stopPropagation();menu.classList.toggle('open');};
    document.addEventListener('click',()=>{menu.classList.remove('open');fab.setAttribute('aria-expanded','false');});

    function trConsent(onYes){
      const ov=document.createElement('div');
      ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','tr-dlg-t');
      ov.style.cssText="position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:1rem;background:rgba(12,20,13,.55);opacity:0;transition:opacity .2s ease;font-family:'Source Sans 3',system-ui,sans-serif";
      ov.innerHTML=
        '<div style="max-width:430px;width:100%;background:#FDFAF5;border:1px solid rgba(184,146,42,.35);border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.35);overflow:hidden;transform:translateY(8px);transition:transform .2s ease">'
        +'<div style="background:linear-gradient(135deg,#2C3E2D,#1a3a1b);color:#fff;padding:1rem 1.25rem;display:flex;align-items:center;gap:.6rem">'
          +'<span style="font-size:1.25rem" aria-hidden="true">🌐</span>'
          +'<span id="tr-dlg-t" style="font-family:\'Cormorant Garamond\',serif;font-size:1.25rem;font-weight:400">Traduzione automatica</span>'
        +'</div>'
        +'<div style="padding:1.1rem 1.25rem;color:#1A1A18;font-size:.9rem;line-height:1.6">La traduzione utilizza il servizio Google Translate: il testo delle pagine verr\u00e0 elaborato dai server di Google. Vuoi continuare?</div>'
        +'<div style="display:flex;justify-content:flex-end;gap:.6rem;padding:0 1.25rem 1.2rem">'
          +'<button id="tr-no" style="font-family:inherit;font-size:.8rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;padding:.6rem 1.1rem;border-radius:30px;cursor:pointer;border:1.5px solid #2C3E2D;background:transparent;color:#2C3E2D">Annulla</button>'
          +'<button id="tr-yes" style="font-family:inherit;font-size:.8rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;padding:.6rem 1.2rem;border-radius:30px;cursor:pointer;border:none;background:linear-gradient(135deg,#B8922A,#D4AA4A);color:#2C3E2D">Continua</button>'
        +'</div>'
        +'</div>';
      document.body.appendChild(ov);
      requestAnimationFrame(()=>{ov.style.opacity='1';ov.firstChild.style.transform='translateY(0)';});
      const close=()=>{ov.style.opacity='0';setTimeout(()=>ov.remove(),200);document.removeEventListener('keydown',onKey);};
      const yes=()=>{close();onYes();};
      function onKey(e){if(e.key==='Escape')close();else if(e.key==='Enter')yes();}
      ov.querySelector('#tr-no').onclick=close;
      ov.querySelector('#tr-yes').onclick=yes;
      ov.addEventListener('click',e=>{if(e.target===ov)close();});
      document.addEventListener('keydown',onKey);
      setTimeout(()=>ov.querySelector('#tr-yes').focus(),50);
    }

    function selectLang(l){
      if (l.code !== 'it' && !sessionStorage.getItem('tr_consent')) {
        trConsent(function(){ sessionStorage.setItem('tr_consent','1'); doSelectLang(l); });
        return;
      }
      doSelectLang(l);
    }
    function doSelectLang(l){
      btn.innerHTML='🌐 '+(l.short||l.code.toUpperCase());btn.setAttribute('aria-label',(l.short||l.code.toUpperCase())+', cambia lingua');
      fab.classList.toggle('act',l.code!=='it');
      menu.querySelectorAll('.tr-opt').forEach((o,i)=>o.classList.toggle('act',LANGS[i].code===l.code));
      if(l.code==='it'){
        document.cookie='googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie='googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.'+location.hostname;
        location.reload();return;
      }
      if(!document.getElementById('gt-div')){const d=document.createElement('div');d.id='gt-div';d.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';document.body.appendChild(d);}
      if(!document.getElementById('gt-sc')){
        window.googleTranslateElementInit=function(){new google.translate.TranslateElement({pageLanguage:'it',includedLanguages:'en,es,ar,ro,zh-CN,de,tr',autoDisplay:false},'gt-div');setTimeout(()=>applyLang(l.code),800);};
        const sc=document.createElement('script');sc.id='gt-sc';sc.src='//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';document.body.appendChild(sc);
      } else {setTimeout(()=>applyLang(l.code),300);}
    }
    function applyLang(code){const s=document.querySelector('.goog-te-combo');if(s){s.value=code;s.dispatchEvent(new Event('change'));}}
  })();

    /* ── 🌟 SCHERMATA DI BENVENUTO ── */
  (function(){
    if (sessionStorage.getItem('cc-welcomed')) return; // solo la prima volta per sessione
    sessionStorage.setItem('cc-welcomed', '1');

    const CSS = `
    #welcome-screen {
      position:fixed; inset:0; z-index:99990;
      background:linear-gradient(135deg,#0a0f0a,#1a2e1b);
      display:flex; flex-direction:column; align-items:center; justify-content:center;
      gap:1.25rem; animation:wsFadeOut .6s ease 2.4s forwards;
    }
    @keyframes wsFadeOut { to { opacity:0; pointer-events:none; visibility:hidden; } }
    .ws-logo { width:80px; height:80px; animation:wsZoom .5s ease; }
    @keyframes wsZoom { from{transform:scale(.7);opacity:0} to{transform:scale(1);opacity:1} }
    .ws-line { width:48px; height:2px; background:linear-gradient(90deg,transparent,#B8922A,transparent); animation:wsLine .6s ease .3s both; }
    @keyframes wsLine { from{width:0;opacity:0} to{width:48px;opacity:1} }
    .ws-title { font-family:'Cormorant Garamond',serif; font-size:clamp(1.4rem,5vw,2.2rem); font-weight:300; color:#fff; text-align:center; animation:wsFadeUp .5s ease .4s both; }
    .ws-title em { font-style:italic; color:#D4AA4A; }
    .ws-sub { font-family:'Source Sans 3',sans-serif; font-size:.72rem; font-weight:400; letter-spacing:.2em; text-transform:uppercase; color:rgba(245,240,232,.65); animation:wsFadeUp .5s ease .7s both; }
    @keyframes wsFadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
    `;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    const ws = document.createElement('div'); ws.id = 'welcome-screen';
    ws.innerHTML = `
      <picture><source type="image/webp" srcset="img/logo.webp"/><img src="img/logo.png" class="ws-logo" alt="Logo Convitto Costaggini" width="120" height="107"/></picture>
      <div class="ws-line"></div>
      <h1 class="ws-title">Dal <em>Terminillo</em> al mondo</h1>
      <p class="ws-sub">Convitto "Costaggini" · Rieti · dal 1971</p>
    `;
    document.body.appendChild(ws);
    ws.addEventListener('animationend', () => ws.remove());
    ws.addEventListener('click', () => ws.style.animation = 'wsFadeOut .3s ease forwards');
  })();

  /* ── 📊 CONTATORI ANIMATI ── */
  try { (function(){
    const noMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function finalText(el) {
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const num = el.dataset.plain ? String(target) : target.toLocaleString('it-IT');
      return prefix + num + suffix;
    }

    function animateCounter(el) {
      // Gli anni (data-plain) e i numeri piccoli non si animano: a metà conteggio
      // mostrerebbero valori sbagliati (es. "1694" come anno di apertura, "3 pasti").
      if (noMotion || el.dataset.plain || parseInt(el.dataset.count) < 10) { el.textContent = finalText(el); return; }
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const plain = !!el.dataset.plain;
      const duration = 1800;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        // Easing ease-out
        const ease = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(ease * target);
        el.textContent = prefix + (plain ? String(current) : current.toLocaleString('it-IT')) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    const cObs = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.animated) {
        e.target.dataset.animated = '1';
        animateCounter(e.target);
        cObs.unobserve(e.target);
      }
    }), { threshold: 0.5 });

    // Osserva tutti gli elementi con data-count
    document.querySelectorAll('[data-count]').forEach(el => cObs.observe(el));

    document.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('[data-count]').forEach(el => cObs.observe(el));
    });
  })(); } catch (err) {
    console.error('Contatori animati non disponibili:', err);
  }

  /* ── 🌄 PARALLAX DISCRETO ── */
  try { (function(){
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = document.querySelectorAll('[data-parallax]');
    if (!els.length) return;
    let ticking = false;
    function update(){
      const vh = window.innerHeight;
      const updates = [];
      els.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.15;
        const host = el.parentElement;
        const rect = host.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return; // fuori dallo schermo: non calcolare
        updates.push({ el, offset: rect.top * speed });
      });
      // Fase di SCRITTURA: applica tutte le trasformazioni raccolte sopra.
      updates.forEach(({ el, offset }) => {
        el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
      });
      ticking = false;
    }
    function onScroll(){
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  })(); } catch (err) {
    console.error('Parallax non disponibile:', err);
  }

})();

(function () {
  // Dove c'è già «Leggi a modo tuo» dell'Aula digitale (più completo), niente secondo «Aa».
  if (document.querySelector('script[src*="supporti.js"]')) return;
  var KEY = 'lf-convitto';
  var root = document.documentElement;

  /* font ad alta leggibilità: già incluso in fonts.css (self-hosted), caricato in ogni pagina */

  /* regole attive SOLO quando html.lettura-facilitata è presente */
  var CSS = [
    'html.lettura-facilitata{font-size:106.25%;}',
    'html.lettura-facilitata, html.lettura-facilitata body,',
    'html.lettura-facilitata h1, html.lettura-facilitata h2, html.lettura-facilitata h3,',
    'html.lettura-facilitata h4, html.lettura-facilitata h5, html.lettura-facilitata p,',
    'html.lettura-facilitata li, html.lettura-facilitata a, html.lettura-facilitata span,',
    'html.lettura-facilitata label, html.lettura-facilitata button, html.lettura-facilitata input,',
    'html.lettura-facilitata td, html.lettura-facilitata th, html.lettura-facilitata dd,',
    'html.lettura-facilitata dt, html.lettura-facilitata blockquote',
    '{font-family:"Atkinson Hyperlegible",system-ui,"Segoe UI",sans-serif !important;}',
    'html.lettura-facilitata body{line-height:1.8 !important;letter-spacing:.012em !important;word-spacing:.04em !important;}',
    'html.lettura-facilitata p, html.lettura-facilitata li{font-size:1.06em !important;}',
    'html.lettura-facilitata a{text-decoration:underline !important;text-underline-offset:.18em;}',
    'html.lettura-facilitata *:focus-visible{outline:3px solid #B8922A !important;outline-offset:2px !important;}',
    '#lf-fab{font-family:"Source Sans 3",system-ui,sans-serif;font-weight:800;font-size:.95rem;letter-spacing:-.02em;color:#D4AA4A;}',
    '#lf-fab[aria-pressed="true"]{background:linear-gradient(135deg,#B8922A,#9a7a1f);border-color:#EDD98A;color:#fff;}'
  ].join('');
  var st = document.createElement('style'); st.id = 'lf-style'; st.textContent = CSS;
  document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.id = 'lf-fab'; btn.type = 'button'; btn.className = 'fab-c';
  btn.setAttribute('aria-pressed', 'false');
  btn.setAttribute('aria-label', 'Attiva o disattiva la lettura facilitata');
  btn.setAttribute('data-tip', 'Lettura facilitata');
  btn.textContent = 'Aa';

  function apply(on) {
    root.classList.toggle('lettura-facilitata', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.title = on ? 'Disattiva lettura facilitata' : 'Attiva lettura facilitata';
  }
  btn.addEventListener('click', function () {
    var now = !root.classList.contains('lettura-facilitata');
    apply(now);
    try { localStorage.setItem(KEY, now ? '1' : '0'); } catch (e) {}
  });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}

  function place() {
    var wrap = document.getElementById('fab-wrap');
    if (wrap) {
      wrap.appendChild(btn);
    } else {
      btn.style.cssText = 'position:fixed;bottom:1.5rem;left:1.25rem;z-index:8900;width:40px;height:40px;border-radius:50%;';
      document.body.appendChild(btn);
    }
    apply(saved === '1');
  }

  if (document.getElementById('fab-wrap') || (document.body && document.readyState !== 'loading')) place();
  else document.addEventListener('DOMContentLoaded', place);
})();

(function () {
  var INDICE = [
    { titolo: 'Aula digitale', pagina: 'aula/', ancora: '', cat: 'Aula digitale', keywords: ['aula','aula digitale','lingue','sala studio','studiare','telefono','qr'] },
    { titolo: 'Aula digitale per le famiglie', pagina: 'aula/famiglie/', ancora: '', cat: 'Aula digitale', keywords: ['aula','famiglie','genitori','privacy','nessun dato','studenti','registrazione'] },
    { titolo: 'Aula digitale: formazione per i colleghi', pagina: 'aula/formazione/', ancora: '', cat: 'Aula digitale', keywords: ['aula','formazione','colleghi','docenti','educatori','lezione','qr'] },
    { titolo: 'Le lingue dell\'Alberghiero', pagina: 'aula/lingue/', ancora: '', cat: 'Aula digitale', keywords: ['lingue','inglese','francese','spagnolo','vocabolario','esercizi','giochi'] },
    { titolo: 'Sala studio', pagina: 'aula/studio/', ancora: '', cat: 'Aula digitale', keywords: ['sala studio','lezioni interattive','ripasso','verifica','lettura facilitata','supporti'] },
    { titolo: 'Area docenti dell\'Aula', pagina: 'aula/docenti.html', ancora: '', cat: 'Aula digitale', keywords: ['area docenti','docenti','accesso','area riservata','codice','email istituzionale','strumenti','modulo'] },
    { titolo: 'Matematica del primo anno: il percorso a tappe', pagina: 'aula/matematica/', ancora: '', cat: 'Aula digitale', keywords: ['matematica','primo anno','percorso','tappe','decimali','periodici','espressioni','monomi','polinomi','esercizi'] },
    { titolo: 'Matematica: numeri primi, MCD e mcm', pagina: 'aula/matematica/mcd-mcm.html', ancora: '', cat: 'Aula digitale', keywords: ['numeri primi','scomposizione','fattori primi','mcd','massimo comune divisore','minimo comune multiplo','criteri di divisibilità','divisori','multipli','mcm','esercizi','scheda stampabile'] },
    { titolo: 'Matematica: che cos\'è una frazione', pagina: 'aula/matematica/frazioni-cosa.html', ancora: '', cat: 'Aula digitale', keywords: ['frazione','frazioni','numeratore','denominatore','frazioni equivalenti','semplificare','minimi termini','confrontare frazioni','frazione propria','impropria','apparente','numero misto','frazione di un numero'] },
    { titolo: 'Matematica: espressioni con le frazioni', pagina: 'aula/matematica/espressioni-frazioni.html', ancora: '', cat: 'Aula digitale', keywords: ['espressioni','espressioni con le frazioni','parentesi','ordine delle operazioni','precedenze','frazione di una frazione','frazioni a più piani','frazione complessa','divisione di frazioni','matematica','ricette'] },
    { titolo: 'Matematica: operazioni con le frazioni', pagina: 'aula/matematica/frazioni.html', ancora: '', cat: 'Aula digitale', keywords: ['frazioni','potenze','operazioni','somma','prodotto','divisione','esponente','esercizi','scheda stampabile','allenamento'] },
    { titolo: 'Matematica: I numeri decimali', pagina: 'aula/matematica/decimali.html', ancora: '', cat: 'Aula digitale', keywords: ['decimali','numeri decimali','virgola','arrotondare','arrotondamento','scontrino','confrontare decimali','cifre decimali','matematica'] },
    { titolo: 'Matematica: Dal decimale alla frazione', pagina: 'aula/matematica/periodici.html', ancora: '', cat: 'Aula digitale', keywords: ['periodico','decimali periodici','frazione generatrice','numeri periodici','divisione','periodo','matematica'] },
    { titolo: 'Matematica: l\'ordine delle operazioni', pagina: 'aula/matematica/ordine.html', ancora: '', cat: 'Aula digitale', keywords: ['ordine delle operazioni','precedenze','parentesi','espressioni','quattro quattri','matematica'] },
    { titolo: 'Matematica: Dalle lettere ai monomi', pagina: 'aula/matematica/monomi.html', ancora: '', cat: 'Aula digitale', keywords: ['monomi','monomio','grado','coefficiente','parte letterale','monomi simili','calcolo letterale','matematica'] },
    { titolo: 'Matematica: Operazioni con i monomi', pagina: 'aula/matematica/monomi-operazioni.html', ancora: '', cat: 'Aula digitale', keywords: ['monomi','somma di monomi','prodotto di monomi','quoziente','potenza di un monomio','calcolo letterale','matematica'] },
    { titolo: 'Matematica: I polinomi', pagina: 'aula/matematica/polinomi.html', ancora: '', cat: 'Aula digitale', keywords: ['polinomi','polinomio','somma di polinomi','prodotto di polinomi','termini simili','calcolo letterale','matematica'] },
    { titolo: 'Matematica: I prodotti notevoli', pagina: 'aula/matematica/prodotti-notevoli.html', ancora: '', cat: 'Aula digitale', keywords: ['prodotti notevoli','quadrato di un binomio','somma per differenza','differenza di quadrati','calcolo a mente','binomio','matematica'] },
    { titolo: 'Matematica in cucina: la ricetta da 4 a 35 persone', pagina: 'aula/matematica/ricetta.html', ancora: '', cat: 'Aula digitale', keywords: ['ricetta','dosi','proporzioni','proporzione','percentuale','grammi e chili','resa','scarto','peso lordo','peso netto','matematica in cucina','matematica'] },
    { titolo: 'Matematica: il formulario', pagina: 'aula/matematica/formulario.html', ancora: '', cat: 'Aula digitale', keywords: ['formulario','formule','regole','tavola pitagorica','quadrati e cubi','potenze','proprietà delle potenze','prodotti notevoli','frazione generatrice','criteri di divisibilità','strumenti compensativi','dsa','matematica'] },
    { titolo: 'Consensi online', pagina: 'consensi.html', ancora: '', cat: 'Informative', keywords: ['consensi','consenso','consenso online','liberatoria','liberatorie','foto','video','immagini','revoca','ricevuta','email della scuola','codice','maggiorenni','minorenni'] },
    { titolo: 'Informativa Aula (aree riservate)', pagina: 'informativa-aula.html', ancora: '', cat: 'Informative', keywords: ['informativa aula','aula','aree riservate','codice monouso','email istituzionale'] },
    { titolo: 'Chi siamo — Storia del Convitto', pagina: 'il-convitto.html', ancora: '#storia', cat: 'Il Convitto', keywords: ['storia','convitto','costaggini','fondazione','fondato','fondatore','rieti','tradizione','comunità','educante','origine','anni','decenni'] },
    { titolo: 'Missione e valori', pagina: 'il-convitto.html', ancora: '#mission', cat: 'Il Convitto', keywords: ['missione','valori','sicurezza','eccellenza','cura','formazione','educare'] },
    { titolo: 'Staff educativo e organigramma', pagina: 'il-convitto.html', ancora: '#staff', cat: 'Il Convitto', keywords: ['staff','rettore','coordinatore','educatore','personale','direzione','organigramma','docenti'] },
    { titolo: 'Cronologia storica', pagina: 'il-convitto.html', ancora: '#cronologia', cat: 'Il Convitto', keywords: ['cronologia','storia','timeline','anni 70','pnrr','modernizzazione','espansione'] },
    { titolo: 'Ristorazione e pasti', pagina: 'servizi.html', ancora: '#ristorazione', cat: 'Servizi', keywords: ['ristorazione','mensa','pasti','colazione','pranzo','cena','merenda','menu','menù','cucina','mangiare','vitto','allergie','intolleranze','dieta','celiaco','celiachia'] },
    { titolo: 'Alloggi e camere', pagina: 'servizi.html', ancora: '#alloggi', cat: 'Servizi', keywords: ['camera','camere','stanza','stanze','alloggio','alloggi','singola','doppia','triple','persone','bagno','letto','dormitorio','wifi','wi-fi','armadietto','biancheria','climatizzazione'] },
    { titolo: 'Studio guidato', pagina: 'servizi.html', ancora: '#studio', cat: 'Servizi', keywords: ['studio','tutoraggio','compiti','studio pomeridiano','15.30'] },
    { titolo: 'Sport, palestra e benessere', pagina: 'servizi.html', ancora: '#sport', cat: 'Servizi', keywords: ['palestra','sport','calcio','basket','yoga','pilates','tornei','campo','ping pong','calciobalilla','attività','fisico','benessere','pnrr'] },
    { titolo: 'Tecnologia e connettività', pagina: 'servizi.html', ancora: '#tecnologia', cat: 'Servizi', keywords: ['wifi','wi-fi','internet','tecnologia','laboratorio','computer','cellulare','smartphone','telefonino','tablet','digitale','pnsd','multimediale','software','alberghiero','pms','lim'] },
    { titolo: 'Salute e assistenza sanitaria', pagina: 'servizi.html', ancora: '#salute', cat: 'Servizi', keywords: ['infermeria','salute','medico','psicologico','emergenza','118','ospedale','farmaci','sanitaria','assistenza','asl'] },
    { titolo: 'Orari dei servizi', pagina: 'servizi.html', ancora: '#orari', cat: 'Servizi', keywords: ['orari','orario','apertura','chiusura','quando','ore','mattina','pomeriggio','sera'] },
    { titolo: 'Come iscriversi al Convitto', pagina: 'ammissione.html', ancora: '#procedura', cat: 'Ammissione', keywords: ['iscriversi','iscrizione','iscrivo','ammissione','domanda','come','procedura','miur','portale','modulo','candidatura','entrare'] },
    { titolo: 'Tariffe e rette 2026/27', pagina: 'ammissione.html', ancora: '#tariffe', cat: 'Ammissione', keywords: ['tariffa','retta','rette','costo','costa','prezzo','quanto','pagare','pagamento','pagamenti','isee','riduzione','agevolazione','sconto','sconti','reddito','contributo','pagopa','rata','rate','scadenze','mensile','euro'] },
    { titolo: 'Moduli per l\'iscrizione', pagina: 'ammissione.html', ancora: '#moduli', cat: 'Ammissione', keywords: ['modulo','moduli','scaricare','download','pdf','documenti','documento','stampare','compilare','domanda','allegati'] },
    { titolo: 'Domande frequenti — FAQ', pagina: 'ammissione.html', ancora: '#faq', cat: 'Ammissione', keywords: ['faq','domande','frequenti','dubbi','risposta','chiarimenti','uscita','malattia','rimborso','ritiro','camera','compagno','valigia','corredo','portare','bagaglio','colloquio','selezione','esame','ambientamento','nostalgia'] },
    { titolo: 'Scadenze e calendario iscrizioni', pagina: 'ammissione.html', ancora: '#procedura', cat: 'Ammissione', keywords: ['scadenza','calendario','quando','data','settembre','ottobre','novembre','gennaio','marzo','maggio','giugno','termine'] },
    { titolo: 'Regolamento del Convitto', pagina: 'trasparenza.html', ancora: '#disposizioni', cat: 'Trasparenza', keywords: ['regolamento','regole','norme','disciplina','comportamento','patto','convivenza','sanzioni','punito','provvedimento'] },
    { titolo: 'P.T.O.F. — Piano Triennale Offerta Formativa', pagina: 'trasparenza.html', ancora: '#disposizioni', cat: 'Trasparenza', keywords: ['ptof','piano','triennale','offerta','formativa','progetto','educativo','programma'] },
    { titolo: 'Dichiarazione di accessibilità AGID', pagina: 'trasparenza.html', ancora: '#accessibilita', cat: 'Trasparenza', keywords: ['accessibilità','agid','wcag','disabilità','legge stanca','dichiarazione','conformità'] },
    { titolo: 'Privacy e trattamento dati GDPR', pagina: 'trasparenza.html', ancora: '#privacy', cat: 'Trasparenza', keywords: ['privacy','gdpr','dati','personali','trattamento','titolare','cookie','consenso','reg ue'] },
    { titolo: 'Tutte le notizie e comunicati', pagina: 'notizie.html', ancora: '', cat: 'Notizie', keywords: ['notizie','news','comunicato','aggiornamento','avviso','avvisi','circolare','delibera','comunicazioni'] },
    { titolo: 'Trionfo al Concorso Nazionale di Cucina', pagina: 'notizie.html', ancora: '', cat: 'Notizie', keywords: ['concorso','cucina','regionale','nazionale','junior','fipe','primo posto','gara','competizione','cuoco','chef'] },
    { titolo: 'Open Day — Porte aperte alle famiglie', pagina: 'notizie.html', ancora: '', cat: 'Notizie', keywords: ['open day','porte aperte','visita','famiglia','famiglie','presentazione','tour','scoprire'] },
    { titolo: 'Inaugurazione nuova palestra PNRR', pagina: 'notizie.html', ancora: '', cat: 'Notizie', keywords: ['palestra','inaugurazione','pnrr','fondi','nuovo','inaugurata','sport','apertura'] },
    { titolo: 'Prossimi eventi e agenda', pagina: 'notizie.html', ancora: '#eventi', cat: 'Notizie', keywords: ['eventi','agenda','calendario','prossimo','quando','programma','cerimonia','diplomi','cena','gala'] },
    { titolo: 'Telefono, email e PEC', pagina: 'contatti.html', ancora: '', cat: 'Contatti', keywords: ['telefono','email','pec','contatto','contattare','chiamare','scrivere','recapito','numero'] },
    { titolo: 'Orari dello sportello del Convitto (Educatori)', pagina: 'contatti.html', ancora: '#orari', cat: 'Contatti', keywords: ['sportello','orario','apertura','educatori','colloquio','quando','ore','mattina','pomeriggio'] },
    { titolo: 'Orario di ricevimento della Segreteria dell\'Istituto', pagina: 'contatti.html', ancora: '#segreteria', cat: 'Contatti', keywords: ['segreteria','ricevimento','orario','orari','uffici','ufficio','didattico','personale','protocollo','contabilità','certificati','iscrizioni','pubblico','sede centrale','via dei salici','0746 201113'] },
    { titolo: 'Dove siamo — Indirizzo e mappa', pagina: 'contatti.html', ancora: '#dove-siamo', cat: 'Contatti', keywords: ['indirizzo','dove','mappa','come arrivare','rieti','sede','posizione','via','strada','percorso','gps','trova','trovare','trovarci','ubicazione','situato','convitto'] },
    { titolo: 'Scrivi un messaggio al Convitto', pagina: 'contatti.html', ancora: '#contact-form', cat: 'Contatti', keywords: ['messaggio','scrivere','modulo','form','contatto','richiedere','informazioni','domanda','quesito'] },
    { titolo: 'Il Laboratorio Musicale', pagina: 'laboratorio-musicale.html', ancora: '', cat: 'Comunità', keywords: ['musica','laboratorio','chitarra','voce','canto','concerto','ensemble','strumenti'] },
    { titolo: 'Biblioteca e Lettura', pagina: 'biblioteca.html', ancora: '', cat: 'Il Convitto', keywords: ['biblioteca','lettura','libri','prestito','progetto lettura','autori','poesia','caviardage','debate','paroniana','teatro','miró','miro','salieri','camilleri','oltre le pagine'] },
    { titolo: 'Il Vinile del Convitto', pagina: 'vinile.html', ancora: '', cat: 'Comunità', keywords: ['vinile','disco','musica','ascolta','esibizioni','registrazioni'] },
    { titolo: 'Verde Lab', pagina: 'verde-lab.html', ancora: '', cat: 'Il Convitto', keywords: ['verde lab','verde','piante','pianta','vasi','giardino','sostenibilità','sostenibilita','ambiente','riciclo','riciclare','rifiuti','differenziata','riuso','cura delle piante','sansevieria','pothos','ficus','kalanchoe','spatifillo','zamioculcas','violetta africana','laboratorio verde'] },
    { titolo: 'Rieti in libera uscita', pagina: 'rieti-libera-uscita.html', ancora: '', cat: 'Il Convitto', keywords: ['libera uscita','uscita','porta romana','centro','rieti','dove andare','nuovi arrivati','biblioteca','farmacia','mappa','tempo libero'] },
    { titolo: 'La Valle Santa a tavola', pagina: 'valle-santa.html', ancora: '', cat: 'Comunità', keywords: ['san francesco','francesco','valle santa','greccio','presepe','fonte colombo','la foresta','poggio bustone','santuari','800 anni','ricette','mostaccioli'] },
    { titolo: 'La Solidarietà — il brano', pagina: 'solidarieta.html', ancora: '', cat: 'Comunità', keywords: ['solidarietà','brano','canzone','musica','2019'] },
    { titolo: 'Quando Rieti abbracciò Amatrice', pagina: 'abbraccio-amatrice.html', ancora: '', cat: 'Comunità', keywords: ['amatrice','terremoto','stelle tornano a scuola','chef','solidarietà','2016','bottura','cracco'] },
    { titolo: 'Un riconoscimento che ci onora', pagina: 'riconoscimento-frassinetti.html', ancora: '', cat: 'Comunità', keywords: ['frassinetti','sottosegretario','ministero','istruzione','visita','podcast','2026'] },
    { titolo: 'Voci dal Convitto', pagina: 'voci-dal-convitto.html', ancora: '', cat: 'Comunità', keywords: ['voci','testimonianze','audio','domande','convittori','convittrici','podcast','racconti','in costruzione'] },
    { titolo: 'Voci del Personale', pagina: 'voci-del-personale.html', ancora: '', cat: 'Organizzazione', keywords: ['voci','personale','staff','educatori','custodi','cuochi','infermiere','accudienti','testimonianze','audio','interviste','in costruzione'] },
    { titolo: 'Il Costaggini nel Mondo', pagina: 'mondo.html', ancora: '', cat: 'Comunità', keywords: ['mondo','alumni','ex convittori','mappa','estero'] },
    { titolo: 'Da dove vengono i convittori', pagina: 'provenienza.html', ancora: '', cat: 'Comunità', keywords: ['provenienza','province','regioni','da dove vengono','mappa','statistiche'] },
    { titolo: 'Bullismo e Cyberbullismo', pagina: 'bullismo.html', ancora: '', cat: 'Sicurezza', keywords: ['bullismo','cyberbullismo','molestie','prepotenza','prepotenze','sicurezza','segnalare','protezione dal bullismo','studenti'] },
    { titolo: 'Da Roma al Convitto', pagina: 'da-roma.html', ancora: '', cat: 'Ammissione', keywords: ['roma','da roma','provincia di roma','fuori sede','pendolari','venerdì','fine settimana','viaggio','distanza','lontano'] },
    { titolo: 'Come arrivare al Convitto', pagina: 'come-arrivare.html', ancora: '', cat: 'Contatti', keywords: ['come arrivare','indicazioni','autobus','cotral','treno','auto','salaria','roma','biglietti','orari','trasporti','viaggio','raggiungere'] },
    { titolo: 'Alumni — le storie', pagina: 'alumni.html', ancora: '', cat: 'Comunità', keywords: ['alumni','ex convittori','storie','testimonianze','ricordi','passato','frequentato'] },
    { titolo: "L'Anno al Convitto", pagina: 'anno.html', ancora: '', cat: 'Il Convitto', keywords: ['anno','scolastico','calendario','eventi','vissuto'] },
    { titolo: 'Calendario Eventi', pagina: 'calendario.html', ancora: '', cat: 'Notizie', keywords: ['calendario','eventi','open day','feste','uscite','concerti','appuntamenti'] },
    { titolo: 'La Nostra Comunità', pagina: 'comunita.html', ancora: '', cat: 'Comunità', keywords: ['comunità','alumni','muro dei ricordi','lab musicale','vinile','solidarietà'] },
    { titolo: 'Cookie Policy', pagina: 'cookie-policy.html', ancora: '', cat: 'Trasparenza', keywords: ['cookie','policy','privacy','profilazione'] },
    { titolo: 'Domanda di Ammissione', pagina: 'domanda-ammissione.html', ancora: '', cat: 'Ammissione', keywords: ['domanda','ammissione','iscrizione','modulo','iscrizione online','segreteria','compilare'] },
    { titolo: 'Gli Educatori', pagina: 'educatori.html', ancora: '', cat: 'Il Convitto', keywords: ['educatori','chi si occupa','staff','ccnl','competenze','personale','notte','notturna','sorveglianza','24 ore su 24','turno di notte'] },
    { titolo: 'Il Convitto fa per me?', pagina: 'fa-per-me.html', ancora: '', cat: 'Orientamento', keywords: ['fa per me','quiz','scelta','giusta','vita convittuale','decidere'] },
    { titolo: 'Per i Genitori', pagina: 'genitori.html', ancora: '', cat: 'Famiglie', keywords: ['genitori','famiglie','famiglia','vicini','informazioni','dsa','bes','dislessia','disturbi di apprendimento','bisogni educativi speciali'] },
    { titolo: 'Il Laboratorio Teatrale', pagina: 'genitori.html', ancora: '', cat: 'Comunità', keywords: ['teatro','teatrale','laboratorio teatrale','recitazione','spettacolo','spettacoli','palco','recitare','attori','commedia'] },
    { titolo: 'Una giornata al Convitto', pagina: 'giornata-tipo.html', ancora: '', cat: 'Il Convitto', keywords: ['giornata','tipo','sveglia','studio','sport','cena','quotidiana','routine'] },
    { titolo: 'Domande frequenti', pagina: 'in-2-minuti.html', ancora: '', cat: 'Orientamento', keywords: ['2 minuti','in 2 minuti','veloce','faq','domande frequenti','domande','risposte','riassunto'] },
    { titolo: 'Menu della Settimana', pagina: 'menu-settimana.html', ancora: '', cat: 'Novità', keywords: ['menu','mensa','cibo','pasti','primo','secondo','contorno','settimana','cucina'] },
    { titolo: 'Lettera a un Futuro Convittore', pagina: 'lettera.html', ancora: '', cat: 'Comunità', keywords: ['lettera','futuro','convittore','testimonianza','consigli'] },
    { titolo: 'Open Day e visite', pagina: 'openday.html', ancora: '', cat: 'Orientamento', keywords: ['open day','open day digitale','date','tour','spazi','prenotazione','visita','visita guidata'] },
    { titolo: 'Organizzazione del Convitto', pagina: 'organizzazione.html', ancora: '', cat: 'Trasparenza', keywords: ['organizzazione','organigramma','personale','patto educativo','corresponsabilità'] },
    { titolo: 'Chi è il Dirigente Scolastico', pagina: 'organizzazione.html', ancora: '#organigramma-titolo', cat: 'Organizzazione', keywords: ['dirigente','dirigente scolastico','preside','chi dirige il convitto','chi è il dirigente','chi è il preside','chi comanda','responsabile legale','cioci','maddalena cioci','avvocato','reggenza','in reggenza'] },
    { titolo: 'Percorso per futuri convittori', pagina: 'orientamento.html', ancora: '', cat: 'Orientamento', keywords: ['orientamento','percorso','futuri convittori','tour virtuale','fa per me','test','quiz'] },
    { titolo: 'Elenco del Personale', pagina: 'personale.html', ancora: '', cat: 'Il Convitto', keywords: ['personale','elenco','educativo','amministrativo','staff'] },
    { titolo: 'Informative e moduli privacy', pagina: 'privacy-moduli.html', ancora: '', cat: 'Trasparenza', keywords: ['informative','moduli privacy','consenso','revoca','immagini','mappa','muro dei ricordi','semiconvitto','area famiglie','voci','aula','liberatoria','foto','video'] },
    { titolo: 'Informativa Privacy', pagina: 'privacy.html', ancora: '', cat: 'Trasparenza', keywords: ['privacy','informativa','dati personali','gdpr','reg ue 2016/679'] },
    { titolo: 'Il PTOF spiegato', pagina: 'ptof-guida.html', ancora: '', cat: 'Trasparenza', keywords: ['ptof','piano triennale','offerta formativa','spiegato','sezioni tematiche'] },
    { titolo: 'Leggi il Regolamento — guida', pagina: 'regolamento-guida.html', ancora: '', cat: 'Trasparenza', keywords: ['regolamento','guida','articoli','leggere','chiaro','diretto','uscite','uscire','permesso','weekend','fine settimana'] },
    { titolo: 'Regolamento di Convitto — versione interattiva', pagina: 'regolamento.html', ancora: '', cat: 'Trasparenza', keywords: ['regolamento','convitto','norme','regole','versione','aggiornata'] },
    { titolo: 'Il Muro dei Ricordi', pagina: 'ricordi.html', ancora: '', cat: 'Comunità', keywords: ['muro','ricordi','ex convittori','emozione','frase','momento'] },
    { titolo: 'Scopri il tuo Talento', pagina: 'scopri-talento.html', ancora: '', cat: 'Orientamento', keywords: ['scopri','talento','giochi','quiz','simulatori','futuri studenti'] },
    { titolo: 'Semiconvitto', pagina: 'semiconvitto.html', ancora: '', cat: 'Servizi', keywords: ['semiconvitto','richiesta','partecipazione','studio guidato','pranzo','pomeridiane'] },
    { titolo: 'Premio al Merito "Educatore Francesco Monaco" — Bando', pagina: 'premio-merito.html', ancora: '', cat: 'Servizi', keywords: ['premio','premio al merito','premio merito','merito','meritevoli','meritevole','bando','bando merito','bando premio','regolamento premio','francesco monaco','educatore francesco monaco','riconoscimenti','premiazione','premi','classifica','riduzione retta','sconto retta','albo d\'oro','encomio','buono libri','premio progresso','migliori convittori'] },
    { titolo: 'Una Settimana in Numeri', pagina: 'settimana-in-numeri.html', ancora: '', cat: 'Il Convitto', keywords: ['settimana','numeri','pasti','statistiche','dati'] },
    { titolo: 'Tour Virtuale 360°', pagina: 'tour-virtuale.html', ancora: '', cat: 'Orientamento', keywords: ['tour','virtuale','360','esplora','ambienti','prima di arrivare'] },
    { titolo: 'Mappa del Sito', pagina: 'mappa-sito.html', ancora: '', cat: 'Trasparenza', keywords: ['mappa del sito','mappa sito','tutte le pagine','indice delle pagine','trova quello che cerchi','elenco pagine','navigazione'] },
    { titolo: 'Festa di Natale 2024', pagina: 'natale2024.html', ancora: '', cat: 'Comunità', keywords: ['natale','natale 2024','festa di natale','cena di gala','tombola','musica dal vivo','dicembre 2024','galleria fotografica'] },
    { titolo: 'Iscriviti come Alumno', pagina: 'iscriviti-alumni.html', ancora: '', cat: 'Comunità', keywords: ['iscriviti alumni','registrati alumni','sei passato dal convitto','aggiungi la tua scheda','pin sulla mappa','registrazione ex convittori'] },
    { titolo: 'Accoglienza & Modulistica', pagina: 'accoglienza.html', ancora: '', cat: 'Ammissione', keywords: ['accoglienza','modulistica','scheda','schede','convittori','convittrici','11 settembre','moduli','documenti da consegnare','arrivo','allergie','intolleranze','certificato','certificato di frequenza','attestato'] },
    { titolo: 'Autorizzazioni del genitore/tutore', pagina: 'autorizzazioni.html', ancora: '', cat: 'Ammissione', keywords: ['autorizzazioni','autorizzazione','uscite','uscita','libera uscita','pista ciclopedonale','entrata autonoma','uscita autonoma','uscite autonome','riprese immagini','attività sportive','attività culturali'] },
    { titolo: 'Patto di Corresponsabilità', pagina: 'patto-di-corresponsabilita.html', ancora: '', cat: 'Ammissione', keywords: ['patto','corresponsabilità','impegni','famiglia','convitto','regole di convivenza'] },
    { titolo: 'Scheda Informativa del Convittore/trice', pagina: 'scheda-informativa-convittore.html', ancora: '', cat: 'Ammissione', keywords: ['scheda informativa','convittore','convittrice','anagrafica','dati alunno','genitori','provenienza scolastica','sostegno','invio online'] },
    { titolo: 'Scheda Informativa Sanitaria', pagina: 'scheda-informativa-sanitaria.html', ancora: '', cat: 'Ammissione', keywords: ['scheda sanitaria','medico curante','allergie','farmaci','intolleranze','patologie'] },
    { titolo: 'Richiesta di Rientro Domenicale', pagina: 'richiesta-rientro-domenicale.html', ancora: '', cat: 'Ammissione', keywords: ['rientro domenicale','domenica sera','rientro','lunedì mattina'] },
    { titolo: 'Quiz: Sei pronto per l\'Accoglienza?', pagina: 'quiz-accoglienza.html', ancora: '', cat: 'Orientamento', keywords: ['quiz accoglienza','gioco di ruolo','ospite esigente','scenari alberghiero','sala accoglienza'] },
    { titolo: 'Quiz: Sai già cucinare?', pagina: 'quiz-competenze.html', ancora: '', cat: 'Orientamento', keywords: ['quiz competenze','sai gia cucinare','livello di partenza','percorso di studio cucina'] },
    { titolo: 'Cruciverba del Costaggini', pagina: 'quiz-cruciverba.html', ancora: '', cat: 'Orientamento', keywords: ['cruciverba','parole crociate','vocabolario enogastronomico','gioco enigmistico'] },
    { titolo: 'Quiz: Scegli il tuo percorso', pagina: 'quiz-percorso.html', ancora: '', cat: 'Orientamento', keywords: ['scegli il tuo percorso','simulatore percorso','indirizzi di studio','orientarsi indirizzo'] },
    { titolo: 'Quiz: Riconosci il Piatto', pagina: 'quiz-piatti.html', ancora: '', cat: 'Orientamento', keywords: ['riconosci il piatto','gioco piatti','cucina italiana classica','indovina il piatto'] },
    { titolo: 'Quiz: La tua Settimana Tipo', pagina: 'quiz-settimana.html', ancora: '', cat: 'Orientamento', keywords: ['la tua settimana tipo','costruisci la settimana','settimana ideale','simulatore vita convittuale'] }
  ];

  function escReg(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function escHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function highlight(text, query) {
    if (!query) return text;
    return text.replace(new RegExp('(' + escReg(query) + ')', 'gi'), '<mark>$1</mark>');
  }
  function badgeColor(cat) {
    if (cat === 'Servizi') return 'oro';
    if (cat === 'Ammissione') return 'verde';
    return '';
  }
  function pageLabel(p) {
    return p.replace('.html', '').replace(/-/g, ' ').replace(/^\w/, function (c) { return c.toUpperCase(); }).replace('Index', 'Home');
  }
  var STOPWORDS = {
    'il':1,'lo':1,'la':1,'i':1,'gli':1,'le':1,'un':1,'uno':1,'una':1,
    'di':1,'da':1,'in':1,'con':1,'su':1,'per':1,'tra':1,'fra':1,'a':1,
    'e':1,'ed':1,'o':1,'ma':1,'se':1,'che':1,'chi':1,'cosa':1,'cos':1,
    'come':1,'quando':1,'quale':1,'quali':1,'quanto':1,'quanti':1,
    'quanta':1,'quante':1,'sono':1,'sia':1,
    'mi':1,'ti':1,'si':1,'ci':1,'vi':1,'non':1,'ha':1,'ho':1,'hai':1,'hanno':1,
    'del':1,'dello':1,'della':1,'dei':1,'degli':1,'delle':1,
    'al':1,'allo':1,'alla':1,'ai':1,'agli':1,'alle':1,
    'nel':1,'nello':1,'nella':1,'negli':1,'nelle':1,
    'dal':1,'dallo':1,'dalla':1,'dagli':1,'dalle':1,
    'sul':1,'sullo':1,'sulla':1,'sugli':1,'sulle':1,'col':1,'coi':1,
    'va':1,'fa':1,'fai':1,'faccio':1,'posso':1,'puoi':1,'puo':1,
    'vorrei':1,'voglio':1,'devo':1,'deve':1,'dove':1,'convitto':1
  };
  function tokenize(query) {
    var tutti = query
      .toLowerCase()
      .replace(/[''"".,;:!?()]/g, ' ')
      .split(/\s+/)
      .filter(function (t) { return t.length > 1; });
    var utili = tutti.filter(function (t) { return !STOPWORDS[t]; });
    return utili.length ? utili : tutti;
  }
  var PAGINE_INDEX = null;      // null = non ancora caricato, [] = caricato ma vuoto/fallito
  var caricamentoPagineIndex = null;
  function caricaPagineIndex() {
    if (caricamentoPagineIndex) return caricamentoPagineIndex;
    caricamentoPagineIndex = fetch('kb-index.json')
      .then(function (r) { return r.ok ? r.json() : { pagine: [] }; })
      .then(function (d) {
        PAGINE_INDEX = Array.isArray(d.pagine) ? d.pagine : [];
        rirenderizzaSeAttivo();
      })
      .catch(function () { PAGINE_INDEX = []; });
    return caricamentoPagineIndex;
  }
  function rirenderizzaSeAttivo() {
    if (typeof gInput !== 'undefined' && gInput && gInput.value.trim().length >= 2) {
      gResults.innerHTML = renderHTML(gInput.value);
      syncListboxRole(gResults);
    }
    if (typeof homeInput !== 'undefined' && homeInput && homeInput.value.trim().length >= 2) {
      homeResults.innerHTML = renderHTML(homeInput.value);
      syncListboxRole(homeResults);
    }
  }

  function punteggioToken(hay, tokenText, regexParziale) {
    if (!regexParziale.test(hay)) return 0;
    var regexIntera = new RegExp('\\b' + escReg(tokenText) + '\\b');
    return regexIntera.test(hay) ? 2 : 1;
  }
  function cerca(query) {
    var tokens = tokenize(query);
    if (!tokens.length) return [];
    var regexes = tokens.map(function (t) { return new RegExp('\\b' + escReg(t)); });
    var scored = [];
    var pagineTrovate = {};
    for (var i = 0; i < INDICE.length; i++) {
      var item = INDICE[i];
      var hay = (item.titolo + ' ' + item.cat + ' ' + item.keywords.join(' ')).toLowerCase();
      var score = 0;
      for (var j = 0; j < regexes.length; j++) {
        score += punteggioToken(hay, tokens[j], regexes[j]);
      }
      if (score > 0) {
        scored.push({ item: item, score: score });
        pagineTrovate[item.pagina] = true;
      }
    }
    scored.sort(function (a, b) { return b.score - a.score; });
    var risultati = scored.map(function (s) { return s.item; });

    if (PAGINE_INDEX && PAGINE_INDEX.length) {
      var fallback = [];
      for (var k = 0; k < PAGINE_INDEX.length; k++) {
        var pag = PAGINE_INDEX[k];
        if (pagineTrovate[pag.url]) continue;
        var scoreP = 0;
        for (var m = 0; m < regexes.length; m++) {
          scoreP += punteggioToken(pag.testo, tokens[m], regexes[m]);
        }
        if (scoreP > 0) fallback.push({ pag: pag, score: scoreP });
      }
      fallback.sort(function (a, b) { return b.score - a.score; });
      for (var n = 0; n < fallback.length; n++) {
        var p = fallback[n].pag;
        risultati.push({ titolo: p.titolo, pagina: p.url, ancora: '', cat: 'Sito', keywords: [] });
      }
    }
    return risultati;
  }
  function renderHTML(query) {
    var q = query.trim().toLowerCase();
    if (q.length < 2) return '';
    var trovati = cerca(q);
    if (trovati.length === 0) {
      return '<div class="sr-header">Risultati per "' + escHtml(q) + '"</div>' +
        '<div class="sr-empty">Nessun risultato trovato. Prova con parole diverse.</div>' +
        '<div class="sr-footer">Hai bisogno di aiuto? <a href="contatti.html">Contattaci →</a></div>';
    }
    var items = trovati.slice(0, 8).map(function (item, i) {
      return '<a class="sr-item" href="' + item.pagina + item.ancora + '" role="option" id="sr-' + i + '" tabindex="-1">' +
        '<span class="sr-badge ' + badgeColor(item.cat) + '">' + item.cat + '</span>' +
        '<span><span class="sr-title">' + highlight(item.titolo, q) + '</span>' +
        '<span class="sr-page">' + pageLabel(item.pagina) + '</span></span></a>';
    }).join('');
    var extra = trovati.length > 8 ? '<div class="sr-footer">Trovati ' + trovati.length + ' risultati — <a href="notizie.html">Vedi tutte le notizie →</a></div>' : '';
    return '<div class="sr-header">' + trovati.length + ' risultat' + (trovati.length === 1 ? 'o' : 'i') + ' per "' + escHtml(q) + '"</div>' + items + extra;
  }

  function syncListboxRole(el) {
    if (el.querySelector('.sr-item')) el.setAttribute('role', 'listbox');
    else el.removeAttribute('role');
  }

  window.ConvittoSearch = { cerca: cerca, renderHTML: renderHTML, syncListboxRole: syncListboxRole };

  function announceCount(query, statusEl) {
    if (!statusEl) return;
    var q = query.trim().toLowerCase();
    if (q.length < 2) { statusEl.textContent = ''; return; }
    var n = cerca(q).length;
    statusEl.textContent = n === 0
      ? 'Nessun risultato trovato per "' + q + '"'
      : n + ' risultat' + (n === 1 ? 'o' : 'i') + ' trovat' + (n === 1 ? 'o' : 'i') + ' per "' + q + '"';
  }

  /* ── Pannello a comparsa, raggiungibile da ogni pagina ── */
  var modal = document.createElement('div');
  modal.id = 'gsearch-modal';
  modal.innerHTML =
    '<div class="gsearch-backdrop"></div>' +
    '<div class="gsearch-box" role="dialog" aria-modal="true" aria-label="Cerca nel sito">' +
      '<div class="gsearch-input-wrap">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>' +
        '<input type="search" id="gsearch-input" placeholder="Cerca nel sito…" aria-label="Cerca nel sito del Convitto Costaggini" autocomplete="off" autocorrect="off" spellcheck="false"/>' +
        '<button id="gsearch-close" type="button" aria-label="Chiudi ricerca">✕</button>' +
      '</div>' +
      '<div id="gsearch-results" aria-label="Risultati della ricerca"></div>' +
      '<div id="gsearch-status" class="sr-only" aria-live="polite" role="status"></div>' +
      '<div id="gsearch-hint">Premi <kbd>Esc</kbd> per chiudere</div>' +
    '</div>';
  document.body.appendChild(modal);

  var gInput = document.getElementById('gsearch-input');
  var gResults = document.getElementById('gsearch-results');
  var gClose = document.getElementById('gsearch-close');
  var gBackdrop = modal.querySelector('.gsearch-backdrop');
  var lastFocus = null;

  function openSearch() {
    lastFocus = document.activeElement;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    gInput.value = '';
    gResults.innerHTML = '';
    syncListboxRole(gResults);
    setTimeout(function () { gInput.focus(); }, 30);
    caricaPagineIndex();
  }
  function closeSearch() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }
  var gStatus = document.getElementById('gsearch-status');
  gInput.addEventListener('input', function () {
    gResults.innerHTML = renderHTML(gInput.value);
    syncListboxRole(gResults);
    announceCount(gInput.value, gStatus);
  });
  gClose.addEventListener('click', closeSearch);
  gBackdrop.addEventListener('click', closeSearch);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeSearch();
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); modal.classList.contains('open') ? closeSearch() : openSearch(); }
  });

  /* ── Icona 🔍 in header, sempre visibile (mobile + desktop) ── */
  var hdrIn = document.querySelector('.hdr-in');
  var dnav = document.getElementById('dnav');
  if (hdrIn && dnav) {
    var trigger = document.createElement('button');
    trigger.id = 'gsearch-trigger';
    trigger.type = 'button';
    trigger.setAttribute('aria-label', 'Cerca nel sito');
    trigger.setAttribute('data-tip', 'Cerca');
    trigger.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>';
    trigger.addEventListener('click', openSearch);
    hdrIn.insertBefore(trigger, dnav);
  }

  var homeInput = document.getElementById('search-input');
  var homeResults = document.getElementById('search-results');
  var homeBtn = document.getElementById('search-btn');
  var homeStatus = document.getElementById('search-status');
  if (homeInput && homeResults) {
    var lastQuery = '';
    var focusIdx = -1;
    function cercaHome(query) {
      var q = query.trim().toLowerCase();
      if (q === lastQuery) return;
      lastQuery = q;
      focusIdx = -1;
      if (q.length < 2) {
        homeResults.innerHTML = '';
        homeResults.classList.remove('open');
        homeInput.setAttribute('aria-expanded', 'false');
        syncListboxRole(homeResults);
        if (homeStatus) homeStatus.textContent = '';
        return;
      }
      homeResults.innerHTML = renderHTML(q);
      homeResults.classList.add('open');
      homeInput.setAttribute('aria-expanded', 'true');
      syncListboxRole(homeResults);
      announceCount(q, homeStatus);
    }
    homeInput.addEventListener('keydown', function (e) {
      var items = homeResults.querySelectorAll('.sr-item');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        focusIdx = Math.min(focusIdx + 1, items.length - 1);
        items.forEach(function (el, i) { el.classList.toggle('focused', i === focusIdx); });
        if (items[focusIdx]) items[focusIdx].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        focusIdx = Math.max(focusIdx - 1, -1);
        items.forEach(function (el, i) { el.classList.toggle('focused', i === focusIdx); });
        if (focusIdx === -1) homeInput.focus(); else if (items[focusIdx]) items[focusIdx].focus();
      } else if (e.key === 'Escape') {
        homeResults.classList.remove('open');
        homeInput.setAttribute('aria-expanded', 'false');
        lastQuery = '';
      } else if (e.key === 'Enter' && focusIdx === -1 && homeResults.classList.contains('open')) {
        var first = homeResults.querySelector('.sr-item');
        if (first) first.click();
      }
    });
    homeInput.addEventListener('input', function () { cercaHome(homeInput.value); });
    homeInput.addEventListener('focus', function () { caricaPagineIndex(); }, { once: true });
    if (homeBtn) homeBtn.addEventListener('click', function () { cercaHome(homeInput.value); if (homeInput.value.trim()) homeInput.focus(); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('#ricerca')) {
        homeResults.classList.remove('open');
        lastQuery = '';
      }
    });
  }
})();

(function () {
  var heroBox = document.querySelector('.page-hero');
  if (!heroBox) return; // pagina senza hero, nessun overhead

  var MAP = {
    accoglienza: 'accoglienza',
    contatti: 'contatti',
    notizie: 'notizie',
    calendario: 'calendario',
    'menu-settimana': 'notizie',
    'il-convitto': 'il-convitto',
    'premio-merito': 'premio',
    'trofei-e-classifiche': 'premio',
    servizi: 'servizi',
    semiconvitto: 'semiconvitto',
    ammissione: 'orientamento',
    'domanda-ammissione': 'orientamento',
    orientamento: 'orientamento',
    'scopri-talento': 'orientamento',
    'fa-per-me': 'orientamento',
    'tour-virtuale': 'orientamento',
    'come-arrivare': 'orientamento',
    'da-roma': 'orientamento',
    'in-2-minuti': 'fulmine',
    regolamento: 'regolamenti',
    'regolamento-guida': 'regolamenti',
    trasparenza: 'regolamenti',
    organizzazione: 'regolamenti',
    'ptof-guida': 'regolamenti',
    privacy: 'regolamenti',
    'cookie-policy': 'regolamenti',
    'mappa-sito': 'regolamenti',
    genitori: 'genitori',
    comunita: 'comunita',
    'iscriviti-alumni': 'comunita',
    mondo: 'comunita',
    provenienza: 'comunita',
    'abbraccio-amatrice': 'comunita',
    'valle-santa': 'tau',
    'rieti-libera-uscita': 'bussola',
    personale: 'il-convitto',
    anno: 'anno',
    'riconoscimento-frassinetti': 'notizie',
    'voci-dal-convitto': 'microfono',
    'voci-del-personale': 'microfono',
    lettera: 'lettera',
    'settimana-in-numeri': 'grafico',
    bullismo: 'scudo',
    autorizzazioni: 'autorizzazioni',
    'patto-di-corresponsabilita': 'patto-di-corresponsabilita',
    'richiesta-rientro-domenicale': 'richiesta-rientro-domenicale',
    'scheda-informativa-convittore': 'scheda-informativa-convittore',
    'scheda-informativa-sanitaria': 'scheda-informativa-sanitaria'
  };

  var HUBS = {
    notizie: 'notizie',
    'il-convitto': 'il-convitto',
     premio: 'premio-merito',
    orientamento: 'orientamento',
    regolamenti: 'regolamento',
    comunita: 'comunita',
    microfono: 'voci-dal-convitto'
  };

  var page = document.body.dataset.page;
  var icon = MAP[page] || 'scudo'; // fallback: scudo generico
  var hubPage = HUBS[icon];
  var isSatellite = hubPage && page !== hubPage;
  var iconFile = isSatellite ? (icon + '-satellite') : icon;
  heroBox.style.setProperty('--hero-icon', "url('img/icone/" + iconFile + ".svg')");
  heroBox.style.setProperty('--hero-icon-opacity', isSatellite ? '.7' : '1');
  heroBox.style.setProperty('--hero-icon-scale', isSatellite ? '.82' : '1');
})();

/* ── Testi leggibili sul telefono (14/11/2026) ──────────────────────────────
   Sotto i 768px nessun testo dei contenuti resta più piccolo di:
   12,5px i testi normali, 11px le etichette in maiuscolo, 12px le etichette
   dei moduli. Tocca solo ciò che è sotto la soglia, il resto non cambia.
   Esclusi menu e intestazione, e gli elementi con data-testo-piccolo o con
   misure fisse (badge dell'orario, conto alla rovescia). */
(function(){
  if (window.innerWidth >= 768) return;
  var ESCLUSI = 'header, nav, #jumpnav, .tl-time-badge, .cd-lbl, [data-testo-piccolo], [data-testo-piccolo] *';
  function correggi(){
    var el = document.querySelectorAll('main *');
    for (var i = 0; i < el.length; i++){
      var e = el[i], testo = '';
      for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3) testo += n.textContent;
      if (testo.trim().length < 2 || e.closest(ESCLUSI)) continue;
      var s = getComputedStyle(e), fs = parseFloat(s.fontSize);
      var modulo = e.tagName === 'LABEL' || e.tagName === 'LEGEND';
      var min = modulo ? 12 : (s.textTransform === 'uppercase' ? 11 : 12.5);
      if (fs < min) e.style.setProperty('font-size', min + 'px', 'important');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', correggi); else correggi();
  window.addEventListener('load', function(){ correggi(); setTimeout(correggi, 1500); });
})();
