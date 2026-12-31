/* le pagine hanno solo alcune sezioni: dove manca un elemento si usa un finto elemento che non fa nulla */
const VUOTO = new Proxy(function(){}, { get:(t,k) => k===Symbol.toPrimitive ? () => '' : k===Symbol.iterator ? function*(){} : VUOTO, set:() => true, apply:() => VUOTO });
{ const o = IntersectionObserver.prototype.observe; IntersectionObserver.prototype.observe = function(el){ if(el instanceof Element) return o.call(this, el); }; }
const SUFFIX = '';
const PG = p => p + '/' + SUFFIX;
/* =====================================================================
   CONTENUTI: per aggiornare il sito si modifica solo questa parte
   ===================================================================== */

/* GIRADISCHI. Le playlist Spotify si incollano qui.
   Per far suonare un brano intero sul sito (anche da iPhone) metti il file nella cartella audio
   e aggiungi audio:"audio/nome.mp3" al disco. Senza file si usa il player di Spotify. */
const PLAYLIST_JNESS = "https://open.spotify.com/playlist/3frRH5JXYEM81qAYekFD7Y";
const PROVA = false;

const ALBUM = {
  titolo:"Terra Amara", artista:"Jness", tipo:"Album", anno:"2026", cover:"terra-amara",
  url:"https://open.spotify.com/intl-it/album/4Ge1lB25cKnkruiCWQ1hkX",
  tracce:[["Cartine e Malesangue","3:37"],["Trattoria","1:30"],["Rimessa Style","2:51"],["Terra Amara","2:28"],["Dalle Wagliò, feat. Demos One","3:01"],["Pecc’ BlaBla","2:00"],["M n’aggia scé","2:09"]]
};

/* Dalla più recente. La prima compare in apertura e nella striscia in alto.
   [titolo, chi (sigle), mese e anno, immagine in img/r-….webp oppure "", codice del post Instagram, link per ascoltare]
   Se il link per ascoltare manca, si apre il post Instagram. */
const SP = id => `https://open.spotify.com/intl-it/album/${id}`;
const ytLink = id => `https://www.youtube.com/watch?v=${id}`;
const PL = id => `https://www.youtube.com/playlist?list=${id}`;
const USCITE = [
  ["Step In",                 ["jness","ghost"],  "dic 2026","step-in",      "stepin",      SP("1AnhTn9vgegADghbUXorig")],
  ["Cammino (passi)",        ["klefyl"],         "nov 2026","cammino",      "DgC3QMeBc7E", ytLink("suvm0-bA5aY")],
  ["Pecc’ BlaBla",           ["jness"],          "ott 2026","pecc",         "DfFENhUT75p", ytLink("YAVmYz-UAE0")],
  ["Yes Broder",             ["demos"],          "ott 2026","d-nome",       "DeeVV9Qh7l3", ytLink("W9H_Wa830c8")],
  ["2 Settembre",            ["klefyl","demos"], "ott 2026","settembre-uff","DcyuXzxNoC2", SP("1mzMcanEzBdwfA8DKVzRk4")],
  ["Cartoncino",             ["lello"],          "ott 2026","cartoncino",   "DeJhQkRhZRQ"],
  ["Sind",                   ["demos"],          "set 2026","sind",         "Dd6SNoRhiTZ", ytLink("xqe4IWcFGQE")],
  ["Terra Amara",            ["jness"],          "lug 2026","@terra-amara", "",            SP("4Ge1lB25cKnkruiCWQ1hkX")],
  ["Fratellì",               ["jness","ghost"],  "giu 2026","fratelli-uff", "DZZm9w_jG3k", SP("5iVYM1wT7Fsvv4TCU08gN2")],
  ["La nascita di Venere",   ["klefyl"],         "giu 2026","venere-uff",   "DZNRuG0oy9h", SP("4Mp6h8x5C2QCCkhlTOhos1")],
  ["Persona X",              ["jness"],          "mag 2026","persona-x",    "DYmScoIsj9q"],
  ["24H",                    ["klefyl"],         "mag 2026","h24",          "DYchYB0Myku"],
  ["Occhi aperti",           ["jness"],          "mag 2026","occhi-aperti", "DYCWMjbxBFl"],
  ["Av Arrvè",               ["jness"],          "mar 2026","avarrve-uff",  "DWoOZm7xv26", SP("0Czuk1QPHuRpjfbDgB1cfN")],
  ["War Zone RMX",           ["demos"],          "mar 2026","warzone",      "DWJvmqgDCea"],
  ["CONTAINER",              ["jness"],          "gen 2026","container",    "",            SP("134CWUXkWMRzPCQEZUACVl")],
  ["Figli delle sbandate",   ["klefyl"],         "ott 2025","sbandate",     "DQZoY1kCJm8", ytLink("uAKJx_R9U5c")],
  ["Da Heartbreaka",         ["jness"],          "ott 2025","heartbreaka",  "DP3qKt5CCVx", ytLink("-7aIOyXHQy0")],
  ["Secret Punch freestyle", ["demos"],          "set 2025","secret-punch", "DOa7a1yDCnt"],
  ["Il Protettore Challenge", ["lello"],         "ago 2025","protettore",   "DN-nEWoiHxY"],
  ["Piranha",                ["jness"],          "ago 2025","piranha",      "",            SP("7cxKMpssPoqKQ4dkyWCn18")],
  ["Minivan",                ["jness"],          "mag 2025","minivan",      "DJ1Zj1DI2Y5", SP("7pNjOWtrU3Tn8xxrf7jifm")],
  ["Ragazzi in crisi",       ["jness"],          "apr 2025","ragazzi",      "DH5ywucqHJz", PL("PLZeSreuQe-YSqymvsLU6bbW9ssqW_RWk6")],
  ["Eyes Are Blind",         ["jness"],          "nov 2024","eyes",         "",            SP("4VLWEAELykt2lSGj42GJDn")],
  ["Ragnatele",              ["jness"],          "ott 2024","ragnatele",    "",            SP("6zIpV0XJJesMkPJPEvZRKE")],
  ["Two Step",               ["jness"],          "set 2024","twostep",      "",            SP("2KUVes3puTGeI4ROsUuj9F")],
  ["JUMP",                   ["jness"],          "ago 2024","jump",         "",            SP("6rLl1xhClrUyOKcUFvUlXW")],
  ["Buio",                   ["jness"],          "giu 2024","buio",         "",            SP("7vgkK4JciZbfNUwyvvtgwH")],
  ["4 Cose",                 ["jness"],          "mag 2024","quattrocose",  "",            SP("5HW6BSxxewSJH7sOJ4hTQZ")],
  ["Doppia Luna Mixtape",    ["jness"],          "2023",    "doppia-luna",  "",            PL("PLZeSreuQe-YSfiPKJyESpqz8q8Ot1xMWs")]
];

/* GEENOCYPHER: si annunciano 5 edizioni alla volta.
   annunciato:false mostra solo la data della prima; con true compaiono tutte.
   modalita e iscrizione: scrivile tra le virgolette quando sono decise. */
/* CLASSIFICA del campionato GeenoCypher: nome e punti. Si aggiorna a mano dopo ogni edizione. Per nasconderla: const CLASSIFICA = null; */
const CLASSIFICA = { aggiornata:"2026-12-30", punti:[["Jness",9],["Coma",6],["Slender",5],["Big Lello",5],["Triste Vendetta",3],["Haine",3],["Kim",2],["Strange",2],["Snow",2],["Pinoski",1],["Obbo",1],["Direttore",1],["Zerosaints",1],["Fax",1]] };
const CYPHER = {
  giorno:"Giovedì", ora:"20:30", luogo:"Colibrì, Fasano",
  programma:"Dicembre", frase:"5 edizioni, un solo campionato", annunciato:true,
  edizioni:[
    { n:71, data:"2026-12-03", modalita:"modalità classica", iscrizione:"iscrizione gratuita" },
    { n:72, data:"2026-12-10", modalita:"modalità classica", iscrizione:"iscrizione gratuita" },
    { n:73, data:"2026-12-17", modalita:"personaggio da interpretare 2v2", iscrizione:"iscrizione gratuita" },
    { n:74, data:"2026-12-23", modalita:"love (no insulti)", iscrizione:"iscrizione gratuita" },
    { n:75, data:"2026-12-29", modalita:"modalità classica", iscrizione:"iscrizione 5€, montepremi 100€ + totale iscrizioni" }
  ]
};

/* IN PRIMO PIANO: compare in apertura e in cima alle uscite. Per toglierlo: const FOCUS = null; */
const FOCUS = {
  titolo:"L’ora del babà", chi:"DJ Skizo, Dj Ghost aka Steeni, Jness, GENTLE T", breve:"DJ Skizo con Jness",
  disco:"Kamikaze", anno:"2026", artisti:["jness"], cover:"kamikaze",
  url:"https://open.spotify.com/intl-it/track/1AXZeQN2u3xkT3Szd3rBvv"
};

