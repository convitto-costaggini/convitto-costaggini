-- Biblioteca del Convitto: catalogo, copie, prestiti.
-- Modifica additiva: tabelle nuove, nessuna tabella esistente toccata.
--
-- Chi vede che cosa
--   * Il catalogo pubblico (catalogo-libri.html) legge SOLO la funzione biblioteca_catalogo():
--     titolo, autori, anno, editore, generi, collocazione e quante copie sono libere.
--     Nessun nome di chi ha un libro in prestito esce mai da qui.
--   * Le tabelle non hanno regole di lettura per anon/authenticated: tutto il resto passa dalla
--     funzione "biblioteca" (chiave di servizio), che accetta solo il personale con la sessione dell'Aula
--     e l'indirizzo presente in biblioteca_gestori.
--   * Dati dei lettori: solo nome, eventuale classe e tipo (convittore, personale). Dopo la restituzione
--     il nome resta per biblioteca_impostazioni.conserva_mesi mesi, poi la funzione lo cancella (resta il
--     prestito anonimo, utile per le statistiche).

create table if not exists public.biblioteca_gestori (
  email   text primary key,
  nome    text,
  attivo  boolean not null default true,
  creato  timestamptz not null default now()
);

create table if not exists public.biblioteca_libri (
  id           bigint generated always as identity primary key,
  isbn         text unique,
  titolo       text not null check (length(titolo) between 1 and 300),
  sottotitolo  text,
  autori       text[] not null default '{}',
  editore      text,
  anno         int check (anno is null or anno between 1400 and 2100),
  pagine       int check (pagine is null or pagine between 1 and 20000),
  lingua       text,
  generi       text[] not null default '{}',
  descrizione  text,
  collocazione text,
  copertina    text,
  note         text,
  creato       timestamptz not null default now(),
  aggiornato   timestamptz not null default now(),
  creato_da    text
);
create index if not exists biblioteca_libri_titolo on public.biblioteca_libri (lower(titolo));

create table if not exists public.biblioteca_copie (
  id          bigint generated always as identity primary key,
  libro_id    bigint not null references public.biblioteca_libri(id) on delete cascade,
  inventario  text not null unique,
  stato       text not null default 'attiva' check (stato in ('attiva','smarrita','ritirata')),
  note        text,
  creato      timestamptz not null default now()
);
create index if not exists biblioteca_copie_libro on public.biblioteca_copie (libro_id);

create table if not exists public.biblioteca_prestiti (
  id            bigint generated always as identity primary key,
  copia_id      bigint not null references public.biblioteca_copie(id) on delete cascade,
  lettore       text not null check (length(lettore) between 1 and 120),
  tipo          text not null default 'convittore' check (tipo in ('convittore','semiconvittore','personale','altro')),
  classe        text,
  prestato      date not null default current_date,
  scadenza      date not null,
  restituito    date,
  rinnovi       int not null default 0,
  note          text,
  registrato_da text,
  chiuso_da     text,
  creato        timestamptz not null default now(),
  check (scadenza >= prestato),
  check (restituito is null or restituito >= prestato)
);
-- una copia non puo' essere in due prestiti aperti
create unique index if not exists biblioteca_prestiti_aperto on public.biblioteca_prestiti (copia_id) where restituito is null;
create index if not exists biblioteca_prestiti_scadenza on public.biblioteca_prestiti (scadenza) where restituito is null;

create table if not exists public.biblioteca_impostazioni (
  id              int primary key default 1 check (id = 1),
  durata_giorni   int not null default 30 check (durata_giorni between 1 and 365),
  max_prestiti    int not null default 3  check (max_prestiti between 1 and 50),
  preavviso_giorni int not null default 3 check (preavviso_giorni between 0 and 60),
  conserva_mesi   int not null default 12 check (conserva_mesi between 1 and 120)
);
insert into public.biblioteca_impostazioni (id) values (1) on conflict (id) do nothing;

alter table public.biblioteca_gestori      enable row level security;
alter table public.biblioteca_libri        enable row level security;
alter table public.biblioteca_copie        enable row level security;
alter table public.biblioteca_prestiti     enable row level security;
alter table public.biblioteca_impostazioni enable row level security;
-- Nessuna policy: senza la chiave di servizio non si legge e non si scrive nulla.
-- L'amministratore (pannello, secondo passaggio) puo' leggere l'elenco dei gestori.
drop policy if exists biblioteca_gestori_admin_legge on public.biblioteca_gestori;
create policy biblioteca_gestori_admin_legge on public.biblioteca_gestori for select to authenticated using (public.is_admin());

-- Catalogo pubblico: solo i campi che si possono mostrare a tutti, piu' il conteggio delle copie libere.
create or replace function public.biblioteca_catalogo()
returns table (
  id bigint, isbn text, titolo text, sottotitolo text, autori text[], editore text, anno int, pagine int,
  lingua text, generi text[], descrizione text, collocazione text, copie int, disponibili int, aggiornato timestamptz
)
language sql stable security definer set search_path = public as $$
  select l.id, l.isbn, l.titolo, l.sottotitolo, l.autori, l.editore, l.anno, l.pagine, l.lingua, l.generi,
         l.descrizione, l.collocazione,
         count(c.id) filter (where c.stato = 'attiva')::int as copie,
         count(c.id) filter (where c.stato = 'attiva' and not exists (
           select 1 from public.biblioteca_prestiti p where p.copia_id = c.id and p.restituito is null))::int as disponibili,
         l.aggiornato
  from public.biblioteca_libri l
  left join public.biblioteca_copie c on c.libro_id = l.id
  group by l.id
  having count(c.id) filter (where c.stato = 'attiva') > 0
  order by lower(l.titolo);
$$;
revoke all on function public.biblioteca_catalogo() from public;
grant execute on function public.biblioteca_catalogo() to anon, authenticated;

-- Primo gestore (va eseguito a mano, con l'indirizzo giusto):
-- insert into public.biblioteca_gestori (email, nome) values ('nome.cognome@alberghierorieti.it', 'Nome Cognome') on conflict do nothing;
