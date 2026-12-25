/**
 * i18n.js — shared across ATRC internal-tools pages (field-workspace.html,
 * field.html, and any future ones).
 *
 * HOW IT WORKS
 * - Every translatable element gets data-i18n="key" in the HTML.
 * - On load, this script picks a language:
 *     1. If the person has manually switched before, use that
 *        (saved in localStorage under "atrc-lang").
 *     2. Otherwise, auto-detect from the phone/browser (navigator.language)
 *        — if it starts with "sr", default to Serbian, else English.
 * - It then walks every [data-i18n] element and swaps its text.
 * - A small EN/SR toggle (button with id="langToggle", added per-page)
 *   lets anyone override the auto-detected choice; the override is
 *   remembered for next time.
 *
 * WHAT STAYS ENGLISH ALWAYS, PER SERGEI: data values, tables, charts, and
 * tool proper names (Field Launcher, Zone Editor, GPS Locator, Passport
 * Registry, TIA Viewer) — those never get a data-i18n attribute at all,
 * so this script never touches them regardless of language.
 *
 * ADDING A THIRD LANGUAGE LATER: add a new column to TRANSLATIONS below
 * (e.g. "ru": "..."), add it to LANGS, and add a button for it wherever
 * the toggle lives. No other changes needed — every page sharing this
 * file picks it up automatically.
 */

const LANGS = ['en', 'sr'];

