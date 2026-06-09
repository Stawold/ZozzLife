// =====================================================================
//  ZOZZ LIFE — ActionsScreen
// =====================================================================

import { useState } from 'react';
import ActionButton from '../components/ActionButton';
import ConstructionModal from '../components/ConstructionModal';
import ShopModal from '../components/ShopModal';

const ALL_ACTIONS = [
  'au_taf',
  'faire_courses',
  'manger',
  'se_reposer',
  'construire',
  'amenager',
  'danser',
  'cultiver',
  'recolter',
  'explorer',
  'aller_crossfit',
];

export default function ActionsScreen({ state, onDispatch, onBack, onToggleGodMode }) {
  const { game_state: gs, cycle, player } = state;
  const godMode = player.god_mode === true;
  const actionsUsed = cycle.actions_used.length;
  const actionsLeft = godMode ? Infinity : 3 - actionsUsed;
  const danceBoost = cycle.dance_boost;
  const sportUnlocked = gs.zones.sport && gs.zones.sport.unlocked;

  const [modal, setModal] = useState(null); // null | 'construction' | 'shop'

  function isLocked(id) {
    if (godMode) return false;
    if (actionsLeft <= 0 && !cycle.actions_used.includes(id)) return true;
    if (id === 'manger' && gs.frigo_count <= 0) return true;
    if (id === 'cultiver' && !gs.zones.potager.unlocked) return true;
    if (id === 'recolter' && (gs.zones.potager.level < 1 || gs.zones.potager.points < 100)) return true;
    if (id === 'aller_crossfit' && !sportUnlocked) return true;
    return false;
  }

  function handleAction(id) {
    if (id === 'construire') {
      setModal('construction');
      return;
    }
    if (id === 'amenager') {
      setModal('shop');
      return;
    }
    onDispatch(id);
  }

  function handleBuyFurniture(itemId) {
    onDispatch({ type: 'amenager', payload: { itemId } });
    setModal(null);
  }

  const canAct = actionsLeft > 0;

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
        >
          ←
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: 'var(--zozz-ink)' }}>
            {godMode ? '⚡ GOD MODE' : 'ACTIONS DU CYCLE'}
          </div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--zozz-ink)', opacity: .7 }}>
            {godMode ? 'Toutes les actions sont illimitées' : '3 actions différentes par cycle · 12 heures'}
          </div>
        </div>
        {godMode && onToggleGodMode && (
          <button
            onClick={onToggleGodMode}
            style={{
              background: 'var(--world-violet)', color: '#fff',
              border: '2px solid var(--line)', borderRadius: 6,
              padding: '2px 8px', fontSize: 10,
              fontFamily: 'var(--font-tag)', letterSpacing: '.5px',
              cursor: 'pointer', boxShadow: '2px 2px 0 var(--line)'
            }}
          >
            ⚡ GOD
          </button>
        )}
      </div>

      {/* Status bar */}
      <div style={{
        padding: '10px 14px',
        background: 'var(--cream)',
        borderBottom: '2px solid var(--line-soft)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {godMode ? (
            <span style={{
              padding: '4px 14px', borderRadius: 999,
              background: 'var(--world-violet)',
              border: '2.5px solid var(--line)',
              fontFamily: 'var(--font-mono)', fontSize: 18,
              color: '#fff', boxShadow: '2px 2px 0 var(--line)'
            }}>∞</span>
          ) : Array.from({ length: 3 }).map((_, i) => {
            const done = i < actionsUsed;
            return (
              <span key={i} style={{
                width: 32, height: 32, borderRadius: '50%',
                background: done
                  ? 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))'
                  : 'var(--sand-100)',
                border: '2.5px solid var(--line)',
                display: 'grid', placeItems: 'center',
                fontFamily: 'var(--font-mono)', fontSize: 16,
                boxShadow: done ? '0 2px 0 0 var(--zozz-orange-deep), var(--sh-inset)' : 'var(--sh-well)',
                color: done ? 'var(--zozz-ink)' : 'var(--text-faint)'
              }}>
                {done ? '✓' : i + 1}
              </span>
            );
          })}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
          <span style={{
            fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 14,
            color: actionsLeft > 0 ? 'var(--success-ink)' : 'var(--danger)'
          }}>
            {actionsLeft > 0 ? `${actionsLeft} action${actionsLeft !== 1 ? 's' : ''} restante${actionsLeft !== 1 ? 's' : ''}` : 'Cycle terminé !'}
          </span>
          {danceBoost && (
            <span className="zz-badge zz-badge--violet" style={{ fontSize: 9 }}>
              💃 BOOST ×2 PRÊT
            </span>
          )}
        </div>
      </div>

      {/* Actions grid */}
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '14px' }}>
        {!canAct && !godMode && (
          <div style={{
            marginBottom: 14, padding: '12px 14px',
            background: 'var(--sand-50)', border: '2.5px solid var(--line)',
            borderRadius: 10, textAlign: 'center',
            fontFamily: 'var(--font-ui)', fontSize: 15, color: 'var(--text-muted)'
          }}>
            🕐 Tu as utilisé tes 3 actions. Reviens dans le prochain cycle !
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {ALL_ACTIONS.map(id => (
            <ActionButton
              key={id}
              id={id}
              used={cycle.actions_used.includes(id)}
              locked={isLocked(id)}
              danceBoost={danceBoost}
              onAction={handleAction}
            />
          ))}
        </div>

        {/* Rules reminder */}
        <div style={{
          marginTop: 16, padding: '12px 14px',
          background: 'var(--paper)', border: '2px solid var(--line-soft)',
          borderRadius: 10
        }}>
          <div style={{
            fontFamily: 'var(--font-tag)', fontSize: 10, letterSpacing: '.5px',
            textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8
          }}>
            Règles
          </div>
          <ul style={{
            fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--text-muted)',
            paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 4
          }}>
            <li>3 actions par cycle de 12h (02:00 et 14:00)</li>
            <li>Toutes les 3 doivent être <strong>différentes</strong></li>
            <li>💃 Danser active un boost ×2 pour la prochaine action ressource</li>
            <li>🌱 Cultiver nécessite un potager débloqué</li>
            <li>🌾 Récolter : potager niv.1 + 100 points</li>
            <li>🏋️ Crossfit : zone Sport requise</li>
          </ul>
        </div>

        <div style={{ height: 16 }} />
      </div>

      {/* Modals */}
      {modal === 'construction' && (
        <ConstructionModal
          state={state}
          onConfirm={action => onDispatch(action)}
          onClose={() => setModal(null)}
        />
      )}
      {modal === 'shop' && (
        <ShopModal
          state={state}
          onBuy={handleBuyFurniture}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
