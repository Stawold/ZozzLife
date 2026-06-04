
// ===== zozz-ui.jsx =====
// ============================================================
//  ZOZZ LIFE — UI primitives (chunky pixel, ink outlines, hard shadows)
//  All exported on window for the other babel scripts.
// ============================================================
const INK = '#1A1206';

// ---- Lucide icon wrapper ----------------------------------
function ZIcon({ name, size = 20, color = INK, sw = 2.4 }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (window.lucide && ref.current) {
      ref.current.innerHTML = '';
      const el = document.createElement('i');
      el.setAttribute('data-lucide', name);
      ref.current.appendChild(el);
      window.lucide.createIcons({
        attrs: { width: size, height: size, stroke: color, 'stroke-width': sw },
        nameAttr: 'data-lucide',
      });
    }
  }, [name, size, color, sw]);
  return <span ref={ref} style={{ display: 'inline-flex', width: size, height: size }} />;
}

// ---- Chunky pixel avatar (head + torso, optional hat/glasses) ----
const SKINS = ['#F2C49B', '#E8B07A', '#C68A5E', '#8D5A3C', '#F7D2B0'];
function PixAvatar({ seed = 0, size = 44, hair = '#3A2A18', shirt = '#3FA0DA', hat = null, glasses = false, ring = null }) {
  const skin = SKINS[seed % SKINS.length];
  const s = size;
  return (
    <span style={{ position: 'relative', width: s, height: s, display: 'inline-block',
      filter: 'drop-shadow(2px 2px 0 rgba(26,18,6,.25))' }}>
      {ring && <span style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: `3px solid ${ring}` }} />}
      {/* torso */}
      <span style={{ position: 'absolute', left: '50%', top: '42%', transform: 'translateX(-50%)',
        width: s * 0.72, height: s * 0.52, background: shirt, border: '2px solid var(--line)',
        borderRadius: `${s * 0.18}px ${s * 0.18}px 4px 4px` }} />
      {/* head */}
      <span style={{ position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%)',
        width: s * 0.54, height: s * 0.54, background: skin, border: '2px solid var(--line)', borderRadius: '50%' }} />
      {/* hair */}
      {!hat && <span style={{ position: 'absolute', left: '50%', top: -2, transform: 'translateX(-50%)',
        width: s * 0.58, height: s * 0.3, background: hair, border: '2px solid var(--line)',
        borderRadius: `${s * 0.3}px ${s * 0.3}px 0 0` }} />}
      {/* hat */}
      {hat && <span style={{ position: 'absolute', left: '50%', top: -s * 0.12, transform: 'translateX(-50%)',
        width: s * 0.66, height: s * 0.26, background: hat, border: '2px solid var(--line)',
        borderRadius: `${s * 0.2}px ${s * 0.2}px 3px 3px` }} />}
      {/* glasses */}
      {glasses && <span style={{ position: 'absolute', left: '50%', top: s * 0.2, transform: 'translateX(-50%)',
        width: s * 0.42, height: s * 0.12, background: 'rgba(26,18,6,.85)', border: '2px solid var(--line)', borderRadius: 3 }} />}
    </span>
  );
}

// ---- Full standing figure (for creation preview) ----
function PixFigure({ size = 120, skin = '#F2C49B', hair = '#3A2A18', shirt = '#3FA0DA', pants = '#2A4A7A', shoes = '#C24A00', hat = null, glasses = false }) {
  const w = size, h = size * 1.5;
  const cx = w / 2;
  const B = '2.5px solid var(--line)';
  return (
    <span style={{ position: 'relative', width: w, height: h, display: 'inline-block',
      filter: 'drop-shadow(3px 4px 0 rgba(26,18,6,.22))' }}>
      {/* legs */}
      <span style={{ position: 'absolute', left: cx - w * 0.21, bottom: 0, width: w * 0.16, height: h * 0.3, background: pants, border: B, borderRadius: '3px 3px 0 0' }} />
      <span style={{ position: 'absolute', left: cx + w * 0.05, bottom: 0, width: w * 0.16, height: h * 0.3, background: pants, border: B, borderRadius: '3px 3px 0 0' }} />
      {/* shoes */}
      <span style={{ position: 'absolute', left: cx - w * 0.23, bottom: -2, width: w * 0.2, height: h * 0.07, background: shoes, border: B, borderRadius: '3px 6px 6px 3px' }} />
      <span style={{ position: 'absolute', left: cx + w * 0.03, bottom: -2, width: w * 0.2, height: h * 0.07, background: shoes, border: B, borderRadius: '3px 6px 6px 3px' }} />
      {/* torso */}
      <span style={{ position: 'absolute', left: cx - w * 0.27, bottom: h * 0.28, width: w * 0.54, height: h * 0.34, background: shirt, border: B, borderRadius: '8px 8px 4px 4px' }} />
      {/* arms */}
      <span style={{ position: 'absolute', left: cx - w * 0.38, bottom: h * 0.3, width: w * 0.12, height: h * 0.28, background: shirt, border: B, borderRadius: 6 }} />
      <span style={{ position: 'absolute', left: cx + w * 0.26, bottom: h * 0.3, width: w * 0.12, height: h * 0.28, background: shirt, border: B, borderRadius: 6 }} />
      {/* head */}
      <span style={{ position: 'absolute', left: cx - w * 0.21, top: h * 0.04, width: w * 0.42, height: w * 0.42, background: skin, border: B, borderRadius: '50%' }} />
      {/* hair / hat */}
      {!hat && <span style={{ position: 'absolute', left: cx - w * 0.23, top: h * 0.02, width: w * 0.46, height: w * 0.22, background: hair, border: B, borderRadius: '50% 50% 0 0' }} />}
      {hat && <span style={{ position: 'absolute', left: cx - w * 0.27, top: h * 0.0, width: w * 0.54, height: w * 0.2, background: hat, border: B, borderRadius: '8px 8px 3px 3px' }} />}
      {glasses && <span style={{ position: 'absolute', left: cx - w * 0.15, top: h * 0.13, width: w * 0.32, height: w * 0.09, background: 'rgba(26,18,6,.85)', border: B, borderRadius: 3 }} />}
    </span>
  );
}

