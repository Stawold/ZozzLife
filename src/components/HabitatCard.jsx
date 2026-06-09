// =====================================================================
//  ZOZZ LIFE — HabitatCard
// =====================================================================

import sceneImg from '../assets/scene-park.jpg';
import { HABITAT_COSTS } from '../store/gameStore';

const HABITAT_NAMES = [
  'Tente', 'Cabane', 'Appartement', 'Maison', 'Villa',
  'Hôtel', 'Manoir', 'Château', 'Royaume'
];

function ProgBar({ value, max, color = 'var(--zozz-gold)', height = 14, label, right }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div style={{ width: '100%' }}>
      {(label || right) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
          {label && <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 13, color: 'var(--text)' }}>{label}</span>}
          {right && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 15, color: 'var(--text-muted)' }}>{right}</span>}
        </div>
      )}
      <div style={{
        position: 'relative', height, background: 'var(--sand-100)',
        border: '2px solid var(--line)', borderRadius: 999,
        boxShadow: 'var(--sh-well)', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0, width: pct + '%', background: color,
          borderRadius: 999, boxShadow: 'inset 0 2px 0 0 rgba(255,255,255,.5)',
          transition: 'width .4s ease'
        }} />
      </div>
    </div>
  );
}

export default function HabitatCard({ level, habitatPez }) {
  const lvlIdx = Math.max(0, Math.min(8, level - 1));
  const name = HABITAT_NAMES[lvlIdx];
  const needed = HABITAT_COSTS[level - 1] || 10000;
  const nextName = level < 9 ? HABITAT_NAMES[lvlIdx + 1] : null;

  return (
    <div className="zz-panel" style={{ overflow: 'hidden', boxShadow: '4px 4px 0 0 rgba(26,18,6,.22)' }}>
      <div className="zz-panel__bar" style={{ fontSize: 14 }}>
        <span>🏠</span>
        <span style={{ flex: 1 }}>{name}</span>
        <span className="zz-badge zz-badge--gold" style={{ fontSize: 10 }}>NIV. {level} / 9</span>
      </div>
      <div style={{ position: 'relative', height: 130 }}>
        <img
          src={sceneImg}
          alt=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(transparent 50%, rgba(26,18,6,.35))'
        }} />
      </div>
      <div style={{ padding: '10px 12px', background: 'var(--paper)', borderTop: '2.5px solid var(--line)' }}>
        {level < 9 ? (
          <ProgBar
            value={habitatPez}
            max={needed}
            label={`Prochain palier · ${nextName} 🏡`}
            right={`${habitatPez} / ${needed}`}
            color="linear-gradient(var(--zozz-gold-light), var(--zozz-gold))"
          />
        ) : (
          <div style={{ textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--zozz-gold)' }}>
            🏆 Niveau maximum atteint !
          </div>
        )}
      </div>
    </div>
  );
}
