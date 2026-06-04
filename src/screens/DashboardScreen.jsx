// =====================================================================
//  ZOZZ LIFE — DashboardScreen
// =====================================================================

import logoImg from '../assets/zozz-logo.png';
import PixAvatar from '../components/PixAvatar';
import ResourceBar from '../components/ResourceBar';
import TimerBadge from '../components/TimerBadge';
import HabitatCard from '../components/HabitatCard';
import ZoneCard from '../components/ZoneCard';

const HABITAT_NAMES = [
  'Tente', 'Cabane', 'Appartement', 'Maison', 'Villa',
  'Hôtel', 'Manoir', 'Château', 'Royaume'
];

function LogEntry({ entry }) {
  const time = new Date(entry.time).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  return (
    <div style={{
      display: 'flex', gap: 8, alignItems: 'flex-start',
      padding: '6px 0', borderBottom: '1px dotted var(--line-soft)'
    }}>
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-faint)',
        flexShrink: 0, marginTop: 1
      }}>{time}</span>
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 14, color: 'var(--text)', lineHeight: 1.4 }}>
        {entry.message}
      </span>
    </div>
  );
}

export default function DashboardScreen({ state, onNavigate, onDispatch, onToggleGodMode }) {
  const { player, game_state: gs, cycle, log } = state;
  const godMode = player.god_mode === true;
  const actionsUsed = cycle.actions_used.length;
  const actionsLeft = godMode ? Infinity : 3 - actionsUsed;
  const habitatName = HABITAT_NAMES[Math.max(0, gs.habitat_level - 1)];

  return (
    <div style={{
      minHeight: '100dvh', background: '#FBF3DF',
      display: 'flex', flexDirection: 'column',
      fontFamily: 'var(--font-ui)', color: 'var(--text)'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 14px 8px',
        background: 'linear-gradient(var(--cream), #FBF3DF)',
        borderBottom: '3px solid var(--line)',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src={logoImg}
            alt="Zozz Life"
            style={{ height: 30, filter: 'drop-shadow(2px 2px 0 rgba(26,18,6,.25))' }}
          />
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, color: 'var(--text)' }}>
              NOTRE DEMEURE
            </div>
            <div className="zz-small" style={{ fontSize: 11, marginTop: 1 }}>
              {habitatName}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <TimerBadge />
          <PixAvatar seed={player.seed} size={38} shirt={player.shirt} />
        </div>
      </div>

      {/* Player name bar */}
      <div style={{
        padding: '6px 14px',
        background: 'var(--zozz-gold-pale)',
        borderBottom: '2px solid var(--line-soft)',
        display: 'flex', alignItems: 'center', gap: 6
      }}>
        <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 15 }}>
          {player.name}
        </span>
        {cycle.dance_boost && (
          <span className="zz-badge zz-badge--violet" style={{ fontSize: 9 }}>
            💃 BOOST ×2 ACTIF
          </span>
        )}
        {godMode && (
          <button
            onClick={onToggleGodMode}
            title="Désactiver le God Mode"
            style={{
              background: 'var(--world-violet)', color: '#fff',
              border: '2px solid var(--line)', borderRadius: 6,
              padding: '2px 8px', fontSize: 10,
              fontFamily: 'var(--font-tag)', letterSpacing: '.5px',
              cursor: 'pointer', boxShadow: '2px 2px 0 var(--line)'
            }}
          >
            ⚡ GOD MODE
          </button>
        )}
      </div>

      {/* Resources */}
      <ResourceBar pez={gs.pez_total} frigo={gs.frigo_count} energy={gs.energy_base} />

      {/* Scrollable content */}
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* Habitat card */}
        <HabitatCard level={gs.habitat_level} habitatPez={gs.habitat_pez} />

        {/* Actions button */}
        <button
          className="zz-btn zz-btn--primary"
          style={{ width: '100%', fontSize: 15, ...(godMode ? { background: 'var(--world-violet)' } : {}) }}
          onClick={() => onNavigate('actions')}
        >
          {godMode ? '⚡ Actions (illimitées)' : '⚡ Actions du cycle'}
          {!godMode && (
            <span style={{
              marginLeft: 6, padding: '2px 8px',
              background: actionsLeft > 0 ? 'var(--success)' : 'var(--danger)',
              color: '#fff', border: '2px solid var(--line)',
              borderRadius: 999, fontFamily: 'var(--font-mono)', fontSize: 14
            }}>
              {actionsLeft} restante{actionsLeft !== 1 ? 's' : ''}
            </span>
          )}
        </button>

        {/* Cycle timeline preview */}
        {actionsUsed > 0 && (
          <div className="zz-card" style={{ padding: '12px 14px' }}>
            <div style={{
              fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px',
              textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8
            }}>
              Actions ce cycle ({actionsUsed}/3)
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {cycle.actions_used.map((a, i) => (
                <span key={i} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  padding: '4px 10px', background: 'var(--zozz-gold-pale)',
                  border: '2px solid var(--line)', borderRadius: 999,
                  fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 700
                }}>
                  ✓ {a.replace('_', ' ')}
                </span>
              ))}
              {Array.from({ length: 3 - actionsUsed }).map((_, i) => (
                <span key={i} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  padding: '4px 10px', background: 'var(--sand-100)',
                  border: '2px dashed var(--line-soft)', borderRadius: 999,
                  fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-faint)'
                }}>
                  {i + actionsUsed + 1}. à choisir
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Zones */}
        <div>
          <div style={{
            fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px',
            textTransform: 'uppercase', color: 'var(--text-muted)', margin: '0 0 8px 2px'
          }}>
            Zones extérieures
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 9 }}>
            {Object.entries(gs.zones).map(([id, zone]) => (
              <ZoneCard key={id} zoneId={id} zone={zone} />
            ))}
          </div>
        </div>

        {/* Log */}
        {log.length > 0 && (
          <div className="zz-card" style={{ padding: '10px 14px' }}>
            <div style={{
              fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px',
              textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8
            }}>
              Journal récent
            </div>
            <div>
              {log.slice(0, 5).map((entry, i) => (
                <LogEntry key={i} entry={entry} />
              ))}
            </div>
          </div>
        )}

        {/* Bottom spacer */}
        <div style={{ height: 8 }} />
      </div>
    </div>
  );
}