// ---- Currency / resource coin glyphs ----
function ResIcon({ kind, size = 20 }) {
  // pez = gold coin, tray = meal tray, energy = build energy
  if (kind === 'pez') {
    return <span style={{ width: size, height: size, borderRadius: '50%',
      background: 'radial-gradient(circle at 35% 30%, var(--zozz-gold-light), var(--zozz-orange))',
      border: '2px solid var(--line)', display: 'inline-grid', placeItems: 'center',
      fontFamily: 'var(--font-display)', fontSize: size * 0.5, color: 'var(--zozz-ink)' }}>P</span>;
  }
  if (kind === 'tray') {
    return <span style={{ width: size, height: size, display: 'inline-grid', placeItems: 'center',
      background: '#FFF', border: '2px solid var(--line)', borderRadius: 4 }}>
      <ZIcon name="utensils" size={size * 0.62} sw={2.6} /></span>;
  }
  // energy (build) — green leaf/bolt
  return <span style={{ width: size, height: size, display: 'inline-grid', placeItems: 'center',
    background: 'radial-gradient(circle at 35% 30%, #9BE06A, var(--world-grass))', border: '2px solid var(--line)', borderRadius: 4 }}>
    <ZIcon name="sprout" size={size * 0.62} color="#fff" sw={2.8} /></span>;
}

// ---- Resource pill (HUD) ----
function ResPill({ kind, value, sub, big = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
      padding: big ? '6px 12px 6px 7px' : '4px 10px 4px 5px',
      background: 'var(--cream)', border: '2px solid var(--line)', borderRadius: 999,
      boxShadow: 'var(--sh-inset)' }}>
      <ResIcon kind={kind} size={big ? 24 : 20} />
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: big ? 22 : 18, color: 'var(--zozz-ink)', lineHeight: 1 }}>
        {typeof value === 'number' ? value.toLocaleString('fr-FR') : value}
        {sub && <span style={{ fontSize: big ? 15 : 13, color: 'var(--text-muted)' }}>{sub}</span>}
      </span>
    </span>
  );
}

// ---- Chunky progress bar ----
function ProgBar({ value, max = 100, color = 'var(--zozz-gold)', height = 16, label = null, right = null }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div style={{ width: '100%' }}>
      {(label || right) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
          {label && <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 13, color: 'var(--text)' }}>{label}</span>}
          {right && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 15, color: 'var(--text-muted)' }}>{right}</span>}
        </div>
      )}
      <div style={{ position: 'relative', height, background: 'var(--sand-100)', border: '2px solid var(--line)',
        borderRadius: 999, boxShadow: 'var(--sh-well)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, width: pct + '%', background: color,
          borderRadius: 999, boxShadow: 'inset 0 2px 0 0 rgba(255,255,255,.5)' }} />
      </div>
    </div>
  );
}

// ---- Level / status tag ----
function Tag({ children, variant = '' }) {
  return <span className={'zz-badge' + (variant ? ' zz-badge--' + variant : '')} style={{ fontSize: 10 }}>{children}</span>;
}

// ---- Action tile (glossy pixel) ----
const ACTIONS = {
  taf:      { icon: 'briefcase',     label: 'Au taf',    note: '+10 Pez',     accent: 'var(--zozz-gold)' },
  courses:  { icon: 'shopping-cart', label: 'Courses',   note: '+10 plateaux', accent: 'var(--info)' },
  manger:   { icon: 'utensils',      label: 'Manger',    note: '−1 plateau',  accent: 'var(--world-brick)' },
  reposer:  { icon: 'moon',          label: 'Se reposer',note: '+ cosmétique',accent: 'var(--world-violet)' },
  construire:{icon: 'hammer',        label: 'Construire',note: 'demeure',     accent: 'var(--zozz-orange)' },
  amenager: { icon: 'sofa',          label: 'Aménager',  note: 'mobilier',    accent: 'var(--world-pink)' },
  danser:   { icon: 'music',         label: 'Danser',    note: '×2 suivant',  accent: 'var(--world-violet)' },
  cultiver: { icon: 'sprout',        label: 'Cultiver',  note: 'potager',     accent: 'var(--world-grass)' },
  recolter: { icon: 'wheat',         label: 'Récolter',  note: '+ énergie',   accent: 'var(--world-grass-deep)' },
  explorer: { icon: 'compass',       label: 'Explorer',  note: 'découvrir',   accent: 'var(--world-sky)' },
};

