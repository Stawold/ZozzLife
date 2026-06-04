// =====================================================================
//  ZOZZ LIFE — Game Store (localStorage-backed)
// =====================================================================

const STORAGE_KEY = 'zozz_game';

const HABITAT_NAMES = [
  'Tente', 'Cabane', 'Appartement', 'Maison', 'Villa',
  'Hôtel', 'Manoir', 'Château', 'Royaume'
];

const COSMETICS_POOL = [
  'shirt_pink', 'shirt_info', 'shirt_grass', 'shirt_orange', 'shirt_violet',
  'pants_black', 'pants_brick', 'pants_brown', 'pants_grass',
  'hat_gold', 'hat_hard', 'hat_party', 'hat_grad',
  'glasses_dark', 'glasses_pink', 'glasses_green'
];

function getNextCycleReset() {
  const now = new Date();
  const resets = [2, 14]; // 02:00 and 14:00
  let next = null;
  for (const h of resets) {
    const candidate = new Date(now);
    candidate.setHours(h, 0, 0, 0);
    if (candidate > now) {
      next = candidate;
      break;
    }
  }
  if (!next) {
    // next is tomorrow at 02:00
    next = new Date(now);
    next.setDate(next.getDate() + 1);
    next.setHours(2, 0, 0, 0);
  }
  return next.getTime();
}

