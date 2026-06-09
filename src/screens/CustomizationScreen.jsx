// =====================================================================
//  ZOZZ LIFE — CustomizationScreen
// =====================================================================

import { useState } from 'react';
import PixAvatar from '../components/PixAvatar';
import { COSMETICS_META, COSMETICS_POOL } from '../store/gameStore';

const CATEGORY_TABS = [
  { id: 'shirt',     label: 'Haut' },
  { id: 'pants',     label: 'Bas' },
  { id: 'shoes',     label: 'Chaussures' },
  { id: 'hat',       label: 'Tête' },
  { id: 'glasses',   label: 'Lunettes' },
  { id: 'accessory', label: 'Accessoires' },
];

export default function CustomizationScreen({ state, onBack, onUpdatePlayer }) {
  const { player } = state;
  const unlocked = player.cosmetics_unlocked || [];
  const equipped = player.cosmetics_equipped || {
    shirt: null, pants: null, shoes: null, hat: null, glasses: null, accessory: null
  };

  const [activeTab, setActiveTab] = useState('shirt');
  const [selected, setSelected] = useState(null);

  // Items for current tab
  const tabItems = COSMETICS_POOL.filter(id => {
    const meta = COSMETICS_META[id];
    return meta && meta.category === activeTab;
  });

  function handleEquip() {
    if (!selected) return;
    const newEquipped = { ...equipped, [activeTab]: selected };
    onUpdatePlayer({ cosmetics_equipped: newEquipped });
    setSelected(null);
  }

  function handleUnequip() {
    const newEquipped = { ...equipped, [activeTab]: null };
    onUpdatePlayer({ cosmetics_equipped: newEquipped });
    setSelected(null);
  }

  const currentEquipped = equipped[activeTab];
  const effectiveSelected = selected !== undefined ? selected : null;

  return (
    <div style={{
      minHeight: '100dvh', background: '#FBF3DF',
      display: 'flex', flexDirection: 'column',
      fontFamily: 'var(--font-ui)', color: 'var(--text)'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px 8px',
        background: 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))',
        borderBottom: '3px solid var(--line)',
        flexShrink: 0
      }}>
        <button
          onClick={onBack}
          style={{
            background: 'none', border: '2px solid var(--line)', borderRadius: 8,
            width: 34, height: 34, cursor: 'pointer', fontSize: 18,
            display: 'grid', placeItems: 'center',
            boxShadow: '0 2px 0 0 var(--zozz-orange-deep)'
          }}
        >←</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: 'var(--zozz-ink)' }}>
            MON LOOK
          </div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--zozz-ink)', opacity: .7 }}>
            {player.name}
          </div>
        </div>
        <span style={{
          fontFamily: 'var(--font-tag)', fontSize: 10, letterSpacing: '.5px',
          color: 'var(--zozz-ink)', opacity: .7
        }}>{unlocked.length} cosmétiques</span>
      </div>

      {/* Avatar preview */}
      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        padding: '20px 0 16px',
        background: 'linear-gradient(#87CEEB, #5BB8E6)',
        borderBottom: '3px solid var(--line)',
        flexShrink: 0
      }}>
        <PixAvatar
          seed={player.seed}
          size={90}
          shirt={player.shirt}
          equipped={equipped}
          ring="#FFC81A"
        />
      </div>

      {/* Category tabs */}
      <div style={{
        display: 'flex', gap: 0, overflowX: 'auto',
        borderBottom: '3px solid var(--line)',
        background: 'var(--cream)',
        flexShrink: 0
      }}>
        {CATEGORY_TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSelected(null); }}
            style={{
              flex: '0 0 auto',
              padding: '8px 12px',
              fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 12,
              background: activeTab === tab.id
                ? 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))'
                : 'var(--cream)',
              border: 'none',
              borderRight: '2px solid var(--line-soft)',
              borderBottom: activeTab === tab.id ? '3px solid var(--zozz-gold)' : '3px solid transparent',
              cursor: 'pointer',
              color: activeTab === tab.id ? 'var(--zozz-ink)' : 'var(--text-muted)',
              whiteSpace: 'nowrap',
            }}
          >
            {tab.label}
            {equipped[tab.id] && (
              <span style={{
                marginLeft: 4, width: 7, height: 7, borderRadius: '50%',
                background: 'var(--success)', border: '1.5px solid var(--line)',
                display: 'inline-block', verticalAlign: 'middle'
              }} />
            )}
          </button>
        ))}
      </div>

      {/* Item grid */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px 0' }}>
        {tabItems.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '32px 16px',
            fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--text-muted)'
          }}>
            Aucun cosmétique dans cette catégorie.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {tabItems.map(id => {
              const meta = COSMETICS_META[id];
              const isUnlocked = unlocked.includes(id);
              const isEquipped = currentEquipped === id;
              const isSelected = selected === id;

              return (
                <button
                  key={id}
                  disabled={!isUnlocked}
                  onClick={() => isUnlocked && setSelected(isSelected ? null : id)}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                    padding: '10px 8px',
                    background: isSelected
                      ? 'var(--zozz-gold-pale)'
                      : isEquipped ? '#E8F5E9' : 'var(--paper)',
                    border: isSelected
                      ? '3px solid var(--zozz-gold)'
                      : isEquipped ? '3px solid var(--success)' : '3px solid var(--line)',
                    borderRadius: 10,
                    boxShadow: isSelected ? '3px 3px 0 0 var(--zozz-orange-deep)' : '2px 2px 0 0 rgba(26,18,6,.15)',
                    cursor: isUnlocked ? 'pointer' : 'not-allowed',
                    filter: isUnlocked ? 'none' : 'grayscale(1) opacity(.5)',
                    position: 'relative',
                  }}
                >
                  {/* Color swatch */}
                  <span style={{
                    width: 38, height: 38, borderRadius: 8,
                    background: meta?.color || '#ccc',
                    border: '2px solid var(--line)',
                    display: 'grid', placeItems: 'center',
                    fontSize: 18
                  }}>
                    {!isUnlocked ? '🔒' : isEquipped ? '✓' : ''}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-ui)', fontSize: 11,
                    color: isUnlocked ? 'var(--text)' : 'var(--text-faint)',
                    textAlign: 'center', lineHeight: 1.2
                  }}>
                    {meta?.label || id}
                  </span>
                  {!isUnlocked && (
                    <span style={{
                      fontFamily: 'var(--font-tag)', fontSize: 9,
                      color: 'var(--text-faint)', textAlign: 'center'
                    }}>
                      Se reposer
                    </span>
                  )}
                  {isSelected && (
                    <span style={{
                      position: 'absolute', top: 4, right: 4,
                      background: 'var(--zozz-gold)', color: 'var(--zozz-ink)',
                      border: '2px solid var(--line)', borderRadius: '50%',
                      width: 18, height: 18, display: 'grid', placeItems: 'center',
                      fontSize: 10
                    }}>✓</span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Hint */}
        <div style={{
          marginTop: 14, padding: '10px 12px',
          background: 'var(--sand-50)', border: '2px solid var(--line-soft)',
          borderRadius: 8, fontSize: 12, color: 'var(--text-muted)',
          fontFamily: 'var(--font-ui)'
        }}>
          🔒 Les items grisés se débloquent via l'action "Se reposer"
        </div>
        <div style={{ height: 100 }} />
      </div>

      {/* Bottom action bar */}
      <div style={{
        position: 'sticky', bottom: 0,
        padding: '10px 14px 16px',
        background: 'var(--cream)',
        borderTop: '3px solid var(--line)',
        display: 'flex', gap: 8,
        flexShrink: 0
      }}>
        {selected ? (
          <button
            className="zz-btn zz-btn--primary"
            style={{ flex: 1 }}
            onClick={handleEquip}
          >
            Équiper — {COSMETICS_META[selected]?.label || selected}
          </button>
        ) : currentEquipped ? (
          <button
            className="zz-btn zz-btn--ghost"
            style={{ flex: 1 }}
            onClick={handleUnequip}
          >
            Retirer — {COSMETICS_META[currentEquipped]?.label || currentEquipped}
          </button>
        ) : (
          <button className="zz-btn" style={{ flex: 1 }} disabled>
            Sélectionne un item
          </button>
        )}
      </div>
    </div>
  );
}