function ActionTile({ id, picked = false, locked = false, onPick, compact = false }) {
  const a = ACTIONS[id];
  if (!a) return null;
  return (
    <button disabled={locked} style={{
      position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 4, padding: compact ? '8px 4px' : '10px 6px', cursor: locked ? 'not-allowed' : 'pointer',
      background: picked ? 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))' : 'linear-gradient(var(--paper), var(--sand-50))',
      border: '3px solid var(--line)', borderRadius: 10,
      boxShadow: picked ? '0 4px 0 0 var(--zozz-orange-deep), var(--sh-inset)' : '0 4px 0 0 var(--line-soft), var(--sh-inset)',
      filter: locked ? 'grayscale(.7) opacity(.55)' : 'none', fontFamily: 'var(--font-ui)',
    }}>
      <span style={{ width: compact ? 34 : 40, height: compact ? 34 : 40, display: 'grid', placeItems: 'center',
        background: a.accent, border: '2.5px solid var(--line)', borderRadius: 8, boxShadow: 'var(--sh-inset)' }}>
        <ZIcon name={a.icon} size={compact ? 19 : 22} color="#fff" sw={2.6} />
      </span>
      <span style={{ fontWeight: 700, fontSize: compact ? 12 : 13, color: 'var(--text)' }}>{a.label}</span>
      {!compact && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1 }}>{a.note}</span>}
      {locked && <span style={{ position: 'absolute', top: 5, right: 5 }}><ZIcon name="lock" size={13} color="var(--text-muted)" /></span>}
    </button>
  );
}

// ---- Phone screen frame (portrait, 360×780) ----
function StatusBar({ dark = false }) {
  const c = dark ? '#fff' : 'var(--zozz-ink)';
  return (
    <div style={{ height: 30, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 16px', flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 16, color: c }}>
      <span>14:02</span>
      <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <ZIcon name="signal" size={15} color={c} sw={2.6} />
        <ZIcon name="wifi" size={15} color={c} sw={2.6} />
        <ZIcon name="battery-medium" size={17} color={c} sw={2.4} />
      </span>
    </div>
  );
}

function PhoneScreen({ children, bg = 'var(--cream)', dark = false, pad = false }) {
  return (
    <div className="zz-screen" style={{ width: 360, height: 780, background: bg, display: 'flex',
      flexDirection: 'column', overflow: 'hidden', fontFamily: 'var(--font-ui)', color: 'var(--text)' }}>
      <StatusBar dark={dark} />
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', padding: pad ? '0 14px' : 0 }}>
        {children}
      </div>
      {/* home indicator */}
      <div style={{ height: 18, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
        <span style={{ width: 110, height: 5, borderRadius: 999, background: dark ? 'rgba(255,255,255,.7)' : 'rgba(26,18,6,.5)' }} />
      </div>
    </div>
  );
}

// ---- bottom nav ----
function BottomNav({ active = 'maison', dark = false }) {
  const items = [
    { id: 'maison', icon: 'home', label: 'Demeure' },
    { id: 'construire', icon: 'hammer', label: 'Construire' },
    { id: 'amenager', icon: 'sofa', label: 'Aménager' },
    { id: 'equipe', icon: 'users', label: 'Équipe' },
    { id: 'moi', icon: 'user', label: 'Moi' },
  ];
  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '8px 6px 6px',
      background: 'linear-gradient(var(--cream), #F3E4C2)', borderTop: '3px solid var(--line)', flexShrink: 0 }}>
      {items.map(it => {
        const on = it.id === active;
        return (
          <div key={it.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <span style={{ width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: 9,
              border: '2.5px solid var(--line)',
              background: on ? 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))' : 'var(--paper)',
              boxShadow: on ? '0 3px 0 0 var(--zozz-orange-deep), var(--sh-inset)' : 'inset 0 2px 0 0 rgba(255,255,255,.5)' }}>
              <ZIcon name={it.icon} size={20} color={INK} sw={2.5} />
            </span>
            <span style={{ fontSize: 10, fontWeight: 700, fontFamily: 'var(--font-tag)', letterSpacing: '.3px',
              textTransform: 'uppercase', color: on ? 'var(--text)' : 'var(--text-muted)' }}>{it.label}</span>
          </div>
        );
      })}
    </div>
  );
}

Object.assign(window, { INK, ZIcon, PixAvatar, PixFigure, ResIcon, ResPill, ProgBar, Tag, ACTIONS, ActionTile, StatusBar, PhoneScreen, BottomNav, SKINS });


// ===== onboarding.jsx =====
// ============================================================
//  ZOZZ LIFE — Onboarding screens (login, roster, création perso)
// ============================================================

// 1) Login / code d'accès — full-bleed scene + logo + access code
function ScreenLogin() {
  return (
    <PhoneScreen dark bg="var(--world-sky)">
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <img className="pix" src="assets/scene-world.jpg" alt="" style={{ position: 'absolute', inset: 0,
          width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(rgba(26,18,6,.15), rgba(26,18,6,.78))' }} />
        <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', padding: '0 26px', textAlign: 'center' }}>
          <img src="assets/zozz-logo.png" alt="Zozz Life" style={{ width: 230, filter: 'drop-shadow(3px 4px 0 rgba(26,18,6,.4))' }} />
          <p style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 17, color: '#fff', margin: '10px 0 0',
            textShadow: '1px 2px 0 rgba(26,18,6,.6)' }}>La demeure de la bande</p>
        </div>
        <div style={{ position: 'relative', padding: '0 22px 30px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px', textTransform: 'uppercase',
            color: 'rgba(255,255,255,.85)' }}>Code d'accès de la maison</span>
          <input className="zz-input" defaultValue="ZOZZ-2026" style={{ textAlign: 'center', fontFamily: 'var(--font-mono)',
            fontSize: 22, letterSpacing: '2px' }} />
          <button className="zz-btn zz-btn--primary zz-btn--lg" style={{ width: '100%' }}>Entrer chez nous</button>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'rgba(255,255,255,.75)', margin: '2px 0 0', textAlign: 'center' }}>
            Pas encore de code&nbsp;? Demande à un coloc 👋</p>
        </div>
      </div>
    </PhoneScreen>
  );
}