/* LIVE: data come anno-mese-giorno. Il sito divide da solo passati e futuri.
   top:true = live in evidenza. Le date del GeenoCypher arrivano dal blocco CYPHER. */
const LIVE = [
  { data:"2026-02-19", nome:"YKTS Live Show",     dove:"LOGG, Cisternino",        ig:"DUspznXirny",
    galleria:[["crew-logg","Al microfono durante lo YKTS Live Show","v"]] },
  { data:"2026-03-20", nome:"Hip Hop in Town",    dove:"Kambusa, Monopoli",       ig:"DWPLExzChPs", top:true,
    galleria:[["ev-kambusa-1","Kambusa, Monopoli, foto 1","v"],["ev-kambusa-2","Kambusa, Monopoli, foto 2","v"],["ev-kambusa-3","Kambusa, Monopoli, foto 3","h"],["ev-kambusa-4","Kambusa, Monopoli, foto 4","v"],["ev-kambusa-5","Kambusa, Monopoli, foto 5","h"],["ev-kambusa-6","Kambusa, Monopoli, foto 6","h"],["live-kambusa","Kambusa, Monopoli. Foto di Mauro Di Bari","v"]] },
  { data:"2026-05-09", nome:"YKTS Live",          dove:"Villa Comunale, Fasano",  ig:"DX1QhNmiquc", nota:"Con Fasano Antirazzista, per Prove di Volo",
    galleria:[["ev-villa-1","Villa Comunale, Fasano, foto 1","h"],["ev-villa-2","Villa Comunale, Fasano, foto 2","h"],["ev-villa-3","Villa Comunale, Fasano, foto 3","h"],["ev-villa-4","Villa Comunale, Fasano, foto 4","v"],["ev-villa-5","Villa Comunale, Fasano, foto 5","v"],["ev-villa-6","Villa Comunale, Fasano, foto 6","v"]] },
  { data:"2026-05-23", nome:"Art in Progress",    dove:"Putignano",               ig:"DX9FQpgKaWt",
    galleria:[["ev-putignano-1","Art in Progress, Putignano, foto 1","h"],["ev-putignano-2","Art in Progress, Putignano, foto 2","h"],["ev-putignano-3","Art in Progress, Putignano, foto 3","h"],["ev-putignano-4","Art in Progress, Putignano, foto 4","h"],["ev-putignano-5","Art in Progress, Putignano, foto 5","h"]] },
  { data:"2026-05-25", nome:"Giornata dell’Arte", dove:"Monopoli",                ig:"DX9FQpgKaWt",
    galleria:[["ev-monopoli-1","Giornata dell’Arte, Monopoli, foto 1","h"],["ev-monopoli-2","Giornata dell’Arte, Monopoli, foto 2","v"],["ev-monopoli-3","Giornata dell’Arte, Monopoli, foto 3","h"],["ev-monopoli-4","Giornata dell’Arte, Monopoli, foto 4","v"],["ev-monopoli-5","Giornata dell’Arte, Monopoli, foto 5","v"],["ev-monopoli-6","Giornata dell’Arte, Monopoli, foto 6","v"]] },
  { data:"2026-07-04", nome:"Strada Chiusa", dove:"Via Monteschiavo, Acquaviva delle Fonti", ig:"DabFcSbDhyV", top:true, credito:"MacroLab Productions",
    nota:"Tredicesima edizione, con Havoc dei Mobb Deep. C’eravamo anche noi",
    galleria:[["sc-2","Strada Chiusa, Acquaviva delle Fonti: sul palco davanti al pubblico","h"],["sc-4","Strada Chiusa: dal palco, con la consolle","h"],["sc-1","Strada Chiusa: al microfono","h"],["sc-3","Strada Chiusa: di profilo al microfono","h"],["sc-5","Strada Chiusa: foto di gruppo","h"],["sc-6","Strada Chiusa: sul palco, di spalle","h"]] },
  { data:"2026-07-30", nome:"Un anno di GeenoCypher", dove:"Palazzetto dello Sport, Fasano", ig:"DbqE6vdqCDq", top:true, credito:"Mauro Di Bari",
    galleria:[["anno-1","Un anno di GeenoCypher: al microfono davanti al pubblico","v"],["anno-2","Un anno di GeenoCypher: mani alzate tra il pubblico","v"],["anno-3","Un anno di GeenoCypher: il cerchio intorno al microfono","v"],["anno-4","Un anno di GeenoCypher: in consolle","v"]] },
  { data:"2026-12-12", nome:"All Rightz Jam", dove:"Gremium MC, Via D’Arignano 3/B, Foggia. Dalle 17:00", ig:"DgLFip8EaDA", top:true, evidenza:true, img:"ev-allrightz-n", pos:"100% 40%", poster:"ev-allrightz", riga:"YKTS live con Jness e Demos One", alt:"Locandina di All Rightz Jam, 12 dicembre 2026, Foggia",
    nota:"YKTS live con Jness e Demos One. Ospite da New York: Afu‑Ra", breve:"Gremium MC, Foggia. Live con Jness e Demos One", ospite:"Ospite da New York: Afu‑Ra" },
  { data:"2027-01-04", nome:"Live at Kambusa", dove:"Kambusa Rock Bar, Monopoli. Ore 21:00", luogo:"Kambusa Rock Bar, Monopoli", ora:"21:00", artisti:["Jness","Demos One","Klefyl"], ig:"", top:true, evidenza:true, img:"ev-kambusa-n", pos:"45% 30%", poster:"ev-kambusa-poster",
    riga:"YKTS Live con Jness, Demos One e Klefyl", ospite:"Presentato da Karovan", breve:"Kambusa Rock Bar, Monopoli, ore 21:00. Jness, Demos One e Klefyl",
    nota:"YKTS Live con Jness, Demos One e Klefyl. Presentato da Karovan", alt:"Locandina di YKTS Live at Kambusa Rock Bar, 4 gennaio 2027, ore 21:00, Monopoli: Jness, Demos One, Klefyl. Presentato da Karovan" }
];

/* CONTATTI: BOOKING_MAIL vuota = il booking apre i messaggi di Instagram.
   Scrivi l'indirizzo solo dopo aver controllato che la casella riceva. */
const DM = "https://ig.me/m/ykts_sistema";
const BOOKING_MAIL = "";

const IGP = u => `https://www.instagram.com/${u}/`;
const ARTISTI = {
  jness:  { nome:"Jness",     link:[["Instagram",IGP("jness.ykts")],["Spotify","https://open.spotify.com/intl-it/artist/74J5cSFTDa8E4sgVwgbf77"],["YouTube","https://www.youtube.com/@jness.3eye"],["SoundCloud","https://on.soundcloud.com/Aug1WHDoUmxcuGH2A"],["Tutti i link","https://linktr.ee/Jness.3eye"]] },
  demos:  { nome:"Demos One", link:[["Instagram",IGP("demos_ykts")],["YouTube","https://www.youtube.com/@demos_one"],["Spotify","https://open.spotify.com/intl-it/artist/2HMP2duPmWP2PTuoUwvVT4"]] },
  klefyl: { nome:"Klefyl",    link:[["Instagram",IGP("klefyl")],["Spotify","https://open.spotify.com/intl-it/artist/0C9wD61ffQuZcCrpLTS1po"],["YouTube","https://www.youtube.com/@klefyl"],["Tutti i link","https://linktr.ee/klefyl"]] },
  lello:  { nome:"Big Lello", link:[["Instagram",IGP("biglello.ykts")]] },
  myki:   { nome:"mickk",     link:[["Instagram",IGP("miky_ciampi")],["Spotify","https://open.spotify.com/intl-it/artist/03VRBPZbPSTWpbd4NmPSvI"]], produzioni:["DgC3QMeBc7E","DfFENhUT75p","DeeVV9Qh7l3","Dd6SNoRhiTZ","album","DZNRuG0oy9h","DWoOZm7xv26"] },
  sgabbo: { nome:"sgabbo",    link:[["Instagram",IGP("sgabbo__")],["Spotify","https://open.spotify.com/intl-it/artist/1LBpn6jeva6rWsEsn6QwnH"]], produzioni:["DgC3QMeBc7E","DfFENhUT75p","DeeVV9Qh7l3","Dd6SNoRhiTZ","album","DZNRuG0oy9h","DWoOZm7xv26"] },
  ghost:  { nome:"Ghost",     nota:"Ghost aka Steeni, DJ e producer di Alien Army. Due volte campione italiano DMC e IDA.", link:[["Instagram",IGP("djghost_pvm")],["Spotify","https://open.spotify.com/intl-it/artist/6ztRFZRLvogVldoYGP8PGO"]], produzioni:["stepin","focus","DZZm9w_jG3k","DYmScoIsj9q","DYCWMjbxBFl"] }
};
const CANTANTI = ["jness","demos","klefyl","lello"], PRODUTTORI = ["ghost","myki","sgabbo"];

/* TAGLIE PROVVISORIE: con true le taglie NON si vedono (sono numeri di prova).
   Quando inserisci quelle vere, scrivi false e compaiono. */