const TRANSLATIONS = {
  // ── nav ──
  'nav.problem':      { en: 'Problem',     sr: 'Problem' },
  'nav.methodology':  { en: 'Methodology', sr: 'Metodologija' },
  'nav.acap':         { en: 'ACAP',        sr: 'ACAP' },
  'nav.research':     { en: 'Research',    sr: 'Istraživanje' },
  'nav.atu':          { en: 'ATU',         sr: 'ATU' },
  'nav.roadmap':      { en: 'Roadmap',     sr: 'Plan razvoja' },
  'nav.contact':      { en: 'Contact',     sr: 'Kontakt' },
  'nav.explore':      { en: 'Explore',     sr: 'Istraži' },
  'nav.fieldWorkspace': { en: 'Field Workspace', sr: 'Terenski alati' },

  // ── mobile menu ──
  'mnav.home':        { en: 'Home', sr: 'Početna' },
  'mnav.explore':     { en: 'Explore — public data', sr: 'Istraži — javni podaci' },
  'mnav.fieldLauncher': { en: 'Field Launcher', sr: 'Field Launcher' },
  'mnav.zoneEditor':  { en: 'Zone Editor', sr: 'Zone Editor' },
  'mnav.gpsLocator':  { en: 'GPS Locator', sr: 'GPS Locator' },
  'mnav.registry':    { en: 'Passport Registry', sr: 'Passport Registry' },
  'mnav.tia':         { en: 'TIA Viewer', sr: 'TIA Viewer' },

  // ── hero ──
  'hero.eyebrow': { en: 'Architectura Temporis Research Centre · Internal tools', sr: 'Architectura Temporis Research Centre · Interni alati' },
  'hero.h1':      { en: 'Field Workspace', sr: 'Terenski alati' },
  'hero.p':       {
    en: 'Tools for measuring, mapping, and managing Chronity Zones in the field. Built for researchers collecting AT v5.0 data — GPS capture, zone drawing, live spectral mapping, and the full passport registry.',
    sr: 'Alati za merenje, mapiranje i upravljanje Hronitetnim zonama na terenu. Napravljeno za istraživače koji prikupljaju AT v5.0 podatke — GPS snimanje, crtanje zona, uživo spektralno mapiranje i kompletan registar pasoša.',
  },

  // ── section headers ──
  'sec.fieldTools': { en: 'Field Tools', sr: 'Terenski alati' },
  'sec.publicData': { en: 'Public Data', sr: 'Javni podaci' },

  // ── card: Field Launcher ──
  'card.fieldLauncher.status': { en: 'v2 · Live', sr: 'v2 · Aktivno' },
  'card.fieldLauncher.desc': {
    en: "Live GPS map for fieldwork. Highlights the Chronity Zone you're standing in, flags nearby dominants within ~10m, and tells you whether you're auditing an existing object or registering a new one.",
    sr: 'GPS mapa uživo za terenski rad. Ističe Hronitetnu zonu u kojoj se nalazite, označava obližnje dominante u krugu od ~10m i javlja da li proveravate postojeći objekat ili registrujete novi.',
  },
  'card.fieldLauncher.open': { en: 'Open Field Launcher', sr: 'Otvori Field Launcher' },

  // ── card: Zone Editor ──
  'card.zoneEditor.status': { en: 'v2 · Live', sr: 'v2 · Aktivno' },
  'card.zoneEditor.desc': {
    en: 'Draw Chronity Zone contours directly on the map by physical boundaries — walls, roads, coastline. Built into the Spectral CI Map: open it, click "✎ Edit Zones" in the top right. Vertices snap to real OSM streets/walls automatically and save straight to the ZONES sheet.',
    sr: 'Crtajte konture Hronitetnih zona direktno na mapi po fizičkim granicama — zidovi, putevi, obala. Ugrađeno u Spectral CI Map: otvorite je, kliknite "✎ Edit Zones" gore desno. Tačke se automatski uklapaju u prave OSM ulice/zidove i čuvaju direktno u ZONES tabelu.',
  },
  'card.zoneEditor.open': { en: 'Open Spectral CI Map → Edit Zones', sr: 'Otvori Spectral CI Map → Edit Zones' },

  // ── card: GPS Locator ──
  'card.gpsLocator.status': { en: 'v1 · Live', sr: 'v1 · Aktivno' },
  'card.gpsLocator.desc': {
    en: 'Simple GPS readout for the field — auto-updates as you move, with quick links to the field form and the Spectral CI Map.',
    sr: 'Jednostavan GPS prikaz za teren — automatski se ažurira dok se krećete, sa brzim linkovima ka terenskom formularu i Spectral CI Map.',
  },
  'card.gpsLocator.open': { en: 'Open GPS Locator', sr: 'Otvori GPS Locator' },

  // ── card: Passport Registry ──
  'card.registry.status': { en: 'Live', sr: 'Aktivno' },
  'card.registry.desc': {
    en: 'Full catalog of Chrono-Passports — filter by country, city, CI category and zone, search by name or architect, click through to any passport. The working lookup table behind every field session.',
    sr: 'Kompletan katalog Hrono-pasoša — filtrirajte po državi, gradu, CI kategoriji i zoni, pretražujte po imenu ili arhitekti, otvorite bilo koji pasoš. Radna tabela iza svake terenske sesije.',
  },
  'card.registry.open': { en: 'Open Registry', sr: 'Otvori Registry' },

  // ── card: TIA ──
  'card.tia.status': { en: 'v1 · Live', sr: 'v1 · Aktivno' },
  'card.tia.desc': {
    en: "Shows how one flagged outlier — an object whose chronity falls well below the zone's own norm — pulls the zone's overall reading down. Current state vs. a hypothetical without it, side by side.",
    sr: 'Prikazuje kako jedan označen izuzetak — objekat čiji je hronitet znatno ispod norme zone — snižava ukupnu vrednost zone. Trenutno stanje naspram hipotetičkog bez njega, jedno pored drugog.',
  },
  'card.tia.open': { en: 'Open TIA Viewer', sr: 'Otvori TIA Viewer' },

  // ── card: Explore ──
  'card.explore.status': { en: 'Live', sr: 'Aktivno' },
  'card.explore.desc': {
    en: 'Public data portal — live statistics, full spectral CI map, and a searchable table of every measured object. Auto-refreshes every 60 seconds.',
    sr: 'Portal javnih podataka — statistika uživo, kompletna spektralna CI mapa i pretraživa tabela svih izmerenih objekata. Automatski se osvežava svakih 60 sekundi.',
  },
  'card.explore.open': { en: 'Open Explore', sr: 'Otvori Explore' },

  // ── card: Spectral CI Map ──
  'card.ciMap.status': { en: 'v2 · IDW', sr: 'v2 · IDW' },
  'card.ciMap.desc': {
    en: 'Standalone spectral visualization — CI mapped to visible wavelength, with IDW gradient fill across zone contours.',
    sr: 'Samostalna spektralna vizuelizacija — CI preslikan na vidljivu talasnu dužinu, sa IDW gradijentom preko kontura zona.',
  },
  'card.ciMap.open': { en: 'Open CI Map', sr: 'Otvori CI Map' },

  // ── card: Field Data Form ──
  'card.form.status': { en: 'Form', sr: 'Formular' },
  'card.form.desc': {
    en: '22-question Google Form for recording field measurements. Submissions feed the Apps Script pipeline and update the registry automatically.',
    sr: 'Google formular sa 22 pitanja za beleženje terenskih merenja. Prijave automatski pokreću Apps Script i ažuriraju registar.',
  },
  'card.form.open': { en: 'Open Form', sr: 'Otvori formular' },

  // ── note ──
  'note.body': {
    en: 'this hub is the central entry point for the field toolkit while the number of Chronity Zones stays small enough to manage manually. As the registry scales, consider moving this into the planned PWA (<code>atrc-field</code>) as the primary field interface.',
    sr: 'ova stranica je centralna tačka pristupa terenskim alatima dok je broj Hronitetnih zona dovoljno mali da se njima ručno upravlja. Kako registar bude rastao, razmisliti o prelasku na planiranu PWA aplikaciju (<code>atrc-field</code>) kao primarni terenski interfejs.',
  },
  'note.label': { en: 'Internal note:', sr: 'Interna napomena:' },

  // ── footer ──
  'footer.org': { en: 'Architectura Temporis Research Centre (ATRC) · Herceg Novi, Montenegro · Est. 2024', sr: 'Architectura Temporis Research Centre (ATRC) · Herceg Novi, Crna Gora · Osnovano 2024' },
  'footer.motto': { en: 'Understanding before change', sr: 'Razumevanje pre promene' },

  // ── language toggle itself ──
  'lang.toggle.en': { en: 'EN', sr: 'EN' },
  'lang.toggle.sr': { en: 'SR', sr: 'SR' },

  // ── tia.html: explanatory prose around the chart (the chart itself and
  // its own labels stay English always — see chat) ──
  'tia.nav.back':    { en: '\u2190 Field Workspace', sr: '\u2190 Terenski alati' },
  'tia.eyebrow':     { en: 'Architectura Temporis Research Centre · Field Workspace', sr: 'Architectura Temporis Research Centre · Terenski alati' },
  'tia.hero.p': {
    en: "Shows a zone's CI_zone(weighted) before and after a hypothetical TIA scenario, side by side, built from the same measured data behind every zone passport.",
    sr: 'Prikazuje CI_zone(weighted) vrednost zone pre i posle hipotetičkog TIA scenarija, jedno pored drugog, zasnovano na istim izmerenim podacima iza svakog pasoša zone.',
  },
  'tia.zonePicker.label': { en: 'Zone', sr: 'Zona' },
  'tia.note.label': { en: 'About this view:', sr: 'O ovom prikazu:' },
  'tia.note.body': {
    en: "the solid block is the zone's real CI_zone(weighted), averaged across all measured objects. The faint block behind it is the same average recomputed with the single lowest-CI object excluded — a real number, not an estimate, showing what fixing or losing that object would do to the zone. Data currently shown is <code>ZN·ME·BJ·HN·001</code>'s pilot measurement set; wiring this to a live computeTIA scenario via the ZONES/PASSPORT_REGISTRY sheet is next on the list.",
    sr: 'puni blok je stvarna vrednost CI_zone(weighted) zone, usrednjena preko svih izmerenih objekata. Bledi blok iza njega je ista srednja vrednost izračunata bez objekta sa najnižim CI — stvarna vrednost, ne procena, koja pokazuje šta bi popravka ili gubitak tog objekta značili za zonu. Trenutno prikazani podaci su pilot skup merenja za <code>ZN·ME·BJ·HN·001</code>; povezivanje sa pravim computeTIA scenarijem preko ZONES/PASSPORT_REGISTRY tabele je sledeće na listi.',
  },
  'tia.profile.label': { en: 'Zone Profile', sr: 'Profil zone' },
  'tia.profile.note.body': {
    en: "a 1D slice through the zone's real spectral CI(weighted) surface, sampled along the actual pedestrian street route through all measured objects (fetched live from OpenStreetMap/Overpass, routed with Dijkstra — not straight lines between points). The fill, coloured the same way as the map/ring, is the surface as measured. The flat red line is the same surface under a test scenario that changes one object's own CI rather than removing it from the set — the response around that object is the IDW surface itself reacting to the change, fading out with distance.",
    sr: 'jednodimenzionalni presek stvarne spektralne CI(weighted) površine zone, uzorkovan duž stvarne pešačke ulične rute kroz sve izmerene objekte (učitano uživo sa OpenStreetMap/Overpass, ruta izračunata Dijkstrinim algoritmom — ne prave linije između tačaka). Ispuna, obojena na isti način kao mapa/prsten, je površina kako je izmerena. Ravna crvena linija je ista površina pod probnim scenarijom koji menja CI jednog objekta umesto da ga uklanja iz skupa — reakcija oko tog objekta je IDW površina koja sama reaguje na promenu, slabeći sa udaljenošću.',
  },

  // ── intervention-entry.html (InterventionEntryForm_FullPath_TZ, 13aug2026) ──
  'entry.eyebrow': { en: 'Architectura Temporis Research Centre · Field Workspace', sr: 'Architectura Temporis Research Centre · Terenski alati' },
  'entry.h1': { en: 'Log Intervention', sr: 'Unos intervencije' },
  'entry.hero.p': {
    en: 'Records a real TIA intervention on one object, the full methodological way: assess the object\'s current state, apply the AT_ImpactMatrix type\'s rule, and the resulting CI is calculated — not typed in by hand. That\'s what separates this from the TIA Live Simulator, which stays a quick "what if" sandbox with a plain CI slider.',
    sr: 'Beleži stvarnu TIA intervenciju na jednom objektu, punim metodološkim putem: proceni trenutno stanje objekta, primeni pravilo tipa iz AT_ImpactMatrix, a rezultujući CI se izračunava — ne unosi ručno. Po tome se razlikuje od TIA Live Simulatora, koji ostaje brz "šta ako" poligon za probu sa običnim CI klizačem.',
  },
  'entry.nav.tia': { en: 'TIA Viewer', sr: 'TIA Viewer' },
  'entry.loading': { en: 'Loading…', sr: 'Učitavanje…' },
  'entry.step1.title': { en: '1 · Zone, object, intervention type', sr: '1 · Zona, objekat, tip intervencije' },
  'entry.objectPicker.label': { en: 'Object', sr: 'Objekat' },
  'entry.tptWarning': {
    en: 'TPT_min_CI threshold hasn\'t been calculated for this zone yet (fewer than 5 measured objects). The intervention will still be logged, but automatic threshold checking isn\'t available.',
    sr: 'Prag TPT_min_CI još nije izračunat za ovu zonu (nema dovoljno izmjerenih objekata). Intervencija će ipak biti zabilježena, ali automatska provjera praga nije dostupna.',
  },
  'entry.newObj.mapUnavailable': {
    en: 'Map picker unavailable for this zone (boundary geometry not found) — use the text location field below instead.',
    sr: 'Mapa za odabir nije dostupna za ovu zonu (geometrija granice nije pronađena) — koristite tekstualno polje za lokaciju ispod.',
  },
  'entry.newObj.subtitle': {
    en: 'Temporary bridge until proper object digitization exists (KotorBaseline_TZ). Pick the building\'s real footprint from OpenStreetMap if it\'s mapped, or drop a pin manually if it isn\'t.',
    sr: 'Privremeno rešenje dok ne postoji prava digitalizacija objekata (KotorBaseline_TZ). Izaberite stvarni obris zgrade sa OpenStreetMap ako je mapiran, ili ručno postavite tačku ako nije.',
  },
  'entry.newObj.name': { en: 'Object name', sr: 'Naziv objekta' },
  'entry.newObj.loadBuildings': { en: 'Load building footprints (OSM)', sr: 'Učitaj obrise zgrada (OSM)' },
  'entry.newObj.mapHint': {
    en: 'Click a footprint to select it, or click empty ground inside the zone (or its shaded 50m buffer) to drop a pin.',
    sr: 'Kliknite na obris da ga izaberete, ili kliknite na prazan prostor unutar zone (ili njenog osenčenog 50m pojasa) da postavite tačku.',
  },
  'entry.newObj.locationFallback': {
    en: 'Rough location — text fallback (only if you couldn\'t place a point on the map above)',
    sr: 'Gruba lokacija — tekstualna rezerva (samo ako niste mogli da postavite tačku na mapi iznad)',
  },
  'entry.typePicker.label': { en: 'Intervention type (AT_ImpactMatrix, 25 types)', sr: 'Tip intervencije (AT_ImpactMatrix, 25 tipova)' },
  'entry.step2.title': { en: "2 · Object's current state (assess fresh, as in the field)", sr: '2 · Trenutno stanje objekta (proceni iznova, kao na terenu)' },
  'entry.step2.hint': {
    en: 'AD/II are auto-filled from the live registry (editable if you want to re-verify). The six PI components are NOT stored per-object in the registry — only their combined PI is — so assess them fresh here, same anchor scale as the CI Field Data form.',
    sr: 'AD/II se automatski popunjavaju iz živog registra (mogu se menjati ako želite da proverite ponovo). Šest komponenti PI NISU sačuvane po objektu u registru — samo njihov zbirni PI — zato ih ovde procenite iznova, po istoj skali kao u formi CI Field Data.',
  },
  'entry.param.A1': { en: 'A1 — Acoustics', sr: 'A1 — Akustika' },
  'entry.param.PMI': { en: 'PMI — Patina', sr: 'PMI — Patina' },
  'entry.param.VQI': { en: 'VQI — Visual', sr: 'VQI — Vizuelni kvalitet' },
  'entry.param.B2': { en: 'B2 — Light', sr: 'B2 — Svetlo' },
  'entry.param.C1': { en: 'C1 — Tactile', sr: 'C1 — Taktilnost' },
  'entry.param.C2': { en: 'C2 — Smell', sr: 'C2 — Miris' },
  'entry.param.AD': { en: 'AD', sr: 'AD' },
  'entry.param.II': { en: 'II', sr: 'II' },
  'entry.fromRegistry': { en: 'from registry', sr: 'iz registra' },

  // ── anchor scale hints, entry.step2 — sourced from Appendix J v2.0 §J.4
  // (!!!!AT_Appendix_J_RU.docx), the confirmed-current formula source. NOT
  // taken from CI_Field_Guide_v2, which uses an older, conflicting B2
  // definition ("Shadow gaps" instead of "Light Scenario") — see the
  // scale-source note under B2's own field in the form.
  'entry.anchor.summary': { en: 'Anchor scale', sr: 'Referentna skala' },
  'entry.anchor.A1.5': { en: '≤ 40 dB — deep quiet, natural sounds only', sr: '≤ 40 dB — potpuna tišina, samo prirodni zvuci' },
  'entry.anchor.A1.4': { en: '41–50 dB — quiet, occasional distant traffic', sr: '41–50 dB — tiho, povremen udaljen saobraćaj' },
  'entry.anchor.A1.3': { en: '51–60 dB — moderate, continuous ambient noise', sr: '51–60 dB — umereno, stalna pozadinska buka' },
  'entry.anchor.A1.2': { en: '61–70 dB — significant urban noise', sr: '61–70 dB — značajna urbana buka' },
  'entry.anchor.A1.1': { en: '> 70 dB — high noise, concentration difficult', sr: '> 70 dB — jaka buka, teško se koncentrisati' },
  'entry.anchor.PMI.5': { en: 'Exceptional — stratified layers from different periods, biological component integrated, surface reads as living', sr: 'Izuzetno — slojevi iz različitih perioda, integrisana biološka komponenta, površina deluje živo' },
  'entry.anchor.PMI.4': { en: 'Mature — differentiation by relief legible, possible moss at joints', sr: 'Zrelo — čitljiva diferencijacija po reljefu, moguć mahovina u spojevima' },
  'entry.anchor.PMI.3': { en: 'Forming — uniform colour change, no relief differentiation yet', sr: 'U formiranju — ujednačena promena boje, još bez diferencijacije reljefa' },
  'entry.anchor.PMI.2': { en: 'New/neutral — original material, no time trace', sr: 'Novo/neutralno — originalni materijal, bez traga vremena' },
  'entry.anchor.PMI.1': { en: 'Cleaned/damaged — no patina layer visible', sr: 'Očišćeno/oštećeno — patina nije vidljiva' },
  'entry.anchor.PMI.note': { en: 'Applies to Type A/B materials only — Type C/D surfaces record PMI = 3 (neutral). Appendix J v2.0, §J.4.', sr: 'Odnosi se samo na materijale tipa A/B — površine tipa C/D beleže PMI = 3 (neutralno). Appendix J v2.0, §J.4.' },
  'entry.anchor.VQI.5': { en: 'Exceptional — deep historical field, no pollution, total coherence', sr: 'Izuzetno — duboko istorijsko polje, bez zagađenja, potpuna koherentnost' },
  'entry.anchor.VQI.4': { en: 'High — significant historical depth, minimal visual pollution', sr: 'Visoko — značajna istorijska dubina, minimalno vizuelno zagađenje' },
  'entry.anchor.VQI.3': { en: 'Neutral — mixed context, moderate pollution', sr: 'Neutralno — mešoviti kontekst, umereno zagađenje' },
  'entry.anchor.VQI.2': { en: 'Degraded — significant anachronistic elements', sr: 'Degradirano — značajni anahroni elementi' },
  'entry.anchor.VQI.1': { en: 'High pollution — synthetic environment, no historical legibility', sr: 'Jako zagađenje — sintetičko okruženje, bez istorijske čitljivosti' },
  'entry.anchor.VQI.note': { en: 'Average of 3 sub-scores (historical depth of field, spatial coherence, visual pollution), rounded to nearest 0.5. Appendix J v2.0, §J.4.', sr: 'Prosek 3 podskora (istorijska dubina polja, prostorna koherentnost, vizuelno zagađenje), zaokružen na 0.5. Appendix J v2.0, §J.4.' },
  'entry.anchor.B2.5': { en: 'Exceptional — light scenario fully intact as designed', sr: 'Izuzetno — scenario svetla potpuno očuvan kao projektovan' },
  'entry.anchor.B2.4': { en: 'High — historically correct, minor deviations', sr: 'Visoko — istorijski tačno, manja odstupanja' },
  'entry.anchor.B2.3': { en: 'Neutral — partially intact, significant modifications present', sr: 'Neutralno — delimično očuvano, prisutne značajne izmene' },
  'entry.anchor.B2.2': { en: 'Degraded — major alterations to original light scenario', sr: 'Degradirano — velike izmene originalnog scenarija svetla' },
  'entry.anchor.B2.1': { en: 'Lost — light regime completely transformed', sr: 'Izgubljeno — režim svetla potpuno izmenjen' },
  'entry.anchor.B2.note': { en: '"Light Scenario" per Appendix J v2.0 — do not confuse with CI_Field_Guide_v2\'s older "B2 = Shadow gaps" naming, which predates Appendix J and is not used by this form. §J.4.', sr: '"Scenario svetla" prema Appendix J v2.0 — ne mešati sa starijim nazivom "B2 = Shadow gaps" iz CI_Field_Guide_v2, koji prethodi Appendix J i ne koristi se u ovoj formi. §J.4.' },
  'entry.anchor.C1.5': { en: 'Exceptional — rough limestone, aged timber, patinated bronze', sr: 'Izuzetno — grub krečnjak, ostarelo drvo, patiniran bronza' },
  'entry.anchor.C1.4': { en: 'High — brick, unpolished concrete, terracotta', sr: 'Visoko — cigla, nepoliran beton, terakota' },
  'entry.anchor.C1.3': { en: 'Moderate — smooth concrete, aged plaster', sr: 'Umereno — gladak beton, ostareo malter' },
  'entry.anchor.C1.2': { en: 'Low — painted metal, modern render', sr: 'Nisko — obojen metal, moderna fasadna žbuka' },
  'entry.anchor.C1.1': { en: 'Absent — PVC, anodised aluminium, plastic cladding', sr: 'Odsutno — PVC, eloksirani aluminijum, plastična obloga' },
  'entry.anchor.C2.5': { en: 'Exceptional — earth, moss, aged stone, old timber, mineral dampness', sr: 'Izuzetno — zemlja, mahovina, ostareo kamen, staro drvo, mineralna vlaga' },
  'entry.anchor.C2.4': { en: 'High — aged brick, uncoated concrete, natural clay', sr: 'Visoko — ostarela cigla, neoblog beton, prirodna glina' },
  'entry.anchor.C2.3': { en: 'Neutral — no dominant smell, or faint material scent', sr: 'Neutralno — bez dominantnog mirisa, ili slab miris materijala' },
  'entry.anchor.C2.2': { en: 'Low — faint synthetic/chemical component present', sr: 'Nisko — prisutna slaba sintetička/hemijska komponenta' },
  'entry.anchor.C2.1': { en: 'Synthetic/chemical — plastic, industrial solvents, artificial fragrance', sr: 'Sintetičko/hemijsko — plastika, industrijski rastvarači, veštački miris' },
  'entry.step3.title': { en: '3 · Intervention parameters', sr: '3 · Parametri intervencije' },
  'entry.sField.label': { en: 'Coverage share (S)', sr: 'Udeo zahvaćene površine (S)' },
  'entry.a15.note': {
    en: 'A15 — Conservation without changes: every parameter stays as measured, ΔCI = 0. No further input needed.',
    sr: 'A15 — Konzervacija bez promena: svi parametri ostaju kao izmereni, ΔCI = 0. Nije potreban dalji unos.',
  },
  'entry.step4.title': { en: '4 · Calculate', sr: '4 · Izračunaj' },
  'entry.calcBtn': { en: 'Calculate CI(after)', sr: 'Izračunaj CI(posle)' },
  'entry.result.ciBefore': { en: 'CI (before)', sr: 'CI (pre)' },
  'entry.result.ciAfter': { en: 'CI (after)', sr: 'CI (posle)' },
  'entry.result.delta': { en: 'ΔCI', sr: 'ΔCI' },
  'entry.step5.title': { en: '5 · Record the entry', sr: '5 · Sačuvaj unos' },
  'entry.dest.log': { en: 'Journal entry (ZONE_INTERVENTION_LOG)', sr: 'Unos u dnevnik (ZONE_INTERVENTION_LOG)' },
  'entry.dest.scenario': { en: 'Test scenario (TIA_SCENARIOS)', sr: 'Probni scenario (TIA_SCENARIOS)' },
  'entry.date.label': { en: 'Date', sr: 'Datum' },
  'entry.status.label': { en: 'Status', sr: 'Status' },
  'entry.status.draft': { en: 'Draft', sr: 'Nacrt' },
  'entry.status.approved': { en: 'Approved', sr: 'Odobreno' },
  'entry.status.implemented': { en: 'Implemented', sr: 'Sprovedeno' },
  'entry.researcher.label': { en: 'Researcher name', sr: 'Ime istraživača' },
  'entry.notes.label': { en: 'Notes (optional)', sr: 'Napomene (opciono)' },
  'entry.submitBtn': { en: 'Submit', sr: 'Pošalji' },

  // ── field.html: static UI chrome ──
  // CI Scale category names (Deep Chronity/High/Moderate/Low/No Chronity)
  // deliberately stay English, same as the ring/bar chart's own category
  // labels elsewhere on the site — they're data-classification terms, not
  // instructional prose.
  'field.subtitle':        { en: 'CI Field Data Collection', sr: 'Prikupljanje terenskih CI podataka', ru: "Полевой сбор данных CI" },

  'field.gpsLabel':         { en: 'GPS Coordinates', sr: 'GPS koordinate', ru: "Координаты GPS" },

  'field.zoneLabel':        { en: 'Zone', sr: 'Zona', ru: "Зона" },

  'field.btnCreateZone':    { en: '+ Create new zone here', sr: '+ Napravi novu zonu ovde', ru: "+ Создать новую зону здесь" },

  'field.btnLaunch':        { en: '→ Open Field Form', sr: '→ Otvori terenski formular', ru: "→ Открыть полевую форму" },

  'field.pageHeading':      { en: 'Field Measurement · CI & GPS', sr: 'Terensko merenje · CI i GPS', ru: "Полевое измерение · CI и GPS" },

  'field.pageLead':         { en: "Read the form below first. At the building, press Lock object coordinates to get GPS and open the form for entry.", sr: "Prvo pregledaj formular ispod. Kod objekta pritisni Zabilježi koordinate objekta da dobiješ GPS i otvoriš formular za unos.", ru: "Сначала ознакомься с формой ниже. У здания нажми «Зафиксировать координаты объекта», чтобы получить GPS и открыть форму для ввода." },

  'field.btnStart':         { en: "Lock object coordinates", sr: "Zabilježi koordinate objekta", ru: "Зафиксировать координаты объекта" },

  'field.btnRefix':         { en: "Lock again", sr: "Zabilježi ponovo", ru: "Зафиксировать заново" },

  'field.status.standby':   { en: "Ready · Press Lock object coordinates at the building", sr: "Spremno · Pritisni Zabilježi koordinate objekta kod zgrade", ru: "Готово · Нажми «Зафиксировать координаты объекта» у здания" },

  'field.gps.standby':      { en: "Coordinates not requested yet", sr: "Koordinate još nijesu zatražene", ru: "Координаты ещё не запрошены" },

  'field.object.standby':   { en: "Will be detected after locking coordinates", sr: "Biće određeno nakon bilježenja koordinata", ru: "Определится после фиксации координат" },

  'field.form.langLabel':   { en: "Language", sr: "Jezik", ru: "Язык страницы и формы" },

  'field.form.previewWarn': { en: "Form preview. Enter data after you lock the object coordinates.", sr: "Pregled formulara. Unesi podatke nakon što zabilježiš koordinate objekta.", ru: "Форма для ознакомления. Данные вводи после того, как ты зафиксировал координаты объекта." },

  'field.form.activeNotice':{ en: "Coordinates locked. Confirm the building, then tap “Open Field Form”.", sr: "Koordinate su zabilježene. Potvrdi kuću, pa pritisni „Otvori terenski formular“.", ru: "Координаты зафиксированы. Подтверди дом, затем нажми «Открыть полевую форму»." },

  'field.form.langSwitchConfirm': { en: "Form answers will be reset; GPS coordinates will be preserved. Switch language?", sr: "Odgovori u formularu će biti resetovani; GPS koordinate ostaju sačuvane. Promijeniti jezik?", ru: "Ответы в форме будут сброшены; координаты GPS сохранятся. Переключить язык?" },

  'field.formFallbackLink': { en: '↗ View the form (view only)', sr: '↗ Pogledaj formular (samo pregled)', ru: "↗ Посмотреть форму (только просмотр)" },

  // v8.16: выбор дома по B-номеру
  'field.pick.label': { en: "Object: which building is this?", sr: "Objekat: koja je ovo kuća?", ru: "Объект: какой это дом?" },
  'field.pick.other': { en: "Another building / not in the list", sr: "Druga kuća / nema je na spisku", ru: "Другое здание / нет в списке" },
  'field.pick.manualPh': { en: "Number or name, e.g. B086", sr: "Broj ili naziv, npr. B086", ru: "Номер или название, например B086" },
  'field.pick.confirm': { en: "This is the building: {id}", sr: "To je ta kuća: {id}", ru: "Это тот дом: {id}" },
  'field.pick.confirmed': { en: "✓ Confirmed: {id}", sr: "✓ Potvrđeno: {id}", ru: "✓ Подтверждено: {id}" },
  'field.pick.chooseFirst': { en: "Choose a building first", sr: "Prvo izaberi kuću", ru: "Сначала выбери дом" },
  'field.pick.toMe': { en: "To my position", sr: "Na moju tačku", ru: "К моей точке" },
  'field.pick.legMe': { en: "you", sr: "ti", ru: "ты" },
  'field.pick.legTarget': { en: "target", sr: "cilj", ru: "цель" },
  'field.pick.legDone': { en: "already measured", sr: "već snimljeno", ru: "уже снят" },
  'field.pick.legOther': { en: "not a target", sr: "nije cilj", ru: "не цель" },
  'field.pick.targets': { en: "Targets", sr: "Ciljevi", ru: "Цели" },
  'field.pick.sortDist': { en: "by distance", sr: "po udaljenosti", ru: "по расстоянию" },
  'field.pick.sortNum': { en: "by number", sr: "po broju", ru: "по номеру" },
  'field.pick.extra': { en: "Additional targets", sr: "Dodatni ciljevi", ru: "Дополнительные" },
  'field.pick.targetNo': { en: "target {n}", sr: "cilj {n}", ru: "цель {n}" },
  'field.pick.access': { en: "access {a}", sr: "pristup {a}", ru: "доступ {a}" },
  'field.pick.done': { en: "already measured", sr: "već snimljeno", ru: "уже снят" },
  'field.pick.notTarget': { en: "not on the target list", sr: "nije na spisku ciljeva", ru: "не из списка целей" },
  'field.pick.m': { en: "{d} m", sr: "{d} m", ru: "{d} м" },
  'field.pick.doneNote': { en: "{id} is already measured.", sr: "{id} je već snimljena.", ru: "{id} уже снят." },
  'field.pick.notTargetNote': { en: "{id} is not on the target list. You can still measure it.", sr: "{id} nije na spisku ciljeva. Ipak je možeš snimiti.", ru: "{id} не из списка целей. Снять его всё равно можно." },
  'field.pick.farNote': { en: "{id} is {d} m from you. Check that this is the building you are standing at.", sr: "{id} je {d} m od tebe. Provjeri da li stojiš baš kod te kuće.", ru: "До {id} {d} м. Проверь, что ты стоишь именно у этого дома." },
  'field.pick.loading': { en: "Loading the building plan…", sr: "Učitavanje plana kuća…", ru: "Загружаю план домов…" },
  'field.pick.loadError': { en: "The building plan did not load. Enter the building number by hand. “Lock again” retries the download.", sr: "Plan kuća nije učitan. Upiši broj kuće ručno. „Zabilježi ponovo“ pokušava ponovo.", ru: "План домов не загрузился. Введи номер дома вручную. «Зафиксировать заново» повторит загрузку." },
  'field.pick.outside': { en: "Outside the zone or not in the list: the nearest building is {d} m away. Choose on the plan or enter the number by hand.", sr: "Van zone ili nema na spisku: najbliža kuća je na {d} m. Izaberi na planu ili upiši broj ručno.", ru: "Вне зоны или нет в списке: до ближайшего дома {d} м. Выбери на плане или введи номер вручную." },
  'field.pick.farAway': { en: "Outside zone DO·002: there is no building plan for this place. Enter the object name by hand.", sr: "Van zone DO·002: za ovo mjesto nema plana kuća. Upiši naziv objekta ručno.", ru: "Вне зоны DO·002: для этого места нет плана домов. Введи название объекта вручную." },
  'field.pick.moved': { en: "Your position has moved from where the building was confirmed. Confirm again.", sr: "Tačka se pomjerila od mjesta gdje je kuća potvrđena. Potvrdi ponovo.", ru: "Точка сместилась от места, где дом был подтверждён. Подтверди ещё раз." },
  'field.pick.statusNotLoaded': { en: "Status not loaded: all targets are shown as not measured.", sr: "Status nije učitan: svi ciljevi su prikazani kao nesnimljeni.", ru: "Статус не загружен: все цели показаны как не обмеренные." },

  'field.btnGetGps':        { en: '↻ Get GPS', sr: '↻ Preuzmi GPS', ru: "↻ Получить GPS" },

  'field.btnCopy':          { en: '⎘ Copy', sr: '⎘ Kopiraj', ru: "⎘ Копировать" },

  'field.btnCheckStatus':   { en: '✓ Check my last submission', sr: '✓ Proveri moju poslednju prijavu', ru: "✓ Проверить последнюю отправку" },

  'field.viewCiMap':        { en: '↗ View CI Map', sr: '↗ Pogledaj CI mapu', ru: "↗ Открыть карту CI" },

  'field.scaleTitle':       { en: 'CI Scale', sr: 'CI skala', ru: "Шкала CI" },

  'field.footer':           { en: 'Understanding before change · ATRC 2026', sr: 'Razumevanje pre promene · ATRC 2026', ru: "Понимание перед изменением · ATRC 2026" },


  // ── field.html: dynamic status/error text, called via t(key, vars) from
  // the page's own JS rather than applied automatically to static markup —
  // these change too often (on every GPS fix) to live as data-i18n
  // elements. {placeholders} are substituted at call time; coordinates,
  // zone IDs, and CI numbers inside them stay as raw data either way. ──
  'field.status.tapToStart':   { en: 'Tap to get location', sr: 'Dodirnite za lokaciju', ru: "Нажми для определения координат" },

  'field.status.gpsNotSupported': { en: 'GPS not supported', sr: 'GPS nije podržan', ru: "GPS не поддерживается" },

  'field.status.detecting':    { en: 'Detecting location…', sr: 'Određivanje lokacije…', ru: "Определение координат…" },

  'field.status.good':         { en: 'Good · ±{acc} m', sr: 'Dobro · ±{acc} m', ru: "Хорошо · ±{acc} м" },

  'field.status.improving':    { en: 'Improving… ±{acc} m', sr: 'Poboljšava se… ±{acc} m', ru: "Уточняется… ±{acc} м" },

  'field.status.searching':    { en: 'Searching… ±{acc} m', sr: 'Traženje… ±{acc} m', ru: "Поиск… ±{acc} м" },

  'field.status.error':        { en: 'Error', sr: 'Greška', ru: "Ошибка" },


  'field.gps.searching':       { en: 'Searching…', sr: 'Traženje…', ru: "Поиск…" },

  'field.gps.accuracy':        { en: 'Accuracy: ±{acc} m', sr: 'Tačnost: ±{acc} m', ru: "Точность: ±{acc} м" },

  'field.gps.errNotSupported': { en: 'Geolocation not supported by this browser.', sr: 'Ovaj pregledač ne podržava geolokaciju.', ru: "Геолокация не поддерживается этим браузером." },

  'field.gps.errPermission':   { en: 'Permission denied — allow location in browser', sr: 'Pristup odbijen — dozvolite lokaciju u pregledaču', ru: "Доступ запрещён — разреши геолокацию в браузере" },

  'field.gps.errUnavailable':  { en: 'Position unavailable — go outside', sr: 'Pozicija nedostupna — izađite napolje', ru: "Позиция недоступна — выйди на открытое место" },

  'field.gps.errTimeout':      { en: 'Timeout — tap Get GPS again', sr: 'Isteklo vreme — ponovo dodirnite Preuzmi GPS', ru: "Время ожидания вышло — попробуй снова" },

  'field.gps.errGeneric':      { en: 'Location error', sr: 'Greška lokacije', ru: "Ошибка геолокации" },


  'field.zone.loading':        { en: 'Loading zones…', sr: 'Učitavanje zona…', ru: "Загрузка зон…" },

  'field.zone.waitingGps':     { en: 'Waiting for GPS…', sr: 'Čekanje GPS-a…', ru: "Ожидание GPS…" },

  'field.zone.detected':       { en: '{zoneId} ✓', sr: '{zoneId} ✓', ru: "{zoneId} ✓" },

  'field.zone.manual':         { en: '{zoneId} (manual)', sr: '{zoneId} (ručno)', ru: "{zoneId} (вручную)" },

  'field.zone.outside':        { en: 'Outside known zones — pick manually below, or create a new zone', sr: 'Van poznatih zona — izaberite ručno ispod, ili napravite novu zonu', ru: "Вне известных зон — выбери вручную ниже или создай новую зону" },

  'field.zone.selectManually': { en: '— select zone manually —', sr: '— izaberite zonu ručno —', ru: "— выбери зону вручную —" },

  'field.zone.refreshing':     { en: 'Refreshing zone list…', sr: 'Osvežavanje liste zona…', ru: "Обновление списка зон…" },


  'field.objectLabel':             { en: 'Object', sr: 'Objekat', ru: "Объект" },

  'field.object.loading':          { en: 'Loading registry…', sr: 'Učitavanje registra…', ru: "Загрузка реестра…" },

  'field.object.repeat':           { en: 'Repeat audit: {name}', sr: 'Ponovljeno merenje: {name}', ru: "Повторный замер: {name}" },

  'field.object.repeatDetail':     { en: '{cpId} · {dist} m from passport anchor. This measurement will be added to the existing passport.', sr: '{cpId} · {dist} m od sidrene tačke pasoša. Ovo merenje biće dodato postojećem pasošu.', ru: "{cpId} · {dist} м от точки паспорта. Замер добавится к существующему паспорту." },

  'field.object.zoneFromPassport': { en: 'Zone taken from the passport: {zoneId}.', sr: 'Zona preuzeta iz pasoša: {zoneId}.', ru: "Зона взята из паспорта: {zoneId}." },

  'field.object.new':              { en: 'New object', sr: 'Novi objekat', ru: "Новый объект" },

  'field.object.newNearby':        { en: 'New object (a passport is nearby)', sr: 'Novi objekat (pasoš je u blizini)', ru: "Новый объект (рядом есть паспорт)" },

  'field.object.nearbyDetail':     { en: '{name} is {dist} m away. If this is the same building, stand within {radius} m of where it was first measured, otherwise a duplicate passport will be created.', sr: '{name} je udaljen {dist} m. Ako je to isti objekat, stanite na manje od {radius} m od mesta prvog merenja, inače će biti napravljen dupli pasoš.', ru: "{name} в {dist} м. Если это то же здание, встань ближе {radius} м к первой точке, иначе создастся дубль паспорта." },

  'field.light.toggle':     { en: '+ Light density point (AD only)', sr: '+ Laka tačka gustine (samo AD)', ru: "+ Быстрая точка AD (материал фасада)" },

  'field.light.label':      { en: 'Light density point', sr: 'Laka tačka gustine', ru: "Быстрая точка AD" },

  'field.light.note':       { en: 'For buildings outside the typology sample. AD and one photo only. Gives the AD map layer more points. Not a passport, never part of any CI.', sr: 'Za objekte van uzorka po tipologijama. Samo AD i jedna fotografija. Daje više tačaka AD sloju mape. Nije pasoš i nikada ne ulazi u CI.', ru: "Для зданий вне типологической выборки. Только AD и одно фото. Пополняет слой AD на карте. Не паспорт, в CI не входит." },

  'field.light.pickCat':    { en: 'Pick the dominant facade material category.', sr: 'Izaberite kategoriju dominantnog materijala fasade.', ru: "Выбери преобладающую категорию материала фасада." },

  'field.light.catA':       { en: 'A · stone, wood, corten, marble-aggregate concrete · AD 0.80', sr: 'A · kamen, drvo, korten, beton sa mermernim agregatom · AD 0.80', ru: "A · камень, дерево, кортен, бетон с мраморным заполнителем · AD 0.80" },

  'field.light.catB':       { en: 'B · terracotta, patinated metal, fired brick · AD 0.65', sr: 'B · terakota, patinirani metal, pečena opeka · AD 0.65', ru: "B · терракота, патинированный металл, обожжённый кирпич · AD 0.65" },

  'field.light.catC':       { en: 'C · painted render, standard glazing · AD 0.40', sr: 'C · bojeni malter, standardno zastakljivanje · AD 0.40', ru: "C · окрашенная штукатурка, стандартное остекление · AD 0.40" },

  'field.light.catD':       { en: 'D · PVC, composite panels, mirror/tinted glass, siding · AD 0.15', sr: 'D · PVC, kompozitni paneli, reflektujuće/zatamnjeno staklo, siding · AD 0.15', ru: "D · PVC, композитные панели, зеркальное/тонированное стекло, сайдинг · AD 0.15" },

  'field.light.researcher': { en: 'Researcher name', sr: 'Ime istraživača', ru: "Имя исследователя" },

  'field.light.access':     { en: 'Access limited (fence, no close check): reduced reliability', sr: 'Ograničen pristup (ograda, bez provere izbliza): smanjena pouzdanost', ru: "Доступ ограничен (забор, нет осмотра вблизи): сниженная надёжность" },

  'field.light.notes':      { en: 'Notes (optional)', sr: 'Beleške (nije obavezno)', ru: "Заметки (необязательно)" },

  'field.light.send':       { en: '→ Send light point', sr: '→ Pošalji laku tačku', ru: "→ Отправить лёгкую точку" },

  'field.light.sending':    { en: 'Sending…', sr: 'Slanje…', ru: "Отправка…" },

  'field.light.sent':       { en: '✓ Saved as {pointId}. Ready for the next building.', sr: '✓ Sačuvano kao {pointId}. Spremno za sledeći objekat.', ru: "✓ Сохранено как {pointId}. Готово к следующему зданию." },

  'field.light.errCat':     { en: 'Pick an AD category first', sr: 'Prvo izaberite AD kategoriju', ru: "Сначала выбери категорию AD" },

  'field.light.errPhoto':   { en: 'Take one photo first', sr: 'Prvo napravite jednu fotografiju', ru: "Сначала сделай одно фото" },

  'field.light.netError':   { en: 'Network error: the point may or may not be saved. Check the AD layer on the map before sending again.', sr: 'Greška mreže: tačka možda jeste, a možda nije sačuvana. Proverite AD sloj na mapi pre ponovnog slanja.', ru: "Ошибка сети: точка могла сохраниться или нет. Проверь слой AD на карте перед повтором." },


  // v8.13: точка вида с воды (MARITIME_POINTS) в field.html
  'field.mp.toggle':        { en: '+ Maritime view point (from the water)', sr: '+ Tačka pogleda sa vode', ru: "+ Точка вида с воды" },

  'field.mp.label':         { en: 'Maritime view point', sr: 'Tačka pogleda sa vode', ru: "Точка вида с воды" },

  'field.mp.note':          { en: 'Built-up coast as seen from the water. One point = one stretch of the view. Separate indicator, never part of any CI, no passport.', sr: 'Izgrađena obala viđena sa vode. Jedna tačka = jedan deo pogleda. Poseban pokazatelj, nikada ne ulazi u CI, bez pasoša.', ru: "Застройка берега со стороны воды. Одна точка = один участок вида. Отдельный показатель, в CI не входит, без паспорта." },

  'field.mp.zone':          { en: 'Zone: {zone}', sr: 'Zona: {zone}', ru: "Зона: {zone}" },

  'field.mp.noZone':        { en: 'Zone: none (pick one in the zone list above, or the point is saved as NOZONE)', sr: 'Zona: nema (izaberite je na listi zona iznad, inače se tačka čuva kao NOZONE)', ru: "Зона: нет (выбери в списке выше, иначе сохранится как NOZONE)" },

  'field.mp.distance':      { en: 'Distance from the core, km', sr: 'Udaljenost od jezgra, km', ru: "Расстояние от ядра, км" },

  'field.mp.layer':         { en: 'Depth layer', sr: 'Sloj dubine', ru: "Слой глубины" },

  'field.mp.layer0':        { en: 'Shore', sr: 'Obala', ru: "Берег" },

  'field.mp.layer1':        { en: 'Behind road', sr: 'Iza magistrale', ru: "За дорогой" },

  'field.mp.layer2':        { en: 'Third plane', sr: 'Treći plan', ru: "Третий план" },

  'field.mp.hist':          { en: 'Historical layering, 1–5', sr: 'Istorijska slojevitost, 1–5', ru: "Историческая слоистость, 1–5" },

  'field.mp.conn':          { en: 'Connectivity, 1–5', sr: 'Povezanost, 1–5', ru: "Связность, 1–5" },

  'field.mp.intervention':  { en: 'Abrupt intervention at this point (a real break, not sparse data)', sr: 'Nagla intervencija na ovoj tački (stvarni prekid, ne retki podaci)', ru: "Резкое вмешательство в этой точке (реальный разрыв, не нехватка данных)" },

  'field.mp.pointLabel':    { en: 'Point name, e.g. Baošići · Carine', sr: 'Naziv tačke, npr. Baošići · Carine', ru: "Название точки, напр. Baošići · Carine" },

  'field.mp.notePh':        { en: 'Note, incl. conflicting pairs: Sv. Ivan + 2000s housing block, conflict', sr: 'Beleška, uklj. konfliktne parove: Sv. Ivan + stambeni blok iz 2000-ih, konflikt', ru: "Заметка, вкл. конфликтные пары: Sv. Ivan + жилой блок 2000-х, конфликт" },

  'field.mp.send':          { en: '→ Send maritime point', sr: '→ Pošalji tačku pogleda', ru: "→ Отправить точку вида с воды" },

  'field.mp.sent':          { en: '✓ Saved as {pointId}. Distance and layer kept for the next point.', sr: '✓ Sačuvano kao {pointId}. Udaljenost i sloj ostaju za sledeću tačku.', ru: "✓ Сохранено как {pointId}. Расстояние и слой сохранены для следующей точки." },

  'field.mp.errDistance':   { en: 'Enter the distance in km', sr: 'Unesite udaljenost u km', ru: "Укажи расстояние в км" },

  'field.mp.errLayer':      { en: 'Pick a depth layer', sr: 'Izaberite sloj dubine', ru: "Выбери слой глубины" },

  'field.mp.errScales':     { en: 'Rate both scales, 1–5', sr: 'Ocenite obe skale, 1–5', ru: "Оцени обе шкалы, 1–5" },

  'field.mp.errPhotos':     { en: 'Max {max} photos per point', sr: 'Najviše {max} fotografije po tački', ru: "Максимум {max} фото на точку" },

  'field.mp.netError':      { en: 'Network error: the point may or may not be saved. Check the maritime chart before sending again.', sr: 'Greška mreže: tačka možda jeste, a možda nije sačuvana. Proverite grafikon pogleda sa vode pre ponovnog slanja.', ru: "Ошибка сети: точка могла сохраниться или нет. Проверь график вида с воды перед повтором." },

  'field.mp.chartLink':     { en: '↗ Open the maritime view chart', sr: '↗ Otvori grafikon pogleda sa vode', ru: "↗ Открыть график вида с воды" },


  // v8.13: maritime.html (сами графики, оси и таблица всегда на английском, см. шапку файла)
  'mp.subtitle':            { en: 'Maritime View Profile', sr: 'Profil pogleda sa vode' },
  'mp.intro':               { en: 'Bay of Kotor coast as seen from the sea. Points come from the field launcher. A separate indicator: it never enters any zone CI.', sr: 'Obala Bokokotorskog zaliva viđena sa mora. Tačke dolaze iz terenskog pokretača. Poseban pokazatelj: nikada ne ulazi u CI zone.' },
  'mp.overview':            { en: 'Coast overview · tap a segment', sr: 'Pregled obale · dodirnite segment' },
  'mp.detail':              { en: 'Selected segment', sr: 'Izabrani segment' },
  'mp.points':              { en: 'Points', sr: 'Tačke' },
  'mp.zoneAll':             { en: 'All zones', sr: 'Sve zone' },
  'mp.segLen':              { en: 'Segment length', sr: 'Dužina segmenta' },
  'mp.thresholdNote':       { en: 'The dashed threshold curve is a TEMPORARY placeholder. The decay constant and the core/plateau values are pending calibration with Boris Ilijanić; whether the threshold differs by layer is also open.', sr: 'Isprekidana kriva praga je PRIVREMENA. Konstanta opadanja i vrednosti kod jezgra/na platou čekaju kalibraciju sa Borisom Ilijanićem; otvoreno je i da li se prag razlikuje po slojevima.' },
  'mp.loading':             { en: 'Loading points…', sr: 'Učitavanje tačaka…' },
  'mp.empty':               { en: 'No maritime points yet. Add the first one from the field launcher.', sr: 'Još nema tačaka. Dodajte prvu iz terenskog pokretača.' },
  'mp.loadError':           { en: 'Could not load points: {error}', sr: 'Tačke nisu učitane: {error}' },
  'field.object.lowAccuracy':     { en: 'GPS ±{acc} m is wider than the {radius} m match radius: wait for a better fix.', sr: 'GPS ±{acc} m je širi od radijusa podudaranja {radius} m: sačekajte bolji signal.' },

  'field.createZone.notConfigured': { en: 'Web App URL not configured yet', sr: 'Web App URL još nije podešen' },
  'field.createZone.checking':      { en: 'Checking with server (local list may be a few minutes stale)…', sr: 'Provera na serveru (lokalna lista može biti zastarela nekoliko minuta)…' },
  'field.createZone.foundOnServer': { en: '✓ Found on server: {zoneId} (local list was just outdated)', sr: '✓ Pronađeno na serveru: {zoneId} (lokalna lista je bila zastarela)' },
  'field.createZone.openingEditor': { en: 'Opening zone editor in a new tab… draw & sync the zone there, then come back here.', sr: 'Otvaranje uređivača zona u novoj kartici… nacrtajte i sinhronizujte zonu tamo, pa se vratite ovde.' },
  'field.createZone.networkError':  { en: 'Network error checking server — try again, or open the map editor directly.', sr: 'Greška mreže pri proveri servera — pokušajte ponovo, ili otvorite uređivač mape direktno.' },

  'field.status.submittedChecking': { en: 'Submitted — checking…', sr: 'Poslato — proveravam…' },
  'field.status.checking':          { en: 'Checking…', sr: 'Proveravam…' },
  'field.status.notConfigured':     { en: 'Web App URL not configured yet', sr: 'Web App URL još nije podešen' },
  'field.status.anomalyFlag':       { en: '⚠ {name} — {flag}', sr: '⚠ {name} — {flag}' },
  'field.status.addedOk':           { en: '✓ {name} added, CI {ci}', sr: '✓ {name} dodato, CI {ci}' },
  'field.status.notConfirmedYet':   { en: 'Submitted, but not confirmed yet — tap "Check my last submission" in a moment', sr: 'Poslato, ali još nije potvrđeno — dodirnite "Proveri moju poslednju prijavu" za koji trenutak' },
  'field.status.retryNetworkError': { en: 'Network error — tap "Check my last submission" to retry', sr: 'Greška mreže — dodirnite "Proveri moju poslednju prijavu" da pokušate ponovo' },
  'field.status.errorPrefix':       { en: '✗ {error}', sr: '✗ {error}' },
  'field.status.notFound5min':      { en: 'No submission found in the last 5 min', sr: 'Nijedna prijava nije pronađena u poslednjih 5 min' },
  'field.status.retryError':        { en: 'Network error — try again', sr: 'Greška mreže — pokušajte ponovo' },

  'field.toast.getGpsFirst':      { en: 'Get GPS first', sr: 'Prvo preuzmite GPS' },
  'field.toast.copied':           { en: '✓ Copied: {text}', sr: '✓ Kopirano: {text}' },
  'field.toast.copyManually':     { en: 'Select and copy manually', sr: 'Izaberite i kopirajte ručno' },

  'field.marker.object':          { en: 'Object', sr: 'Objekat' },

  // ── gps.html ──
  'gps.status.requesting':   { en: 'Requesting location...', sr: 'Traženje lokacije...' },
  'gps.status.found':        { en: 'Location found', sr: 'Lokacija pronađena' },
  'gps.status.error':        { en: 'Error', sr: 'Greška' },
  'gps.coordsLabel':         { en: 'GPS Coordinates', sr: 'GPS koordinate' },
  'gps.coords.waiting':      { en: 'Waiting for GPS...', sr: 'Čekanje GPS-a...' },
  'gps.accuracy':            { en: 'Accuracy: \u00b1{acc} m', sr: 'Tačnost: \u00b1{acc} m' },
  'gps.btnCopy':              { en: '\ud83d\udccb &nbsp; Copy Coordinates', sr: '\ud83d\udccb &nbsp; Kopiraj koordinate' },
  'gps.btnCopied':            { en: '\u2713 Copied!', sr: '\u2713 Kopirano!' },
  'gps.btnRefresh':           { en: '\u21bb &nbsp; Refresh', sr: '\u21bb &nbsp; Osveži' },
  'gps.instruction.title':    { en: 'How to use:', sr: 'Kako se koristi:' },
  'gps.instruction.step1':    { en: 'Copy coordinates above', sr: 'Kopirajte koordinate iznad' },
  'gps.instruction.step2':    { en: 'Open the ATRC form', sr: 'Otvorite ATRC formular' },
  'gps.instruction.step3pre': { en: 'Paste into ', sr: 'Nalepite u polje ' },
  'gps.instruction.step3strong': { en: 'GPS coordinates', sr: 'GPS koordinate' },
  'gps.instruction.step3post':   { en: ' field', sr: '' },
  'gps.formLink':             { en: '\u2192 Open ATRC Field Form', sr: '\u2192 Otvori ATRC terenski formular' },
  'gps.err.notSupported':     { en: 'Geolocation not supported by this browser.', sr: 'Ovaj pregledač ne podržava geolokaciju.' },
  'gps.err.generic':          { en: 'Location error.', sr: 'Greška lokacije.' },
  'gps.err.permission':       { en: 'Permission denied. Allow location access in browser settings.', sr: 'Pristup odbijen. Dozvolite pristup lokaciji u podešavanjima pregledača.' },
  'gps.err.unavailable':      { en: 'Location unavailable. Try outdoors.', sr: 'Lokacija nedostupna. Pokušajte napolju.' },
  'gps.err.timeout':          { en: 'Timeout. Try again.', sr: 'Isteklo vreme. Pokušajte ponovo.' },

  // ── registry.html ──
  // Table itself (column headers, per-row status/audit-count text) stays
  // English throughout, same rule as everywhere else — it's data, not
  // instructional prose. CI category names in the filter dropdown also
  // stay English, matching the CI Scale on field.html.
  'registry.nav.methodology': { en: 'Methodology', sr: 'Metodologija' },
  'registry.nav.research':    { en: 'Research', sr: 'Istraživanje' },
  'registry.nav.contact':     { en: 'Contact', sr: 'Kontakt' },
  'registry.title':           { en: 'Global Index of Measured Places', sr: 'Globalni indeks izmerenih mesta' },
  'registry.subtitle':        { en: 'Every entry is a verified field measurement. CI computed from physical evidence — materials, acoustics, spatial integrity.', sr: 'Svaki unos je proverena terenska mera. CI se računa na osnovu fizičkih dokaza — materijala, akustike, prostornog integriteta.' },
  'registry.stat.objects':    { en: 'Objects', sr: 'Objekti' },
  'registry.stat.countries':  { en: 'Countries', sr: 'Zemlje' },
  'registry.stat.cities':     { en: 'Cities', sr: 'Gradovi' },
  'registry.stat.avgCi':      { en: 'Avg CI', sr: 'Prosečan CI' },
  'registry.stat.density': { en: 'Light AD points · not in CI ↗', sr: 'Lake AD tačke · nisu u CI ↗' },
  'registry.filter.search':      { en: 'Search', sr: 'Pretraga' },
  'registry.filter.searchPh':    { en: 'Object name, CP·ID, zone…', sr: 'Naziv objekta, CP·ID, zona…' },
  'registry.filter.country':     { en: 'Country', sr: 'Zemlja' },
  'registry.filter.allCountries':{ en: 'All countries', sr: 'Sve zemlje' },
  'registry.filter.city':        { en: 'City', sr: 'Grad' },
  'registry.filter.allCities':   { en: 'All cities', sr: 'Svi gradovi' },
  'registry.filter.ciCategory':  { en: 'CI Category', sr: 'CI kategorija' },
  'registry.filter.allCategories': { en: 'All categories', sr: 'Sve kategorije' },
  'registry.filter.zone':        { en: 'Zone', sr: 'Zona' },
  'registry.filter.allZones':    { en: 'All zones', sr: 'Sve zone' },
  'registry.btnReset':           { en: 'Reset', sr: 'Resetuj' },
  'registry.loading':            { en: 'Loading…', sr: 'Učitavanje…' },
  'registry.loadingRegistry':    { en: 'Loading registry…', sr: 'Učitavanje registra…' },
  'registry.errorTitle':         { en: 'Could not load registry data', sr: 'Nije moguće učitati podatke registra' },
  'registry.errorSub':           { en: 'Check connection or try again later', sr: 'Proverite konekciju ili pokušajte kasnije' },
  'registry.sort.ci':            { en: 'Sort by CI', sr: 'Sortiraj po CI' },
  'registry.sort.year':          { en: 'Year', sr: 'Godina' },
  'registry.sort.name':          { en: 'Name', sr: 'Naziv' },
  'registry.emptyTitle':         { en: 'No objects match the current filters', sr: 'Nijedan objekat ne odgovara trenutnim filterima' },
  'registry.emptySub':           { en: 'Try widening your search', sr: 'Pokušajte da proširite pretragu' },
  'registry.footerRight':        { en: 'Registry auto-updates from field measurements', sr: 'Registar se automatski ažurira na osnovu terenskih merenja' },
  'registry.resultsCount.zero':   { en: '0 objects', sr: '0 objekata' },
  'registry.resultsCount.one':    { en: '1 object', sr: '1 objekat' },
  'registry.resultsCount.many':   { en: '{n} objects', sr: '{n} objekata' },

  // ── ATRC_CI_Map.html ──
  // Region codes (BJ/BR/BA/UL + their names), UNESCO status values
  // (none/buffer/core), and CI category names stay English throughout —
  // same rule as everywhere else: classification/enum values are data,
  // not instructional prose.
  'map.title':            { en: 'Spectral CI Map', sr: 'Spektralna CI mapa' },
  'map.backToField':      { en: '\u2190 Field', sr: '\u2190 Teren' },
  'map.editZones':        { en: '\u270e Edit Zones', sr: '\u270e Izmeni zone' },
  'map.refresh':          { en: '\u21bb Refresh', sr: '\u21bb Osveži' },
  'map.ad.toggle':        { en: 'AD layer', sr: 'AD sloj' },
  'map.ad.legendTitle':   { en: 'Authenticity Density (AD) · density layer', sr: 'Gustina autentičnosti (AD) · sloj gustine' },
  'map.ad.legendNote':    { en: 'Separate from CI. Squares = light points (AD + photo only, no passport, not in any CI); dashed = access limited. Surface also uses AD of fully measured objects.', sr: 'Odvojeno od CI. Kvadrati = lake tačke (samo AD + fotografija, bez pasoša, ne ulaze ni u jedan CI); isprekidano = ograničen pristup. Površina koristi i AD potpuno izmerenih objekata.' },
  'map.ad.count':         { en: '{n} light points', sr: 'Lakih tačaka: {n}' },
  'map.ad.pointTitle':    { en: 'Light density point', sr: 'Laka tačka gustine' },
  'map.ad.notInCi':       { en: 'AD only · not part of any CI', sr: 'Samo AD · ne ulazi ni u jedan CI' },
  'map.ad.accessLimited': { en: 'access limited, reduced reliability', sr: 'ograničen pristup, smanjena pouzdanost' },
  'map.editBanner':       { en: 'Click on the map to add vertices', sr: 'Kliknite na mapu da dodate tačke' },
  'map.editZonesTitle':   { en: 'Edit Zones', sr: 'Izmena zona' },
  'map.drawContour':      { en: 'Draw contour', sr: 'Nacrtaj konturu' },
  'map.drawHint': {
    en: 'Trace the zone by physical boundaries (fortress wall, road, terrain, coastline) — not administrative borders. Existing measured objects (colored dots) are shown on the map — draw around them. After "Finish contour", vertices within a few meters of a real OSM street/wall line snap to it automatically, then vertices near an already-drawn neighboring zone snap to that zone\'s edge too — so adjacent zones share a clean border instead of a gap or overlap.',
    sr: 'Ocrtajte zonu prema fizičkim granicama (zid tvrđave, put, teren, obala) — ne prema administrativnim granicama. Postojeći izmereni objekti (obojene tačke) prikazani su na mapi — crtajte oko njih. Nakon "Finish contour", tačke unutar nekoliko metara od stvarne OSM ulice/zida se automatski uklapaju u nju, a zatim se tačke blizu već nacrtane susedne zone uklapaju i u njenu ivicu — tako susedne zone dele čistu granicu umesto praznine ili preklapanja.',
  },
  'map.vertices':         { en: 'Vertices:', sr: 'Tačke:' },
  'map.startDrawing':     { en: 'Start drawing', sr: 'Počni crtanje' },
  'map.undoPoint':        { en: 'Undo point', sr: 'Poništi tačku' },
  'map.finishContour':    { en: 'Finish contour', sr: 'Završi konturu' },
  'map.cancelDrawing':    { en: 'Cancel drawing', sr: 'Otkaži crtanje' },
  'map.editExisting':     { en: 'Edit existing saved zone', sr: 'Izmeni postojeću sačuvanu zonu' },
  'map.editExistingHint': {
    en: "These are zones already stored in the ZONES sheet. Editing loads the real saved contour into the drawer above — fix it (e.g. re-run OSM snapping after this session's update) and save under the same Zone ID to overwrite.",
    sr: 'Ovo su zone koje su već sačuvane u ZONES tabeli. Izmena učitava stvarno sačuvanu konturu u alat za crtanje iznad — ispravite je (npr. ponovo pokrenite OSM uklapanje nakon izmene u ovoj sesiji) i sačuvajte pod istim Zone ID da biste je prepisali.',
  },
  'map.allCities':        { en: 'All cities', sr: 'Svi gradovi' },
  'map.loadingEllipsis':  { en: 'Loading…', sr: 'Učitavanje…' },
  'map.zoneDetails':      { en: 'Zone details', sr: 'Detalji zone' },
  'map.regionCode':       { en: 'Region code (established coastal division)', sr: 'Kod regiona (utvrđena podela obale)' },
  'map.cityCode':         { en: 'City code (e.g. HN, KO, PR, RI)', sr: 'Kod grada (npr. HN, KO, PR, RI)' },
  'map.mismatchAck':      { en: "I've checked — this location and City code are correct. Save anyway.", sr: 'Proverio/la sam — ova lokacija i kod grada su tačni. Ipak sačuvaj.' },
  'map.zoneIdLabel':      { en: 'Zone ID (ZN·ME·{region}·{city}·###)', sr: 'Zone ID (ZN·ME·{region}·{city}·###)' },
  'map.displayName':      { en: 'Display name', sr: 'Prikazani naziv' },
  'map.displayNamePh':    { en: 'e.g. Herceg Novi — Stari Grad', sr: 'npr. Herceg Novi — Stari Grad' },
  'map.ciZoneLabel':      { en: 'CI_zone (optional, can be filled later)', sr: 'CI_zone (opciono, može se popuniti kasnije)' },
  'map.centralCheckbox':  { en: 'This is the central/historic core zone (one per city — reserves ···001)', sr: 'Ovo je centralna/istorijska jezgro zona (jedna po gradu — rezerviše ···001)' },
  'map.centralHint': {
    en: 'The central zone anchors Prior_CI for all other zones in the same city. Number ···001 is reserved for it — non-central zones always start at ···002, even if created first. <b>This checkbox only changes the number — it does NOT detect or change which city/region the zone belongs to.</b> Set City code above correctly first.',
    sr: 'Centralna zona određuje Prior_CI za sve ostale zone u istom gradu. Broj ···001 je rezervisan za nju — necentralne zone uvek počinju od ···002, čak i ako su napravljene prve. <b>Ovaj checkbox menja samo broj — NE prepoznaje niti menja kom gradu/regionu zona pripada.</b> Prvo ispravno podesite kod grada iznad.',
  },
  'map.unescoStatus':     { en: 'UNESCO status', sr: 'UNESCO status' },
  'map.saveZone':         { en: 'Save zone', sr: 'Sačuvaj zonu' },
  'map.discard':          { en: 'Discard', sr: 'Odbaci' },
  'map.noZonesSession':   { en: 'No zones drawn yet this session', sr: 'U ovoj sesiji još nije nacrtana nijedna zona' },
  'map.syncRegistry':     { en: 'Sync to live registry', sr: 'Sinhronizuj sa live registrom' },
  'map.syncHint':         { en: 'Sends all zones above directly to the ZONES sheet.', sr: 'Šalje sve zone iznad direktno u ZONES tabelu.' },
  'map.syncBtn':          { en: '\u2b06 Save all zones to sheet', sr: '\u2b06 Sačuvaj sve zone u tabelu' },
  'map.recalcBtn':        { en: '\u21bb Recalculate zone assignments', sr: '\u21bb Ponovo izračunaj dodelu zona' },
  'map.recalcHint':       { en: 'Run after editing a boundary — fixes Zone_ID on existing objects whose GPS now falls in a different zone.', sr: 'Pokrenite nakon izmene granice — ispravlja Zone_ID kod postojećih objekata čiji GPS sada pripada drugoj zoni.' },
  'map.loadingFieldData': { en: 'Loading field data', sr: 'Učitavanje terenskih podataka' },
  'map.zoneSummary':      { en: 'Zone Summary', sr: 'Pregled zone' },
  'map.category':         { en: 'Category', sr: 'Kategorija' },
  'map.weightedByPsm':    { en: 'weighted by PSM', sr: 'ponderisano sa PSM' },
  'map.objects':          { en: 'Objects', sr: 'Objekti' },
  'map.minCi':            { en: 'Min CI (w)', sr: 'Min CI (w)' },
  'map.maxCi':            { en: 'Max CI (w)', sr: 'Maks CI (w)' },
  'map.legendTitle':      { en: 'Chronity Index (weighted) · Spectral Scale', sr: 'Hronitetni indeks (ponderisan) · Spektralna skala' },
  'map.legendSplitNote':  { en: '\u2190 CI \u00d7 PSM=1.0 · 1.0\u20131.5 = PSM &gt; 1.0 (national/UNESCO) \u2192', sr: '\u2190 CI \u00d7 PSM=1.0 · 1.0\u20131.5 = PSM &gt; 1.0 (nacionalni/UNESCO) \u2192' },

  // ── ATRC_CI_Map.html: dynamic alerts/confirms/status text ──
  'map.alert.cityRequired':     { en: 'City code is required (e.g. HN, KT)', sr: 'Kod grada je obavezan (npr. HN, KT)' },
  'map.alert.zoneIdRequired':   { en: 'Zone ID is required', sr: 'Zone ID je obavezan' },
  'map.alert.needThreeVertices':{ en: 'Draw at least 3 vertices first', sr: 'Prvo nacrtajte bar 3 tačke' },
  'map.alert.farFromOtherZones':{ en: 'This contour is ~{km} km from other "{city}" zones.\n\nTick the confirmation checkbox above if the location is really correct, or fix the City code.', sr: 'Ova kontura je ~{km} km od drugih "{city}" zona.\n\nOznačite polje za potvrdu iznad ako je lokacija zaista tačna, ili ispravite kod grada.' },
  'map.alert.centralMustBe001': { en: 'Central zone must use number ···001 (got ···{num}). Fix the Zone ID or uncheck "central".', sr: 'Centralna zona mora koristiti broj ···001 (dobijeno ···{num}). Ispravite Zone ID ili isključite "central".' },
  'map.alert.reserved001':      { en: '···001 is reserved for the central/historic core zone. Check "central" above, or change the Zone ID number.', sr: '···001 je rezervisano za centralnu/istorijsku jezgro zonu. Označite "central" iznad, ili promenite broj u Zone ID.' },
  'map.confirm.replaceCentral': { en: '"{other}" is currently marked central for {city} in this session. Make "{name}" central instead?', sr: '"{other}" je trenutno označena kao centralna za {city} u ovoj sesiji. Da li "{name}" postane centralna umesto nje?' },
  'map.alert.finishFirst':      { en: 'Finish or cancel the current drawing first.', sr: 'Prvo završite ili otkažite trenutno crtanje.' },
  'map.confirm.deleteZone':     { en: 'Delete zone "{name}"?', sr: 'Obrisati zonu "{name}"?' },
  'map.emptyNoSavedYet':        { en: 'No saved zones loaded yet', sr: 'Sačuvane zone još nisu učitane' },
  'map.emptyNoSavedForCity':    { en: 'No saved zones for this city', sr: 'Nema sačuvanih zona za ovaj grad' },
  'map.alert.noSavedGeometry':  { en: 'No saved geometry found for this zone — it may predate geometry sync, or its Polygon_GeoJSON failed to parse.', sr: 'Nije pronađena sačuvana geometrija za ovu zonu — možda je starija od sinhronizacije geometrije, ili njen Polygon_GeoJSON nije uspeo da se parsira.' },
  'map.confirm.recalcAll':      { en: 'Recalculate Zone_ID for every existing object in PASSPORT_REGISTRY against the zone boundaries currently saved in the sheet?', sr: 'Ponovo izračunati Zone_ID za svaki postojeći objekat u PASSPORT_REGISTRY u odnosu na granice zona trenutno sačuvane u tabeli?' },
  'map.alert.overwriteWarning': {
    en: '"{znId}" already exists in the saved ZONES sheet{priorNote}.\n\nSaving here will OVERWRITE its contour geometry the next time you sync — even if it\'s a measured/central zone with real field data.\n\nTick the confirmation checkbox above if you really intend to update that exact zone\'s boundary, or fix the City code / Zone ID first.',
    sr: '"{znId}" već postoji u sačuvanoj ZONES tabeli{priorNote}.\n\nČuvanje ovde će PREPISATI njenu geometriju konture pri sledećoj sinhronizaciji — čak i ako je u pitanju izmerena/centralna zona sa stvarnim terenskim podacima.\n\nOznačite polje za potvrdu iznad ako zaista nameravate da ažurirate granicu baš te zone, ili prvo ispravite kod grada / Zone ID.',
  },
  'map.priorNote':              { en: ' (Prior_CI {ci})', sr: ' (Prior_CI {ci})' },
  'map.zoneCountSuffix':        { en: '{n} zone{s}', sr: '{n} zon{s}' },
  'map.badge.central':          { en: '\u2605 central', sr: '\u2605 centralna' },
  'map.badge.synced':           { en: '\u2713 synced', sr: '\u2713 sinhronizovano' },
  'map.card.alreadySaved':      { en: 'Already saved — will appear in "Edit existing saved zone" above once Google\'s CSV cache refreshes (usually a few minutes).', sr: 'Već sačuvano — pojaviće se u "Edit existing saved zone" iznad kada se Google-ov CSV keš osveži (obično nekoliko minuta).' },
  'map.card.unescoPrefix':      { en: ' · UNESCO: {status}', sr: ' · UNESCO: {status}' },
  'map.card.vertices':          { en: '{n} vertices · CI_zone: {ci}', sr: '{n} tačaka · CI_zone: {ci}' },
  'map.btn.focus':               { en: 'Focus', sr: 'Fokus' },
  'map.btn.edit':                { en: 'Edit', sr: 'Izmeni' },
  'map.btn.delete':              { en: 'Delete', sr: 'Obriši' },
  'map.card.verticesSaved':      { en: '{n} vertices (saved)', sr: '{n} tačaka (sačuvano)' },
  'map.card.noSavedGeometry':    { en: 'no saved geometry (Polygon_GeoJSON empty/unparseable)', sr: 'nema sačuvane geometrije (Polygon_GeoJSON prazan/nečitljiv)' },
  'map.btn.editSavedContour':    { en: 'Edit saved contour', sr: 'Izmeni sačuvanu konturu' },

  // ── ATRC_CI_Map.html: setEdStatus-driven status bar messages ──
  'map.geo.detected':            { en: '\ud83d\udccd Detected: {city}{muni} ({km} km from its other zones)', sr: '\ud83d\udccd Prepoznato: {city}{muni} ({km} km od ostalih njenih zona)' },
  'map.geo.detectedPlanned':     { en: '\ud83d\udccd Detected: {city}{muni} — planned settlement, no zones drawn there yet ({km} km from its approximate center)', sr: '\ud83d\udccd Prepoznato: {city}{muni} — planirano naselje, tu još nisu nacrtane zone ({km} km od njegovog približnog centra)' },
  'map.geo.notDetected':         { en: '\ud83d\udccd No known/planned settlement within {km} km — new area, City code must be entered manually.', sr: '\ud83d\udccd Nema poznatog/planiranog naselja u krugu od {km} km — nova oblast, kod grada mora biti unet ručno.' },
  'map.geo.muniSuffix':          { en: ' · {muni} Municipality', sr: ' · Opština {muni}' },
  'map.mismatch.warning':        { en: '\u26a0 This contour is ~{km} km from other "{city}" zones. Double-check the city code above — did the location change?', sr: '\u26a0 Ova kontura je ~{km} km od drugih "{city}" zona. Proverite kod grada iznad — da li se lokacija promenila?' },
  'map.snap.busy':               { en: 'Snapping contour to OSM streets/walls…', sr: 'Uklapanje konture u OSM ulice/zidove…' },
  'map.snap.ok':                 { en: '\u2713 {snapped} of {total} vertices snapped to OSM lines (\u2264{tol}m).{added}', sr: '\u2713 {snapped} od {total} tačaka uklopljeno u OSM linije (\u2264{tol}m).{added}' },
  'map.snap.zoneEdgeAppend':     { en: ' · +{n} vertices aligned to neighboring zone edges (\u2264{tol}m).', sr: ' · +{n} tačaka poravnato sa ivicama susednih zona (\u2264{tol}m).' },
  'map.snap.curvePointsAdded':   { en: ' +{n} curve points added', sr: ' +{n} tačaka krivine dodato' },
  'map.snap.none':               { en: 'No OSM lines found within {tol}m — contour kept exactly as drawn.', sr: 'Nisu pronađene OSM linije u krugu od {tol}m — kontura je zadržana tačno onako kako je nacrtana.' },
  'map.snap.err':                { en: '\u2715 OSM snap unavailable ({err}) — contour kept exactly as drawn, nothing lost.', sr: '\u2715 OSM uklapanje nedostupno ({err}) — kontura je zadržana tačno onako kako je nacrtana, ništa nije izgubljeno.' },
  'map.sync.sending':            { en: 'Sending {n} zone(s) to the sheet…', sr: 'Slanje {n} zona(e) u tabelu…' },
  'map.sync.saved':              { en: '\u2713 Saved {n} zone(s). {priorLines}', sr: '\u2713 Sačuvano {n} zona(e). {priorLines}' },
  'map.sync.err':                { en: '\u2715 {error}', sr: '\u2715 {error}' },
  'map.sync.networkErr':         { en: '\u2715 Network error: {error}', sr: '\u2715 Greška mreže: {error}' },
  'map.recalc.busy':             { en: 'Recalculating…', sr: 'Ponovno izračunavanje…' },
  'map.recalc.noChanges':        { en: '\u2713 No changes needed.', sr: '\u2713 Nisu potrebne izmene.' },
  'map.recalc.updated':          { en: '\u2713 Updated {n} object(s):<br>{lines}', sr: '\u2713 Ažurirano {n} objekat(a):<br>{lines}' },
  'map.recalc.err':              { en: '\u2715 {error}', sr: '\u2715 {error}' },
  'map.recalc.networkErr':       { en: '\u2715 Network error: {error}', sr: '\u2715 Greška mreže: {error}' },
  'map.sync.priorLine':          { en: '{zoneId}: {value}', sr: '{zoneId}: {value}' },
  'map.sync.priorCiValue':       { en: 'Prior_CI {ci}', sr: 'Prior_CI {ci}' },
  'map.sync.noPrior':            { en: 'central / no prior', sr: 'centralna / bez prethodne' },
};