// 2) Choix du perso — tap your pre-existing character to play
//    name = blaze, surnom = nickname (both already set up in the game).
//    Base look = black hair / white tee, but each coloc has pimped theirs.
const BANDE = [
  { name: 'Maya',  surnom: 'la cheffe',  seed: 0, shirt: 'var(--world-pink)',   hair: '#1A1206', online: true,  me: true },
  { name: 'Tom',   surnom: 'Tomtom',     seed: 1, shirt: 'var(--info)',         hair: '#1A1206', online: true },
  { name: 'Inès',  surnom: 'Nesnes',     seed: 4, shirt: 'var(--world-grass)',  hair: '#6A4A22', online: true },
  { name: 'Léo',   surnom: 'Léonard',    seed: 2, shirt: 'var(--zozz-orange)',  hat: 'var(--world-brick)', online: false },
  { name: 'Sarah', surnom: 'Sasa',       seed: 3, shirt: 'var(--world-violet)', hair: '#2A1A10', online: false },
  { name: 'Hugo',  surnom: 'Hugozz',     seed: 1, shirt: 'var(--danger)',       glasses: true,   online: false },
];

function ScreenRoster() {
  return (
    <PhoneScreen bg="var(--cream)">
      <div className="zz-checker" style={{ padding: '16px 18px 12px', borderBottom: '3px solid var(--line)',
        background: 'linear-gradient(var(--zozz-gold-pale), var(--cream))', display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src="assets/zozz-logo.png" alt="Zozz Life" style={{ height: 34, filter: 'drop-shadow(2px 2px 0 rgba(26,18,6,.25))' }} />
        <div>
          <h1 className="zz-h2" style={{ margin: 0, fontSize: 17 }}>Qui joues-tu&nbsp;?</h1>
          <p className="zz-small" style={{ margin: '2px 0 0', fontSize: 12 }}>Touche ton perso pour entrer.</p>
        </div>
      </div>
      <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {BANDE.map((p, i) => (
            <div key={i} className="zz-card" style={{ padding: '14px 10px 12px', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 7, background: p.me ? 'var(--zozz-gold-pale)' : 'var(--paper)',
              borderColor: 'var(--line)', boxShadow: '3px 3px 0 0 rgba(26,18,6,.18)' }}>
              <PixAvatar seed={p.seed} size={58} shirt={p.shirt} hair={p.hair} hat={p.hat} glasses={p.glasses}
                ring={p.me ? 'var(--zozz-gold)' : null} />
              <div style={{ textAlign: 'center', lineHeight: 1.15 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 15 }}>{p.name}</div>
                <div className="zz-small" style={{ fontSize: 12, fontStyle: 'italic' }}>« {p.surnom} »</div>
              </div>
              {p.me
                ? <Tag variant="gold">C'est moi</Tag>
                : <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span className={'zz-dot ' + (p.online ? 'zz-dot--on' : 'zz-dot--off')} style={{ width: 8, height: 8 }} />
                    <span className="zz-small" style={{ fontSize: 12 }}>{p.online ? 'en ligne' : 'hors-ligne'}</span>
                  </span>}
            </div>
          ))}
        </div>
        <p className="zz-small" style={{ margin: '14px 0 0', textAlign: 'center' }}>
          Ton perso se personnalise plus tard dans l'onglet <b>Moi</b> 👕</p>
      </div>
    </PhoneScreen>
  );
}

// reusable swatch row (used by the Moi screen)
function Swatches({ colors, sel }) {
  return (
    <div style={{ display: 'flex', gap: 7 }}>
      {colors.map((c, i) => (
        <span key={i} style={{ width: 30, height: 30, borderRadius: 7, background: c,
          border: i === sel ? '3px solid var(--line)' : '2px solid var(--line-soft)',
          boxShadow: i === sel ? '0 2px 0 0 var(--line-soft), var(--sh-inset)' : 'var(--sh-inset)' }} />
      ))}
    </div>
  );
}

Object.assign(window, { ScreenLogin, ScreenRoster, BANDE, Swatches });


// ===== direction-b.jsx =====
// ============================================================
//  ZOZZ LIFE — Direction B : "Carnet de gestion"
//  Vue maison encadrée · ressources en ligne · cycle en timeline ·
//  actions en liste · progression des zones
// ============================================================

// ledger-style resource row
function StockRow({ kind, label, value, sub, barVal, barMax, barColor }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0',
      borderBottom: '2px dotted var(--line-soft)' }}>
      <ResIcon kind={kind} size={26} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 14 }}>{label}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 19, color: 'var(--zozz-ink)' }}>
            {typeof value === 'number' ? value.toLocaleString('fr-FR') : value}
            {sub && <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{sub}</span>}
          </span>
        </div>
        {barMax && <div style={{ marginTop: 5 }}><ProgBar value={barVal} max={barMax} height={9} color={barColor} /></div>}
      </div>
    </div>
  );
}

// cycle timeline — 3 stamps
function CycleTimeline() {
  const slots = [
    { id: 'taf', done: true },
    { id: 'danser', done: true, x2: true },
    { id: null, done: false },
  ];
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', padding: '4px 4px 0' }}>
      {/* connector */}
      <div style={{ position: 'absolute', left: 34, right: 34, top: 30, height: 3, borderTop: '3px dotted var(--line-soft)' }} />
      {slots.map((s, i) => {
        const a = s.id ? ACTIONS[s.id] : null;
        return (
          <div key={i} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 54, height: 54, borderRadius: '50%', border: '3px solid var(--line)',
              display: 'grid', placeItems: 'center', position: 'relative',
              background: a ? a.accent : 'var(--sand-50)',
              boxShadow: a ? '0 3px 0 0 rgba(26,18,6,.3), var(--sh-inset)' : 'var(--sh-well)' }}>
              {a ? <ZIcon name={a.icon} size={24} color="#fff" sw={2.6} />
                 : <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--text-faint)' }}>{i + 1}</span>}
              {s.x2 && <span style={{ position: 'absolute', top: -8, right: -8, background: 'var(--world-violet)',
                color: '#fff', border: '2px solid var(--line)', borderRadius: 999, fontFamily: 'var(--font-mono)',
                fontSize: 14, padding: '0 5px', lineHeight: 1.3 }}>×2</span>}
            </span>
            <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 12,
              color: a ? 'var(--text)' : 'var(--text-faint)' }}>{a ? a.label : 'à choisir'}</span>
          </div>
        );
      })}
    </div>
  );
}

