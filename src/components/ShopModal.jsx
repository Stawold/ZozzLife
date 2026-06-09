// =====================================================================
//  ZOZZ LIFE — ShopModal (Furniture shop)
// =====================================================================

import { FURNITURE_META } from '../store/gameStore';

const FURNITURE = Object.entries(FURNITURE_META).map(([id, meta]) => ({ id, ...meta }));

export default function ShopModal({ state, onBuy, onClose }) {
  const { game_state: gs } = state;
  const pez = gs.pez_total;
  const furniture = gs.furniture || {};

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
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--zozz-ink)' }}>
            🛋️ MAGASIN DE MEUBLES
          </div>
          <button onClick={onClose} style={{
            background: 'none', border: '2px solid var(--line)', borderRadius: 7,
            width: 32, height: 32, cursor: 'pointer', fontSize: 16,
            display: 'grid', placeItems: 'center',
            boxShadow: '0 2px 0 0 var(--zozz-orange-deep)'
          }}>✕</button>
        </div>

        {/* Resources */}
        <div style={{
          padding: '8px 14px',
          background: 'var(--zozz-gold-pale)',
          borderBottom: '2px solid var(--line-soft)',
          display: 'flex', alignItems: 'center', gap: 8
        }}>
          <span style={{ fontFamily: 'var(--font-tag)', fontSize: 10, letterSpacing: '.5px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Pez disponibles
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700,
            color: 'var(--zozz-ink)'
          }}>
            {pez} Pez
          </span>
        </div>

        {/* Item grid */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {FURNITURE.map(item => {
              const canAfford = pez >= item.cost;
              const owned = furniture[item.id] || 0;

              return (
                <div
                  key={item.id}
                  style={{
                    background: canAfford ? 'var(--paper)' : 'var(--sand-50)',
                    border: '3px solid var(--line)', borderRadius: 10,
                    boxShadow: canAfford ? '3px 3px 0 0 rgba(26,18,6,.2)' : 'none',
                    padding: '10px 10px 8px',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                    position: 'relative',
                    filter: canAfford ? 'none' : 'grayscale(.4) opacity(.7)',
                  }}
                >
                  {/* Owned badge */}
                  {owned > 0 && (
                    <span style={{
                      position: 'absolute', top: 5, right: 5,
                      background: 'var(--success)', color: '#fff',
                      border: '2px solid var(--line)', borderRadius: 999,
                      fontFamily: 'var(--font-mono)', fontSize: 13,
                      padding: '1px 6px', lineHeight: 1.2
                    }}>×{owned}</span>
                  )}
                  <span style={{ fontSize: 28 }}>{item.emoji}</span>
                  <span style={{
                    fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 12,
                    color: 'var(--text)', textAlign: 'center', lineHeight: 1.2
                  }}>{item.label}</span>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: 14,
                    color: canAfford ? 'var(--zozz-ink)' : 'var(--danger)',
                  }}>{item.cost} Pez</span>
                  <button
                    disabled={!canAfford}
                    onClick={() => onBuy(item.id)}
                    className="zz-btn zz-btn--primary zz-btn--sm"
                    style={{
                      width: '100%', fontSize: 12,
                      ...(canAfford ? {} : { filter: 'grayscale(.6) opacity(.6)' })
                    }}
                  >
                    Acheter
                  </button>
                </div>
              );
            })}
          </div>
          <div style={{ height: 8 }} />
        </div>

        {/* Footer */}
        <div style={{
          padding: '10px 14px 16px',
          borderTop: '2px solid var(--line-soft)',
        }}>
          <button className="zz-btn" style={{ width: '100%' }} onClick={onClose}>
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