function defaultState() {
  return {
    player: {
      name: '',
      seed: 0,
      shirt: '#3FA0DA',
      cosmetics_unlocked: []
    },
    game_state: {
      habitat_level: 1,
      habitat_pez: 0,
      pez_total: 0,
      frigo_count: 20,
      energy_base: 0,
      zones: {
        potager: { level: 0, points: 0, unlocked: false },
        parking: { level: 0, points: 0, unlocked: false },
        piscine: { level: 0, points: 0, unlocked: false }
      }
    },
    cycle: {
      actions_used: [],
      cycle_start: Date.now(),
      dance_boost: false
    },
    log: []
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    // Merge with defaults to handle missing keys
    const def = defaultState();
    return {
      player: { ...def.player, ...parsed.player },
      game_state: {
        ...def.game_state,
        ...parsed.game_state,
        zones: {
          ...def.game_state.zones,
          ...(parsed.game_state?.zones || {})
        }
      },
      cycle: { ...def.cycle, ...parsed.cycle },
      log: parsed.log || []
    };
  } catch {
    return null;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function checkCycleReset(state) {
  const now = Date.now();
  const cycleStart = state.cycle.cycle_start;
  // 12h = 43200000ms
  if (now - cycleStart >= 43200000) {
    return {
      ...state,
      cycle: {
        ...state.cycle,
        actions_used: [],
        cycle_start: now,
        dance_boost: false
      }
    };
  }
  return state;
}

function addLog(state, message) {
  const entry = { time: Date.now(), message };
  const log = [entry, ...state.log].slice(0, 20);
  return { ...state, log };
}

function dispatch(state, action) {
  // First check cycle reset
  let s = checkCycleReset(state);
  const gs = s.game_state;
  const cycle = s.cycle;
  const godMode = s.player.god_mode === true;

  if (!godMode) {
    const alreadyUsed = cycle.actions_used.includes(action);
    const actionsLeft = 3 - cycle.actions_used.length;

    if (alreadyUsed) {
      return addLog(s, `❌ Action déjà utilisée ce cycle : ${action}`);
    }
    if (actionsLeft <= 0) {
      return addLog(s, `❌ Plus d'actions ce cycle ! Attends le prochain reset.`);
    }

    // Constraints (skipped in god mode)
    if (action === 'manger' && gs.frigo_count <= 0) {
      return addLog(s, `❌ Le frigo est vide ! Fais les courses d'abord.`);
    }
    if (action === 'cultiver' && !gs.zones.potager.unlocked) {
      return addLog(s, `❌ Le potager n'est pas encore débloqué.`);
    }
    if (action === 'recolter' && (gs.zones.potager.level < 1 || gs.zones.potager.points < 100)) {
      return addLog(s, `❌ Le potager doit être niveau 1 et avoir 100 points pour récolter.`);
    }
  }

  const boost = cycle.dance_boost;
  let newGs = { ...gs, zones: { ...gs.zones } };
  let logMsg = '';
  let newDanceBoost = false; // dance boost consumed after one resource action

  switch (action) {
    case 'au_taf': {
      const gain = boost ? 20 : 10;
      newGs.pez_total = gs.pez_total + gain;
      newGs.habitat_pez = gs.habitat_pez + gain;
      logMsg = `💼 Au taf ! +${gain} Pez${boost ? ' (×2 boost danse)' : ''}`;
      newDanceBoost = false; // consumed
      break;
    }
    case 'faire_courses': {
      const gain = boost ? 20 : 10;
      newGs.frigo_count = Math.min(60, gs.frigo_count + gain);
      logMsg = `🛒 Courses ! Frigo +${Math.min(60, gs.frigo_count + gain) - gs.frigo_count}`;
      newDanceBoost = false;
      break;
    }
    case 'manger': {
      newGs.frigo_count = Math.max(0, gs.frigo_count - 1);
      logMsg = `🍽️ Manger. Frigo -1 (reste ${newGs.frigo_count})`;
      newDanceBoost = boost; // manger doesn't consume boost (no resource gain)
      break;
    }
    case 'se_reposer': {
      const available = COSMETICS_POOL.filter(c => !s.player.cosmetics_unlocked.includes(c));
      let unlocked = null;
      if (available.length > 0) {
        unlocked = available[Math.floor(Math.random() * available.length)];
      }
      const newCosmetics = unlocked
        ? [...s.player.cosmetics_unlocked, unlocked]
        : s.player.cosmetics_unlocked;
      s = { ...s, player: { ...s.player, cosmetics_unlocked: newCosmetics } };
      logMsg = unlocked ? `😴 Repos ! Nouveau cosmétique débloqué : ${unlocked}` : `😴 Repos. Tous les cosmétiques sont déjà débloqués !`;
      newDanceBoost = boost; // se_reposer doesn't consume boost
      break;
    }
    case 'construire': {
      const gain = boost ? 40 : 20;
      newGs.habitat_pez = gs.habitat_pez + gain;
      const needed = gs.habitat_level * 100;
      let lvl = gs.habitat_level;
      if (newGs.habitat_pez >= needed && lvl < 9) {
        lvl = lvl + 1;
        newGs.habitat_pez = newGs.habitat_pez - needed;
        logMsg = `🔨 Construction ! +${gain} pez demeure. 🎉 Niveau up → ${HABITAT_NAMES[lvl - 1]}${boost ? ' (×2 boost)' : ''}`;
      } else {
        logMsg = `🔨 Construction ! +${gain} pez demeure (${newGs.habitat_pez}/${needed})${boost ? ' (×2 boost)' : ''}`;
      }
      newGs.habitat_level = lvl;
      newDanceBoost = false;
      break;
    }
    case 'amenager': {
      logMsg = `🛋️ Aménager : Le magasin de meubles arrive bientôt ! (stub)`;
      newDanceBoost = boost; // no resource gain
      break;
    }
    case 'danser': {
      // Sets dance_boost for next resource action
      newDanceBoost = true;
      logMsg = `💃 Danse ! La prochaine action qui gagne des ressources sera ×2`;
      break;
    }
    case 'cultiver': {
      const potager = { ...gs.zones.potager };
      potager.points = (potager.points || 0) + 10;
      if (potager.points >= 100) {
        potager.level = (potager.level || 0) + 1;
        potager.points = potager.points - 100;
        logMsg = `🌱 Cultiver ! Potager niveau up → Niv. ${potager.level}`;
      } else {
        logMsg = `🌱 Cultiver ! +10 points potager (${potager.points}/100)`;
      }
      newGs.zones = { ...gs.zones, potager };
      newDanceBoost = boost;
      break;
    }
    case 'recolter': {
      newGs.energy_base = Math.min(10, gs.energy_base + 1);
      const potager = { ...gs.zones.potager, points: 0 };
      newGs.zones = { ...gs.zones, potager };
      logMsg = `🌾 Récolter ! +1 énergie de base (${newGs.energy_base}/10). Points potager remis à 0.`;
      newDanceBoost = false;
      break;
    }
    case 'explorer': {
      const msgs = [
        'Tu aperçois un terrain vague... peut-être un futur parking ?',
        'Une piscine serait superbe ici ! Encore quelques efforts...',
        'Les voisins parlent d\'un potager communautaire possible...',
        'Un sentier mène vers une forêt mystérieuse au loin...',
        'Tu rêves d\'un jacuzzi sur la terrasse...'
      ];
      logMsg = `🧭 Explorer : ${msgs[Math.floor(Math.random() * msgs.length)]}`;
      newDanceBoost = boost;
      break;
    }
    default:
      return addLog(s, `❌ Action inconnue : ${action}`);
  }

  // Check habitat level up (construire already handles it above, but for au_taf pez accumulation)
  if (action === 'au_taf') {
    const needed = newGs.habitat_level * 100;
    if (newGs.habitat_pez >= needed && newGs.habitat_level < 9) {
      newGs.habitat_level += 1;
      newGs.habitat_pez -= needed;
      logMsg += ` 🎉 Demeure niveau up → ${HABITAT_NAMES[newGs.habitat_level - 1]}`;
    }
  }

  // In god mode don't track used actions (unlimited)
  const newActions = godMode
    ? cycle.actions_used
    : [...cycle.actions_used, action];

  s = {
    ...s,
    game_state: newGs,
    cycle: {
      ...cycle,
      actions_used: newActions,
      dance_boost: newDanceBoost
    }
  };

  return addLog(s, logMsg);
}

// ---- React hook ----
import { useState, useEffect, useCallback } from 'react';

export function useGameStore() {
  const [state, setStateRaw] = useState(() => loadState() || defaultState());

  // Persist on every change
  useEffect(() => {
    saveState(state);
  }, [state]);

  const dispatchAction = useCallback((action) => {
    setStateRaw(prev => {
      const next = dispatch(prev, action);
      return next;
    });
  }, []);

  const updatePlayer = useCallback((updates) => {
    setStateRaw(prev => ({ ...prev, player: { ...prev.player, ...updates } }));
  }, []);

  const resetGame = useCallback(() => {
    const fresh = defaultState();
    localStorage.removeItem(STORAGE_KEY);
    setStateRaw(fresh);
  }, []);

  // God mode: toggle on/off without resetting game state
  const toggleGodMode = useCallback(() => {
    setStateRaw(prev => ({
      ...prev,
      player: { ...prev.player, god_mode: !prev.player.god_mode }
    }));
  }, []);

  return { state, dispatchAction, updatePlayer, resetGame, toggleGodMode, HABITAT_NAMES };
}

export { HABITAT_NAMES, defaultState };