// action list row
function ActionListRow({ id, locked = false }) {
  const a = ACTIONS[id];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '9px 10px',
      border: '2.5px solid var(--line)', borderRadius: 10, background: 'var(--paper)',
      boxShadow: '2px 2px 0 0 rgba(26,18,6,.14)', filter: locked ? 'grayscale(.7) opacity(.55)' : 'none' }}>
      <span style={{ width: 38, height: 38, display: 'grid', placeItems: 'center', background: a.accent,
        border: '2.5px solid var(--line)', borderRadius: 8, boxShadow: 'var(--sh-inset)' }}>
        <ZIcon name={a.icon} size={20} color="#fff" sw={2.6} /></span>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 15 }}>{a.label}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-muted)' }}>{a.note}</div>
      </div>
      {locked
        ? <ZIcon name="lock" size={18} color="var(--text-muted)" />
        : <button className="zz-btn zz-btn--primary zz-btn--sm" style={{ minWidth: 40, padding: '8px 10px' }}>
            <ZIcon name="plus" size={18} /></button>}
    </div>
  );
}

// zone progress chip-row
function ZoneRow({ name, icon, level, val, max, locked = false, cost }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: '2px dotted var(--line-soft)' }}>
      <span style={{ width: 32, height: 32, display: 'grid', placeItems: 'center',
        background: locked ? 'var(--sand-100)' : 'var(--world-grass)', border: '2.5px solid var(--line)', borderRadius: 7 }}>
        <ZIcon name={locked ? 'lock' : icon} size={16} color={locked ? 'var(--text-muted)' : '#fff'} sw={2.6} /></span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 14, color: locked ? 'var(--text-muted)' : 'var(--text)' }}>{name}</span>
          {locked
            ? <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>🔒 {cost}</span>
            : <span style={{ fontFamily: 'var(--font-tag)', fontSize: 10, color: 'var(--text-muted)' }}>NIV. {level}</span>}
        </div>
        {!locked && <div style={{ marginTop: 4 }}><ProgBar value={val} max={max} height={8} color="linear-gradient(#7BC94F, var(--world-grass))" /></div>}
      </div>
    </div>
  );
}