/**
 * t(key, vars) — for JS-driven text that changes too often to live as a
 * static data-i18n element (GPS status, error messages, etc.). Looks up
 * the CURRENT language automatically; call this fresh every time you set
 * a message, don't cache the result.
 *
 * Usage: t('field.status.good', { acc: 12 }) -> "Good · ±12 m" (or the
 * Serbian equivalent), substituting {acc} etc. from the vars object.
 */
function t(key, vars) {
  const entry = TRANSLATIONS[key];
  if (!entry) return key;
  const lang = document.documentElement.getAttribute('lang') || 'en';
  let str = entry[lang] || entry.en;
  if (vars) {
    Object.keys(vars).forEach(k => { str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]); });
  }
  return str;
}

function detectLanguage() {
  const saved = localStorage.getItem('atrc-lang');
  if (saved && LANGS.includes(saved)) return saved;
  const nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
  return nav.startsWith('sr') ? 'sr' : 'en';
}

// Set immediately, synchronously, at script-load time — not deferred to
// DOMContentLoaded. document.documentElement always exists (even before
// <body> is parsed), and t() reads this attribute to pick a language, so
// it needs to be correct from the very first call. field.html in
// particular calls getLocation() -> setStatus() -> t() synchronously at
// load, before DOMContentLoaded fires; if this were set later, that very
// first status message would always show in English regardless of the
// detected language.
document.documentElement.setAttribute('lang', detectLanguage());