const TAGLIE_PROVVISORIE = true;
const MISURE = ["S","M","L","XL"];

/* stato del drop: "ultimi" oppure "soldout". Per un singolo colore finito: esauriti:["nera"] */
const DROPS = [
  { nome:"Drop YKTS", arte:"art-tag", stato:"ultimi", prodotti:[
    { nome:"Box logo", opzioni:[["Maglia",["nera","bianca"]]], esauriti:[],
      taglie:{ "nera":{M:2,L:2,XL:1}, "bianca":{S:1,M:2,L:2} },
      foto:{ "nera":["box-nera-1"], "bianca":["box-bianca-1","box-bianca-2"] } },
    { nome:"Maxi grafica", grafica:"@dise.ise", opzioni:[["Maglia",["nera","bianca"]]], esauriti:[],
      taglie:{ "nera":{L:2,XL:2}, "bianca":{M:1,L:2,XL:1} },
      foto:{ "nera":["maxi-nera-fronte"], "bianca":["maxi-bianca-retro","maxi-bianca-fronte"] } }
  ]},
  { nome:"GeenoCypher", stato:"soldout", quando:"estate 2026", prodotti:[
    { nome:"Tee GeenoCypher", opzioni:[["Maglia",["nera","bianca"]],["Logo",["rosa","bianco e nero"]]],
      foto:{
        "nera|rosa":["geeno-nera-rosa","geeno-dettaglio","geeno-indossate"],
        "nera|bianco e nero":["geeno-nera-bn","geeno-gruppo"],
        "bianca|rosa":["geeno-bianca-rosa","geeno-etichetta"],
        "bianca|bianco e nero":["geeno-bianca-bn","geeno-indossate"]
      } }
  ]}
];

/* FOTO in fondo al sito, collettivo e live (non le serate del cypher): [file, descrizione] */
const FOTO = [
  ["crew-merch","Il gruppo con le tee GeenoCypher"],["crew-villa","Il gruppo sulla scalinata, Fasano, maggio 2026"],
  ["crew-set","Sul set di un videoclip"],["crew-parco","Foto di gruppo al parco"],
  ["crew-palco","Sul palco al tramonto"],["crew-milano","Il gruppo in trasferta a Milano"]
];
/* ARCHIVIO MERCH, dal più recente. Le tee GeenoCypher arrivano da DROPS (stato "soldout"). */
const ARCHIVIO = [
  { nome:"Fasano Antirazzista", quando:"maggio 2026", storia:"Tee in edizione limitata con Fasano Antirazzista, a sostegno di Prove di Volo.",
    foto:[["m-anti-retro","Tee Fasano Antirazzista, retro"],["m-anti-fronte","Tee Fasano Antirazzista, davanti"],["m-anti-dj","La tee Fasano Antirazzista in console"],["m-anti-pila","Le tee Fasano Antirazzista"]] },
  { nome:"Felpa Ragnatele", quando:"ottobre 2024", storia:"La felpa del release party di Ragnatele.",
    foto:[["m-ragna-a","La felpa Ragnatele, davanti e dietro"],["m-ragna-b","Il retro della felpa al release party"],["m-ragna-d","La stampa sul retro, in console"]] },
  { nome:"You Know The Slang", quando:"estate 2024", storia:"Le prime tee. Sul retro il disegno di @neenfale.",
    foto:[["m-ykts-retro","Le prime tee, il disegno sul retro"],["m-ykts-fronte","Le prime tee, il logo davanti"],["m-ykts-mare","Le prime tee sugli scogli"],["m-ykts-seduto","La prima tee, il logo davanti"]] }
];
/* foto che scorrono in apertura */
const APERTURA = [
  /* [foto verticale, punto, foto orizzontale, punto, "alto" = intera in cima su iPhone] */
  ["ap-1","12% 25%","ap-1d","50% 28%"],
  ["ap-2","50% 0%","ap-2d","50% 70%","alto"],
  ["ap-3","50% 20%","ap-3d","50% 85%"],
  ["ap-4","50% 20%","ap-4d","50% 25%"]
];

/* =====================================================================
   FUNZIONAMENTO
   ===================================================================== */
const $ = s => document.querySelector(s) || VUOTO;
const ext = 'target="_blank" rel="noopener"';
const IGTESTO = t => t.replace(/@([A-Za-z0-9_.]*[A-Za-z0-9_])/g, (m, u) => `<a class="ig-nome" href="https://www.instagram.com/${u}/" target="_blank" rel="noopener">${m}</a>`);
const IG = id => `https://www.instagram.com/p/${id}/`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const chi = a => a.map(k => ARTISTI[k].nome).join(' e ');
const COLORI = ["var(--red)","var(--teal)","var(--orange)"];
const copertina = (img, titolo, i) => img
  ? `<img class="cover" src="img/${img[0]==='@' ? img.slice(1) : 'r-'+img}.webp" alt="" loading="lazy" decoding="async">`
  : `<div class="cover typo" style="--c:${COLORI[i%3]}" aria-hidden="true">${titolo}</div>`;
const ascolta = u => u[5] || IG(u[4]);
const piattaforma = url => url.includes('spotify') ? 'Spotify' : url.includes('youtu') ? 'YouTube' : 'Instagram';
const scheda = (u, i) => { const [t,a,m,img] = u; return `<a class="rel" href="${ascolta(u)}" ${ext}>${copertina(img,t,i)}<strong>${t}</strong><span>${chi(a)}</span><span>${m}</span></a>`; };
const schedaPlaylist = () => `<a class="rel" href="${PLAYLIST_JNESS}" ${ext}><div class="cover typo" style="--c:var(--orange)" aria-hidden="true">This is Jness</div><strong>This is Jness</strong><span>playlist su Spotify</span></a>`;
const schedaFocus = () => `<a class="rel" href="${FOCUS.url}" ${ext}><img class="cover" src="img/${FOCUS.cover}.webp" alt="" loading="lazy"><strong>${FOCUS.titolo}</strong><span>${FOCUS.breve}</span><span>${FOCUS.anno}</span></a>`;
const schedaAlbum = () => `<a class="rel" href="${ALBUM.url}" ${ext}><img class="cover" src="img/${ALBUM.cover}.webp" alt="" loading="lazy"><strong>${ALBUM.titolo}</strong><span>${ALBUM.artista}</span><span>${ALBUM.tipo}, ${ALBUM.anno}</span></a>`;

/* date del cypher, calcolate sul giorno di oggi in Italia */
const oggi = new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const giornoDi = (iso, opz) => new Intl.DateTimeFormat('it-IT',{timeZone:'UTC',...opz}).format(new Date(iso+'T12:00:00Z'));
const breve = iso => giornoDi(iso,{weekday:'short',day:'numeric',month:'short'});
const prossima = CYPHER.edizioni.findIndex(e => e.data>=oggi);
const visibile = i => CYPHER.annunciato || i===0;

document.querySelectorAll('.booking-link').forEach(a => { a.href = BOOKING_MAIL ? `mailto:${BOOKING_MAIL}` : DM; if(!BOOKING_MAIL){ a.target = '_blank'; a.rel = 'noopener'; } });
if(BOOKING_MAIL){ $('#mail').textContent = BOOKING_MAIL; $('#mail').hidden = false; }

/* ultima uscita in apertura */
const [t0,a0,,img0] = USCITE[0];
const ed = CYPHER.edizioni[prossima];

/* live: quelli in arrivo in elenco, quelli fatti come copertine che aprono le foto */
const parti = (iso) => ({ g:giornoDi(iso,{day:'numeric'}), m:giornoDi(iso,{month:'short'}).replace('.',''), a:iso.slice(0,4) });
const eventi = LIVE.concat(CYPHER.edizioni.map((e,i) => ({...e,i})).filter(e => e.data>=oggi && visibile(e.i)).map(e => ({
  data:e.data, nome:`GeenoCypher ${e.n}`, dove:CYPHER.luogo, nota:[`Ore ${CYPHER.ora}`, e.modalita, e.iscrizione].filter(Boolean).join(', '), ig:"" })))
  .sort((a,b) => a.data.localeCompare(b.data));
const primoFuturo = eventi.findIndex(e => e.data>=oggi);
$('#arrivo').innerHTML = eventi.filter(e => e.data>=oggi && !/cypher/i.test(e.nome)).map(e => { const d = parti(e.data);
  if(e.evidenza){ const g = giornoDi(e.data,{weekday:'long',day:'numeric',month:'long'}); const quando = e.data===oggi ? 'Stasera' : g[0].toUpperCase()+g.slice(1);
    return `<li class="evidenza"><a class="banner" href="${e.ig ? IG(e.ig) : "https://www.instagram.com/ykts_sistema/"}" ${ext}><span class="tag">${quando}${e.ora ? ", ore "+e.ora : ""}</span><strong>${e.nome}</strong><span class="dove">${e.luogo||e.dove}</span>`
      + (e.artisti ? `<span class="artisti">${e.artisti.map(a => `<b>${a}</b>`).join("")}</span>` : `<span class="live">${e.riga||""}</span>`)
      + (e.ospite ? `<span class="ospite">${e.ospite}</span>` : '')
      + `<img class="poster" src="img/${e.poster}.webp" alt="${e.alt||("Locandina di "+e.nome)}" loading="lazy"><span class="vai">${e.ig ? "Il post dell’evento" : "Aggiornamenti su Instagram"}</span></a></li>`; }
  return `<li><time datetime="${e.data}"><b>${d.g}</b><span>${d.m}${d.a!==oggi.slice(0,4)?` ${d.a}`:''}</span></time><div><strong>${e.data===oggi?'Stasera: ':''}${e.nome}</strong><small>${[e.dove,e.nota].filter(Boolean).join('. ')}</small></div></li>`; }).join('')
  || '<li><time></time><div><strong>Nuove date in arrivo</strong></div></li>';