function DashboardB() {
  return (
    <PhoneScreen bg="#FBF3DF">
      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 16px 8px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="assets/zozz-logo.png" alt="Zozz Life" style={{ height: 30, filter: 'drop-shadow(2px 2px 0 rgba(26,18,6,.25))' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--text)' }}>NOTRE DEMEURE</div>
            <div className="zz-small" style={{ fontSize: 11, marginTop: 1 }}>reset dans 11:58</div>
          </div>
        </div>
        <ResPill kind="pez" value={1250} />
      </div>

      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', padding: '0 14px 14px', display: 'flex', flexDirection: 'column', gap: 13 }}>
        {/* house window card */}
        <div className="zz-panel" style={{ overflow: 'hidden', boxShadow: '4px 4px 0 0 rgba(26,18,6,.22)' }}>
          <div className="zz-panel__bar" style={{ fontSize: 14 }}>
            <ZIcon name="home" size={16} />
            <span style={{ flex: 1 }}>Appartement</span>
            <Tag variant="gold">NIV. 3 / 9</Tag>
          </div>
          <div style={{ position: 'relative', height: 150 }}>
            <img className="pix" src="assets/scene-beach.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', left: '40%', top: '54%' }}><PixAvatar seed={1} size={40} shirt="var(--world-pink)" ring="var(--zozz-gold)" /></div>
          </div>
          <div style={{ padding: '10px 12px', background: 'var(--paper)', borderTop: '2.5px solid var(--line)' }}>
            <ProgBar value={640} max={1000} label="Prochain palier · Maison 🏡" right="640 / 1000" color="linear-gradient(var(--zozz-gold-light), var(--zozz-gold))" />
          </div>
        </div>

        {/* stock panel */}
        <div className="zz-card" style={{ padding: '6px 14px 10px' }}>
          <div style={{ fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px', textTransform: 'uppercase',
            color: 'var(--text-muted)', padding: '8px 0 2px' }}>Stock commun</div>
          <StockRow kind="pez" label="Pez en caisse" value={1250} />
          <StockRow kind="tray" label="Frigo commun" value="38" sub=" / 60" barVal={38} barMax={60} barColor="linear-gradient(#6FC3EE, var(--info))" />
          <StockRow kind="energy" label="Énergie de la base" value={7} barVal={7} barMax={10} barColor="linear-gradient(#9BE06A, var(--world-grass))" />
        </div>

        {/* cycle timeline */}
        <div className="zz-card" style={{ padding: '12px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span className="zz-h4" style={{ fontSize: 15, margin: 0 }}>Tes 3 actions</span>
            <span className="zz-small" style={{ fontSize: 12 }}>1 énergie restante</span>
          </div>
          <CycleTimeline />
        </div>

        {/* action list */}
        <div>
          <div style={{ fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px', textTransform: 'uppercase',
            color: 'var(--text-muted)', margin: '0 0 8px 2px' }}>Actions disponibles</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <ActionListRow id="courses" />
            <ActionListRow id="construire" />
            <ActionListRow id="cultiver" />
            <ActionListRow id="recolter" locked />
          </div>
        </div>

        {/* zones */}
        <div className="zz-card" style={{ padding: '6px 14px 10px' }}>
          <div style={{ fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px', textTransform: 'uppercase',
            color: 'var(--text-muted)', padding: '8px 0 2px' }}>Zones extérieures</div>
          <ZoneRow name="Potager" icon="sprout" level={2} val={70} max={100} />
          <ZoneRow name="Piscine" icon="waves" level={1} val={20} max={100} />
          <ZoneRow name="Parking" icon="car" locked cost="500 Pez" />
        </div>
      </div>

      <BottomNav active="maison" />
    </PhoneScreen>
  );
}

// ---- Équipe panel (coop) — direction B : tableau de contributions ----
function TeamB() {
  const rows = [
    { name: 'Tom',   seed: 1, shirt: 'var(--info)',        pez: 240 },
    { name: 'Inès',  seed: 4, shirt: 'var(--world-grass)', pez: 210 },
    { name: 'Maya',  seed: 0, shirt: 'var(--world-pink)',  pez: 180, me: true },
    { name: 'Hugo',  seed: 1, shirt: 'var(--danger)',      pez: 150 },
    { name: 'Léo',   seed: 2, shirt: 'var(--zozz-orange)', pez: 60 },
    { name: 'Sarah', seed: 3, shirt: 'var(--world-violet)',pez: 0 },
  ];
  const top = Math.max(...rows.map(r => r.pez));
  return (
    <PhoneScreen bg="#FBF3DF">
      <div style={{ padding: '12px 16px 8px', flexShrink: 0 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}>NOTRE ÉQUIPE</div>
        <div className="zz-small" style={{ fontSize: 12, marginTop: 1 }}>Contributions de la semaine</div>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', padding: '0 14px 14px', display: 'flex', flexDirection: 'column', gap: 13 }}>
        {/* totals */}
        <div className="zz-card" style={{ padding: '12px 14px', display: 'flex', gap: 10 }}>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 26, color: 'var(--zozz-ink)' }}>840</div>
            <div className="zz-small" style={{ fontSize: 11 }}>Pez cette semaine</div>
          </div>
          <div style={{ width: 2, background: 'var(--line-soft)' }} />
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 26, color: 'var(--zozz-ink)' }}>5/6</div>
            <div className="zz-small" style={{ fontSize: 11 }}>colocs actifs</div>
          </div>
        </div>
        {/* contributions ledger */}
        <div className="zz-card" style={{ padding: '6px 14px 12px' }}>
          <div style={{ fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px', textTransform: 'uppercase',
            color: 'var(--text-muted)', padding: '8px 0 6px' }}>Qui rapporte le + de Pez</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {rows.map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <PixAvatar seed={r.seed} size={36} shirt={r.shirt} ring={r.me ? 'var(--zozz-gold)' : null} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 3 }}>
                    <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 14 }}>
                      {r.name}{r.me && <span style={{ color: 'var(--text-muted)' }}> · moi</span>}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16 }}>{r.pez}</span>
                  </div>
                  <ProgBar value={r.pez} max={top} height={10}
                    color={i === 0 ? 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))' : 'linear-gradient(#F0A878, var(--zozz-orange))'} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="zz-small" style={{ margin: 0, textAlign: 'center' }}>
          Pas de classement perdant&nbsp;: tout va dans la demeure commune 💛</p>
      </div>
      <BottomNav active="equipe" />
    </PhoneScreen>
  );
}

Object.assign(window, { DashboardB, TeamB });


// ============================================================
//  ZOZZ LIFE — Écran « La demeure » (visuel + ce qui est bâti)
// ============================================================
const HABITAT = [
  { n: 'Tente',    icon: 'tent' },
  { n: 'Cabane',   icon: 'home' },
  { n: 'Appart.',  icon: 'building' },
  { n: 'Maison',   icon: 'house' },
  { n: 'Villa',    icon: 'building-2' },
  { n: 'Hôtel',    icon: 'hotel' },
  { n: 'Manoir',   icon: 'landmark' },
  { n: 'Château',  icon: 'castle' },
  { n: 'Royaume',  icon: 'crown' },
];
const HABITAT_CURRENT = 2; // Appartement

const ZONES = [
  { n: 'Potager',   icon: 'sprout',   level: 2, val: 70 },
  { n: 'Piscine',   icon: 'waves',    level: 1, val: 20 },
  { n: 'Parking',   icon: 'car',      locked: true, cost: '500' },
  { n: 'Jacuzzi',   icon: 'bath',     locked: true, cost: '800' },
  { n: 'Spa',       icon: 'flower',   locked: true, cost: '1 200' },
  { n: 'Sport',     icon: 'dumbbell', locked: true, cost: '1 600' },
  { n: 'Forêt',     icon: 'trees',    locked: true, cost: '2 000' },
  { n: 'Lac',       icon: 'fish',     locked: true, cost: '2 600' },
  { n: 'Plage',     icon: 'umbrella', locked: true, cost: '3 200' },
];

