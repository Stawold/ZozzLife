// =====================================================================
//  ZOZZ LIFE — ResourceBar (resource pills row)
// =====================================================================

function ResPill({ icon, label, value, sub, color = 'var(--cream)' }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '5px 10px 5px 6px',
      background: color, border: '2px solid var(--line)',
      borderRadius: 999, boxShadow: 'var(--sh-inset)',
      whiteSpace: 'nowrap'
    }}>
      <span style={{ fontSize: 18, lineHeight: 1 }}>{icon}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--zozz-ink)', lineHeight: 1 }}>
        {typeof value === 'number' ? value.toLocaleString('fr-FR') : value}
        {sub && <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{sub}</span>}
      </span>
      {label && (
        <span style={{ fontFamily: 'var(--font-tag)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '.3px', textTransform: 'uppercase' }}>
          {label}
        </span>
      )}
    </span>
  );
}

export default function ResourceBar({ pez, frigo, energy }) {
  return (
    <div style={{
      display: 'flex', gap: 6, padding: '8px 14px',
      borderBottom: '2px solid var(--line-soft)',
      flexWrap: 'wrap'
    }}>
      <ResPill icon="🪙" label="Pez" value={pez} color="var(--zozz-gold-pale)" />
      <ResPill icon="🍽️" label="Frigo" value={frigo} sub="/60" />
      <ResPill icon="⚡" label="Énergie" value={energy} sub="/10" color="var(--sand-50)" />
    </div>
  );
}
