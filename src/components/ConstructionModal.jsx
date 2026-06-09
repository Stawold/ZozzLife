// =====================================================================
//  ZOZZ LIFE — ConstructionModal
// =====================================================================

import { HABITAT_COSTS } from '../store/gameStore';

const HABITAT_NAMES = [
  'Tente', 'Cabane', 'Appartement', 'Maison', 'Villa',
  'Hôtel', 'Manoir', 'Château', 'Royaume'
];

const ZONE_META = {
  potager: { emoji: '🌿', name: 'Potager' },
  parking: { emoji: '🚗', name: 'Parking' },
  piscine: { emoji: '🏊', name: 'Piscine' },
  jacuzzi: { emoji: '🛁', name: 'Jacuzzi' },
  spa:     { emoji: '💆', name: 'Spa' },
  sport:   { emoji: '🏋️', name: 'Sport' },
  foret:   { emoji: '🌲', name: 'Forêt' },
  lac:     { emoji: '🏞️', name: 'Lac' },
  plage:   { emoji: '🏖️', name: 'Plage' },
};

export default function ConstructionModal({ state, onConfirm, onClose }) {
  const { game_state: gs } = state;
  const { habitat_level: lvl, habitat_pez, pez_total, zones } = gs;
  const habitatCost = HABITAT_COSTS[lvl - 1] || 10000;
  const habitatName = HABITAT_NAMES[Math.max(0, Math.min(8, lvl - 1))];
  const nextHabitatName = lvl < 9 ? HABITAT_NAMES[Math.min(8, lvl)] : null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(26,18,6,.72)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
    }} onClick={onClose}>
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 480,
          background: 'var(--cream)',
          border: '3px solid var(--line)',
          borderBottom: 'none',
          borderRadius: '14px 14px 0 0',
          boxShadow: '0 -4px 0 0 var(--zozz-orange-deep)',
          maxHeight: '88dvh', display: 'flex', flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 16px 12px',
          background: 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))',
          borderBottom: '3px solid var(--line)',
          borderRadius: '11px 11px 0 0',
        }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, color: 'var(--zozz-ink)' }}>
            🔨 QUE CONSTRUIRE ?
          </div>
          <button onClick={onClose} style={{
            background: 'none', border: '2px solid var(--line)', borderRadius: 7,
            width: 32, height: 32, cursor: 'pointer', fontSize: 16,
            display: 'grid', placeItems: 'center',
            boxShadow: '0 2px 0 0 var(--zozz-orange-deep)'
          }}>✕</button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 14px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {/* Demeure option */}
          <button
            onClick={() => { onConfirm({ type: 'construire', payload: { target: 'habitat' } }); onClose(); }}
            style={{
              width: '100%', padding: '12px 14px',
              background: 'var(--paper)',
              border: '3px solid var(--line)', borderRadius: 10,
              boxShadow: '3px 3px 0 0 var(--zozz-orange-deep)',
              cursor: 'pointer', textAlign: 'left', display: 'flex', gap: 12, alignItems: 'center',
            }}
          >
            <span style={{
              width: 44, height: 44, display: 'grid', placeItems: 'center', fontSize: 22,
              background: 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))',
              border: '2px solid var(--line)', borderRadius: 8, flexShrink: 0
            }}>🏠</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>
                Demeure — {habitatName}
                <span style={{
                  marginLeft: 6, padding: '2px 7px',
                  background: 'var(--zozz-gold-pale)', border: '2px solid var(--line)',
                  borderRadius: 999, fontSize: 11, fontFamily: 'var(--font-tag)'
                }}>NIV. {lvl}/9</span>
              </div>
              {lvl < 9 ? (
                <>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
                    {habitat_pez} / {habitatCost} Pez → {nextHabitatName}
                  </div>
                  <div style={{
                    marginTop: 6, height: 8, background: 'var(--sand-100)',
                    border: '2px solid var(--line)', borderRadius: 999, overflow: 'hidden'
                  }}>
                    <div style={{
                      height: '100%',
                      width: `${Math.min(100, (habitat_pez / habitatCost) * 100)}%`,
                      background: 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))',
                      borderRadius: 999
                    }} />
                  </div>
                </>
              ) : (
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--success-ink)' }}>
                  🏆 Niveau maximum !
                </div>
              )}
            </div>
            <span style={{ fontSize: 18, color: 'var(--zozz-orange)' }}>→</span>
          </button>

          {/* Zone section label */}
          <div style={{
            fontFamily: 'var(--font-tag)', fontSize: 10, letterSpacing: '.5px',
            textTransform: 'uppercase', color: 'var(--text-muted)',
            marginTop: 6, marginBottom: 2
          }}>
            Zones extérieures
          </div>

          {/* Zone options */}
          {Object.entries(zones).map(([zoneId, zone]) => {
            const meta = ZONE_META[zoneId] || { emoji: '🏗️', name: zoneId };
            const canUnlock = !zone.unlocked && pez_total >= zone.unlock_cost;
            const cantAfford = !zone.unlocked && pez_total < zone.unlock_cost;
            const zoneCost = zone.unlocked ? 200 * Math.max(1, zone.level) : zone.unlock_cost;

            return (
              <button
                key={zoneId}
                disabled={cantAfford}
                onClick={() => {
                  onConfirm({ type: 'construire', payload: { target: zoneId } });
                  onClose();
                }}
                style={{
                  width: '100%', padding: '10px 14px',
                  background: cantAfford ? 'var(--sand-50)' : 'var(--paper)',
                  border: '3px solid var(--line)', borderRadius: 10,
                  boxShadow: cantAfford ? 'none' : '3px 3px 0 0 rgba(26,18,6,.3)',
                  cursor: cantAfford ? 'not-allowed' : 'pointer',
                  textAlign: 'left', display: 'flex', gap: 12, alignItems: 'center',
                  filter: cantAfford ? 'grayscale(.4) opacity(.7)' : 'none',
                }}
              >
                <span style={{
                  width: 40, height: 40, display: 'grid', placeItems: 'center', fontSize: 20,
                  background: zone.unlocked ? 'var(--world-grass)' : 'var(--sand-100)',
                  border: '2px solid var(--line)', borderRadius: 8, flexShrink: 0
                }}>{zone.unlocked ? meta.emoji : '🔒'}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 13, color: 'var(--text)' }}>
                    {meta.name}
                    {zone.unlocked && (
                      <span style={{
                        marginLeft: 6, padding: '1px 6px',
                        background: 'var(--success)', color: '#fff',
                        border: '2px solid var(--line)', borderRadius: 999,
                        fontSize: 10, fontFamily: 'var(--font-tag)'
                      }}>NIV. {zone.level}</span>
                    )}
                  </div>
                  {!zone.unlocked ? (
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: cantAfford ? 'var(--danger)' : 'var(--text-muted)', marginTop: 1 }}>
                      {cantAfford ? `Manque ${zone.unlock_cost - pez_total} Pez` : `Débloquer pour ${zone.unlock_cost} Pez`}
                    </div>
                  ) : (
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>
                      {zone.points} / {zoneCost} pts
                    </div>
                  )}
                </div>
                {!cantAfford && <span style={{ fontSize: 16, color: 'var(--zozz-orange)' }}>→</span>}
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{
          padding: '10px 14px 16px',
          borderTop: '2px solid var(--line-soft)',
        }}>
          <button className="zz-btn" style={{ width: '100%' }} onClick={onClose}>
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}