function HabitatChip({ step, idx }) {
  const done = idx < HABITAT_CURRENT;
  const cur = idx === HABITAT_CURRENT;
  const locked = idx > HABITAT_CURRENT;
  const bg = cur ? 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))'
    : done ? 'var(--world-grass)' : 'var(--sand-50)';
  return (
    <div style={{ flex: '0 0 auto', width: 72, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
      <span style={{ position: 'relative', width: 52, height: 52, borderRadius: 12, display: 'grid', placeItems: 'center',
        background: bg, border: '2.5px solid var(--line)',
        boxShadow: cur ? '0 4px 0 0 var(--zozz-orange-deep), var(--sh-inset)' : (done ? '0 3px 0 0 var(--world-grass-deep), var(--sh-inset)' : 'var(--sh-well)'),
        filter: locked ? 'grayscale(.5) opacity(.7)' : 'none' }}>
        <ZIcon name={locked ? 'lock' : step.icon} size={24} color={locked ? 'var(--text-muted)' : (done ? '#fff' : 'var(--zozz-ink)')} sw={2.4} />
        {done && <span style={{ position: 'absolute', top: -7, right: -7, width: 20, height: 20, borderRadius: 999,
          background: 'var(--success)', border: '2px solid var(--line)', display: 'grid', placeItems: 'center' }}>
          <ZIcon name="check" size={11} color="#fff" sw={3.5} /></span>}
      </span>
      <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 11.5, color: locked ? 'var(--text-faint)' : 'var(--text)' }}>{step.n}</span>
      {cur ? <Tag variant="gold">ici</Tag>
        : <span style={{ fontFamily: 'var(--font-tag)', fontSize: 9, color: 'var(--text-faint)' }}>NIV {idx + 1}</span>}
    </div>
  );
}

function ZoneTile({ z }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '12px 6px',
      border: '2.5px solid var(--line)', borderRadius: 10, background: z.locked ? 'var(--sand-50)' : 'var(--paper)',
      boxShadow: '2px 2px 0 0 rgba(26,18,6,.16)', filter: z.locked ? 'grayscale(.4)' : 'none' }}>
      <span style={{ width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: 9,
        background: z.locked ? 'var(--sand-100)' : 'var(--world-grass)', border: '2.5px solid var(--line)', boxShadow: 'var(--sh-inset)' }}>
        <ZIcon name={z.locked ? 'lock' : z.icon} size={20} color={z.locked ? 'var(--text-muted)' : '#fff'} sw={2.5} />
      </span>
      <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 12.5, color: z.locked ? 'var(--text-muted)' : 'var(--text)' }}>{z.n}</span>
      {z.locked
        ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>
            <ResIcon kind="pez" size={12} />{z.cost}</span>
        : <Tag variant="green">NIV. {z.level}</Tag>}
    </div>
  );
}

function ScreenDemeure() {
  return (
    <PhoneScreen bg="#FBF3DF">
      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 16px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="assets/zozz-logo.png" alt="Zozz Life" style={{ height: 30, filter: 'drop-shadow(2px 2px 0 rgba(26,18,6,.25))' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--text)' }}>LA DEMEURE</div>
            <div className="zz-small" style={{ fontSize: 11, marginTop: 1 }}>Ce qu'on a bâti ensemble</div>
          </div>
        </div>
        <ResPill kind="pez" value={1250} />
      </div>

      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', padding: '0 14px 14px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* house window */}
        <div className="zz-panel" style={{ overflow: 'hidden', boxShadow: '4px 4px 0 0 rgba(26,18,6,.22)' }}>
          <div className="zz-panel__bar" style={{ fontSize: 14 }}>
            <ZIcon name="home" size={16} />
            <span style={{ flex: 1 }}>Appartement</span>
            <Tag variant="gold">NIV. 3 / 9</Tag>
          </div>
          <div style={{ position: 'relative', height: 188 }}>
            <img className="pix" src="assets/scene-park.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', left: '34%', top: '52%' }}><PixAvatar seed={2} size={38} shirt="var(--world-grass)" /></div>
            <div style={{ position: 'absolute', left: '56%', top: '60%' }}><PixAvatar seed={1} size={42} shirt="var(--world-pink)" ring="var(--zozz-gold)" /></div>
          </div>
          <div style={{ padding: '10px 12px', background: 'var(--paper)', borderTop: '2.5px solid var(--line)' }}>
            <ProgBar value={640} max={1000} label="Prochain palier · Maison 🏡" right="640 / 1000" color="linear-gradient(var(--zozz-gold-light), var(--zozz-gold))" />
          </div>
        </div>

        {/* habitat ladder */}
        <div>
          <div style={{ fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px', textTransform: 'uppercase',
            color: 'var(--text-muted)', margin: '0 0 8px 2px' }}>Habitat · 9 paliers</div>
          <div className="zz-screen" style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '2px 2px 6px' }}>
            {HABITAT.map((s, i) => <HabitatChip key={i} step={s} idx={i} />)}
          </div>
        </div>

        {/* zones */}
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '0 2px 8px' }}>
            <span style={{ fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Zones extérieures</span>
            <span className="zz-small" style={{ fontSize: 12 }}>2 / 9 ouvertes</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 9 }}>
            {ZONES.map((z, i) => <ZoneTile key={i} z={z} />)}
          </div>
        </div>
      </div>

      <BottomNav active="maison" />
    </PhoneScreen>
  );
}