const passati = eventi.filter(e => e.data<oggi && (e.galleria || e.scheda) && !/cypher/i.test(e.nome)).reverse();
const quandoEv = e => giornoDi(e.data,{day:'numeric',month:'long',year:'numeric'});
passati.forEach((e,i) => {
  const largo = i===0 || (i===passati.length-1 && (passati.length-1)%2===1);
  if(!e.galleria){
    const a = document.createElement('a'); a.href = e.scheda; a.target = '_blank'; a.rel = 'noopener';
    a.className = `fatto nofoto${largo?' largo':''}`;
    a.innerHTML = `<small class="tag">In evidenza</small><strong>${e.nome}</strong><small>${e.dove}</small><small>${quandoEv(e)}</small><p>${e.nota||''}</p><span class="vai">Scheda dell’evento</span>`;
    $('#fatti').appendChild(a); return;
  }
  const b = document.createElement('button'); b.type = 'button';
  b.className = `fatto${largo?' largo':''}`;
  b.innerHTML = `<img src="img/${e.galleria[0][0]}.webp" alt="" loading="lazy" decoding="async"><strong>${e.nome}</strong><small>${e.dove}</small><small>${giornoDi(e.data,{day:'numeric',month:'short'}).replace('.','')}, ${e.galleria.length>1?`${e.galleria.length} foto`:'1 foto'}</small>`;
  b.onclick = () => vopen(e.galleria, 0, box => { box.innerHTML = `<h3>${e.nome}</h3><p>${[e.dove, quandoEv(e), e.nota].filter(Boolean).join('. ')}${e.credito?`. Foto: ${e.credito}`:''}</p>${e.ig?`<a class="btn" href="${IG(e.ig)}" ${ext}>Il post su Instagram</a>`:''}`; });
  $('#fatti').appendChild(b);
});

const pross = eventi[primoFuturo];
const nascosta = ed && !visibile(prossima) && (!pross || ed.data < pross.data);
const biglietto = (iso, titolo, dove, ora, href) => {
  const giorno = giornoDi(iso,{weekday:'long'}), n = $('#next');
  const quando = iso===oggi ? 'Stasera' : giorno[0].toUpperCase()+giorno.slice(1);
  n.href = href;
  n.innerHTML = `<span class="data"><b>${parti(iso).g}</b><span>${parti(iso).m}</span></span><span class="info"><strong>${titolo}</strong><span>${quando}${ora?`, ore ${ora}`:''}</span><span>${dove}</span></span>`;
  n.hidden = false;
};
if(nascosta) biglietto(ed.data, 'GeenoCypher', CYPHER.luogo, CYPHER.ora, PG('cypher'));
else if(pross){
  const cy = pross.nome.startsWith('GeenoCypher');
  biglietto(pross.data, pross.nome, pross.dove, cy ? CYPHER.ora : '', cy ? PG('cypher') : PG('live'));
}

/* foto in apertura */
const slides = $('#slides');
slides.innerHTML = APERTURA.map(([f,pos,fd,posd,tipo],i) => `<picture><source media="(min-width:820px) and (orientation:landscape)" srcset="img/${fd}.webp"><img src="img/${f}.webp" alt="" style="--pm:${pos};--pd:${posd}" class="${[tipo||'', i?'':'on'].join(' ').trim()}" ${i?'loading="lazy"':'fetchpriority="high"'}></picture>`).join('');
const foto = slides.querySelectorAll('img');
let cur = 0, timer = 0, heroVisible = true;
const next = () => { const im = foto; const n = (cur+1)%im.length; im[n].loading='eager'; if(!im[n].complete) return; im[cur].classList.remove('on'); im[n].classList.add('on'); cur = n; };
const auto = () => { clearInterval(timer); if(!calm && heroVisible && !document.hidden) timer = setInterval(next, 3200); };
foto.forEach(i => i.loading='eager');
$('#inizio').addEventListener('click', e => { if(!e.target.closest('a')){ next(); auto(); } });
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; auto(); }).observe($('#inizio'));
document.addEventListener('visibilitychange', auto);

/* visore a tutto schermo */
const viewer = $('#viewer'), vtrack = $('#vtrack');
let opener = null, pushed = false, vlist = [], posto = 0;
/* a tutto schermo si carica la versione grande, solo per la foto aperta e quelle accanto */
const HD = new Set(["felpe-1", "felpe-2", "felpe-3", "felpe-4", "felpe-5", "felpe-6", "crew-milano", "crew-palco", "crew-parco", "crew-villa", "ev-kambusa-1", "ev-kambusa-2", "ev-kambusa-3", "ev-kambusa-4", "ev-kambusa-5", "ev-kambusa-6", "ev-monopoli-1", "ev-monopoli-2", "ev-monopoli-3", "ev-monopoli-4", "ev-monopoli-5", "ev-monopoli-6", "ev-putignano-1", "ev-putignano-2", "ev-putignano-3", "ev-putignano-4", "ev-putignano-5", "ev-villa-1", "ev-villa-2", "ev-villa-3", "ev-villa-4", "ev-villa-5", "ev-villa-6", "m-anti-dj", "m-ragna-a", "m-ragna-b", "m-ragna-d", "m-ykts-fronte", "m-ykts-mare", "m-ykts-retro", "m-ykts-seduto"]);
const vload = n => [n-1,n,n+1].forEach(i => { const im = vtrack.children[i] && vtrack.children[i].firstElementChild; if(im && !im.getAttribute('src')) im.src = im.dataset.src; });
const vmark = () => { const n = Math.round(vtrack.scrollLeft/(vtrack.clientWidth||1)); vload(n); $('#vcount').textContent = vlist.length>1 ? `${n+1} / ${vlist.length}` : ''; };
function vfill(list, start=0){
  vlist = list;
  vtrack.innerHTML = list.map(([f,alt]) => `<div class="v-slide"><img data-src="img/${HD.has(f)?'hd/':''}${f}.webp" alt="${alt}" decoding="async"></div>`).join('');
  vtrack.scrollLeft = start*vtrack.clientWidth; vload(start); vmark();
}
function vopen(list, start, info){
  opener = document.activeElement; posto = scrollY; viewer.hidden = false;
  document.documentElement.style.overflow = 'hidden';
  $('#vinfo').innerHTML = ''; if(info) info($('#vinfo'));
  vfill(list, start); $('#vclose').focus({preventScroll:true});
  try { history.scrollRestoration = 'manual'; history.pushState({v:1},''); pushed = true; } catch(e) { pushed = false; }
}
function vhide(){
  if(viewer.hidden) return; viewer.hidden = true; document.documentElement.style.overflow=''; pushed = false;
  scrollTo({top:posto, behavior:'instant'}); opener && opener.focus({preventScroll:true});
}
$('#vclose').onclick = () => { if(pushed){ try{ history.back(); }catch(e){} setTimeout(vhide,120); } else vhide(); };
addEventListener('popstate', vhide);
vtrack.addEventListener('scroll', vmark, {passive:true});
addEventListener('keydown', e => {
  if(viewer.hidden) return;
  if(e.key==='Escape') $('#vclose').click();
  if(e.key==='ArrowRight') vtrack.scrollBy({left:vtrack.clientWidth});
  if(e.key==='ArrowLeft') vtrack.scrollBy({left:-vtrack.clientWidth});
  if(e.key==='Tab'){ const f=[...viewer.querySelectorAll('button,a[href]')], i=f.indexOf(document.activeElement); e.preventDefault(); f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus(); }
});

