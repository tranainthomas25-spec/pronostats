/* PronoStats – onglet « Pronos » : sélections du modèle Poisson, version ludique */
(function () {
  const CSS = `
.rk{display:flex;gap:8px;overflow-x:auto;margin:0 -16px;padding:4px 16px 2px;scrollbar-width:none}
.rk::-webkit-scrollbar{display:none}
.rkb{flex:1 0 auto;padding:9px 12px;border-radius:14px;background:var(--surface);border:1px solid var(--line);color:var(--muted);font-weight:600;font-size:13.5px;white-space:nowrap}
.rkb small{display:block;font-weight:500;font-size:11px;opacity:.8}
.rkb.on{border-color:var(--gold);background:var(--gold-dim);color:var(--gold2)}
.hero{position:relative;overflow:hidden;background:radial-gradient(120% 90% at 85% 0%,rgba(212,175,55,.22),transparent 55%),linear-gradient(160deg,#1B2643,#0F1729);border:1px solid rgba(212,175,55,.45);border-radius:20px;padding:16px;display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;cursor:pointer}
.hero .tagline{font:700 12px Barlow;letter-spacing:1.4px;text-transform:uppercase;color:var(--gold)}
.hero .sel{font:700 26px/1.05 "Barlow Condensed",sans-serif;margin:6px 0 4px}
.hero .mt{color:var(--muted);font-size:13.5px}
.hero .odds{margin-top:10px;display:flex;gap:8px;flex-wrap:wrap}
.pill{font-size:12px;font-weight:600;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.06);color:var(--text)}
.pill.g{background:var(--gold-dim);color:var(--gold2)}
.ring{--v:0;width:92px;height:92px;border-radius:50%;display:grid;place-items:center;
  background:conic-gradient(var(--gold2) calc(var(--v)*1%),rgba(255,255,255,.08) 0);position:relative}
.ring::before{content:"";position:absolute;inset:8px;border-radius:50%;background:#111A2E}
.ring b{position:relative;font:700 26px "Barlow Condensed",sans-serif;color:var(--gold2)}
.ring b small{font-size:14px}
.ring.sm{width:52px;height:52px}.ring.sm::before{inset:5px}.ring.sm b{font-size:16px}.ring.sm b small{font-size:10px}
.heros,.combos{display:grid;gap:12px}
.avb{display:flex;align-items:center;gap:12px;width:100%;margin:12px 0 4px;padding:13px 14px;border-radius:18px;border:1.5px solid #C0392B;background:linear-gradient(135deg,#3A0F12,#0F2A1C);color:var(--text);text-align:left;cursor:pointer;font:inherit}
.avb .i{font-size:30px}.avb b{display:block;font:700 20px "Barlow Condensed",sans-serif;color:#F5D06F}.avb small{color:#E8DCC0;font-size:12.5px}
.avb .go{margin-left:auto;background:#C0392B;color:#fff;border-radius:12px;padding:7px 10px;font-weight:700;font-size:13px;white-space:nowrap;animation:avp 1.6s infinite}
@keyframes avp{50%{transform:scale(1.07)}}
.avg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}
.avc{aspect-ratio:1;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1.5px solid rgba(255,255,255,.08);background:linear-gradient(150deg,#1B3A2A,#10241A);position:relative;cursor:default;font:inherit;color:var(--text)}
.avc:nth-child(3n){background:linear-gradient(150deg,#4A1518,#2A0C0E)}.avc:nth-child(4n+1){background:linear-gradient(150deg,#3A2F12,#201A0A)}
.avc b{font:700 26px "Barlow Condensed",sans-serif;color:#F5D06F}.avc small{font-size:10.5px;color:#E8DCC0;margin-top:2px}
.avc.fut{opacity:.55}.avc.rate{opacity:.35;filter:grayscale(.7)}
.avc.auj{border-color:#F5D06F;box-shadow:0 0 0 2px rgba(245,208,111,.35),0 0 18px rgba(245,208,111,.35);cursor:pointer;animation:avp 1.6s infinite}
.avc.ouv{cursor:pointer;border-color:rgba(245,208,111,.5)}.avc.fini small{font-weight:700;font-size:11.5px}.avc.gg{border-color:#4ADE80;background:linear-gradient(150deg,#14432A,#0B2417)!important}.avc.pp{border-color:#F87171;background:linear-gradient(150deg,#4A1518,#2A0C0E)!important;opacity:.8}.avc .r{position:absolute;top:3px;right:5px;font-size:13px}
.avm{margin-top:14px;padding:16px;border-radius:18px;border:1.5px solid #F5D06F;background:linear-gradient(160deg,#3A0F12,#121A2E 75%);animation:avo .5s ease-out}
@keyframes avo{from{transform:rotateY(90deg) scale(.8);opacity:0}to{transform:none;opacity:1}}
.avm h3{margin:0 0 4px;font:700 22px "Barlow Condensed",sans-serif;color:#F5D06F}
.avm .s{font-size:18px;font-weight:700;margin:6px 0 2px}.avm .m{color:var(--muted);font-size:12.5px}
.avk{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:10px}.avk>div{background:rgba(255,255,255,.05);border-radius:12px;padding:8px;text-align:center}
.avk small{display:block;color:var(--muted);font-size:11px}.avk b{font:700 22px "Barlow Condensed",sans-serif}
.cav{margin:12px 0 4px;padding:14px;border-radius:18px;background:linear-gradient(160deg,#2B2410,#121A2E 70%);border:1.5px solid var(--gold);box-shadow:0 6px 24px rgba(212,175,55,.15)}
.cavh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px}
.cavh b{font:700 22px "Barlow Condensed",sans-serif;color:var(--gold2)}.cavh span{color:var(--muted);font-size:12px}
.cavl{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--line);cursor:pointer}
.cavl .t{font:700 14px "Barlow Condensed",sans-serif;color:var(--gold2);min-width:42px}
.cavl .s{font-weight:600}.cavl .m{color:var(--muted);font-size:12px}.cavl .p{font-weight:700}
.cavr{display:grid;grid-template-columns:1fr 1.4fr;gap:8px;margin-top:8px}
.cavr>div{background:rgba(255,255,255,.04);border-radius:12px;padding:8px 10px}
.cavr small{display:block;color:var(--muted);font-size:11px}.cavr b{font:700 22px "Barlow Condensed",sans-serif}
.cavr .go b{color:#4ADE80;font-size:26px}
.cavm{font-size:12.5px;color:var(--muted);margin-top:8px;line-height:1.4}.cavm b{color:var(--text)}
.lvg{display:grid;gap:10px}
.lv{background:linear-gradient(160deg,#2A1420,#141B30);border:1px solid rgba(248,113,113,.45);border-radius:16px;padding:10px 14px;cursor:pointer}
.lvt{display:flex;justify-content:space-between;font-size:12px;color:var(--muted)}
.lvt .pt{color:#F87171;font-weight:700}.lvt .pt.mi{color:var(--gold2)}.lvt .pt.fin{color:var(--muted)}
.lvt .pt.on{animation:clign 1.6s infinite}@keyframes clign{50%{opacity:.45}}
.lvs{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;margin:6px 0 2px}
.lvs .eq{font-weight:600;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lvs .eq.r{text-align:right}
.lvs b{font:700 26px "Barlow Condensed",sans-serif;color:var(--gold2)}
.rc{color:#EF4444;font-style:normal;font-size:12px}
.lvp{font-size:12px;color:var(--muted)}.lvp b{color:var(--text)}
.lve{display:flex;flex-direction:column;gap:3px;font-size:12.5px;margin:6px 0 2px}.lve .r{text-align:right}
.md.hr{font:700 15px "Barlow Condensed",sans-serif;color:var(--gold2);min-width:44px;text-align:center}
.sepj{padding:8px 4px 6px;font:700 13px "Barlow Condensed",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--gold);border-top:1px solid var(--line)}
.sepj:first-child{border-top:0}
.sepj{grid-column:1/-1}
.bil-btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;margin:10px 0 2px;padding:12px 14px;border-radius:14px;background:linear-gradient(160deg,#1B2643,#0F1729);border:1px solid rgba(212,175,55,.35);color:var(--text);text-align:left}
.bil-btn b{color:var(--gold2);font:700 18px "Barlow Condensed",sans-serif}
.bil-btn small{display:block;color:var(--muted);font-size:12px}
.bk{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0 4px}
.bk>div{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:10px;text-align:center}
.bk b{display:block;font:700 26px "Barlow Condensed",sans-serif;color:var(--gold2)}
.bk small{display:block;color:var(--muted);font-size:11.5px;line-height:1.3}
.bt{width:100%;border-collapse:collapse;font-size:13px;margin-top:4px}
.bt th{color:var(--muted);font-weight:600;font-size:11.5px;text-align:right;padding:6px 4px;border-bottom:1px solid var(--line)}
.bt th:first-child,.bt td:first-child{text-align:left}
.bt td{padding:7px 4px;border-bottom:1px solid var(--line);text-align:right}
.bt .ok{color:#4ADE80}.bt .ko{color:#F87171}
.hi{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line);font-size:13px}
.hi .r{font-size:16px}.hi .m{color:var(--muted);font-size:12px}
.hi>div{flex:1;min-width:0}
.hero .rang{display:inline-block;margin-right:6px}
.combo{background:var(--surface);border:1px dashed rgba(212,175,55,.5);border-radius:18px;padding:14px}
.combo h4{font:700 19px "Barlow Condensed",sans-serif;display:flex;justify-content:space-between;align-items:center}
.combo h4 span{font:600 13px Barlow;color:var(--muted)}
.cleg{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line)}
.cleg:last-of-type{border-bottom:0}
.cleg i{font-style:normal;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:var(--gold-dim);color:var(--gold2);font:700 14px "Barlow Condensed",sans-serif}
.cleg .s{font-weight:600}.cleg .m{color:var(--muted);font-size:12.5px}
.cleg .p{font:700 16px "Barlow Condensed",sans-serif;color:var(--gold2);white-space:nowrap}
.ctot{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:10px}
.ctot div{background:var(--bg);border-radius:12px;padding:8px 10px}
.ctot small{display:block;color:var(--muted);font-size:11.5px}
.ctot b{font:700 20px "Barlow Condensed",sans-serif}
.ghost{width:100%;margin-top:10px;padding:11px;border-radius:12px;border:1px solid rgba(212,175,55,.45);color:var(--gold);font-weight:600}
.pk{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;cursor:pointer;padding:12px 14px}
.pk .md{font-size:22px;width:30px;text-align:center}
.pk .md.n{font:700 15px "Barlow Condensed",sans-serif;color:var(--muted)}
.pk .s{font:700 17px/1.1 "Barlow Condensed",sans-serif}
.pk .m{color:var(--muted);font-size:12.5px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pk .w{font-size:11px;color:#E0A458;margin-top:2px}
.bar{height:5px;border-radius:3px;background:var(--surface2);margin-top:7px;overflow:hidden}
.bar i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,var(--gold),var(--gold2))}
.mk{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:9px 0;border-bottom:1px solid var(--line);cursor:pointer}
.mk.on{background:var(--gold-dim);margin:0 -10px;padding:9px 10px;border-radius:10px;border-bottom-color:transparent}
.mk .l{font-size:14px}.mk .v{font:700 16px "Barlow Condensed",sans-serif;text-align:right}
.mk .bar{grid-column:1/-1;margin-top:3px}
.xg{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;margin:4px 0 12px}
.xg div{text-align:center}.xg b{font:700 30px "Barlow Condensed",sans-serif;color:var(--gold2);display:block}
.xg small{color:var(--muted);font-size:11.5px}
.xg .sc{background:var(--bg);border-radius:12px;padding:8px 12px}
.verdict{margin-top:10px;padding:12px;border-radius:12px;font-weight:600;text-align:center}
.verdict.ok{background:rgba(63,191,127,.14);color:var(--win)}
.verdict.no{background:rgba(226,98,94,.12);color:var(--loss)}
.verdict.warn{background:rgba(224,164,88,.14);color:#E0A458}
.disc{color:var(--muted);font-size:11.5px;text-align:center;margin:18px 6px 0;line-height:1.5}
.scg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}
.scg>div{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:7px 4px;text-align:center;cursor:pointer}
.scg>div.on{border-color:var(--gold);background:var(--gold-dim)}
.scg b{display:block;font:700 20px "Barlow Condensed",sans-serif;color:var(--text)}
.scg small{display:block;color:var(--gold2);font-weight:700;font-size:12.5px}
.scg>div:first-child b{color:var(--gold2)}
.scm{padding:10px 14px;cursor:pointer}.scm+.scm{border-top:1px solid var(--line)}
.scm .m{color:var(--muted);font-size:12.5px}.scm .s{font-weight:600}
.reu{font-size:12px;color:var(--muted);margin-top:6px;line-height:1.4}.reu b{color:var(--text)}
.bil-btn.bt2{margin-top:8px}
.secth{display:flex;justify-content:space-between;align-items:baseline}
.secth small{color:var(--muted);font:500 12px Barlow;text-transform:none;letter-spacing:0}

/* ---------- Tablette ---------- */
@media (min-width:700px){
  .lvg{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
  .heros,.combos{grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}
  main{max-width:1180px;padding:4px 24px 40px}
  #view{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px;align-items:start}
  #view>*{grid-column:1/-1}
  #view>article.card,#view>.card.pari{grid-column:auto}
  .card.group:has(> .pk),.card.group:has(> .res){display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
  .card.group:has(> .pk)>.pk{border-top:0!important;border-bottom:1px solid var(--line)}
  .ghead{grid-column:1/-1}
  .res+.res{border-top:0}.res{border-bottom:1px solid var(--line)}
  .kpis{grid-template-columns:repeat(4,1fr)}.kpi.hero{grid-column:span 2}
  .hero .sel{font-size:32px}.ring{width:110px;height:110px}.ring b{font-size:30px}
  .rkb{flex:1 1 0}
  .veil{align-items:center}
  .sheet{max-width:560px;border-radius:22px;border:1px solid rgba(212,175,55,.35);max-height:86vh;padding-bottom:22px}
}
@media (min-width:1000px){
  #view{grid-template-columns:repeat(3,minmax(0,1fr))}
  body{padding-bottom:0;padding-left:96px}
  .tabs{top:0;bottom:0;right:auto;width:96px;height:100%;padding:0;grid-template-columns:none!important;grid-auto-rows:86px;align-content:center;border-top:0;border-right:1px solid var(--line)}
  .tabs button.on::before{top:auto;left:0;width:3px;height:30px;border-radius:0 3px 3px 0}
  .fab{bottom:28px;right:28px}
  #toast{bottom:28px}
  .kpis{grid-template-columns:repeat(6,1fr)}
}
`;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  const NIVEAUX = [
    { id: 'sur', nom: '🛡️ Sûr', sous: '75 % et +', min: 0.75, max: 1.01 },
    { id: 'equi', nom: '⚖️ Équilibré', sous: '60 – 75 %', min: 0.60, max: 0.75 },
    { id: 'audace', nom: '🔥 Audacieux', sous: '45 – 60 %', min: 0.45, max: 0.60 },
  ];
  const LIB = {
    'Over 1,5 match': '+1,5 but', 'Over 2,5 match': '+2,5 buts', 'Over 3,5 match': '+3,5 buts',
    'Domicile Over 0,5': '{D} marque', 'Domicile Over 1,5': '{D} +1,5 but', 'Domicile Over 2,5': '{D} +2,5 buts',
    'Extérieur Over 0,5': '{E} marque', 'Extérieur Over 1,5': '{E} +1,5 but', 'Extérieur Over 2,5': '{E} +2,5 buts',
    'Les deux équipes marquent – Oui': 'Les 2 marquent', 'Les deux équipes marquent – Non': 'Les 2 ne marquent pas',
    'Victoire domicile (1)': 'Victoire {D}', 'Match nul (N)': 'Match nul', 'Victoire extérieur (2)': 'Victoire {E}',
    'Double chance 1N': '{D} ou nul', 'Double chance N2': '{E} ou nul', 'Double chance 12': 'Pas de nul',
  };
  const TYPE = m => /^MT:/.test(m) ? '1N2' : /^B:/.test(m) ? 'Buteur' : /^[PS]:/.test(m) ? 'Autre' : /^Over|Over/.test(m) ? 'Plus/Moins buts' : /deux équipes/.test(m) ? 'Les deux marquent'
    : /Double chance/.test(m) ? 'Double chance' : '1N2';
  const MARGE = 0.05, SUSPECT = 0.25;
  let niveau = 'sur', compP = 'Tous', jourP = 'auj', voirScores = false;
  const JOURS = [{ id: 'auj', nom: "📅 Aujourd'hui", d: 0 }, { id: 'dem', nom: '⏭️ Demain', d: 1 }, { id: 'sem', nom: '🗓️ 7 jours', d: null }];
  try { niveau = localStorage.getItem('ps_niveau') || 'sur'; } catch (e) {}

  const lib = (m, x) => /^S:/.test(m) ? 'Score exact ' + x.dom + ' ' + m.slice(2) + ' ' + x.ext : /^MT:/.test(m) ? ({ 'MT:1': x.dom + ' mène à la mi-temps', 'MT:N': 'Nul à la mi-temps', 'MT:2': x.ext + ' mène à la mi-temps' })[m] : /^B:/.test(m) ? m.slice(2) + ' buteur' + badgeDe(x, m.slice(2)) : /^P:/.test(m) ? m.slice(2) + ' décisif (but ou passe)' + badgeDe(x, m.slice(2)) : (LIB[m] || m).replace('{D}', x.dom).replace('{E}', x.ext);
  const badgeDe = (x, nom) => { if (!x || !x.lD) return ''; const b = joueursMatch(x).find(j => j.joueur === nom); return b ? badge(b).replace(/ · /g, ' ') : ''; };
  const pct = p => Math.round(p * 100);
  const cote = p => (1 / p).toFixed(2).replace('.', ',');
  const coteMin = p => (1 / p * (1 + MARGE)).toFixed(2).replace('.', ',');
  const ring = (p, sm) => `<div class="ring ${sm ? 'sm' : ''}" style="--v:${pct(p)}"><b>${pct(p)}<small>%</small></b></div>`;
  const faible = x => /faible/i.test(x.fiab);
  const futurs = () => (D.pronos || []).filter(x => new Date(x.date) > new Date());
  const ecartJour = iso => { const a = new Date(iso), b = new Date(); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); return Math.round((a - b) / 864e5); };
  const duJour = () => { const j = JOURS.find(x => x.id === jourP); return futurs().filter(x => j.d == null || ecartJour(x.date) === j.d); };
  const listeCourante = () => duJour().filter(x => compP === 'Tous' || x.comp === compP);

  /** Meilleure sélection de chaque match dans la fourchette du niveau choisi. */
  let triSel = 'heure';
  try { triSel = localStorage.getItem('ps_tri') || 'heure'; } catch (e) {}
  function selections(nv, liste) {
    const out = [];
    liste.forEach((x, i) => {
      let best = null;
      Object.keys(x.p).forEach(m => {
        const p = x.p[m];
        if (p == null || p < nv.min || p >= nv.max) return;
        if (!best || p > best.p) best = { m: m, p: p };
      });
      if (best) out.push({ x: x, i: i, m: best.m, p: best.p });
    });
    return out.sort((a, b) => (faible(a.x) - faible(b.x)) || (b.p - a.p));
  }

  /** Buteurs probables : buts du joueur dans TOUTES les compétitions de son équipe (championnat + coupes d'Europe),
      rapportés à la moyenne de buts de l'équipe dans chaque compétition, × buts attendus de son équipe dans ce match.
      Tous les buteurs de la saison sont pris (ESPN complète la liste de la feuille Google). */
  const FEM = /f[ée]minin|arkema|women|wsl|\bw\b/i;
  let poolCache = null, poolCle = '', poolD = null, jmCache = new WeakMap();
  function poolJoueurs() {
    const R = window.PS_REUSSITE, ex = R && R.joueurs ? R.joueurs() : [];
    const cle = (D.maj || '') + '|' + (D.buteurs || []).length + '|' + ex.length + '|' + (D.classements || []).length;
    if (poolCache && poolCle === cle && poolD === D) return poolCache;
    const pool = (D.buteurs || []).slice(), deja = new Set(pool.map(b => b.comp + '|' + b.equipe + '|' + norm(b.joueur)));
    const parComp = {};
    (D.classements || []).forEach(c => (parComp[c.comp] = parComp[c.comp] || []).push(c.equipe));
    const nomEq = {}, noms = {};   // noms des joueurs de la feuille Google, par équipe
    pool.forEach(b => (noms[norm(b.equipe)] = noms[norm(b.equipe)] || new Set()).add(b.joueur));
    const canon = (eq, j) => {   // « Rômulo » (ESPN) = « Romulo Cruz » (feuille Google)
      const nj = norm(j), tj = nj.split(' ').filter(t => t.length > 3);
      for (const n of (noms[norm(eq)] || [])) { const nn = norm(n); if (nn === nj || tj.some(t => nn.split(' ').indexOf(t) >= 0)) return n; }
      return j;
    };
    ex.forEach(b => {   // nom ESPN -> nom de l'équipe dans le classement de la même compétition
      const k = b.comp + '|' + b.equipe;
      if (!(k in nomEq)) {
        let best = b.equipe, bs = 0;
        (parComp[b.comp] || []).forEach(n => { const sc = proche(b.equipe, [n]); if (sc > bs) { bs = sc; best = n; } });
        nomEq[k] = bs >= 1.5 ? best : b.equipe;
      }
      const eq = nomEq[k], jn = canon(eq, b.joueur), kk = b.comp + '|' + eq + '|' + norm(jn);
      if (deja.has(kk)) return;
      deja.add(kk);
      pool.push(Object.assign({}, b, { equipe: eq, joueur: jn }));
    });
    poolCache = pool; poolCle = cle; poolD = D; jmCache = new WeakMap();
    return pool;
  }
  /* ---------- Compos officielles (ESPN, publiées ~1 h avant le match) ---------- */
  const COMPO = {};   // clé du match -> { ok, D: {tit, rem}, E: {tit, rem}, t }
  const memeJoueur = (a, b) => { const na = norm(a), nb = norm(b); if (na === nb) return true;
    const ta = na.split(' ').filter(t => t.length > 3), tb = nb.split(' ');
    return ta.length > 0 && ta[ta.length - 1] === tb[tb.length - 1] || (ta.length === 1 && tb.indexOf(ta[0]) >= 0) || (tb.length === 1 && tb[0].length > 3 && na.split(' ').indexOf(tb[0]) >= 0); };
  const statutCompo = (c, nom) => c.tit.some(n => memeJoueur(n, nom)) ? 'tit' : c.rem.some(n => memeJoueur(n, nom)) ? 'rem' : 'abs';
  const badge = b => (b.compo === 'tit' ? ' · ✅ titulaire' : b.compo === 'rem' ? ' · 🪑 remplaçant' : '') + (b.tir ? ' · 🎯 tireur pén.' : '');
  const essaiCompo = {};
  async function majCompos() {
    if (document.hidden || !D) return;
    const now = Date.now();
    const cands = (D.pronos || []).filter(x => { const dt = new Date(x.date) - now, k = cleL(x);
      return slugDe(x.comp) && dt < 80 * 60e3 && dt > -110 * 60e3 && !(COMPO[k] && COMPO[k].ok) && !(essaiCompo[k] > now - 4 * 60e3); });
    if (!cands.length) return;
    const sb = {};
    await Promise.all([...new Set(cands.map(x => slugDe(x.comp) + '|' + ymd(new Date(x.date))))].map(g => { const [s, j] = g.split('|');
      return fetch(ESPN + s + '/scoreboard?dates=' + j).then(r => r.ok ? r.json() : null).then(r => { sb[g] = (r && r.events) || []; }).catch(() => { sb[g] = []; }); }));
    let maj = false;
    await Promise.all(cands.map(async x => {
      const k = cleL(x); essaiCompo[k] = now;
      const evs = (sb[slugDe(x.comp) + '|' + ymd(new Date(x.date))] || []).filter(e => Math.abs(new Date(e.date) - new Date(x.date)) <= 20 * 60e3);
      let best = null, bs = 0;
      evs.forEach(e => { const c = e.competitions && e.competitions[0]; if (!c) return;
        const h = c.competitors.find(t => t.homeAway === 'home'), a = c.competitors.find(t => t.homeAway === 'away');
        const sc = proche(x.dom, nomsEq(h.team)) + proche(x.ext, nomsEq(a.team)); if (sc > bs) { bs = sc; best = e; } });
      if (!best || bs < 1.5) return;
      try {
        const j = await fetch(ESPN + slugDe(x.comp) + '/summary?event=' + best.id).then(r => r.ok ? r.json() : null);
        const R = (j && j.rosters) || [], o = { t: now };
        R.forEach(r => { const camp = r.homeAway === 'home' ? 'D' : 'E', L = r.roster || [];
          o[camp] = { tit: L.filter(p => p.starter).map(p => p.athlete && p.athlete.displayName).filter(Boolean),
            rem: L.filter(p => !p.starter).map(p => p.athlete && p.athlete.displayName).filter(Boolean) }; });
        o.ok = !!(o.D && o.E && o.D.tit.length >= 11 && o.E.tit.length >= 11);
        if (o.ok) { COMPO[k] = o; maj = true; }
      } catch (e) {}
    }));
    if (maj) { jmCache = new WeakMap(); if ((tab === 'pronos' || tab === 'buteurs') && $('#veil').classList.contains('hidden')) rendre(); }
  }
  const nbCompos = liste => liste.filter(x => COMPO[cleL(x)] && COMPO[cleL(x)].ok).length;

  function joueursMatch(x) {
    if (!D) return [];
    const pool = poolJoueurs();
    if (jmCache.has(x)) return jmCache.get(x);
    const out = [], fem = FEM.test(x.comp), CP = COMPO[cleL(x)];
    [[x.dom, x.lD, 'D'], [x.ext, x.lE, 'E']].forEach(([eq, lam, camp]) => {
      if (!lam) return;
      const cote = CP && CP.ok ? CP[camp] : null, deb = out.length;
      const ne = norm(eq);
      const E = pool.filter(b => FEM.test(b.comp) === fem && (b.equipe === eq || norm(b.equipe) === ne));
      if (!E.length) return;
      const nomEquipe = {};   // compétition -> nom de l'équipe dans cette compétition
      E.forEach(b => nomEquipe[b.comp] = b.equipe);
      const comps = {};
      Object.keys(nomEquipe).forEach(c => {
        const cl = (D.classements || []).find(r => r.comp === c && r.equipe === nomEquipe[c]);
        const e1 = E.find(b => b.comp === c && b.tj);
        const j = cl && cl.j ? cl.j : e1 ? e1.tj : null, bp = cl && cl.j ? cl.bp : e1 ? e1.tb : null;
        if (j && bp) comps[c] = { j: j, moy: bp / j };
      });
      const parJ = {};
      E.forEach(b => { if (!comps[b.comp]) return; const k = norm(b.joueur); (parJ[k] = parJ[k] || {})[b.comp] = parJ[k][b.comp] && !parJ[k][b.comp].sansPd ? parJ[k][b.comp] : b; });
      Object.values(parJ).forEach(pc => {
        let part = 0, m = 0, mVu = 0, buts = 0, pd = 0, pen = 0, partD = 0, mD = 0, sansPd = true, nom = '';
        Object.keys(pc).forEach(c => {
          const b = pc[c], mo = comps[c].moy;
          nom = nom || b.joueur;
          if (!b.sansPd && b.joueur.length > nom.length) nom = b.joueur;
          part += b.buts / mo; m += b.matchs; mVu += b.matchs; buts += b.buts; pen += b.pen || 0;
          if (!b.sansPd) { sansPd = false; pd += b.pd || 0; partD += (b.buts + (b.pd || 0)) / mo; mD += b.matchs; }
        });
        Object.keys(comps).forEach(c => { if (!pc[c]) m += 0.5 * comps[c].j; });   // compétition jouée sans but de sa part : on freine
        if (mVu < 2 || !buts) return;
        let xg = Math.min(sansPd ? 1.1 : 1.5, lam * part / (m + (sansPd ? 3 : 1)));
        let xd = !sansPd && buts + pd >= 2 && mD >= 3 ? Math.min(2, lam * partD / (mD + 1)) : null;
        let compo = null;
        if (cote) {   // compo officielle : titulaire = inchangé, remplaçant = ~25 % du temps de jeu, absent = retiré
          compo = statutCompo(cote, nom);
          if (compo === 'abs') return;
          if (compo === 'rem') { xg *= 0.25; if (xd != null) xd *= 0.25; }
        }
        const p = 1 - Math.exp(-xg), pdec = xd == null ? null : 1 - Math.exp(-xd);
        if (p < 0.05 && !(pen && compo === 'tit')) return;
        out.push({ joueur: nom, equipe: eq, buts: buts, pd: pd, matchs: mVu, pen: pen, p: p, pdec: pdec, nc: Object.keys(pc).length, compo: compo });
      });
      // tireur de penalty de l'équipe : celui qui a marqué le plus de penalties (parmi les titulaires si la compo est connue)
      const tir = out.slice(deb).filter(b => b.pen > 0 && (!cote || b.compo === 'tit')).sort((a, b) => b.pen - a.pen || b.buts - a.buts)[0];
      if (tir) tir.tir = true;
    });
    jmCache.set(x, out);
    return out;
  }
  const buteursMatch = x => joueursMatch(x).filter(j => j.p != null).sort((a, b) => b.p - a.p);
  const decisifsMatch = x => joueursMatch(x).filter(j => j.pdec != null).sort((a, b) => b.pdec - a.pdec);
  /* Résultat à la mi-temps : ~45 % des buts tombent en 1re période (loi de Poisson sur les buts attendus) */
  const miTemps = x => {
    if (!(x.lD > 0 && x.lE > 0)) return null;
    const a = x.lD * 0.45, b = x.lE * 0.45, po = (k, l) => { let v = Math.exp(-l); for (let i = 1; i <= k; i++) v *= l / i; return v; };
    let p1 = 0, pN = 0, p2 = 0;
    for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) { const v = po(i, a) * po(j, b); if (i > j) p1 += v; else if (i === j) pN += v; else p2 += v; }
    return { 'MT:1': p1, 'MT:N': pN, 'MT:2': p2 };
  };
  const RE = () => window.PS_REUSSITE;
  const scoresMatch = x => RE() ? RE().scores(x.lD, x.lE) : [];
  const probas = x => { const o = Object.assign({}, x.p, miTemps(x) || {}); scoresMatch(x).forEach(s => o['S:' + s.s] = s.p); joueursMatch(x).forEach(b => { if (b.p != null) o['B:' + b.joueur] = b.p; if (b.pdec != null) o['P:' + b.joueur] = b.pdec; }); return o; };


  /* ---------- Onglet « Buteurs » : buteurs et joueurs décisifs de chaque match ---------- */
  let modeB = 'but';
  try { modeB = localStorage.getItem('ps_modeb') || 'but'; } catch (e) {}
  const SEUIL_B = 0.32;
  function vueButeurs() {
    const jours = `<div class="rk">${JOURS.map(j => `<button class="rkb ${j.id === jourP ? 'on' : ''}" data-jour="${j.id}">${j.nom}<small>${j.d == null ? 'tous les matchs' : futurs().filter(x => ecartJour(x.date) === j.d).length + ' match(s)'}</small></button>`).join('')}</div>`;
    const modes = `<div class="rk" style="margin-top:8px"><button class="rkb ${modeB === 'but' ? 'on' : ''}" data-modeb="but">⚽ Buteurs<small>marque au moins 1 but</small></button><button class="rkb ${modeB === 'dec' ? 'on' : ''}" data-modeb="dec">⚡ Décisifs<small>but ou passe décisive</small></button></div>`;
    const tous = duJour();
    if (!tous.length) return jours + modes + `<div class="empty">Aucun match ${jourP === 'auj' ? "aujourd'hui" : jourP === 'dem' ? 'demain' : 'cette semaine'} 😴</div>`;
    const comps = [...new Set(tous.map(x => x.comp))];
    if (compP !== 'Tous' && !comps.includes(compP)) compP = 'Tous';
    const liste = listeCourante();
    const dec = modeB === 'dec', cle = dec ? 'pdec' : 'p', pref = dec ? 'P:' : 'B:';
    const parMatch = liste.map((x, i) => ({ x: x, i: i, j: (dec ? decisifsMatch(x) : buteursMatch(x)) }));
    const top = [];
    parMatch.forEach(m => m.j.forEach(b => { if (b[cle] >= SEUIL_B) top.push(Object.assign({ x: m.x, i: m.i }, b)); }));
    top.sort((a, b) => b[cle] - a[cle]);
    const stat = b => badge(b).slice(3) + (badge(b) ? ' · ' : '') + (dec ? `${b.buts} buts + ${b.pd} passes en ${b.matchs} matchs` : `${b.buts} but${b.buts > 1 ? 's' : ''} en ${b.matchs} matchs${b.pen ? ' (dont ' + b.pen + ' pén.)' : ''}`) + (b.nc > 1 ? ' (toutes compét.)' : '');
    const nc = nbCompos(liste);
    let h = jours + modes + resumeReuB(dec) + chips(comps, compP, 'pcomp')
      + `<div class="reu" style="margin:6px 2px 0">📋 ${nc ? `<b>Compos officielles prises en compte pour ${nc} match${nc > 1 ? 's' : ''}</b> (✅ titulaire · 🪑 remplaçant, chances réduites · absents retirés).` : 'Compos officielles : récupérées toutes seules dans l\'heure avant chaque match, quand l\'appli est ouverte.'} 🎯 = tireur de penalty de l'équipe.</div>`;
    h += `<h2 class="secth">🔥 ${dec ? 'Les décisifs' : 'Les buteurs'} de 32 % à 100 % <small>${top.length} joueur${top.length > 1 ? 's' : ''}</small></h2>`;
    if (!top.length) h += `<div class="empty">Aucun joueur au-dessus de 32 % pour ces matchs.<br>Regarde le détail par match juste en dessous.</div>`;
    else h += `<div class="card group">${top.map((b, k) => `
        <div class="pk" data-pm="${b.i}" data-pk="${esc(pref + b.joueur)}" style="${k ? 'border-top:1px solid var(--line)' : ''}">
          <span class="md ${k > 2 ? 'n' : ''}">${['🥇', '🥈', '🥉'][k] || '#' + (k + 1)}</span>
          <div style="min-width:0"><div class="s">${esc(b.joueur)}</div>
            <div class="m">${esc(b.equipe)} · ${esc(b.x.dom)} – ${esc(b.x.ext)} · ${libJour(b.x.date)} ${heure(b.x.date)}</div>
            <div class="m">${stat(b)} · cote juste ${cote(b[cle])}</div>
            <div class="bar"><i style="width:${pct(b[cle])}%"></i></div></div>
          ${ring(b[cle], true)}</div>`).join('')}</div>`;
    h += `<h2 class="secth">📋 Match par match <small>${dec ? 'décisifs' : 'buteurs'} possibles de chaque équipe</small></h2>`;
    const avec = parMatch.filter(m => m.j.length);
    if (!avec.length) h += `<div class="empty">Pas assez de données sur les joueurs pour ces matchs.</div>`;
    avec.forEach(m => {
      const x = m.x;
      const col = eq => {
        const js = m.j.filter(b => b.equipe === eq).slice(0, 8);
        return `<div style="min-width:0"><div class="m" style="font-weight:700;margin-bottom:4px">${esc(eq)}</div>${js.length ? js.map(b => `
          <div class="pk" data-pm="${m.i}" data-pk="${esc(pref + b.joueur)}" style="grid-template-columns:1fr auto;gap:8px;padding:6px 0;border-top:1px solid var(--line)">
            <div style="min-width:0"><div class="s" style="font-size:14px">${esc(b.joueur)}</div><div class="m">${dec ? b.buts + ' b. + ' + b.pd + ' p.' : b.buts + ' but' + (b.buts > 1 ? 's' : '')} en ${b.matchs} m.${b.nc > 1 ? ' (toutes compét.)' : ''}${b.compo === 'tit' ? ' ✅' : b.compo === 'rem' ? ' 🪑' : ''}${b.tir ? ' 🎯' : ''}</div></div>
            <b style="white-space:nowrap;${b[cle] >= SEUIL_B ? 'color:var(--win)' : ''}">${pct(b[cle])} %</b></div>`).join('') : '<div class="m">—</div>'}</div>`;
      };
      h += `<div class="card" style="margin-bottom:10px">
        <div class="m" style="margin-bottom:6px">${esc(x.comp)} · ${libJour(x.date)} ${heure(x.date)}${faible(x) ? ' · ⚠ peu de matchs' : ''}${COMPO[cleL(x)] && COMPO[cleL(x)].ok ? ' · <b style="color:var(--win)">📋 compos officielles</b>' : ''}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${col(x.dom)}${col(x.ext)}</div></div>`;
    });
    const sans = parMatch.length - avec.length;
    if (sans) h += `<div class="empty" style="font-size:13px">${sans} match${sans > 1 ? 's' : ''} sans données de buteurs (championnat sans le détail des buts).</div>`;
    return h;
  }

  function vuePronos() {
    const jours = `<div class="rk">${JOURS.map(j => `<button class="rkb ${j.id === jourP ? 'on' : ''}" data-jour="${j.id}">${j.nom}<small>${j.d == null ? 'tous les matchs' : futurs().filter(x => ecartJour(x.date) === j.d).length + ' match(s)'}</small></button>`).join('')}</div>`;
    if (!futurs().length) return `<div class="empty">Pas encore de pronos.<br>Ils arrivent à la prochaine mise à jour (toutes les heures).</div>`;
    const tous = duJour();
    if (!tous.length) return blocAvent() + blocLive() + blocComboAV() + resumeBilan() + jours + `<div class="empty">Aucun match ${jourP === 'auj' ? "aujourd'hui" : 'demain'} 😴<br>Regarde ${jourP === 'auj' ? 'demain' : 'les 7 prochains jours'} juste au-dessus.</div>`;
    const comps = [...new Set(tous.map(x => x.comp))];
    if (compP !== 'Tous' && !comps.includes(compP)) compP = 'Tous';
    const liste = tous.filter(x => compP === 'Tous' || x.comp === compP);
    const nv = NIVEAUX.find(n => n.id === niveau) || NIVEAUX[0];
    const sels = selections(nv, liste);
    const fiables = sels.filter(s => !faible(s.x));

    let h = blocAvent() + blocLive() + blocComboAV() + resumeBilan() + jours + `<div class="rk" style="margin-top:8px">${NIVEAUX.map(n => `<button class="rkb ${n.id === nv.id ? 'on' : ''}" data-niv="${n.id}">${n.nom}<small>${n.sous}</small></button>`).join('')}</div>`;
    h += chips(comps, compP, 'pcomp');

    const quand = jourP === 'auj' ? 'du jour' : jourP === 'dem' ? 'de demain' : 'de la semaine';
    // 3 bankers sur 3 matchs différents (les fiables d'abord)
    const bankers = [], vusB = new Set();
    for (const s of [...fiables, ...sels.filter(x => faible(x.x))]) { if (vusB.has(s.i)) continue; vusB.add(s.i); bankers.push(s); if (bankers.length === 3) break; }
    if (bankers.length) {
      h += `<h2>${nv.id === 'sur' ? '🎯 Les bankers ' + quand : nv.id === 'equi' ? '🎯 Les coups sûrs… ou presque' : '🎯 Les coups de poker'}</h2><div class="heros">`;
      bankers.forEach((bk, k) => {
        const x = bk.x;
        h += `<div class="hero" data-pm="${bk.i}" data-pk="${esc(bk.m)}">
        <div><div class="tagline"><span class="rang">${['🥇', '🥈', '🥉'][k]}</span>${esc(x.comp)} · ${libJour(x.date)} ${heure(x.date)}</div>
          <div class="sel">${esc(lib(bk.m, x))}</div>
          <div class="mt">${esc(x.dom)} – ${esc(x.ext)}</div>
          <div class="odds"><span class="pill g">Cote juste ${cote(bk.p)}</span><span class="pill">Vise ≥ ${coteMin(bk.p)}</span>${faible(x) ? '<span class="pill">⚠ Peu de matchs</span>' : ''}</div>
        </div>${ring(bk.p)}</div>`;
      });
      h += `</div>`;
    }

    // 2 combos de 3 matchs, sans match en commun
    const combos = [], vus = new Set();
    for (let c = 0; c < 2; c++) {
      const legs = [];
      for (const s of fiables) { if (vus.has(s.i)) continue; legs.push(s); vus.add(s.i); if (legs.length === 3) break; }
      if (legs.length >= 2) combos.push(legs);
    }
    if (combos.length) {
      h += `<h2>🧩 ${combos.length > 1 ? 'Les combos' : 'Le combo'} ${quand}</h2><div class="combos">`;
      combos.forEach((legs, c) => {
        const pt = legs.reduce((a, s) => a * s.p, 1);
        h += `<div class="combo" data-cb="${c}">
        <h4>Combo ${c ? '2 · plus audacieux' : '1 · le plus sûr'} <span>${legs.length} matchs différents</span></h4>
        ${legs.map((s, k) => `<div class="cleg" data-pm="${s.i}" data-pk="${esc(s.m)}"><i>${k + 1}</i>
          <div><div class="s">${esc(lib(s.m, s.x))}</div><div class="m">${esc(s.x.dom)} – ${esc(s.x.ext)} · ${heure(s.x.date)}</div></div>
          <span class="p">${pct(s.p)} %</span></div>`).join('')}
        <div class="ctot"><div><small>Chances (théoriques)</small><b>${pct(pt)} %</b></div><div><small>Cote juste du combo</small><b>${cote(pt)}</b></div></div>
        <button class="ghost" data-combo="${c}">+ Suivre ce combo dans Mes paris</button></div>`;
      });
      h += `</div>`;
    }

    const bt = [];
    liste.forEach((x, i) => buteursMatch(x).forEach(b => bt.push(Object.assign({ x: x, i: i }, b))));
    bt.sort((a, b) => b.p - a.p);
    if (bt.length) {
      h += `<h2 class="secth">⚽ Les buteurs ${jourP === 'auj' ? 'du jour' : jourP === 'dem' ? 'de demain' : 'de la semaine'} <small>s'il est titulaire</small></h2>
      <div class="card group">${bt.slice(0, 8).map((b, k) => `
        <div class="pk" data-pm="${b.i}" data-pk="${esc('B:' + b.joueur)}" style="${k ? 'border-top:1px solid var(--line)' : ''}">
          <span class="md ${k > 2 ? 'n' : ''}">${['🥇', '🥈', '🥉'][k] || '#' + (k + 1)}</span>
          <div style="min-width:0"><div class="s">${esc(b.joueur)}</div>
            <div class="m">${esc(b.equipe)} · ${esc(b.x.dom)} – ${esc(b.x.ext)} · ${heure(b.x.date)}</div>
            <div class="m">${b.buts} but${b.buts > 1 ? 's' : ''} en ${b.matchs} matchs${b.pen ? ' (dont ' + b.pen + ' pén.)' : ''}${b.nc > 1 ? ' (toutes compét.)' : ''} · cote juste ${cote(b.p)}</div>${badge(b) ? `<div class="m">${badge(b).slice(3)}</div>` : ''}
            <div class="bar"><i style="width:${pct(b.p)}%"></i></div></div>
          ${ring(b.p, true)}</div>`).join('')}</div>`;
    }

    const dc = [];
    liste.forEach((x, i) => decisifsMatch(x).forEach(b => dc.push(Object.assign({ x: x, i: i }, b))));
    dc.sort((a, b) => b.pdec - a.pdec);
    if (dc.length) {
      h += `<h2 class="secth">⚡ Les joueurs décisifs ${jourP === 'auj' ? 'du jour' : jourP === 'dem' ? 'de demain' : 'de la semaine'} <small>but ou passe décisive</small></h2>
      <div class="card group">${dc.slice(0, 8).map((b, k) => `
        <div class="pk" data-pm="${b.i}" data-pk="${esc('P:' + b.joueur)}" style="${k ? 'border-top:1px solid var(--line)' : ''}">
          <span class="md ${k > 2 ? 'n' : ''}">${['🥇', '🥈', '🥉'][k] || '#' + (k + 1)}</span>
          <div style="min-width:0"><div class="s">${esc(b.joueur)}</div>
            <div class="m">${esc(b.equipe)} · ${esc(b.x.dom)} – ${esc(b.x.ext)} · ${heure(b.x.date)}</div>
            <div class="m">${b.buts} buts + ${b.pd} passes en ${b.matchs} matchs · cote juste ${cote(b.pdec)}</div>${badge(b) ? `<div class="m">${badge(b).slice(3)}</div>` : ''}
            <div class="bar"><i style="width:${pct(b.pdec)}%"></i></div></div>
          ${ring(b.pdec, true)}</div>`).join('')}</div>`;
    }

    const avecSc = liste.map((x, i) => ({ x: x, i: i, sc: scoresMatch(x) })).filter(m => m.sc.length)
      .sort((a, b) => a.x.date.localeCompare(b.x.date));
    if (avecSc.length) {
      const vus = voirScores ? avecSc : avecSc.slice(0, 6), r = reuS(compP === 'Tous' ? null : compP) || reuS();
      h += `<h2 class="secth">🎯 Scores exacts ${quand} <small>${avecSc.length} match${avecSc.length > 1 ? 's' : ''}</small></h2>
      ${r ? `<button class="bil-btn" data-bilan="1" style="margin-top:0"><div>📊 Réussite des scores exacts<small>${r.t4.n} matchs rejoués · score n°1 trouvé ${tx(r.t1)} % des fois</small></div><b>${tx(r.t4)} % ✓<small style="text-align:right">un des 4</small></b></button>` : ''}
      <div class="card group" style="margin-top:8px">${vus.map(m => `<div class="scm" data-pm="${m.i}" data-pk="${esc('S:' + m.sc[0].s)}">
        <div class="s">${esc(m.x.dom)} – ${esc(m.x.ext)}</div>
        <div class="m">${esc(m.x.comp)} · ${jourP === 'auj' ? '' : libJour(m.x.date) + ' '}${heure(m.x.date)} · un des 4 : ${pct(m.sc.reduce((a, s) => a + s.p, 0))} %${faible(m.x) ? ' · ⚠ peu de matchs' : ''}</div>
        <div class="scg">${m.sc.map(s => `<div><b>${s.s}</b><small>${pct(s.p)} %</small></div>`).join('')}</div></div>`).join('')}</div>
      ${avecSc.length > 6 ? `<button class="ghost" data-voirsc="1">${voirScores ? 'Voir moins' : 'Voir les ' + (avecSc.length - 6) + ' autres matchs'}</button>` : ''}`;
    }

    const parHeure = triSel === 'heure';
    const liste2 = parHeure ? sels.slice().sort((a, b) => a.x.date.localeCompare(b.x.date) || (b.p - a.p)) : sels.slice(0, 30);
    h += `<h2 class="secth">🏆 ${parHeure ? 'Les sélections' : 'Classement des sélections'} <small>${sels.length} match${sels.length > 1 ? 's' : ''}</small></h2>
      <div class="rk" style="margin:0 0 8px"><button class="rkb ${parHeure ? 'on' : ''}" data-tri="heure">🕐 Par heure</button><button class="rkb ${parHeure ? '' : 'on'}" data-tri="proba">📈 Par probabilité</button></div>`;
    if (!sels.length) h += `<div class="empty">Aucune sélection dans cette fourchette.<br>Essaie un autre niveau de risque.</div>`;
    else {
      let jourPrec = '';
      h += `<div class="card group">${liste2.map((s, k) => {
        const j = libJour(s.x.date), sep = parHeure && jourP !== 'auj' && j !== jourPrec;
        jourPrec = j;
        return `${sep ? `<div class="sepj">${esc(j)}</div>` : ''}
      <div class="pk" data-pm="${s.i}" data-pk="${esc(s.m)}" style="${k && !sep ? 'border-top:1px solid var(--line)' : ''}">
        ${parHeure ? `<span class="md n hr">${heure(s.x.date)}</span>` : `<span class="md ${k > 2 ? 'n' : ''}">${['🥇', '🥈', '🥉'][k] || '#' + (k + 1)}</span>`}
        <div style="min-width:0"><div class="s">${esc(lib(s.m, s.x))}</div>
          <div class="m">${esc(s.x.dom)} – ${esc(s.x.ext)} · ${parHeure ? esc(s.x.comp) : libJour(s.x.date) + ' ' + heure(s.x.date)}</div>
          ${faible(s.x) ? '<div class="w">⚠ Échantillon faible</div>' : ''}
          <div class="bar"><i style="width:${pct(s.p)}%"></i></div></div>
        ${ring(s.p, true)}</div>`;
      }).join('')}</div>`;
    }
    h += `<p class="disc">Probabilités estimées par le même modèle que ton tableau (loi de Poisson, non calibré).<br>Ce sont des tendances, pas des certitudes : une sélection n'a de valeur que si la cote dépasse la « cote juste ».</p>`;
    return h;
  }

  /* ---------- Bilan du modèle ---------- */
  let bilPer = 'tout', bilComp = 'Tous';
  const NOMNIV = { sur: '🛡️ Sûr', equi: '⚖️ Équilibré', audace: '🔥 Audacieux' };
  function bilanSomme(filtre) {
    const o = { n: 0, ok: 0, sp: 0 };
    (D.bilan || []).filter(filtre).forEach(b => { o.n += b.n || 0; o.ok += b.ok || 0; o.sp += b.sp || 0; });
    return o;
  }
  const tx = o => o.n ? Math.round(100 * o.ok / o.n) : null;
  const txp = o => o.n ? Math.round(100 * o.sp / o.n) : null;
  function resumeBilan() {
    const o = bilanSomme(b => b.per === 'tout' && b.type === 'niv' && b.cle === 'sur');
    if (!o.n) return '';
    return `<button class="bil-btn" data-bilan="1"><div>📊 Bilan du modèle<small>${o.n} sélections « Sûr » rejouées cette saison</small></div><b>${tx(o)} % ✓</b></button>`;
  }
  function ficheBilan() {
    const RD = RE() && RE().data;
    const comps = [...new Set((D.bilan || []).map(b => b.comp).concat(RD ? RD.agg.map(b => b.comp) : []))].sort();
    if (bilComp !== 'Tous' && comps.indexOf(bilComp) < 0) bilComp = 'Tous';
    const f = b => b.per === bilPer && (bilComp === 'Tous' || b.comp === bilComp);
    const ligne = (lbl, o) => { const r = tx(o), pr = txp(o); return `<tr><td>${lbl}</td><td>${o.n}</td><td><b class="${r >= pr - 3 ? 'ok' : 'ko'}">${r} %</b></td><td>${pr} %</td></tr>`; };
    let h = `<h3>📊 Bilan du modèle</h3>
      <div style="color:var(--muted);font-size:12.5px;margin:-8px 0 10px">Chaque match déjà joué est rejoué avec uniquement les infos connues avant le coup d'envoi. On regarde ensuite si la sélection proposée est passée.</div>
      <div class="rk" style="margin:0"><button class="rkb ${bilPer === 'tout' ? 'on' : ''}" data-bper="tout">Toute la saison</button><button class="rkb ${bilPer === '30j' ? 'on' : ''}" data-bper="30j">30 derniers jours</button></div>
      <div class="chips" style="margin-top:8px">${['Tous'].concat(comps).map(c => `<button class="chip ${c === bilComp ? 'on' : ''}" data-bcomp="${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
    const niv = ['sur', 'equi', 'audace'].map(n => [n, bilanSomme(b => f(b) && b.type === 'niv' && b.cle === n)]);
    const extra = blocBilanReussite(f);
    if (!niv.some(x => x[1].n)) return ouvrir(h + (extra || `<div class="empty">Pas encore assez de matchs joués pour ce choix.</div>`)), lierBilan();
    h += extra + `<label style="margin-top:14px">Réussite par niveau (prévu par le modèle entre parenthèses)</label><div class="bk">${niv.map(([n, o]) =>
      `<div><small>${NOMNIV[n]}</small><b>${o.n ? tx(o) + ' %' : '–'}</b><small>${o.n ? '(prévu ' + txp(o) + ' %)<br>' + o.ok + '/' + o.n + ' gagnées' : 'aucune'}</small></div>`).join('')}</div>`;
    const mk = {};
    (D.bilan || []).filter(b => f(b) && b.type === 'mk').forEach(b => { const o = mk[b.cle] = mk[b.cle] || { n: 0, ok: 0, sp: 0 }; o.n += b.n; o.ok += b.ok; o.sp += b.sp; });
    const gen = { dom: 'Domicile', ext: 'Extérieur' };
    h += `<label style="margin-top:16px">Par type de sélection</label><table class="bt"><tr><th>Sélection</th><th>Nb</th><th>Réussite</th><th>Prévu</th></tr>
      ${Object.keys(mk).sort((a, b) => mk[b].n - mk[a].n).map(k => ligne(esc(lib(k, gen)), mk[k])).join('')}</table>`;
    const cal = ['50', '60', '70', '80', '90'].map(c => [c, bilanSomme(b => f(b) && b.type === 'cal' && b.cle === c)]).filter(x => x[1].n);
    h += `<label style="margin-top:16px">Les pourcentages sont-ils fiables ?</label>
      <div style="color:var(--muted);font-size:12px;margin-bottom:4px">Quand le modèle annonce X %, combien de fois c'est vraiment passé (tous marchés confondus).</div>
      <table class="bt"><tr><th>Annoncé</th><th>Nb</th><th>Réel</th><th>Moyenne annoncée</th></tr>
      ${cal.map(([c, o]) => ligne(c === '90' ? '90 % et +' : c + ' – ' + (+c + 9) + ' %', o)).join('')}</table>`;
    const hi = (D.histo || []).filter(x => bilComp === 'Tous' || x.comp === bilComp).sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 25);
    if (hi.length) h += `<label style="margin-top:16px">Les derniers « bankers » (meilleure sélection de chaque match, 10 derniers jours)</label>
      ${hi.map(x => `<div class="hi"><span class="r">${x.ok ? '✅' : '❌'}</span><div><div>${esc(lib(x.m, x))} · <b>${pct(x.p)} %</b></div>
        <div class="m">${esc(x.dom)} ${esc(x.score)} ${esc(x.ext)} · ${esc(x.comp)} · ${libJour(x.date)}</div></div></div>`).join('')}`;
    h += `<p class="disc" style="margin-top:14px">En vert : le modèle tient ses promesses (réussite ≥ prévu − 3 pts). En rouge : il est trop optimiste sur ce point.</p>`;
    ouvrir(h); lierBilan();
  }
  function blocBilanReussite(f) {
    const R = RE();
    if (!R || !R.data) return `<div class="reu" style="margin-top:14px">⏳ Réussite des buteurs et des scores exacts : calcul en cours…</div>`;
    const S = filt => R.somme(b => f(b) && filt(b));
    const ligne = (lbl, o) => { const r = tx(o), pr = txp(o); return `<tr><td>${lbl}</td><td>${o.n}</td><td><b class="${r >= pr - 3 ? 'ok' : 'ko'}">${r} %</b></td><td>${pr} %</td></tr>`; };
    let h = '';
    const prop = S(b => b.type === 'but' && b.cle === 'prop');
    if (prop.n) {
      const tr = [['20', '20 – 29 %'], ['30', '30 – 39 %'], ['40', '40 – 49 %'], ['50', '50 % et +']].map(([c, l]) => [l, S(b => b.type === 'but' && b.cle === c)]).filter(x => x[1].n);
      h += `<label style="margin-top:14px">⚽ Réussite des buteurs</label>
        <div class="bk" style="grid-template-columns:1fr 1fr"><div><small>Buteurs proposés (32 % et +)</small><b>${tx(prop)} %</b><small>${prop.ok}/${prop.n} ont marqué<br>(prévu ${txp(prop)} %)</small></div>
        <div><small>Cote juste moyenne</small><b>${(prop.n / prop.sp).toFixed(2).replace('.', ',')}</b><small>rentable si ta cote est plus haute${tx(prop) < txp(prop) - 3 ? ' (vise même ' + (prop.n / prop.ok).toFixed(2).replace('.', ',') + ')' : ''}</small></div></div>
        <table class="bt"><tr><th>Annoncé</th><th>Nb</th><th>Ont marqué</th><th>Prévu</th></tr>${tr.map(([l, o]) => ligne(l, o)).join('')}</table>
        <div class="reu">Rejoué avec les buts de la saison connus avant chaque match. Compte aussi les joueurs qui n'ont pas joué (blessés, remplaçants) : vérifie la compo avant de parier.</div>`;
    }
    const t1 = S(b => b.type === 'sc' && b.cle === 'top1'), t4 = S(b => b.type === 'sc' && b.cle === 'top4');
    if (t4.n) {
      const rangs = [1, 2, 3, 4].map(k => ['Score n°' + k, S(b => b.type === 'sc' && b.cle === 'r' + k)]);
      h += `<label style="margin-top:16px">🎯 Réussite des scores exacts</label>
        <div class="bk" style="grid-template-columns:1fr 1fr"><div><small>Score n°1 trouvé</small><b>${tx(t1)} %</b><small>${t1.ok}/${t1.n} matchs<br>(prévu ${txp(t1)} %)</small></div>
        <div><small>Un des 4 scores trouvé</small><b>${tx(t4)} %</b><small>${t4.ok}/${t4.n} matchs<br>(prévu ${txp(t4)} %)</small></div></div>
        <table class="bt"><tr><th>Proposition</th><th>Nb</th><th>Trouvé</th><th>Prévu</th></tr>${rangs.map(([l, o]) => ligne(l, o)).join('')}</table>`;
    }
    const D10 = R.data, cf = x => bilComp === 'Tous' || x.comp === bilComp;
    const hb = D10.histoBt.filter(cf).slice(0, 20);
    if (hb.length) h += `<label style="margin-top:16px">Les derniers buteurs proposés (10 derniers jours)</label>
      ${hb.map(x => `<div class="hi"><span class="r">${x.ok ? '✅' : '❌'}</span><div><div>${esc(x.joueur)} buteur · <b>${pct(x.p)} %</b></div>
        <div class="m">${esc(x.dom)} ${esc(x.score)} ${esc(x.ext)} · ${esc(x.comp)} · ${libJour(x.date)}</div></div></div>`).join('')}`;
    const hs = D10.histoSc.filter(cf).slice(0, 15);
    if (hs.length) h += `<label style="margin-top:16px">Les derniers scores exacts proposés (10 derniers jours)</label>
      ${hs.map(x => `<div class="hi"><span class="r">${x.k ? '✅' : '❌'}</span><div><div><b>${esc(x.score)}</b> · proposés : ${x.sc.map((s, k) => k + 1 === x.k ? `<b style="color:var(--win)">${s[0]}</b>` : s[0]).join(', ')}</div>
        <div class="m">${esc(x.dom)} – ${esc(x.ext)} · ${esc(x.comp)} · ${libJour(x.date)}</div></div></div>`).join('')}`;
    return h;
  }
  function lierBilan() {
    const sh = $('#sheet');
    sh.querySelectorAll('[data-bper]').forEach(el => el.onclick = () => { bilPer = el.dataset.bper; ficheBilan(); });
    sh.querySelectorAll('[data-bcomp]').forEach(el => el.onclick = () => { bilComp = el.dataset.bcomp; ficheBilan(); });
  }

  /* ---------- Réussite réelle (reussite.js) : buteurs et scores exacts ---------- */
  const reuS = (comp, per) => { const R = RE(); if (!R || !R.data) return null;
    const f = c => b => b.type === 'sc' && b.cle === c && b.per === (per || 'tout') && (!comp || comp === 'Tous' || b.comp === comp);
    const t1 = R.somme(f('top1')), t4 = R.somme(f('top4'));
    return t4.n ? { t1: t1, t4: t4 } : null; };
  const reuB = (comp, per, cle) => { const R = RE(); if (!R || !R.data) return null;
    const o = R.somme(b => b.type === 'but' && b.cle === (cle || 'prop') && b.per === (per || 'tout') && (!comp || comp === 'Tous' || b.comp === comp));
    return o.n ? o : null; };
  function texteReuS(comp) {
    let r = reuS(comp), ou = comp;
    if (!r || r.t4.n < 30) { r = reuS(); ou = null; }
    if (!r) return RE() && !RE().pret ? '⏳ Calcul de la réussite des scores en cours…' : '';
    return `📊 Réussite réelle${ou ? ' en ' + esc(ou) : ''} (${r.t4.n} matchs rejoués) : score n°1 trouvé <b>${tx(r.t1)} %</b> des fois · un des 4 scores <b>${tx(r.t4)} %</b> (prévu ${txp(r.t4)} %)`;
  }
  function blocScoresFiche(x, focus) {
    const sc = scoresMatch(x); if (!sc.length) return '';
    const tot = sc.reduce((a, s) => a + s.p, 0);
    return `<label style="margin-top:4px">🎯 Scores exacts possibles (touche pour tester)</label>
      <div class="scg">${sc.map(s => `<div data-mk="${esc('S:' + s.s)}" class="${focus === 'S:' + s.s ? 'on' : ''}"><b>${s.s}</b><small>${pct(s.p)} %</small><small style="color:var(--muted);font-weight:500">cote ${cote(s.p)}</small></div>`).join('')}</div>
      <div class="reu">Un de ces 4 scores : <b>${pct(tot)} %</b> de chances.<br>${texteReuS(x.comp)}</div>`;
  }
  function resumeReuB(dec) {
    if (dec) return '';
    const o = reuB(compP === 'Tous' ? null : compP) || reuB();
    if (!o) return RE() && !RE().pret ? `<div class="reu" style="margin:10px 2px 0">⏳ Calcul de la réussite des buteurs en cours…</div>` : '';
    const o30 = reuB(compP === 'Tous' ? null : compP, '30j');
    return `<button class="bil-btn" data-bilan="1"><div>📊 Réussite des buteurs à 32 % et +<small>${o.n} buteurs proposés et rejoués cette saison${o30 ? ' · 30 derniers jours : ' + tx(o30) + ' %' : ''}</small></div><b>${tx(o)} % ✓</b></button>
      <div class="reu" style="margin:4px 2px 0">Le modèle annonçait ${txp(o)} % en moyenne : ${tx(o) >= txp(o) - 3 ? '✅ il tient ses promesses' : '⚠️ il est un peu trop optimiste, vise des cotes plus hautes'}.</div>`;
  }

  /* ---------- Fiche match ---------- */
  function ficheMatch(x, focus) {
    const P = probas(x), bts = buteursMatch(x), dcs = decisifsMatch(x);
    const ordre = Object.keys(x.p).sort((a, b) => x.p[b] - x.p[a]);
    focus = focus && P[focus] != null ? focus : ordre[0];
    const ligne = m => `<div class="mk ${m === focus ? 'on' : ''}" data-mk="${esc(m)}"><span class="l">${esc(lib(m, x))}</span>
        <span class="v">${pct(P[m])} % <small style="color:var(--muted);font:500 11.5px Barlow">· ${cote(P[m])}</small></span>
        <div class="bar"><i style="width:${pct(P[m])}%"></i></div></div>`;
    ouvrir(`<h3>${esc(x.dom)} – ${esc(x.ext)}</h3>
      <div style="color:var(--muted);margin:-8px 0 12px;font-size:13px">${esc(x.comp)} · ${libJour(x.date)} ${heure(x.date)} ${faible(x) ? '· ⚠ peu de matchs' : ''}</div>
      <div class="xg"><div><b>${fmt(x.lD && +x.lD.toFixed(2))}</b><small>buts attendus<br>${esc(x.dom)}</small></div>
        <div class="sc"><small>Score le + probable</small><b style="font-size:24px">${esc(x.score)}</b></div>
        <div><b>${fmt(x.lE && +x.lE.toFixed(2))}</b><small>buts attendus<br>${esc(x.ext)}</small></div></div>
      ${blocScoresFiche(x, focus)}
      <label>Tester une cote · ${esc(lib(focus, x))} (${pct(P[focus])} %)</label>
      <div class="row2"><input id="vCote" type="number" inputmode="decimal" step="0.01" min="1.01" placeholder="Cote du bookmaker">
        <button class="primary" style="margin:0" id="vAdd">+ Mes paris</button></div>
      <div id="vRes"></div>
      ${P['MT:N'] != null ? `<label style="margin-top:16px">⏱️ Résultat à la mi-temps (touche pour tester)</label>
      <div>${['MT:1', 'MT:N', 'MT:2'].map(ligne).join('')}</div>` : ''}
      ${bts.length ? `<label style="margin-top:16px">⚽ Buteurs possibles (touche pour tester)</label>
      <div>${bts.slice(0, 10).map(b => ligne('B:' + b.joueur)).join('')}</div>
      <div style="color:var(--muted);font-size:11.5px;margin-top:6px">${COMPO[cleL(x)] && COMPO[cleL(x)].ok ? '📋 Compos officielles prises en compte : ✅ titulaire, 🪑 remplaçant (chances réduites), les absents sont retirés.' : "Probabilités s'il est titulaire. Les compos officielles seront prises en compte toutes seules dans l'heure avant le match."} 🎯 = tireur de penalty. D'après ses buts (et passes) de la saison dans toutes les compétitions et les buts attendus de son équipe.</div>` : ''}
      ${dcs.length ? `<label style="margin-top:16px">⚡ Joueurs décisifs · but ou passe (touche pour tester)</label>
      <div>${dcs.slice(0, 10).map(b => ligne('P:' + b.joueur)).join('')}</div>` : ''}
      <label style="margin-top:16px">Tous les marchés (touche pour tester)</label>
      <div>${ordre.map(ligne).join('')}</div>`);
    const sh = $('#sheet');
    const test = () => {
      const c = parseFloat(String($('#vCote').value).replace(',', '.')), p = P[focus], r = $('#vRes');
      if (!(c > 1)) { r.innerHTML = ''; return; }
      const ev = p * c - 1;
      r.innerHTML = ev > SUSPECT ? `<div class="verdict warn">⚠️ Écart très élevé (+${Math.round(ev * 100)} %) : vérifie la saisie, le bookmaker sait souvent quelque chose que le modèle ignore.</div>`
        : ev > MARGE ? `<div class="verdict ok">✅ Valeur positive : +${Math.round(ev * 100)} % d'espérance selon le modèle</div>`
        : `<div class="verdict no">❌ Pas de valeur : il faudrait une cote ≥ ${coteMin(p)}</div>`;
    };
    $('#vCote').oninput = test;
    sh.querySelectorAll('[data-mk]').forEach(el => el.onclick = () => ficheMatch(x, el.dataset.mk));
    sh.querySelectorAll('[data-bilan2]').forEach(el => el.onclick = () => ficheBilan());
    $('#vAdd').onclick = () => {
      const c = $('#vCote').value;
      fermer(); formPari(x.dom + ' - ' + x.ext);
      $('#pType').value = TYPE(focus);
      if (c) { $('#pCote').value = c; $('#pCote').dispatchEvent(new Event('input')); }
      const lab = document.createElement('div'); lab.className = 'gain';
      lab.innerHTML = `<span>Sélection</span><b style="font-size:15px">${esc(lib(focus, x))}</b>`;
      $('#fPari').insertBefore(lab, $('#fPari').firstChild);
    };
  }



  /* ---------- 🎄 CALENDRIER DE L'AVENT : une case par jour du 1er au 24 décembre, un pari mystère à cote ≥ 1,50 ---------- */
  const AV_CLE = 'ps_avent_' + new Date().getFullYear(), AV_COTE = 1.5, AV_DEBUT = 3;   // cases 1 et 2 = bonus (lancement le 3 décembre)
  const AV_ORDRE = [7, 15, 3, 20, 11, 1, 24, 9, 17, 5, 13, 22, 2, 19, 8, 14, 23, 4, 10, 18, 6, 21, 12, 16];
  const avLire = () => { try { return JSON.parse(localStorage.getItem(AV_CLE)) || {}; } catch (e) { return {}; } };
  const avEcrire = o => { try { localStorage.setItem(AV_CLE, JSON.stringify(o)); } catch (e) {} };
  const avJour = () => { const n = new Date(); return n.getMonth() === 11 ? n.getDate() : 0; };   // jour de décembre (0 hors décembre)
  const avActif = () => { const n = new Date(); return n.getMonth() === 11 && n.getDate() <= 31; };
  /** Règle un pari à partir du score final (marchés de la feuille Google uniquement). */
  function avRegle(m, h, a) {
    const t = h + a;
    const R = { 'Over 1,5 match': t >= 2, 'Over 2,5 match': t >= 3, 'Over 3,5 match': t >= 4,
      'Domicile Over 0,5': h >= 1, 'Domicile Over 1,5': h >= 2, 'Domicile Over 2,5': h >= 3,
      'Extérieur Over 0,5': a >= 1, 'Extérieur Over 1,5': a >= 2, 'Extérieur Over 2,5': a >= 3,
      'Les deux équipes marquent – Oui': h > 0 && a > 0, 'Les deux équipes marquent – Non': !(h > 0 && a > 0),
      'Victoire domicile (1)': h > a, 'Match nul (N)': h === a, 'Victoire extérieur (2)': a > h,
      'Double chance 1N': h >= a, 'Double chance N2': a >= h, 'Double chance 12': h !== a };
    return m in R ? R[m] : null;
  }
  /** Choisit le pari mystère : le plus probable des paris dont la cote juste est ≥ 1,50 (et qui reste à ~1,50 chez un bookmaker). */
  function avChoisir() {
    const pris = new Set(Object.values(avLire()).filter(Boolean).map(b => b.comp + '|' + b.date + '|' + b.dom + '|' + b.m));
    const now = Date.now(), fin = new Date(); fin.setHours(23, 59, 59, 999);
    const ratio = (comp, m) => { let ok = 0, sp = 0, n = 0;
      (D.bilan || []).forEach(b => { if (b.per === 'tout' && b.type === 'mk' && b.comp === comp && b.cle === m) { ok += b.ok; sp += b.sp; n += b.n; } });
      return n >= 15 && sp ? Math.max(0.85, Math.min(1.04, ok / sp)) : 0.97; };
    const cand = limite => {
      let best = null;
      (D.pronos || []).forEach(x => {
        const t = +new Date(x.date);
        if (t < now + 15 * 60e3 || t > limite || faible(x) || !x.p) return;
        Object.keys(x.p).forEach(m => {
          const p = x.p[m]; if (avRegle(m, 0, 0) === null || !(p >= 0.52 && p <= 0.63) || pris.has(x.comp + '|' + x.date + '|' + x.dom + '|' + m)) return;   // cote juste ≈ 1,59 – 1,92 : le bookmaker propose encore ≥ 1,50
          const pc = p * ratio(x.comp, m);
          if (!best || pc > best.pc) best = { x: x, m: m, p: p, pc: pc };
        });
      });
      return best;
    };
    const b = cand(+fin) || cand(now + 30 * 3600e3);
    if (!b) return null;
    return { comp: b.x.comp, dom: b.x.dom, ext: b.x.ext, date: b.x.date, m: b.m, lib: lib(b.m, b.x), p: b.pc,
      cmin: Math.max(AV_COTE, Math.round(1 / b.pc * 1.03 * 100) / 100), ouvert: Date.now() };
  }
  /** Va chercher le score final des paris mystère terminés (ESPN, sinon les résultats de la feuille). */
  async function avReglerTout() {
    const A = avLire(); let maj = false;
    for (const j of Object.keys(A)) {
      const b = A[j]; if (!b || b.res != null || Date.now() - new Date(b.date) < 115 * 60e3) continue;
      let sc = null;
      const r = (D.resultats || []).find(m => m.comp === b.comp && m.statut !== 'EN COURS' && ecartJour(m.date) === ecartJour(b.date) && proche(b.dom, [m.dom]) >= 2 && proche(b.ext, [m.ext]) >= 2);
      if (r) { const [h, a] = String(r.score).split('-').map(v => parseInt(v, 10)); if (h >= 0 && a >= 0) sc = [h, a]; }
      if (!sc && slugDe(b.comp)) {
        try {
          const jj = await fetch(ESPN + slugDe(b.comp) + '/scoreboard?dates=' + ymd(new Date(b.date))).then(r => r.ok ? r.json() : null);
          ((jj && jj.events) || []).forEach(e => { const c = e.competitions && e.competitions[0]; if (!c || !e.status.type.completed) return;
            const h = c.competitors.find(t => t.homeAway === 'home'), a = c.competitors.find(t => t.homeAway === 'away');
            if (proche(b.dom, nomsEq(h.team)) + proche(b.ext, nomsEq(a.team)) >= 3) sc = [+h.score, +a.score]; });
        } catch (e) {}
      }
      if (sc) { b.score = sc.join('-'); b.res = avRegle(b.m, sc[0], sc[1]); maj = true; }
    }
    if (maj) { avEcrire(A); if (!$('#veil').classList.contains('hidden') && document.getElementById('avCal')) ficheAvent(); else if (tab === 'pronos') rendre(); }
  }
  const avBilan = A => { const off = Object.keys(A).filter(n => +n >= AV_DEBUT && A[n]).map(n => A[n]);
    return { g: off.filter(b => b.res === true).length, r: off.filter(b => b.res != null).length }; };
  const avBonusOuvert = () => { const j = avJour(); return j >= 1 && j < AV_DEBUT; };   // les cases bonus ne s'ouvraient qu'avant le 3 décembre
  const avBonusDispo = A => avBonusOuvert() ? [1, 2].filter(n => !A[n]).length : 0;
  function blocAvent() {
    if (!avActif() || !D) return '';
    const j = avJour(), A = avLire(), aOuvrir = j >= AV_DEBUT && j <= 24 && !A[j], bonus = avBonusDispo(A);
    const { g: gagnes, r: regles } = avBilan(A);
    const txt = j > 24 ? 'Bilan du calendrier : ' + gagnes + '/' + regles + ' paris mystère gagnés'
      : aOuvrir ? 'La case n°' + j + ' t\'attend : un pari mystère à cote 1,50 ou plus'
      : j < AV_DEBUT ? 'Ça commence officiellement demain ! ' + (bonus ? bonus + ' case' + (bonus > 1 ? 's' : '') + ' bonus à ouvrir en attendant' : 'Tes cases bonus sont ouvertes')
      : 'Case n°' + j + ' ouverte · ' + gagnes + '/' + regles + ' gagnés';
    return `<button class="avb" data-avent="1"><span class="i">🎄</span><span><b>Calendrier de l'Avent</b><small>${txt}</small></span>${aOuvrir || bonus ? '<span class="go">Ouvrir 🎁</span>' : ''}</button>`;
  }
  function carteAvent(n, b) {
    const passe = n < avJour();
    const etat = b.res === true ? '✅ Gagné' : b.res === false ? '❌ Perdu' : new Date(b.date) < new Date() ? '⏳ En cours' : '⏳ À jouer';
    return `<div class="avm"><h3>🎁 Case n°${n} · ${n < AV_DEBUT ? 'pari bonus' : 'pari mystère'}</h3>
      <div class="s">${esc(b.lib)}</div>
      <div class="m">${esc(b.dom)} – ${esc(b.ext)} · ${esc(b.comp)} · ${esc(libJour(b.date))} ${heure(b.date)}${b.score ? ' · score final ' + esc(b.score) : ''}</div>
      <div class="avk"><div><small>Chances</small><b>${pct(b.p)} %</b></div><div><small>Cote mini</small><b style="color:#4ADE80">${b.cmin.toFixed(2).replace('.', ',')}</b></div><div><small>Statut</small><b style="font-size:16px">${etat}</b></div></div>
      ${passe ? `<div class="reu">🔒 Case fermée : ce jour est passé.${b.res == null ? ' Le résultat s\'affichera dès la fin du match.' : ''}</div>` : ''}
      ${b.res == null && !passe ? `<div class="reu">💡 Joue-le seulement si ton bookmaker le propose à <b>${b.cmin.toFixed(2).replace('.', ',')}</b> ou plus, avec une petite mise (1 à 2 % de ta bankroll). Le résultat s'affiche tout seul après le match.</div>
      <button class="primary" data-avadd="${n}" style="margin-top:10px">+ Ajouter à Mes paris</button>` : ''}</div>`;
  }
  function ficheAvent(focus) {
    const j = avJour(), A = avLire();
    const { g: gagnes, r: regles } = avBilan(A);
    const cases = AV_ORDRE.map(n => {
      const b = A[n];
      if (b && n < j && b.res != null) return `<button class="avc ouv fini ${b.res ? 'gg' : 'pp'}" data-avj="${n}"><span class="r">🔒</span><b>${n}</b><small>${b.res ? '✅ Gagné' : '❌ Perdu'}</small></button>`;
      if (b) return `<button class="avc ouv" data-avj="${n}"><span class="r">${b.res === true ? '✅' : b.res === false ? '❌' : '⏳'}</span><b>${n}</b><small>${esc(b.lib.length > 15 ? b.lib.slice(0, 14) + '…' : b.lib)}</small></button>`;
      if (n < AV_DEBUT && avBonusOuvert()) return `<button class="avc auj" data-avj="${n}"><b>${n}</b><small>🎁 Bonus</small></button>`;
      if (n === j) return `<button class="avc auj" data-avj="${n}"><b>${n}</b><small>🎁 Ouvrir</small></button>`;
      if (n < j) return `<div class="avc rate"><span class="r">🔒</span><b>${n}</b><small>${n < AV_DEBUT ? 'bonus passé' : 'passée'}</small></div>`;
      return `<div class="avc fut"><b>${n}</b><small>🔒</small></div>`;
    }).join('');
    const f = focus || (A[j] ? j : null);
    ouvrir(`<h2 style="margin:0">🎄 Calendrier de l'Avent</h2>
      <div class="m" style="color:var(--muted);margin-top:4px">Chaque jour jusqu'au 24 décembre, une case s'ouvre avec un pari mystère choisi par le modèle parmi les matchs du jour, à cote <b>1,50 minimum</b>. Une case ne s'ouvre que le jour même : une fois le jour passé, elle est fermée 🔒 avec son résultat. Les cases 1 et 2 étaient des bonus, hors bilan.${regles ? ` Bilan : <b>${gagnes}/${regles}</b> gagnés.` : ''}</div>
      <div id="avCal">${f && A[f] ? carteAvent(f, A[f]) : ''}<div class="avg">${cases}</div></div>`);
    const sh = $('#sheet');
    sh.querySelectorAll('[data-avj]').forEach(el => el.onclick = () => {
      const n = +el.dataset.avj, A2 = avLire();
      if (!A2[n]) {
        if (n !== avJour() && !(n < AV_DEBUT && avBonusOuvert())) return;
        const b = avChoisir();
        if (!b) { el.innerHTML = '<b>' + n + '</b><small>Reviens plus tard</small>'; return; }
        A2[n] = b; avEcrire(A2);
        if (tab === 'pronos') rendre();
      }
      ficheAvent(n);
    });
    sh.querySelectorAll('[data-avadd]').forEach(el => el.onclick = () => {
      const b = avLire()[+el.dataset.avadd]; if (!b) return;
      fermer(); formPari(b.dom + ' - ' + b.ext);
      $('#pType').value = TYPE(b.m);
      const lab = document.createElement('div'); lab.className = 'gain';
      lab.innerHTML = `<span>🎄 Pari mystère</span><b style="font-size:15px">${esc(b.lib)}</b>`;
      $('#fPari').insertBefore(lab, $('#fPari').firstChild);
    });
  }

  /* ---------- 💰 COMBO À JOUER : 2-3 sélections « Sûr » sur des matchs différents, probas corrigées par le bilan ---------- */
  let comboAV = null;
  function calcComboAV() {
    const now = Date.now(), finJour = new Date(); finJour.setHours(23, 59, 59, 999);
    const ratio = (comp, m) => {   // le bilan corrige les probas : réussite réelle / réussite annoncée pour ce championnat et ce type de pari
      let ok = 0, sp = 0, n = 0;
      (D.bilan || []).forEach(b => { if (b.per === 'tout' && b.type === 'mk' && b.comp === comp && b.cle === m) { ok += b.ok; sp += b.sp; n += b.n; } });
      return n >= 15 && sp ? Math.max(0.85, Math.min(1.04, ok / sp)) : 0.97;
    };
    const cand = fin => {
      const out = [];
      (D.pronos || []).forEach(x => {
        const t = +new Date(x.date);
        if (t < now + 10 * 60e3 || t > fin || faible(x) || !x.p) return;
        let best = null;
        Object.keys(x.p).forEach(m => {
          const p = x.p[m]; if (!(p >= 0.76 && p <= 0.88)) return;   // « Sûr » mais avec une vraie cote (≈1,15–1,30) : au-delà de 88 %, le bookmaker ne paie presque rien
          const pc = p * ratio(x.comp, m);
          if (!best || pc > best.pc) best = { x: x, m: m, p: p, pc: pc };
        });
        if (best && best.pc >= 0.75) out.push(best);
      });
      return out.sort((a, b) => b.pc - a.pc);
    };
    let legs = cand(+finJour), quand = "aujourd'hui";
    if (legs.length < 2) { legs = cand(now + 36 * 3600e3); quand = 'prochaines 36 h'; }
    const choisis = []; let pt = 1;
    for (const l of legs) {
      choisis.push(l); pt *= l.pc;
      if (choisis.length >= 3) break;
    }
    if (choisis.length < 2) return null;
    choisis.sort((a, b) => a.x.date.localeCompare(b.x.date));
    return { legs: choisis, pt: pt, quand: quand, seuil: (1 / pt * 1.05) };
  }
  function blocComboAV() {
    comboAV = D ? calcComboAV() : null;
    if (!comboAV) return '';
    const c = comboAV, seuil = c.seuil.toFixed(2).replace('.', ',');
    return `<div class="cav">
      <div class="cavh"><b>💰 Combo à jouer</b><span>${esc(c.quand)} · ${c.legs.length} matchs</span></div>
      ${c.legs.map((l, k) => `<div class="cavl" data-cavl="${k}"><span class="t">${libJour(l.x.date) === "Aujourd'hui" ? '' : esc(libJour(l.x.date)) + ' '}${heure(l.x.date)}</span>
        <div><div class="s">${esc(lib(l.m, l.x))}</div><div class="m">${esc(l.x.dom)} – ${esc(l.x.ext)} · ${esc(l.x.comp)}</div></div>
        <span class="p">${pct(l.pc)} %</span></div>`).join('')}
      <div class="cavr"><div><small>Chances estimées</small><b>${pct(c.pt)} %</b></div>
        <div class="go"><small>À jouer si la cote totale est d'au moins</small><b>${seuil}</b></div></div>
      <div class="cavm">💡 Monte ce combo chez ton bookmaker : si la cote totale est ≥ <b>${seuil}</b>, joue-le avec <b>2 % de ta bankroll</b>. En dessous, passe ton tour : il ne serait pas rentable sur la durée.</div>
      <button class="primary" data-cav="add" style="margin-top:10px">+ Ajouter à Mes paris</button></div>`;
  }

  /* ---------- EN DIRECT : scores ESPN (gratuit) + probabilités recalculées pendant le match ---------- */
  const ESPN = 'https://site.api.espn.com/apis/site/v2/sports/soccer/';
  const SLUG = { 'Ligue 1': 'fra.1', 'Premier League': 'eng.1', 'Liga': 'esp.1', 'Serie A': 'ita.1', 'Bundesliga': 'ger.1',
    'Ligue des champions': 'uefa.champions', 'Eredivisie': 'ned.1', 'Liga Portugal': 'por.1', 'Championship': 'eng.2', 'Brasileirão': 'bra.1' };
  const slugDe = comp => SLUG[comp] || (window.PS_LIGUES || {})[comp];
  const LIVE = {};            // clé -> état du match en direct
  let liveOuvert = null, liveFocus = null;
  const cleL = x => x.comp + '|' + x.date + '|' + x.dom;
  const MOTS = /\b(fc|cf|ac|sc|afc|as|us|ss|ssc|club|de|the|rc|ogc|sv|vfb|vfl|fk|sk|cd|ud|sd|rcd|ca|cr|se|ec|sl|sporting|real)\b/g;
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(MOTS, ' ').replace(/\s+/g, ' ').trim();
  function proche(a, noms) {
    const na = norm(a); if (!na) return 0;
    let best = 0;
    noms.forEach(n => {
      const nb = norm(n); if (!nb) return;
      if (na === nb) best = Math.max(best, 3);
      else if (na.includes(nb) || nb.includes(na)) best = Math.max(best, 2);
      else if (na.split(' ').some(t => t.length > 2 && nb.split(' ').indexOf(t) >= 0)) best = Math.max(best, 1.5);
      else if (na.slice(0, 4) === nb.slice(0, 4)) best = Math.max(best, 0.5);
    });
    return best;
  }
  const nomsEq = t => [t.displayName, t.shortDisplayName, t.name, t.location, t.abbreviation];
  const candidatsLive = () => (D && D.pronos || []).filter(x => {
    const dt = Date.now() - new Date(x.date);
    return dt > -60e3 && dt < 140 * 60e3 && x.lD && x.lE && slugDe(x.comp);
  });
  const ymd = d => d.getUTCFullYear() + String(d.getUTCMonth() + 1).padStart(2, '0') + String(d.getUTCDate()).padStart(2, '0');

  function lireEvent(e) {
    const c = e.competitions[0], h = c.competitors.find(x => x.homeAway === 'home'), a = c.competitors.find(x => x.homeAway === 'away');
    const st = e.status || {}, ty = st.type || {};
    const clk = String(st.displayClock || '0');
    const mm = clk.match(/(\d+)(?:'\s*\+\s*(\d+))?/), base = mm ? +mm[1] : 0, plus = mm && mm[2] ? +mm[2] : 0;
    const evs = [], rouges = { D: 0, E: 0 };
    (c.details || []).forEach(d => {
      const camp = d.team && d.team.id === h.team.id ? 'D' : 'E';
      if (d.redCard) rouges[camp]++;
      if (d.scoringPlay || d.redCard) evs.push({ min: d.clock && d.clock.displayValue || '', camp: camp, t: d.redCard ? '🟥' : (d.ownGoal ? '⚽ (csc)' : d.penaltyKick ? '⚽ (pén.)' : '⚽'),
        qui: (d.athletesInvolved || []).map(x => x.shortName || x.displayName).join(', ') });
    });
    return { etat: ty.state, mi: ty.name === 'STATUS_HALFTIME', fini: !!ty.completed, periode: st.period || 1, base: base, plus: plus,
      txt: ty.name === 'STATUS_HALFTIME' ? 'Mi-temps' : ty.completed ? 'Terminé' : ty.state === 'pre' ? 'Bientôt' : clk,
      h: +h.score || 0, a: +a.score || 0, rouges: rouges, evs: evs, maj: Date.now() };
  }

  async function majLive() {
    if (document.hidden || !D) return;
    const cands = candidatsLive();
    if (!cands.length) { if (Object.keys(LIVE).length) { Object.keys(LIVE).forEach(k => delete LIVE[k]); afficherLive(); } return; }
    const groupes = {};
    cands.forEach(x => { const s = slugDe(x.comp), d = new Date(x.date); [ymd(d), ymd(new Date(d - 864e5))].forEach((j, i) => {
      const k = s + '|' + j; (groupes[k] = groupes[k] || { s: s, j: j, x: [], sec: i }).x.push(x); }); });
    const evParSlug = {};
    await Promise.all(Object.values(groupes).filter(g => !g.sec).map(g =>
      fetch(ESPN + g.s + '/scoreboard?dates=' + g.j).then(r => r.ok ? r.json() : null).then(j => { (evParSlug[g.s] = evParSlug[g.s] || []).push(...((j && j.events) || [])); }).catch(() => {})));
    cands.forEach(x => {
      const evs = (evParSlug[slugDe(x.comp)] || []).filter(e => Math.abs(new Date(e.date) - new Date(x.date)) <= 20 * 60e3);
      let best = null, bs = 0;
      evs.forEach(e => {
        const c = e.competitions && e.competitions[0]; if (!c) return;
        const h = c.competitors.find(t => t.homeAway === 'home'), a = c.competitors.find(t => t.homeAway === 'away');
        const sc = proche(x.dom, nomsEq(h.team)) + proche(x.ext, nomsEq(a.team));
        if (sc > bs) { bs = sc; best = e; }
      });
      if (best && bs >= 1.5) {
        const l = lireEvent(best);
        if (l.etat === 'in' || (l.fini && Date.now() - new Date(x.date) < 140 * 60e3)) LIVE[cleL(x)] = Object.assign(l, { x: x });
        else delete LIVE[cleL(x)];
      }
    });
    afficherLive();
  }

  /** Minutes restantes (temps additionnel moyen compris), puis Poisson sur le temps restant. */
  function probasLive(L) {
    const x = L.x;
    let reste;
    if (L.fini) reste = 0;
    else if (L.mi) reste = 49;
    else if (L.periode <= 1) reste = Math.max(0, 45 - L.base) + 49;
    else reste = Math.max(0.5, 94 - L.base - L.plus);
    const f = reste / 94;
    const ajD = Math.pow(0.7, L.rouges.D) * Math.pow(1.2, L.rouges.E), ajE = Math.pow(0.7, L.rouges.E) * Math.pow(1.2, L.rouges.D);
    const lh = x.lD * f * ajD, la = x.lE * f * ajE, h = L.h, a = L.a, T = h + a;
    const po = (k, l) => { let v = Math.exp(-l); for (let i = 1; i <= k; i++) v *= l / i; return v; };
    const g = {};
    let p1 = 0, pN = 0, p2 = 0, btts = 0, tot = {};
    for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) {
      const p = po(i, lh) * po(j, la), H = h + i, A = a + j;
      if (H > A) p1 += p; else if (H === A) pN += p; else p2 += p;
      if (H > 0 && A > 0) btts += p;
      tot[i + j] = (tot[i + j] || 0) + p;
    }
    const plusDe = n => { let s = 0; Object.keys(tot).forEach(k => { if (T + +k > n) s += tot[k]; }); return s; };
    const lt = lh + la, aucun = Math.exp(-lt);
    const out = [];
    const ajout = (grp, lbl, p, type) => out.push({ grp: grp, lbl: lbl, p: Math.min(0.999, Math.max(0.001, p)), type: type });
    if (!L.fini) {
      ajout('⚡ Prochain but', 'Prochain but : ' + x.dom, lt ? lh / lt * (1 - aucun) : 0, 'Autre');
      ajout('⚡ Prochain but', 'Prochain but : ' + x.ext, lt ? la / lt * (1 - aucun) : 0, 'Autre');
      ajout('⚡ Prochain but', 'Plus aucun but', aucun, 'Plus/Moins buts');
      [T, T + 1, T + 2].forEach(n => { const p = plusDe(n + 0.5); ajout('🎯 Nombre de buts', 'Plus de ' + n + ',5 buts', p, 'Plus/Moins buts'); ajout('🎯 Nombre de buts', 'Moins de ' + n + ',5 buts', 1 - p, 'Plus/Moins buts'); });
      ajout('🎯 Nombre de buts', x.dom + ' marque encore', 1 - Math.exp(-lh), 'Plus/Moins buts');
      ajout('🎯 Nombre de buts', x.ext + ' marque encore', 1 - Math.exp(-la), 'Plus/Moins buts');
    }
    ajout('🏁 Résultat final', 'Victoire ' + x.dom, p1, '1N2'); ajout('🏁 Résultat final', 'Match nul', pN, '1N2'); ajout('🏁 Résultat final', 'Victoire ' + x.ext, p2, '1N2');
    ajout('🏁 Résultat final', x.dom + ' ou nul', p1 + pN, 'Double chance'); ajout('🏁 Résultat final', x.ext + ' ou nul', p2 + pN, 'Double chance');
    ajout('🏁 Résultat final', 'Pas de nul', p1 + p2, 'Double chance');
    if (!(h > 0 && a > 0)) { ajout('🤝 Les 2 marquent', 'Les 2 équipes marquent – Oui', btts, 'Les deux marquent'); ajout('🤝 Les 2 marquent', 'Les 2 équipes marquent – Non', 1 - btts, 'Les deux marquent'); }
    return { lignes: out, lh: lh, la: la, reste: Math.round(reste) };
  }

  function carteLive(k, L) {
    const x = L.x, pr = probasLive(L), nb = pr.lignes.find(l => l.grp === '⚡ Prochain but');
    const cl = L.fini ? 'fin' : L.mi ? 'mi' : 'on';
    return `<div class="lv" data-live="${esc(k)}">
      <div class="lvt"><span class="pt ${cl}">${L.fini ? '' : '●'} ${esc(L.txt)}</span><span>${esc(x.comp)}</span></div>
      <div class="lvs"><span class="eq">${esc(x.dom)}${L.rouges.D ? ' <i class="rc">' + '▮'.repeat(L.rouges.D) + '</i>' : ''}</span>
        <b>${L.h} – ${L.a}</b><span class="eq r">${L.rouges.E ? '<i class="rc">' + '▮'.repeat(L.rouges.E) + '</i> ' : ''}${esc(x.ext)}</span></div>
      ${L.fini ? '' : `<div class="lvp">Encore un but : <b>${pct(1 - Math.exp(-(pr.lh + pr.la)))} %</b> · touche pour jouer en live</div>`}</div>`;
  }
  function blocLive() {
    const ks = Object.keys(LIVE).sort((p, q) => LIVE[p].x.date.localeCompare(LIVE[q].x.date));
    if (!ks.length) return '<div id="liveBox"></div>';
    return `<div id="liveBox"><h2 class="secth">🔴 En direct <small>${ks.filter(k => !LIVE[k].fini).length} match(s) · mise à jour toutes les 30 s</small></h2>
      <div class="lvg">${ks.map(k => carteLive(k, LIVE[k])).join('')}</div></div>`;
  }
  function afficherLive() {
    if (tab === 'pronos') { const b = document.getElementById('liveBox'); if (b) b.outerHTML = blocLive(); }
    if (liveOuvert && !$('#veil').classList.contains('hidden') && document.getElementById('lvSheet') && (document.activeElement || {}).id !== 'vCote') ficheLive(liveOuvert, true);
  }

  function ficheLive(k, maj) {
    const L = LIVE[k]; if (!L) return;
    const x = L.x, pr = probasLive(L);
    const coteTapee = maj && $('#vCote') ? $('#vCote').value : '';
    liveOuvert = k;
    if (!liveFocus || !pr.lignes.some(l => l.lbl === liveFocus)) liveFocus = pr.lignes[0].lbl;
    const F = pr.lignes.find(l => l.lbl === liveFocus);
    const grps = [...new Set(pr.lignes.map(l => l.grp))];
    ouvrir(`<div id="lvSheet"></div><h3>🔴 ${esc(x.dom)} – ${esc(x.ext)}</h3>
      <div style="color:var(--muted);margin:-8px 0 10px;font-size:13px">${esc(x.comp)} · ${L.fini ? 'Terminé' : esc(L.txt) + ' · ~' + pr.reste + ' min restantes'}</div>
      <div class="xg"><div><b>${pr.lh.toFixed(2)}</b><small>buts encore attendus<br>${esc(x.dom)}</small></div>
        <div class="sc"><small>Score</small><b style="font-size:30px">${L.h} – ${L.a}</b></div>
        <div><b>${pr.la.toFixed(2)}</b><small>buts encore attendus<br>${esc(x.ext)}</small></div></div>
      ${L.evs.length ? `<div class="lve">${L.evs.map(e => `<span class="${e.camp === 'D' ? '' : 'r'}">${esc(e.min)} ${e.t} ${esc(e.qui)}</span>`).join('')}</div>` : ''}
      ${L.rouges.D || L.rouges.E ? `<div style="color:var(--muted);font-size:12px;margin:4px 0">🟥 Carton rouge pris en compte (équipe en infériorité : −30 % de buts attendus).</div>` : ''}
      ${L.fini ? '' : `<label>Tester une cote live · ${esc(F.lbl)} (${pct(F.p)} %)</label>
      <div class="row2"><input id="vCote" type="number" inputmode="decimal" step="0.01" min="1.01" placeholder="Cote du bookmaker" value="${esc(coteTapee)}">
        <button class="primary" style="margin:0" id="vAdd">+ Mes paris</button></div><div id="vRes"></div>`}
      ${grps.map(gp => `<label style="margin-top:14px">${gp}</label><div>${pr.lignes.filter(l => l.grp === gp).map(l => `<div class="mk ${l.lbl === liveFocus ? 'on' : ''}" data-lk="${esc(l.lbl)}">
        <span class="l">${esc(l.lbl)}</span><span class="v">${pct(l.p)} % <small style="color:var(--muted);font:500 11.5px Barlow">· ${cote(l.p)}</small></span>
        <div class="bar"><i style="width:${pct(l.p)}%"></i></div></div>`).join('')}</div>`).join('')}
      <p class="disc" style="margin-top:12px">Recalculé à chaque mise à jour à partir des buts attendus d'avant-match, du temps restant, du score et des cartons rouges. Le modèle ne voit pas la physionomie du match (domination, blessures, changements) : en live, les bookmakers en savent souvent plus.</p>`);
    const sh = $('#sheet');
    sh.querySelectorAll('[data-lk]').forEach(el => el.onclick = () => { liveFocus = el.dataset.lk; ficheLive(k, true); });
    if (L.fini) return;
    const test = () => {
      const c = parseFloat(String($('#vCote').value).replace(',', '.')), p = F.p, r = $('#vRes');
      if (!(c > 1)) { r.innerHTML = ''; return; }
      const ev = p * c - 1;
      r.innerHTML = ev > SUSPECT ? `<div class="verdict warn">⚠️ Écart très élevé (+${Math.round(ev * 100)} %) : en live, le bookmaker voit souvent quelque chose que le modèle ignore.</div>`
        : ev > MARGE ? `<div class="verdict ok">✅ Valeur positive : +${Math.round(ev * 100)} % d'espérance selon le modèle</div>`
        : `<div class="verdict no">❌ Pas de valeur : il faudrait une cote ≥ ${coteMin(p)}</div>`;
    };
    $('#vCote').oninput = test; test();
    $('#vAdd').onclick = () => {
      const c = $('#vCote').value;
      liveOuvert = null; fermer(); formPari(x.dom + ' - ' + x.ext);
      $('#pType').value = F.type;
      if (c) { $('#pCote').value = c; $('#pCote').dispatchEvent(new Event('input')); }
      const lab = document.createElement('div'); lab.className = 'gain';
      lab.innerHTML = `<span>Sélection live (${esc(L.txt)}, ${L.h}-${L.a})</span><b style="font-size:15px">${esc(F.lbl)}</b>`;
      $('#fPari').insertBefore(lab, $('#fPari').firstChild);
    };
  }
  setInterval(majLive, 30000);
  setInterval(majCompos, 3 * 60e3);
  setTimeout(avReglerTout, 6000);
  setInterval(avReglerTout, 10 * 60e3);
  setTimeout(majCompos, 4000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) majCompos(); });
  setTimeout(majLive, 2500);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) majLive(); });
  $('#veil').addEventListener('click', e => { if (e.target.id === 'veil') liveOuvert = null; });

  /* ---------- Intégration à l'appli ---------- */
  const nav = $('#tabs');
  nav.style.gridTemplateColumns = 'repeat(6,1fr)';
  const b = document.createElement('button');
  b.dataset.tab = 'pronos';
  b.innerHTML = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg><span>Pronos</span>`;
  nav.insertBefore(b, nav.firstChild);
  const bB = document.createElement('button');
  bB.dataset.tab = 'buteurs';
  bB.innerHTML = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z"/></svg><span>Buteurs</span>`;
  nav.insertBefore(bB, b.nextSibling);

  const rendreBase = rendre;
  rendre = function () {
    if (tab !== 'pronos' && tab !== 'buteurs') return rendreBase();
    if (!D) return;
    $('#maj').textContent = D.maj || '';
    $('#fab').hidden = true;
    $('#view').innerHTML = tab === 'buteurs' ? vueButeurs() : vuePronos();
  };

  $('#view').addEventListener('click', e => {
    if (tab !== 'pronos' && tab !== 'buteurs') return;
    const mb = e.target.closest('[data-modeb]');
    if (mb) { modeB = mb.dataset.modeb; try { localStorage.setItem('ps_modeb', modeB); } catch (er) {} rendre(); return; }
    if (e.target.closest('[data-bilan]')) { ficheBilan(); return; }
    if (e.target.closest('[data-avent]')) { ficheAvent(); return; }
    const cl = e.target.closest('[data-cavl]');
    if (cl && comboAV) { const l = comboAV.legs[+cl.dataset.cavl]; ficheMatch(l.x, l.m); return; }
    if (e.target.closest('[data-cav]') && comboAV) {
      formPari('Combo : ' + comboAV.legs.map(l => lib(l.m, l.x) + ' (' + l.x.dom + ' – ' + l.x.ext + ')').join(' + '));
      $('#pType').value = 'Combiné';
      return;
    }
    const lv = e.target.closest('[data-live]');
    if (lv) { liveFocus = null; ficheLive(lv.dataset.live); return; }
    if (e.target.closest('[data-voirsc]')) { voirScores = !voirScores; rendre(); return; }
    const tr = e.target.closest('[data-tri]');
    if (tr) { triSel = tr.dataset.tri; try { localStorage.setItem('ps_tri', triSel); } catch (err) {} rendre(); return; }
    const n = e.target.closest('[data-niv]');
    if (n) { niveau = n.dataset.niv; try { localStorage.setItem('ps_niveau', niveau); } catch (er) {} rendre(); return; }
    const jr = e.target.closest('[data-jour]');
    if (jr) { jourP = jr.dataset.jour; compP = 'Tous'; rendre(); return; }
    const c = e.target.closest('[data-pcomp]');
    if (c) { compP = c.dataset.pcomp; rendre(); return; }
    if (e.target.closest('[data-combo]')) {
      const cb = e.target.closest('[data-combo]').dataset.combo;
      const legs = [...$('#view').querySelectorAll(`.combo[data-cb="${cb}"] .cleg`)].map(el => {
        const x = listeCourante()[+el.dataset.pm];
        return { x: x, m: el.dataset.pk };
      });
      formPari('Combo : ' + legs.map(l => lib(l.m, l.x)).join(' + '));
      $('#pType').value = 'Combiné';
      return;
    }
    const pm = e.target.closest('[data-pm]');
    if (pm) {
      ficheMatch(listeCourante()[+pm.dataset.pm], pm.dataset.pk);
    }
  });

  window.PS_REUSSITE_MAJ = () => {
    if (!D) return;
    if (tab === 'pronos' || tab === 'buteurs') rendre();
    const sh = $('#sheet');
    if (!$('#veil').classList.contains('hidden') && sh && /Bilan du modèle/.test(sh.textContent)) ficheBilan();
  };

  tab = 'pronos';
  majTabs();
})();