// ============================================================
//  ZOZZ LIFE — Écran « Moi » (perso de base + cosmétiques d'équipe)
//  Base = cheveux noirs, t-shirt blanc, pantalon bleu, chaussures noires
// ============================================================
function CosmTile({ swatch, icon, sel = false, locked = false, none = false }) {
  return (
    <span style={{ position: 'relative', width: 46, height: 46, borderRadius: 9, display: 'grid', placeItems: 'center',
      background: none ? 'var(--paper)' : (swatch || 'var(--paper)'),
      border: sel ? '3px solid var(--line)' : '2.5px solid var(--line)',
      boxShadow: sel ? '0 0 0 3px var(--zozz-gold), var(--sh-inset)' : 'var(--sh-inset)',
      filter: locked ? 'grayscale(.7) opacity(.6)' : 'none' }}>
      {none && <ZIcon name="ban" size={18} color="var(--text-faint)" sw={2.4} />}
      {icon && !none && <ZIcon name={icon} size={20} color="#fff" sw={2.5} />}
      {locked && <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: 'rgba(26,18,6,.25)', borderRadius: 6 }}>
        <ZIcon name="lock" size={16} color="#fff" sw={2.8} /></span>}
    </span>
  );
}

function CosmRow({ label, hint, children }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 7 }}>
        <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 14 }}>{label}</span>
        {hint && <span className="zz-small" style={{ fontSize: 11 }}>{hint}</span>}
      </div>
      <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}>{children}</div>
    </div>
  );
}

function ScreenMoi() {
  return (
    <PhoneScreen bg="var(--cream)">
      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px', flexShrink: 0,
        borderBottom: '3px solid var(--line)', background: 'linear-gradient(var(--cream), #FBEFD2)' }}>
        <img src="assets/zozz-logo.png" alt="Zozz Life" style={{ height: 28, filter: 'drop-shadow(2px 2px 0 rgba(26,18,6,.25))' }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--text)' }}>MOI</div>
        </div>
        <span className="zz-small" style={{ fontSize: 12 }}>Maya « la cheffe »</span>
      </div>

      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* preview — base look */}
        <div style={{ display: 'grid', placeItems: 'center', padding: '16px 0', background: 'var(--world-sky)',
          border: '3px solid var(--line)', borderRadius: 12, boxShadow: 'var(--sh-drop-2)', position: 'relative' }}>
          <div className="zz-checker" style={{ position: 'absolute', inset: 0, borderRadius: 9, opacity: .25 }} />
          <PixFigure size={116} hair="#1A1206" shirt="#FFFFFF" pants="#2A4A7A" shoes="#1A1206" />
          <span style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)' }}>
            <Tag>look de base</Tag></span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 11px', background: 'var(--zozz-gold-pale)',
          border: '2.5px solid var(--line)', borderRadius: 10 }}>
          <ZIcon name="moon" size={18} color="var(--world-violet)" sw={2.5} />
          <span className="zz-small" style={{ fontSize: 12.5, color: 'var(--text)' }}>
            Les fringues se débloquent pour <b>toute la bande</b> quand un coloc se repose.</span>
        </div>

        {/* wardrobe */}
        <CosmRow label="T-shirt" hint="3 / 6 débloqués">
          <CosmTile swatch="#FFFFFF" sel />
          <CosmTile swatch="var(--world-pink)" />
          <CosmTile swatch="var(--info)" />
          <CosmTile swatch="var(--world-grass)" locked />
          <CosmTile swatch="var(--zozz-orange)" locked />
          <CosmTile swatch="var(--world-violet)" locked />
        </CosmRow>

        <CosmRow label="Pantalon" hint="2 / 5 débloqués">
          <CosmTile swatch="#2A4A7A" sel />
          <CosmTile swatch="#1A1206" />
          <CosmTile swatch="var(--world-brick)" locked />
          <CosmTile swatch="#5A4632" locked />
          <CosmTile swatch="var(--world-grass-deep)" locked />
        </CosmRow>

        <CosmRow label="Chapeau" hint="1 / 5 débloqués">
          <CosmTile none sel />
          <CosmTile swatch="var(--zozz-gold)" icon="crown" />
          <CosmTile swatch="var(--world-brick)" icon="hard-hat" locked />
          <CosmTile swatch="var(--world-violet)" icon="party-popper" locked />
          <CosmTile swatch="var(--info)" icon="graduation-cap" locked />
        </CosmRow>

        <CosmRow label="Lunettes" hint="0 / 3 débloquées">
          <CosmTile none sel />
          <CosmTile swatch="var(--zozz-ink)" icon="glasses" locked />
          <CosmTile swatch="var(--world-pink)" icon="glasses" locked />
          <CosmTile swatch="var(--world-grass)" icon="glasses" locked />
        </CosmRow>
      </div>

      <BottomNav active="moi" />
    </PhoneScreen>
  );
}

Object.assign(window, { ScreenDemeure, ScreenMoi, HABITAT, ZONES });


// ===== app.jsx =====
// ============================================================
//  ZOZZ LIFE — Canvas assembly
// ============================================================
const W = 360, H = 780;

function App() {
  return (
    <DesignCanvas>
      <DCSection id="onboarding" title="Onboarding" subtitle="Connexion par code · puis on touche son perso (déjà créé) pour entrer">
        <DCArtboard id="login"  label="Entrée · code d'accès" width={W} height={H}><ScreenLogin /></DCArtboard>
        <DCArtboard id="roster" label="Choix du perso"        width={W} height={H}><ScreenRoster /></DCArtboard>
      </DCSection>

      <DCSection id="jeu" title="Le jeu · « Carnet de gestion »" subtitle="Direction B retenue · maison encadrée, ressources en ligne comptable, cycle en timeline">
        <DCArtboard id="b-dash"    label="Écran principal" width={W} height={H}><DashboardB /></DCArtboard>
        <DCArtboard id="b-demeure" label="La demeure"      width={W} height={H}><ScreenDemeure /></DCArtboard>
        <DCArtboard id="b-team"    label="Équipe"          width={W} height={H}><TeamB /></DCArtboard>
        <DCArtboard id="b-moi"     label="Moi"             width={W} height={H}><ScreenMoi /></DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