/* merch */
const disponibili = (p, key) => p.taglie ? MISURE.filter(m => (p.taglie[key]||{})[m]>0) : [];
const finito = (drop, p, key) => drop.stato==='soldout' || (p.esauriti||[]).includes(key) || (!!p.taglie && !disponibili(p,key).length);
function apriProdotto(drop, p, key){
  const scelta = key.split('|');
  const foto = () => p.foto[scelta.join('|')].map((f,i) => [f, `${p.nome} ${scelta.join(', logo ')}, foto ${i+1}`]);
  vopen(foto(), 0, box => {
    const draw = () => {
      const key = scelta.join('|'), fuori = finito(drop,p,key), ci = disponibili(p,key);
      box.innerHTML = `<div class="v-row"><h3>${p.nome}</h3><span class="stamp">${fuori?'Sold out':'Ultimi pezzi'}</span></div>
        ${p.opzioni.map(([nome,valori],o) => `<div class="chips" role="group" aria-label="${nome}">${valori.map(v => `<button type="button" data-o="${o}" data-v="${v}" aria-pressed="${scelta[o]===v}">${nome} ${v}</button>`).join('')}</div>`).join('')}
        ${fuori || !p.taglie || TAGLIE_PROVVISORIE ? '' : `<ul class="taglie" aria-label="Taglie">${MISURE.map(m => `<li class="${ci.includes(m)?'':'no'}">${m}<span class="sr">${ci.includes(m)?' disponibile':' non disponibile'}</span></li>`).join('')}</ul>
        <p class="nota">Si prende solo dal vivo.</p>`}${!fuori && TAGLIE_PROVVISORIE ? '<p class="nota">Chiedici le taglie rimaste. Si prende solo dal vivo.</p>' : ''}
        ${p.grafica ? `<p class="nota">Grafica di ${IGTESTO(p.grafica)}</p>` : ''}
        ${fuori ? '' : `<a class="btn" href="${DM}" ${ext}>Chiedi la tua taglia</a>`}`;
      box.querySelectorAll('.chips button').forEach(b => b.onclick = () => {
        scelta[b.dataset.o] = b.dataset.v; draw(); vfill(foto());
        box.querySelector(`[data-o="${b.dataset.o}"][aria-pressed=true]`).focus({preventScroll:true});
      });
    };
    draw();
  });
}
DROPS.forEach(drop => {
  const d = document.createElement('div'); d.className = 'drop';
  const fine = drop.stato==='soldout';
  d.innerHTML = `<div class="drop-head">${drop.arte ? `<h3><span class="sr">${drop.nome}</span><img src="img/${drop.arte}.webp" alt="" loading="lazy"></h3>` : `<div><h3>${drop.nome}</h3>${drop.quando?`<p class="quando">${drop.quando}</p>`:''}</div>`}<span class="stamp">${fine?'Sold out':'Ultimi pezzi'}</span></div><div class="grid"></div>`;
  const g = d.querySelector('.grid');
  drop.prodotti.forEach(p => Object.keys(p.foto).forEach(key => {
    const [maglia, logo] = key.split('|');
    const b = document.createElement('button'); b.type='button'; b.className='tile';
    const esaurito = !fine && finito(drop,p,key), ci = disponibili(p,key);
    b.innerHTML = `<img src="img/${p.foto[key][0]}.webp" alt="" loading="lazy" decoding="async">${esaurito?'<em>Sold out</em>':''}<span><strong>${p.nome.replace(' GeenoCypher','')} ${maglia}</strong>${logo?`<small>logo ${logo}</small>`:''}${!TAGLIE_PROVVISORIE && !fine && !esaurito && ci.length ? `<small class="sizes">${ci.join('  ')}</small>` : ''}</span>`;
    b.onclick = () => apriProdotto(drop, p, key);
    g.appendChild(b);
  }));
  if(!fine) $('#drops').appendChild(d);
});
/* felpe GeenoCypher: foto dello shooting, si aprono a tutto schermo */
const FELPE = [
  ["felpe-1","Il gruppo con le felpe GeenoCypher, al centro la grigia"],
  ["felpe-2","Il retro della felpa nera, con la grigia dietro"],
  ["felpe-3","Il logo sul petto della felpa grigia, da vicino"],
  ["felpe-4","La felpa grigia con il cappuccio, cielo azzurro"],
  ["felpe-5","La felpa nera di spalle e la grigia, davanti al muro"],
  ["felpe-6","Il gruppo visto dall'alto, ripreso con il drone"]
];
if($('#felpe')) FELPE.forEach(([f,alt],i) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'tile';
  b.innerHTML = `<img src="img/${f}.webp" alt="${alt}" loading="lazy" decoding="async">`;
  b.onclick = () => vopen(FELPE, i, box => { box.innerHTML = `<h3>Felpe GeenoCypher</h3><p>Nera e grigia.</p>`; });
  $('#felpe').appendChild(b);
});
/* archivio merch: una copertina per drop, si apre con le foto */
const vecchi = document.createElement('div'); vecchi.className = 'vecchi'; $('#archivio').appendChild(vecchi);
const voceArchivio = (foto, nome, quando, apri) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'tile';
  b.innerHTML = `<img src="img/${foto}.webp" alt="" loading="lazy" decoding="async"><span><strong>${nome}</strong>${quando?`<small class="quando">${quando}</small>`:''}</span>`;
  b.onclick = apri; vecchi.appendChild(b);
};
DROPS.filter(d => d.stato==='soldout').forEach(drop => drop.prodotti.forEach(p => {
  const k = Object.keys(p.foto)[0];
  voceArchivio(p.foto[k][0], drop.nome, drop.quando, () => apriProdotto(drop, p, k));
}));
ARCHIVIO.forEach(v => voceArchivio(v.foto[0][0], v.nome, v.quando, () => vopen(v.foto, 0, box => { box.innerHTML = `<h3>${v.nome}</h3><p>${IGTESTO(v.storia)}</p>`; })));

/* =====================================================================
   ASCOLTA: giradischi (file audio proprio oppure player di Spotify)
   ===================================================================== */
const spUri = url => { const m = (url||'').match(/(track|album|playlist)\/([A-Za-z0-9]+)/); return m && url.includes('spotify') ? { uri:`spotify:${m[1]}:${m[2]}`, id:m[2] } : null; };
const coverSp = url => `img/sp-${spUri(url).id}.webp`;
const EVIDENZA = [
  { titolo:'Step In', breve:'Step In', chi:'Jness e Dj Ghost aka Steeni, singolo, dicembre 2026', url:SP('1AnhTn9vgegADghbUXorig'), cover:'img/r-step-in.webp', colore:'c' },
  { titolo:'Yes Broder', breve:'Yes Broder', chi:'Demos One, ottobre 2026', url:ytLink('W9H_Wa830c8'), yt:'W9H_Wa830c8', cover:'img/r-d-nome.webp', colore:'' },
  { titolo:'Cammino (passi)', breve:'Cammino', chi:'Klefyl, novembre 2026', url:ytLink('suvm0-bA5aY'), yt:'suvm0-bA5aY', cover:'img/r-cammino.webp', colore:'b' },
  ...(PROVA ? [{ titolo:'Disco di prova', breve:'Prova audio', chi:'Base generata solo per questa anteprima, non è un brano YKTS', url:'', cover:'img/icona.png', audio:'audio/prova.wav', giro:true, colore:'' }] : [])
];

