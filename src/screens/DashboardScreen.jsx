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

// Compute next Monday 02:00 for countdown
function getNextMondayReset() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon...
  const daysUntilMonday = day === 1 ? 7 : (8 - day) % 7 || 7;
  const next = new Date(now);
  next.setDate(next.getDate() + daysUntilMonday);
  next.setHours(2, 0, 0, 0);
  return next;
}

function formatCountdown(target) {
  const diff = target - Date.now();
  if (diff <= 0) return 'bientôt';
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  if (h > 48) {
    const d = Math.floor(h / 24);
    return `${d}j ${h % 24}h`;
  }
  return `${h}h ${m}m`;
}

export default function DashboardScreen({ state, onNavigate, onDispatch, onToggleGodMode }) {
  const { player, game_state: gs, cycle, log } = state;
  const godMode = player.god_mode === true;
  const actionsUsed = cycle.actions_used.length;
  const actionsLeft = godMode ? Infinity : 3 - actionsUsed;
  const habitatName = HABITAT_NAMES[Math.max(0, gs.habitat_level - 1)];

  // Crossfit / bogossitude
  const crossfit = gs.crossfit || { scores: {}, last_reset: 0 };
  const scores = crossfit.scores || {};
  const hasScores = Object.keys(scores).length > 0;
  const sortedPlayers = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topPlayer = sortedPlayers[0] || null;
  const nextReset = getNextMondayReset();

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
          <PixAvatar
            seed={player.seed}
            size={38}
            shirt={player.shirt}
            equipped={player.cosmetics_equipped}
          />
        </div>
      </div>

      {/* Player name bar */}
      <div style={{
        padding: '6px 14px',
        background: 'var(--zozz-gold-pale)',
        borderBottom: '2px solid var(--line-soft)',
        display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap'
      }}>
        <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 15 }}>
          {player.name}
        </span>
        {cycle.dance_boost && (
          <span className="zz-badge zz-badge--violet" style={{ fontSize: 9 }}>
            💃 BOOST ×2 ACTIF
          </span>
        )}
        {cycle.pending_dance_boost && !cycle.dance_boost && (
          <span className="zz-badge zz-badge--violet" style={{ fontSize: 9 }}>
            💃 BOOST PRÊT (prochain cycle)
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
        <div style={{ marginLeft: 'auto' }}>
          <button
            className="zz-btn zz-btn--ghost zz-btn--sm"
            style={{ fontSize: 12, padding: '3px 10px' }}
            onClick={() => onNavigate('customize')}
          >
            Mon Look
          </button>
        </div>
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
                  ✓ {a.replace(/_/g, ' ')}
                </span>
              ))}
              {Array.from({ length: Math.max(0, 3 - actionsUsed) }).map((_, i) => (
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

        {/* Bogossitude leaderboard */}
        {hasScores && (
          <div className="zz-card" style={{ padding: '10px 14px' }}>
            <div style={{
              fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px',
              textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <span>🏋️ Bogossitude</span>
              <span style={{ fontSize: 9 }}>Reset dans {formatCountdown(nextReset)}</span>
            </div>
            {topPlayer && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '8px 10px',
                background: 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))',
                border: '2.5px solid var(--line)', borderRadius: 8,
                marginBottom: 6,
                boxShadow: '2px 2px 0 0 var(--zozz-orange-deep)'
              }}>
                <span style={{ fontSize: 18 }}>👑</span>
                <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 14, flex: 1 }}>
                  {topPlayer[0]}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--zozz-ink)' }}>
                  {topPlayer[1]} pts
                </span>
              </div>
            )}
            {sortedPlayers.slice(1).map(([name, pts], i) => (
              <div key={name} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '5px 10px', borderBottom: '1px dotted var(--line-soft)'
              }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-faint)', width: 20 }}>
                  #{i + 2}
                </span>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, flex: 1 }}>{name}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: 'var(--text-muted)' }}>{pts} pts</span>
              </div>
            ))}
          </div>
        )}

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