function applyLanguage(lang) {
  document.documentElement.setAttribute('lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const entry = TRANSLATIONS[key];
    if (!entry) return;
    // innerHTML, not textContent: a few entries (like note.body) carry
    // simple inline markup (<code>) that needs to survive translation.
    // Every string here is hand-written in this file, not user input, so
    // this is safe.
    el.innerHTML = entry[lang] || entry.en;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const entry = TRANSLATIONS[key];
    if (!entry) return;
    el.setAttribute('placeholder', entry[lang] || entry.en);
  });
  document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function setLanguage(lang) {
  if (!LANGS.includes(lang)) return;
  localStorage.setItem('atrc-lang', lang);
  applyLanguage(lang);
  document.dispatchEvent(new CustomEvent('atrc:langchange', { detail: { lang: lang } }));
}

function initLangToggle() {
  document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const lang = detectLanguage();
  applyLanguage(lang);
  initLangToggle();
  // Same event manual switches dispatch — without this, any element that
  // gets its real content set by JS *before* DOMContentLoaded fires (GPS
  // status, results count, etc.) gets silently clobbered back to its
  // static placeholder text right here, and nothing ever fixes it unless
  // the person happens to also toggle the language manually afterward.
  // Found this exact bug in field.html's status text and registry.html's
  // results count while testing — this single fix covers every page that
  // registers an atrc:langchange listener, current and future, rather
  // than requiring each page to carefully avoid data-i18n on any element
  // that's also dynamically managed.
  document.dispatchEvent(new CustomEvent('atrc:langchange', { detail: { lang: lang } }));
});