const deck=$('#deck'), disc=$('#disc'), platter=$('#platter');
const GIRI = 200; /* gradi al secondo: 33 giri e un terzo */
let ang=0, vel=0, playing=false, drag=null, last=0, raf=0, seen=false, disco=null;
const stato = s => { $('#stato').textContent = s; };
const mmss = s => `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const suGiri = v => { playing = v; deck.classList.toggle('on', v); $('#vai').setAttribute('aria-pressed', v); $('#vai').textContent = v ? 'Pausa' : 'Suona'; wake(); };

/* --- file audio: Web Audio, così il disco si può anche trascinare e "graffiare" --- */
const nastro = (() => {
  let ctx, buf, rev, src, url='', inizio=0, pos=0, on=false, verso=1, pronto=null, gesto=null;
  const dur = () => buf ? buf.duration : 0;
  const giro = x => dur() ? (disco.giro ? ((x%dur())+dur())%dur() : Math.max(0,Math.min(dur()-.05,x))) : 0;
  const stop = () => { if(src){ src.onended = null; try{src.stop()}catch(e){} src.disconnect(); src = null; } };
  const parti = (b, da, rate) => { stop(); src = ctx.createBufferSource(); src.buffer = b; src.loop = !!disco.giro; src.playbackRate.value = rate; src.connect(ctx.destination); src.start(0, da); };
  const ora = () => on ? giro(pos + ctx.currentTime - inizio) : pos;
  function carica(u){
    if(!ctx){ ctx = new (window.AudioContext||window.webkitAudioContext)(); try{ navigator.audioSession.type = 'playback'; }catch(e){} }
    ctx.resume();
    if(u===url && pronto) return pronto;
    stop(); on = false; pos = 0; url = u; buf = rev = null;
    return pronto = fetch(u).then(r => { if(!r.ok) throw 0; return r.arrayBuffer(); }).then(a => new Promise((ok,ko) => ctx.decodeAudioData(a, ok, ko))).then(b => {
      if(u!==url) return;
      buf = b; rev = ctx.createBuffer(b.numberOfChannels, b.length, b.sampleRate);
      for(let c=0;c<b.numberOfChannels;c++){ const o = b.getChannelData(c), r = rev.getChannelData(c); for(let i=0;i<o.length;i++) r[i] = o[o.length-1-i]; }
    }).catch(e => { pronto = null; throw e; });
  }
  return {
    carica, ora, dur,
    get attivo(){ return on; },
    suona(){ if(!buf) return; if(!disco.giro && pos>=dur()-.1) pos = 0; parti(buf, pos, 1); inizio = ctx.currentTime; on = true; if(!disco.giro) src.onended = () => { on = false; pos = 0; suGiri(false); }; },
    pausa(){ if(on){ pos = ora(); on = false; } stop(); },
    stacca(){ this.pausa(); url = ''; pronto = null; buf = rev = null; pos = 0; },
    salta(x){ const era = on; this.pausa(); pos = giro(x); if(era) this.suona(); },
    prendi(){ if(!buf) return; gesto = { era:on }; this.pausa(); verso = 0; },
    graffia(sec, dt){ if(!gesto) return; pos = giro(pos+sec); const v = sec/dt;
      if(Math.abs(v)<.08){ stop(); verso = 0; return; }
      const d = v>0 ? 1 : -1, rate = Math.min(Math.abs(v), 4);
      if(d!==verso || !src){ verso = d; parti(d>0?buf:rev, giro(d>0 ? pos : dur()-pos), rate); } else src.playbackRate.setTargetAtTime(rate, ctx.currentTime, .015); },
    fermaMano(){ if(gesto && src && verso){ stop(); verso = 0; } },
    lascia(){ if(!gesto) return; stop(); const era = gesto.era; gesto = null; if(era) this.suona(); }
  };
})();

/* --- player di Spotify: si carica solo quando qualcuno preme --- */
let spApi=null, spCtrl=null, spUltimo={pos:0,dur:0,pausa:true}, spAttesa=0, spPronto=false;
const spCarica = () => spApi || (spApi = new Promise((ok,ko) => {
  const t = setTimeout(ko, 7000);
  window.onSpotifyIframeApiReady = api => { clearTimeout(t); ok(api); };
  const s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true;
  s.onerror = () => { clearTimeout(t); ko(); }; document.body.appendChild(s);
}).catch(e => { spApi = null; throw e; }));
function spBloccato(){
  stato(PROVA ? 'In questa anteprima Spotify è bloccato: sul sito vero il suo player compare qui. Per sentire il giradischi scegli “Prova audio”.' : 'Il player di Spotify non si carica. Usa “Apri su Spotify”.');
}
function spSuggerisci(){ clearTimeout(spAttesa); spAttesa = setTimeout(() => { if(spUltimo.pausa) stato('Se non parte, premi ▶ nel player di Spotify qui sopra.'); }, 2600); }
function spAvvia(d){
  const uri = spUri(d.url).uri;
  if(spCtrl){ if(spCtrl.uri!==uri){ spCtrl.uri = uri; spUltimo = {pos:0,dur:0,pausa:true}; spCtrl.c.loadUri(uri); spCtrl.c.play(); } else spCtrl.c.togglePlay(); spSuggerisci(); return; }
  if(spPronto) return;
  spPronto = true; stato('Carico il player di Spotify…');
  spCarica().then(api => {
    const el = document.createElement('div'); $('#spazio').replaceChildren(el);
    const voluto = spUri(disco.url);
    if(!voluto){ spPronto = false; $('#spazio').replaceChildren(); return; }
    api.createController(el, { uri:voluto.uri, width:'100%', height:152 }, c => {
      spCtrl = { c, uri:voluto.uri }; spPronto = false; stato('');
      c.addListener('playback_update', e => {
        const s = e.data || {}; spUltimo = { pos:s.position/1000, dur:s.duration/1000, pausa:s.isPaused };
        if(!disco || !spUri(disco.url) || disco.audio) return;
        if(!drag) suGiri(!s.isPaused && !s.isBuffering);
        if(!s.isPaused) stato(spUltimo.dur && spUltimo.dur<=31 ? 'Stai sentendo un’anteprima di 30 secondi. Brano intero: “Apri su Spotify”.' : '');
      });
      c.addListener('ready', () => { c.play();
        /* su alcuni telefoni il primo avvio va dato dentro il player */
        setTimeout(() => { if(spUltimo.pausa && !spUltimo.pos && disco && !disco.audio){ stato('Se non parte da solo, premi play nel player qui sotto.'); $('#spazio').scrollIntoView({ block:'nearest', behavior:calm?'auto':'smooth' }); } }, 3500);
      });
      spSuggerisci();
    });
  }).catch(() => { spPronto = false; spBloccato(); });
}

/* --- player di YouTube (youtube-nocookie): per i brani che non sono su Spotify, si carica solo quando premi --- */
let ytApi=null, ytCtrl=null, ytPronto=false, ytId='', ytAttesa=0;
const ytCarica = () => ytApi || (ytApi = new Promise((ok,ko) => {
  if(window.YT && window.YT.Player) return ok();
  const t = setTimeout(() => { ytApi = null; ko(); }, 8000);
  window.onYouTubeIframeAPIReady = () => { clearTimeout(t); ok(); };
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
  s.onerror = () => { clearTimeout(t); ytApi = null; ko(); }; document.body.appendChild(s);
}));
function ytSuggerisci(){ clearTimeout(ytAttesa); ytAttesa = setTimeout(() => { if(disco && disco.yt && ytCtrl && !ytPronto && ytCtrl.getPlayerState && ytCtrl.getPlayerState()!==1 && ytCtrl.getPlayerState()!==3) stato('Se non parte da solo, premi play nel video qui sotto.'); }, 3500); }
function ytAvvia(d){
  if(ytPronto) return;
  if(ytCtrl){
    if(ytId!==d.yt){ ytId = d.yt; ytCtrl.loadVideoById(d.yt); }
    else if(ytCtrl.getPlayerState()===1) ytCtrl.pauseVideo(); else ytCtrl.playVideo();
    ytSuggerisci(); return;
  }
  ytPronto = true; stato('Carico il video di YouTube…');
  ytCarica().then(() => {
    const el = document.createElement('div'); $('#spazio-yt').replaceChildren(el);
    if(!disco || !disco.yt){ ytPronto = false; $('#spazio-yt').replaceChildren(); return; }
    ytId = disco.yt;
    ytCtrl = new YT.Player(el, { host:'https://www.youtube-nocookie.com', videoId:ytId, width:'100%', height:'100%',
      playerVars:{ playsinline:1, rel:0, modestbranding:1, autoplay:1 },
      events:{
        onReady:() => { ytPronto = false; stato('');
          if(!disco || !disco.yt){ try{ ytCtrl.pauseVideo(); }catch(e){} return; }
          if(disco.yt!==ytId){ ytId = disco.yt; try{ ytCtrl.loadVideoById(ytId); }catch(e){} } else { try{ ytCtrl.playVideo(); }catch(e){} }
          ytSuggerisci(); },
        onStateChange:e => { if(!disco || disco.yt!==ytId) return; if(!drag) suGiri(e.data===1 || e.data===3); if(e.data===1) stato(''); },
        onError:e => { console.warn('YouTube, errore', e && e.data); ytPronto = false; stato('Il video non si carica. Usa “Guarda su YouTube”.'); suGiri(false); }
      } });
  }).catch(() => { ytPronto = false; stato('Il player di YouTube non si carica. Usa “Guarda su YouTube”.'); });
}

/* --- comandi --- */
function premi(){
  const d = disco;
  if(d.audio){
    if(nastro.attivo){ nastro.pausa(); suGiri(false); return; }
    stato('Carico il disco…');
    nastro.carica(d.audio).then(() => { if(disco!==d) return; nastro.suona(); suGiri(true); stato('Trascina il disco per scorrere e graffiare.'); }).catch(() => stato('Il file non si carica, riprova.'));
    return;
  }
  if(d.yt){ ytAvvia(d); return; }
  spAvvia(d);
}
function metti(d, suonaSubito){
  const stesso = disco && disco.cover===d.cover && disco.titolo===d.titolo;
  if(stesso){ if(suonaSubito && !playing) premi(); return; }
  const applica = () => { $('#etichetta').src = d.cover; };
  nastro.stacca(); suGiri(false); vel = 0;
  if(spCtrl && !spUltimo.pausa) spCtrl.c.pause();
  if(ytCtrl && ytCtrl.pauseVideo){ try{ ytCtrl.pauseVideo(); }catch(e){} }
  disco = d; spUltimo = {pos:0,dur:0,pausa:true};
  if(calm || !seen) applica(); else { $('#flip').classList.add('turn'); setTimeout(() => { applica(); $('#flip').classList.remove('turn'); }, 250); }
  $('#ascolta').classList.remove('b','c'); if(d.colore) $('#ascolta').classList.add(d.colore);
  $('#s-titolo').textContent = d.titolo; $('#s-chi').textContent = d.chi;
  $('#fuori').hidden = !d.url; if(d.url) $('#fuori').href = d.url;
  $('#fuori').textContent = d.yt ? 'Guarda su YouTube' : 'Apri su Spotify';
  $('#s-barra').hidden = !d.audio; $('#spazio').hidden = !!d.audio || !!d.yt; $('#spazio-yt').hidden = !d.yt;
  stato(d.yt ? (ytCtrl ? '' : 'Il video è di YouTube: si collega ai suoi server solo quando premi.') : d.url && !spCtrl ? 'Il player è di Spotify: si collega ai suoi server, cookie compresi, solo quando premi.' : '');
  $('#buste').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', EVIDENZA[b.dataset.i]===d));
  if(suonaSubito) premi();
  else if(d.yt && ytCtrl && !ytPronto && ytId!==d.yt){ ytId = d.yt; ytCtrl.cueVideoById(d.yt); }
  else if(spCtrl && spUri(d.url)){ const u = spUri(d.url).uri; spCtrl.uri = u; spCtrl.c.loadUri(u); }
}
$('#vai').onclick = premi;
$('#buste').innerHTML = EVIDENZA.map((d,i) => `<button type="button" data-i="${i}" aria-pressed="false"><img src="${d.cover}" alt="" decoding="async"><span>${d.breve}</span></button>`).join('');
$('#buste').querySelectorAll('button').forEach(b => b.onclick = () => metti(EVIDENZA[b.dataset.i], true));
$('#barra').onclick = e => { const r = $('#barra').getBoundingClientRect(); nastro.salta((e.clientX-r.left)/r.width*nastro.dur()); wake(); };

/* --- il disco: gira quando suona, si trascina con il dito --- */
const paint = () => { disc.style.transform = platter.style.transform = `rotate(${ang}deg)`; };
function frame(t){
  const dt = Math.min(Math.max((t-last)/1000,0),.05); last = t;
  if(!drag){ vel += ((playing&&!calm?GIRI:0)-vel)*Math.min(1,dt*2.6); ang += vel*dt; }
  else if(performance.now()-drag.t>60) nastro.fermaMano();
  paint();
  if(disco && disco.audio && nastro.dur()){ const x = nastro.ora(); $('#barra i').style.width = `${x/nastro.dur()*100}%`; $('#t-ora').textContent = mmss(x); $('#t-fine').textContent = mmss(nastro.dur()); }
  raf = (seen && (drag || playing || Math.abs(vel)>1)) ? requestAnimationFrame(frame) : 0;
}
const wake = () => { if(!raf && seen){ last = performance.now(); raf = requestAnimationFrame(frame); } };
const at = e => { const r = disc.getBoundingClientRect(); return Math.atan2(e.clientY-(r.top+r.height/2), e.clientX-(r.left+r.width/2))*180/Math.PI; };
disc.addEventListener('pointerdown', e => { drag = {a:at(e), t:performance.now(), moved:0, x:e.clientX, y:e.clientY, giro:0, preso:false}; vel = 0; try{disc.setPointerCapture(e.pointerId)}catch(_){ } wake(); });
disc.addEventListener('pointermove', e => {
  if(!drag) return;
  const a = at(e), now = performance.now(), d = ((a-drag.a+540)%360)-180, dt = Math.max(now-drag.t,8)/1000;
  ang += d; vel = Math.max(-900,Math.min(900, d/dt)); drag.a = a; drag.t = now; drag.giro += d;
  drag.moved = Math.max(drag.moved, Math.hypot(e.clientX-drag.x, e.clientY-drag.y));
  if(disco.audio && drag.moved>=8){ if(!drag.preso){ drag.preso = true; nastro.prendi(); } nastro.graffia(d/GIRI, dt); }
  paint();
});
const molla = tocco => {
  if(!drag) return; const g = drag; drag = null;
  if(g.preso) nastro.lascia();
  if(tocco && g.moved<8) premi();
  else if(disco.yt){ if(ytCtrl && ytCtrl.getCurrentTime && g.moved>=8 && playing) ytCtrl.seekTo(Math.max(0, ytCtrl.getCurrentTime() + g.giro/GIRI), true); }
  else if(!disco.audio && spCtrl && !spUltimo.pausa && g.moved>=8) spCtrl.c.seek(Math.max(0, Math.round(spUltimo.pos + g.giro/GIRI)));
  wake();
};
disc.addEventListener('pointerup', () => { if(drag && performance.now()-drag.t>120) vel = 0; molla(true); });
disc.addEventListener('pointercancel', () => molla(false));
disc.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){ e.preventDefault(); premi(); } });
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if(seen) wake(); }, {threshold:.15}).observe(deck);
metti(EVIDENZA[0], false);

/* --- tutte le uscite: filtro per voce o produttore, la scheda dell'artista compare solo se scelto --- */
let filtro = '', aperto = false;
const meseDi = m => m.length>4 ? m.slice(0,-5)+' ' : '';
const voce = u => { const [t,a,m,img,,link] = u, url = ascolta(u), sp = spUri(url);
  return { titolo:t, sotto:chi(a), dove:`${meseDi(m)}${m.slice(-4)}`, url, sp, img: img ? `img/${img[0]==='@' ? img.slice(1) : 'r-'+img}.webp` : '' }; };
const voceFocus = () => ({ titolo:FOCUS.titolo, sotto:FOCUS.breve, dove:FOCUS.anno, url:FOCUS.url, sp:spUri(FOCUS.url), img:coverSp(FOCUS.url) });
const vocePlaylist = () => ({ titolo:'This is Jness', sotto:'Playlist', dove:'', url:PLAYLIST_JNESS, sp:spUri(PLAYLIST_JNESS), img:coverSp(PLAYLIST_JNESS) });
function elencoDi(k){
  if(!k) return USCITE.map(voce);
  if(PRODUTTORI.includes(k)) return ARTISTI[k].produzioni.map(id => id==='focus' ? (FOCUS ? voceFocus() : null) : id==='album' ? voce(USCITE.find(u => u[0]===ALBUM.titolo)) : voce(USCITE.find(u => u[4]===id))).filter(Boolean);
  return (k==='jness' ? [vocePlaylist()] : []).concat(FOCUS && FOCUS.artisti.includes(k) ? [voceFocus()] : [], USCITE.filter(u => u[1].includes(k)).map(voce));
}
function musica(){
  const tutta = elencoDi(filtro), corta = !aperto && tutta.length>9;
  const lista = corta ? tutta.slice(0, filtro ? 9 : 6) : tutta;
  $('#dischi').replaceChildren(...lista.map((v,i) => {
    const el = document.createElement(v.sp ? 'button' : 'a');
    el.className = 'rel';
    if(v.sp) el.type = 'button'; else { el.href = v.url; el.target = '_blank'; el.rel = 'noopener'; }
    el.innerHTML = `<span class="quadro">${v.img?`<img class="cover" src="${v.img}" alt="" loading="lazy" decoding="async">`:`<span class="cover typo" style="--c:${COLORI[i%3]}">${v.titolo}</span>`}${v.sp?'<i aria-hidden="true"></i>':''}</span><strong>${v.titolo}</strong><span>${v.sotto}</span><span class="dove">${v.dove}${v.dove?', ':''}${v.sp?'sul piatto':piattaforma(v.url)}</span>`;
    if(v.sp) el.onclick = () => {
      const gia = EVIDENZA.find(d => d.url && spUri(d.url) && spUri(d.url).id===v.sp.id);
      metti(gia || { titolo:v.titolo, chi:v.sotto, url:v.url, cover:coverSp(v.url), colore:'' }, true);
      $('#ascolta').scrollIntoView({block:'start', behavior: calm?'instant':'smooth'});
    };
    return el;
  }));
  const b = $('#piu');
  b.hidden = tutta.length<=9;
  b.textContent = aperto ? 'Mostra meno' : `Mostra tutte (${tutta.length})`;
  b.setAttribute('aria-expanded', aperto);
  document.querySelectorAll('.filtri button').forEach(x => x.setAttribute('aria-pressed', x.dataset.k===filtro));
  const s = $('#chie'), a = ARTISTI[filtro];
  s.hidden = !a;
  if(a) s.innerHTML = `<h4>${a.nome}</h4>${a.nota?`<p>${a.nota}</p>`:''}<div class="actions">${a.link.map(([t,u]) => `<a class="btn line" href="${u}" ${ext}>${t}</a>`).join('')}</div>`;
}
const chip = k => `<button type="button" data-k="${k}" aria-pressed="false">${k ? ARTISTI[k].nome : 'Tutti'}</button>`;
$('#filtri').innerHTML = [''].concat(CANTANTI).map(chip).join('');
$('#filtri-prod').innerHTML = '<em>Produzioni</em>' + PRODUTTORI.map(chip).join('');
document.querySelectorAll('.filtri button').forEach(b => b.onclick = () => { filtro = filtro===b.dataset.k ? '' : b.dataset.k; aperto = false; musica(); });
$('#piu').onclick = () => { const b = $('#piu'), y = b.getBoundingClientRect().top; aperto = !aperto; musica(); if(!aperto) scrollBy({top:b.getBoundingClientRect().top-y, behavior:'instant'}); };
{ const k = location.hash.slice(1); if(CANTANTI.includes(k) || PRODUTTORI.includes(k)) filtro = k; }
musica();

/* GeenoCypher */
$('#quando').textContent = `${CYPHER.giorno} ${CYPHER.ora}`;
$('#dove').textContent = CYPHER.luogo;
const altre = l => l.length ? `<li class="altre"><b>+${l.length}</b><div><strong>${l.length>1?`Dalla ${l[0].n} alla ${l[l.length-1].n}`:`La ${l[0].n}`}</strong><span>le date escono con il programma</span></div></li>` : '';
const classificaHtml = () => { if(!CLASSIFICA) return '';
  const l = [...CLASSIFICA.punti].sort((a,b) => b[1]-a[1]); let pos = 0;
  return `<div class="class"><h4>Classifica</h4>${l.map(([n,p],i) => { if(i===0 || p<l[i-1][1]) pos = i+1; return `<div class="pt${pos===1?' primo':''}"><b>${pos}</b><strong>${n}</strong><span><em>${p}</em> ${p===1?'punto':'punti'}</span></div>`; }).join('')}<small>Aggiornata ${(g => (/^(8|11|18)\b/.test(g) ? 'all’' : 'al ') + g)(giornoDi(CLASSIFICA.aggiornata,{day:'numeric',month:'long'}))}</small></div>`; };
$('#cal').innerHTML = prossima<0
  ? `<h3>Programma</h3><p>le prossime date stanno arrivando</p>${classificaHtml()}`
  : `<h3>${CYPHER.programma}</h3>${CYPHER.frase?`<p>${CYPHER.frase}</p>`:''}<ol>${CYPHER.edizioni.map((e,i) => {
      if(!visibile(i)) return '';
      const stato = i===prossima ? 'next' : (i<prossima ? 'past' : '');
      const fuoriGiorno = giornoDi(e.data,{weekday:'long'}).toLowerCase()!==CYPHER.giorno.toLowerCase();
      const dettagli = [e.modalita, e.iscrizione].filter(Boolean).join(', ');
      return `<li class="${stato}"${stato==='next'?' aria-current="date"':''}><b>${e.n}</b><div><strong>${breve(e.data)}, ${CYPHER.ora}</strong>${dettagli?`<span>${dettagli}</span>`:''}</div></li>`;
    }).join('')}${altre(CYPHER.edizioni.filter((e,i) => !visibile(i) && e.data>=oggi))}</ol>${classificaHtml()}`;
const locandine = (id, lista) => {
  $(id).innerHTML = lista.map(([f,a]) => `<button type="button" aria-label="Ingrandisci: ${a}"><img src="img/${f}.webp" alt="${a}" loading="lazy" decoding="async"></button>`).join('');
  $(id).querySelectorAll('button').forEach((b,i) => b.onclick = () => vopen(lista, i));
};
locandine('#wall', FOTO);
{ const anno = LIVE.find(e => e.nome.startsWith('Un anno')); if(anno) locandine('#cyfoto', anno.galleria.map(([f,a]) => [f, a])); }
/* collettivo: artisti e produzioni, ognuno porta alle sue uscite */
$('#nomi').innerHTML = `<section><h3>Artisti</h3>${CANTANTI.map(k => `<a href="${PG('musica')}#${k}">${ARTISTI[k].nome}<small>uscite</small></a>`).join('')}</section>
  <section><h3>Produzioni</h3>${PRODUTTORI.map(k => `<a href="${PG('musica')}#${k}">${ARTISTI[k].nome}<small>lavori</small></a>`).join('')}</section>`;

/* NOVITÀ in home. La prima è la grande, le altre stanno accanto.
   Cambia l'ordine o aggiungi voci: quando escono le felpe, mettile per prime.
   Le voci con tipo si compilano da sole (prossima serata, prossimo live, ultima uscita).
   Con  fino:"AAAA-MM-GG"  una voce sparisce da sola dopo quella data. */
const NOVITA = [
  { tipo:'live' },
  { tipo:'cypher' },
  { tipo:'uscita' },
  { tag:'Merch', titolo:'Felpe GeenoCypher', testo:'Nera e grigia. Si prende solo dal vivo.', link:'merch', img:'felpe-1', pos:'50% 45%' }
];
{
  const dEsteso = iso => giornoDi(iso,{weekday:'long',day:'numeric',month:'long'});
  const voci = NOVITA.filter(n => !n.fino || n.fino>=oggi).map(n => {
    if(n.tipo==='cypher'){ const e = CYPHER.edizioni[prossima]; if(!e) return null;
      return { tag:dEsteso(e.data).replace(/^./, c => c.toUpperCase()), titolo:`GeenoCypher ${e.n}`, testo:[`Ore ${CYPHER.ora}`, CYPHER.luogo, e.modalita, e.iscrizione].filter(Boolean).join(', '), link:'cypher', img:'anno-2', pos:'50% 22%' }; }
    if(n.tipo==='live'){ const e = eventi.find(x => x.data>=oggi && !/cypher/i.test(x.nome)); if(!e) return null;
      return { tag:dEsteso(e.data).replace(/^./, c => c.toUpperCase()), titolo:e.nome, testo:e.breve||[e.dove, e.nota].filter(Boolean).join('. '), link:'live', img:e.img||'ev-kambusa-1', pos:e.pos||'50% 40%' }; }
    if(n.tipo==='uscita'){ const [t,chi,quando,slug] = USCITE[0]; return { tag:'Ultima uscita', titolo:t, testo:`${chi.map(k => ARTISTI[k] ? ARTISTI[k].nome : k).join(', ')}, ${quando}`, link:'musica', img:`r-${slug}`, pos:'50% 50%' }; }
    return n; }).filter(Boolean);
  const carta = (n, grande) => {
    const cls = `nv${grande?' grande':' lato'}${n.colore==='red'?' rossa':''}`;
    if(grande) return `<a class="${cls}" href="${PG(n.link)}">${n.img?`<img src="img/${n.img}.webp" alt="" loading="eager" style="object-position:${n.pos||'50% 50%'}">`:''}<span class="tag">${n.tag}</span><h3>${n.titolo}</h3><p>${n.testo}</p></a>`;
    const th = n.colore==='red' ? '<i class="q" aria-hidden="true">?</i>' : (n.img ? `<img src="img/${n.img}.webp" alt="" loading="lazy" style="object-position:${n.pos||'50% 50%'}">` : '');
    return `<a class="${cls}" href="${PG(n.link)}"><span class="th">${th}</span><div class="tx"><span class="tag">${n.tag}</span><h3>${n.titolo}</h3><p>${n.testo}</p></div></a>`; };
  $('#nv-main').innerHTML = voci[0] ? carta(voci[0], true) : '';
  $('#nv-side').innerHTML = voci.slice(1).map(n => carta(n, false)).join('');
  if(!voci.length) $('#novita').remove();
}
/* menu in basso: pagina corrente, con indicatore che scorre dalla pagina di prima a questa */
{
  const nav = document.querySelector('.tabs'), pill = nav && nav.querySelector('.pill'), pag = document.body.dataset.pag;
  const home = pag==='home' ? (SUFFIX || './') : (SUFFIX || '');
  nav.querySelectorAll('a[data-p]').forEach(a => { const p = a.dataset.p; a.href = p==='home' ? home : PG(p);
    if(p===pag) a.setAttribute('aria-current','page');
    a.addEventListener('pointerdown', () => { try{ navigator.vibrate && navigator.vibrate(8); }catch(e){} }); });
  const su = a => { if(!a){ pill.style.opacity = 0; return null; } const n = nav.getBoundingClientRect(), r = a.getBoundingClientRect(); return { x:r.left-n.left-1, w:r.width }; };
  const metti = (pos, anim) => { if(!pos) return; pill.style.transition = anim ? '' : 'none'; pill.style.width = pos.w+'px'; pill.style.transform = `translateX(${pos.x}px)`; pill.style.opacity = 1; };
  const cur = nav.querySelector('a[aria-current]');
  const posiz = () => { if(!cur || cur.classList.contains('casa')) return null; const n = nav.getBoundingClientRect(), r = cur.getBoundingClientRect(); return { x:r.left-n.left-1, w:r.width }; };
  const allinea = () => {
    let prima = null; try{ prima = JSON.parse(sessionStorage.getItem('ykts-pill')); }catch(e){}
    const fine = posiz(); if(!fine){ pill.style.opacity = 0; try{ sessionStorage.removeItem('ykts-pill'); }catch(e){} return; }
    if(prima && !calm && Math.abs(prima.x-fine.x)>2){ metti(prima, false); pill.getBoundingClientRect(); requestAnimationFrame(() => metti(fine, true)); } else metti(fine, false);
    try{ sessionStorage.setItem('ykts-pill', JSON.stringify(fine)); }catch(e){}
  };
  allinea(); document.fonts && document.fonts.ready.then(() => { if(!posiz()) return; metti(posiz(), false); try{ sessionStorage.setItem('ykts-pill', JSON.stringify(posiz())); }catch(e){} });
  addEventListener('resize', () => metti(posiz(), false));
  addEventListener('pageshow', e => { if(e.persisted) metti(posiz(), false); });
}
