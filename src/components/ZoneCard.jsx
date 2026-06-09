// =====================================================================
//  ZOZZ LIFE — ZoneCard
// =====================================================================

const ZONE_META = {
  potager: { emoji: '🌿', name: 'Potager',  desc: 'Cultiver + Récolter' },
  parking: { emoji: '🚗', name: 'Parking',  desc: 'À débloquer' },
  piscine: { emoji: '🏊', name: 'Piscine',  desc: 'À débloquer' },
  jacuzzi: { emoji: '🛁', name: 'Jacuzzi',  desc: 'À débloquer' },
  spa:     { emoji: '💆', name: 'Spa',      desc: 'À débloquer' },
  sport:   { emoji: '🏋️', name: 'Sport',    desc: 'Crossfit' },
  foret:   { emoji: '🌲', name: 'Forêt',    desc: 'À débloquer' },
  lac:     { emoji: '🏞️', name: 'Lac',      desc: 'À débloquer' },
  plage:   { emoji: '🏖️', name: 'Plage',    desc: 'À débloquer' },
};

export default function ZoneCard({ zoneId, zone }) {
  const meta = ZONE_META[zoneId] || { emoji: '🏗️', name: zoneId, desc: '' };
  const locked = !zone.unlocked;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
      padding: '12px 8px',
      border: '2.5px solid var(--line)', borderRadius: 10,
      background: locked ? 'var(--sand-50)' : 'var(--paper)',
      boxShadow: '2px 2px 0 0 rgba(26,18,6,.16)',
      filter: locked ? 'grayscale(.4)' : 'none'
    }}>
      <span style={{
        width: 40, height: 40, display: 'grid', placeItems: 'center',
        borderRadius: 9, background: locked ? 'var(--sand-100)' : 'var(--world-grass)',
        border: '2.5px solid var(--line)', boxShadow: locked ? 'none' : 'var(--sh-inset)',
        fontSize: 20
      }}>
        {locked ? '🔒' : meta.emoji}
      </span>
      <span style={{
        fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 12.5,
        color: locked ? 'var(--text-muted)' : 'var(--text)', textAlign: 'center'
      }}>
        {meta.name}
      </span>
      {locked ? (
        <span style={{ fontFamily: 'var(--font-tag)', fontSize: 10, color: 'var(--text-faint)', textAlign: 'center' }}>
          {zone.unlock_cost ? `${zone.unlock_cost} Pez` : 'verrouillé'}
        </span>
      ) : (
        <span className="zz-badge zz-badge--green" style={{ fontSize: 9 }}>
          NIV. {zone.level}
        </span>
      )}
      {!locked && zone.points > 0 && (
        <div style={{
          width: '100%', height: 6, background: 'var(--sand-100)',
          border: '1.5px solid var(--line)', borderRadius: 999, overflow: 'hidden'
        }}>
          <div style={{
            height: '100%', width: `${Math.min(100, zone.points)}%`,
            background: 'linear-gradient(#7BC94F, var(--world-grass))',
            borderRadius: 999
          }} />
        </div>
      )}
    </div>
  );
}
