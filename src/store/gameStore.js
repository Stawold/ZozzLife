// =====================================================================
//  ZOZZ LIFE — Game Store (localStorage-backed)
// =====================================================================

const STORAGE_KEY = 'zozz_game';

const HABITAT_NAMES = [
  'Tente', 'Cabane', 'Appartement', 'Maison', 'Villa',
  'Hôtel', 'Manoir', 'Château', 'Royaume'
];

// Cost to go from level N to level N+1: HABITAT_COSTS[N-1]
const HABITAT_COSTS = [500, 1000, 1500, 2000, 3000, 4000, 6000, 8000, 10000];

const COSMETICS_POOL = [
  // Shirts (12)
  'shirt_blue','shirt_pink','shirt_grass','shirt_orange','shirt_violet','shirt_red',
  'shirt_yellow','shirt_black','shirt_white','shirt_cyan','shirt_gold','shirt_brick',
  // Pants (12)
  'pants_black','pants_brick','pants_brown','pants_grass','pants_blue','pants_violet',
  'pants_red','pants_yellow','pants_white','pants_cyan','pants_orange','pants_gold',
  // Hats (10)
  'hat_cap_red','hat_cap_blue','hat_cap_gold','hat_cap_black','hat_cap_white',
  'hat_beanie_red','hat_beanie_blue','hat_viking','hat_party','hat_grad',
  // Glasses (8)
  'glasses_dark','glasses_pink','glasses_green','glasses_gold','glasses_red',
  'glasses_blue','glasses_violet','glasses_white',
  // Accessories (8)
  'chain_gold','chain_silver','cane_gold','cane_rainbow',
  'bag_red','bag_blue','crown_gold','crown_silver',
  // Shoes (10)
  'shoes_red','shoes_blue','shoes_gold','shoes_black','shoes_white',
  'shoes_green','shoes_violet','shoes_pink','shoes_cyan','shoes_orange',
];

const COSMETICS_META = {
  // Shirts
  'shirt_blue':      { label: 'T-shirt bleu',         category: 'shirt',     color: '#3FA0DA' },
  'shirt_pink':      { label: 'T-shirt rose',         category: 'shirt',     color: '#E84F8C' },
  'shirt_grass':     { label: 'T-shirt vert',         category: 'shirt',     color: '#5BA630' },
  'shirt_orange':    { label: 'T-shirt orange',       category: 'shirt',     color: '#FF8A00' },
  'shirt_violet':    { label: 'T-shirt violet',       category: 'shirt',     color: '#7E5BD0' },
  'shirt_red':       { label: 'T-shirt rouge',        category: 'shirt',     color: '#C0392B' },
  'shirt_yellow':    { label: 'T-shirt jaune',        category: 'shirt',     color: '#FFC81A' },
  'shirt_black':     { label: 'T-shirt noir',         category: 'shirt',     color: '#1A1206' },
  'shirt_white':     { label: 'T-shirt blanc',        category: 'shirt',     color: '#FFFFFF' },
  'shirt_cyan':      { label: 'T-shirt cyan',         category: 'shirt',     color: '#46C7E8' },
  'shirt_gold':      { label: 'T-shirt or',           category: 'shirt',     color: '#FFC81A' },
  'shirt_brick':     { label: 'T-shirt brique',       category: 'shirt',     color: '#A0392B' },
  // Pants
  'pants_black':     { label: 'Pantalon noir',        category: 'pants',     color: '#1A1206' },
  'pants_brick':     { label: 'Pantalon brique',      category: 'pants',     color: '#A0392B' },
  'pants_brown':     { label: 'Pantalon marron',      category: 'pants',     color: '#8D5A3C' },
  'pants_grass':     { label: 'Pantalon vert',        category: 'pants',     color: '#5BA630' },
  'pants_blue':      { label: 'Pantalon bleu',        category: 'pants',     color: '#3FA0DA' },
  'pants_violet':    { label: 'Pantalon violet',      category: 'pants',     color: '#7E5BD0' },
  'pants_red':       { label: 'Pantalon rouge',       category: 'pants',     color: '#C0392B' },
  'pants_yellow':    { label: 'Pantalon jaune',       category: 'pants',     color: '#FFC81A' },
  'pants_white':     { label: 'Pantalon blanc',       category: 'pants',     color: '#FFFFFF' },
  'pants_cyan':      { label: 'Pantalon cyan',        category: 'pants',     color: '#46C7E8' },
  'pants_orange':    { label: 'Pantalon orange',      category: 'pants',     color: '#FF8A00' },
  'pants_gold':      { label: 'Pantalon or',          category: 'pants',     color: '#FFC81A' },
  // Hats
  'hat_cap_red':     { label: 'Casquette rouge',      category: 'hat',       color: '#C0392B' },
  'hat_cap_blue':    { label: 'Casquette bleue',      category: 'hat',       color: '#3FA0DA' },
  'hat_cap_gold':    { label: 'Casquette or',         category: 'hat',       color: '#FFC81A' },
  'hat_cap_black':   { label: 'Casquette noire',      category: 'hat',       color: '#1A1206' },
  'hat_cap_white':   { label: 'Casquette blanche',    category: 'hat',       color: '#FFFFFF' },
  'hat_beanie_red':  { label: 'Bonnet rouge',         category: 'hat',       color: '#C0392B' },
  'hat_beanie_blue': { label: 'Bonnet bleu',          category: 'hat',       color: '#3FA0DA' },
  'hat_viking':      { label: 'Casque viking',        category: 'hat',       color: '#A89668' },
  'hat_party':       { label: 'Chapeau fête',         category: 'hat',       color: '#E84F8C' },
  'hat_grad':        { label: 'Toque diplômé',        category: 'hat',       color: '#1A1206' },
  // Glasses
  'glasses_dark':    { label: 'Lunettes noires',      category: 'glasses',   color: '#1A1206' },
  'glasses_pink':    { label: 'Lunettes roses',       category: 'glasses',   color: '#E84F8C' },
  'glasses_green':   { label: 'Lunettes vertes',      category: 'glasses',   color: '#5BA630' },
  'glasses_gold':    { label: 'Lunettes dorées',      category: 'glasses',   color: '#FFC81A' },
  'glasses_red':     { label: 'Lunettes rouges',      category: 'glasses',   color: '#C0392B' },
  'glasses_blue':    { label: 'Lunettes bleues',      category: 'glasses',   color: '#3FA0DA' },
  'glasses_violet':  { label: 'Lunettes violettes',   category: 'glasses',   color: '#7E5BD0' },
  'glasses_white':   { label: 'Lunettes blanches',    category: 'glasses',   color: '#FFFFFF' },
  // Accessories
  'chain_gold':      { label: 'Chaîne dorée',         category: 'accessory', color: '#FFC81A' },
  'chain_silver':    { label: 'Chaîne argentée',      category: 'accessory', color: '#C0C0C0' },
  'cane_gold':       { label: 'Canne dorée',          category: 'accessory', color: '#FFC81A' },
  'cane_rainbow':    { label: 'Canne arc-en-ciel',    category: 'accessory', color: '#E84F8C' },
  'bag_red':         { label: 'Sac rouge',            category: 'accessory', color: '#C0392B' },
  'bag_blue':        { label: 'Sac bleu',             category: 'accessory', color: '#3FA0DA' },
  'crown_gold':      { label: 'Couronne or',          category: 'hat',       color: '#FFC81A' },
  'crown_silver':    { label: 'Couronne argent',      category: 'hat',       color: '#C0C0C0' },
  // Shoes
  'shoes_red':       { label: 'Chaussures rouges',    category: 'shoes',     color: '#C0392B' },
  'shoes_blue':      { label: 'Chaussures bleues',    category: 'shoes',     color: '#3FA0DA' },
  'shoes_gold':      { label: 'Chaussures dorées',    category: 'shoes',     color: '#FFC81A' },
  'shoes_black':     { label: 'Chaussures noires',    category: 'shoes',     color: '#1A1206' },
  'shoes_white':     { label: 'Chaussures blanches',  category: 'shoes',     color: '#FFFFFF' },
  'shoes_green':     { label: 'Chaussures vertes',    category: 'shoes',     color: '#5BA630' },
  'shoes_violet':    { label: 'Chaussures violettes', category: 'shoes',     color: '#7E5BD0' },
  'shoes_pink':      { label: 'Chaussures roses',     category: 'shoes',     color: '#E84F8C' },
  'shoes_cyan':      { label: 'Chaussures cyan',      category: 'shoes',     color: '#46C7E8' },
  'shoes_orange':    { label: 'Chaussures orange',    category: 'shoes',     color: '#FF8A00' },
};

// Furniture metadata
const FURNITURE_META = {
  chaise_bois:   { label: 'Chaise en bois',      cost: 50,  emoji: '🪑', zone: 'all' },
  table_ronde:   { label: 'Table ronde',          cost: 80,  emoji: '🍽️', zone: 'all' },
  canape_rouge:  { label: 'Canapé rouge',         cost: 150, emoji: '🛋️', zone: 'all' },
  lit_double:    { label: 'Lit double',           cost: 200, emoji: '🛏️', zone: 'habitat' },
  tv_grande:     { label: 'Grande TV',            cost: 300, emoji: '📺', zone: 'habitat' },
  barbecue:      { label: 'Barbecue',             cost: 120, emoji: '🔥', zone: 'all' },
  transat:       { label: 'Transat',              cost: 80,  emoji: '🏖️', zone: 'piscine' },
  parasol:       { label: 'Parasol',              cost: 60,  emoji: '⛱️', zone: 'piscine' },
  plante_verte:  { label: 'Grande plante',        cost: 40,  emoji: '🪴', zone: 'all' },
  lampadaire:    { label: 'Lampadaire or',        cost: 90,  emoji: '💡', zone: 'all' },
  miroir_or:     { label: 'Miroir doré',          cost: 180, emoji: '🪞', zone: 'all' },
  piano:         { label: 'Piano à queue',        cost: 500, emoji: '🎹', zone: 'all' },
  aquarium:      { label: 'Aquarium géant',       cost: 350, emoji: '🐟', zone: 'all' },
  tapis_persan:  { label: 'Tapis persan',         cost: 220, emoji: '🟥', zone: 'all' },
  jacuzzi_ext:   { label: 'Jacuzzi extérieur',    cost: 600, emoji: '🛁', zone: 'jacuzzi' },
  boulodrome:    { label: 'Terrain pétanque',     cost: 250, emoji: '⚫', zone: 'all' },
  pergola:       { label: 'Pergola',              cost: 300, emoji: '🏗️', zone: 'all' },
  fontaine:      { label: 'Fontaine',             cost: 400, emoji: '⛲', zone: 'all' },
  bar_exterieur: { label: 'Bar extérieur',        cost: 280, emoji: '🍹', zone: 'all' },
  statue_or:     { label: 'Statue dorée',         cost: 800, emoji: '🗽', zone: 'all' },
};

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
    next = new Date(now);
    next.setDate(next.getDate() + 1);
    next.setHours(2, 0, 0, 0);
  }
  return next.getTime();
}

// Get the timestamp of last Monday 02:00
function getLastMondayReset() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon...
  const daysFromMonday = day === 0 ? 6 : day - 1;
  const monday = new Date(now);
  monday.setDate(monday.getDate() - daysFromMonday);
  monday.setHours(2, 0, 0, 0);
  if (monday > now) {
    monday.setDate(monday.getDate() - 7);
  }
  return monday.getTime();
}

function checkBogossitudeReset(state) {
  const crossfit = state.game_state.crossfit;
  if (!crossfit) return state;
  const lastMondayReset = getLastMondayReset();
  if (crossfit.last_reset < lastMondayReset) {
    return {
      ...state,
      game_state: {
        ...state.game_state,
        crossfit: {
          scores: {},
          last_reset: Date.now()
        }
      }
    };
  }
  return state;
}

function defaultState() {
  return {
    player: {
      name: '',
      seed: 0,
      shirt: '#3FA0DA',
      cosmetics_unlocked: [],
      cosmetics_equipped: {
        shirt: null,
        pants: null,
        shoes: null,
        hat: null,
        glasses: null,
        accessory: null,
      }
    },
    game_state: {
      habitat_level: 1,
      habitat_pez: 0,
      pez_total: 0,
      frigo_count: 20,
      energy_base: 0,
      furniture: {},
      zones: {
        potager:  { level: 0, points: 0, unlocked: false, unlock_cost: 200 },
        parking:  { level: 0, points: 0, unlocked: false, unlock_cost: 400 },
        piscine:  { level: 0, points: 0, unlocked: false, unlock_cost: 800 },
        jacuzzi:  { level: 0, points: 0, unlocked: false, unlock_cost: 1200 },
        spa:      { level: 0, points: 0, unlocked: false, unlock_cost: 1800 },
        sport:    { level: 0, points: 0, unlocked: false, unlock_cost: 2500 },
        foret:    { level: 0, points: 0, unlocked: false, unlock_cost: 3500 },
        lac:      { level: 0, points: 0, unlocked: false, unlock_cost: 5000 },
        plage:    { level: 0, points: 0, unlocked: false, unlock_cost: 7000 },
      },
      crossfit: {
        scores: {},
        last_reset: 0
      }
    },
    cycle: {
      actions_used: [],
      cycle_start: Date.now(),
      dance_boost: false,
      pending_dance_boost: false
    },
    log: []
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const def = defaultState();
    const defZones = def.game_state.zones;
    // Merge each zone to preserve unlock_cost defaults
    const mergedZones = { ...defZones };
    if (parsed.game_state?.zones) {
      for (const [k, v] of Object.entries(parsed.game_state.zones)) {
        mergedZones[k] = { ...(defZones[k] || {}), ...v };
      }
    }
    return {
      player: {
        ...def.player,
        ...parsed.player,
        cosmetics_equipped: {
          ...def.player.cosmetics_equipped,
          ...(parsed.player?.cosmetics_equipped || {})
        }
      },
      game_state: {
        ...def.game_state,
        ...parsed.game_state,
        furniture: parsed.game_state?.furniture || {},
        zones: mergedZones,
        crossfit: { ...def.game_state.crossfit, ...(parsed.game_state?.crossfit || {}) }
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
    const pendingBoost = state.cycle.pending_dance_boost;
    return {
      ...state,
      cycle: {
        ...state.cycle,
        actions_used: [],
        cycle_start: now,
        dance_boost: pendingBoost ? true : false,
        pending_dance_boost: false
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

// Internal dispatch function
function dispatch(state, actionType, payload = {}) {
  let s = checkCycleReset(state);
  s = checkBogossitudeReset(s);
  const gs = s.game_state;
  const cycle = s.cycle;
  const godMode = s.player.god_mode === true;

  if (!godMode) {
    const alreadyUsed = cycle.actions_used.includes(actionType);
    const actionsLeft = 3 - cycle.actions_used.length;

    if (alreadyUsed) {
      return addLog(s, `❌ Action déjà utilisée ce cycle : ${actionType}`);
    }
    if (actionsLeft <= 0) {
      return addLog(s, `❌ Plus d'actions ce cycle ! Attends le prochain reset.`);
    }

    if (actionType === 'manger' && gs.frigo_count <= 0) {
      return addLog(s, `❌ Le frigo est vide ! Fais les courses d'abord.`);
    }
    if (actionType === 'cultiver' && !gs.zones.potager.unlocked) {
      return addLog(s, `❌ Le potager n'est pas encore débloqué.`);
    }
    if (actionType === 'recolter' && (gs.zones.potager.level < 1 || gs.zones.potager.points < 100)) {
      return addLog(s, `❌ Le potager doit être niveau 1 et avoir 100 points pour récolter.`);
    }
    if (actionType === 'aller_crossfit' && !gs.zones.sport.unlocked) {
      return addLog(s, `❌ La zone Sport doit être débloquée pour aller au crossfit.`);
    }
  }

  const boost = cycle.dance_boost;
  let newGs = {
    ...gs,
    zones: { ...gs.zones },
    crossfit: { ...(gs.crossfit || {}), scores: { ...(gs.crossfit?.scores || {}) } }
  };
  let logMsg = '';
  let newDanceBoost = false;
  let newPendingDanceBoost = cycle.pending_dance_boost || false;

  switch (actionType) {
    case 'au_taf': {
      const gain = boost ? 20 : 10;
      newGs.pez_total = gs.pez_total + gain;
      newGs.habitat_pez = gs.habitat_pez + gain;
      logMsg = `💼 Au taf ! +${gain} Pez${boost ? ' (×2 boost danse)' : ''}`;
      newDanceBoost = false;
      break;
    }
    case 'faire_courses': {
      const gain = boost ? 20 : 10;
      const added = Math.min(60, gs.frigo_count + gain) - gs.frigo_count;
      newGs.frigo_count = Math.min(60, gs.frigo_count + gain);
      logMsg = `🛒 Courses ! Frigo +${added}`;
      newDanceBoost = false;
      break;
    }
    case 'manger': {
      newGs.frigo_count = Math.max(0, gs.frigo_count - 1);
      logMsg = `🍽️ Manger. Frigo -1 (reste ${newGs.frigo_count})`;
      newDanceBoost = boost;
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
      const cosLabel = unlocked ? (COSMETICS_META[unlocked]?.label || unlocked) : null;
      logMsg = unlocked
        ? `😴 Repos ! Nouveau cosmétique : ${cosLabel}`
        : `😴 Repos. Tous les cosmétiques sont déjà débloqués !`;
      newDanceBoost = boost;
      break;
    }
    case 'construire': {
      const target = payload.target || 'habitat';
      const gain = boost ? 40 : 20;

      if (target === 'habitat') {
        const lvl = gs.habitat_level;
        const cost = HABITAT_COSTS[lvl - 1] || 10000;
        newGs.pez_total = gs.pez_total + gain;
        newGs.habitat_pez = gs.habitat_pez + gain;
        if (newGs.habitat_pez >= cost && lvl < 9) {
          newGs.habitat_level = lvl + 1;
          newGs.habitat_pez = newGs.habitat_pez - cost;
          logMsg = `🔨 Demeure +${gain} pez. 🎉 Niveau up → ${HABITAT_NAMES[newGs.habitat_level - 1]}${boost ? ' (×2 boost)' : ''}`;
        } else {
          logMsg = `🔨 Demeure +${gain} pez (${newGs.habitat_pez}/${cost})${boost ? ' (×2 boost)' : ''}`;
        }
      } else {
        const zoneData = gs.zones[target];
        if (!zoneData) {
          return addLog(s, `❌ Zone inconnue : ${target}`);
        }
        const zone = { ...zoneData };
        if (!zone.unlocked) {
          if (gs.pez_total >= zone.unlock_cost) {
            newGs.pez_total = gs.pez_total - zone.unlock_cost;
            zone.unlocked = true;
            zone.level = 1;
            newGs.zones = { ...gs.zones, [target]: zone };
            logMsg = `🔨 Zone ${target} débloquée ! (-${zone.unlock_cost} Pez)`;
          } else {
            return addLog(s, `❌ Pas assez de Pez pour débloquer ${target} (${gs.pez_total}/${zone.unlock_cost})`);
          }
        } else {
          const zoneCost = 200 * zone.level;
          zone.points = (zone.points || 0) + gain;
          if (zone.points >= zoneCost) {
            zone.level = zone.level + 1;
            zone.points = zone.points - zoneCost;
            logMsg = `🔨 Zone ${target} +${gain} pts. 🎉 Niveau up → Niv. ${zone.level}${boost ? ' (×2 boost)' : ''}`;
          } else {
            logMsg = `🔨 Zone ${target} +${gain} pts (${zone.points}/${zoneCost})${boost ? ' (×2 boost)' : ''}`;
          }
          newGs.zones = { ...gs.zones, [target]: zone };
        }
      }
      newDanceBoost = false;
      break;
    }
    case 'amenager': {
      if (payload && payload.itemId) {
        const item = FURNITURE_META[payload.itemId];
        if (!item) {
          return addLog(s, `❌ Objet inconnu : ${payload.itemId}`);
        }
        if (gs.pez_total < item.cost) {
          return addLog(s, `❌ Pas assez de Pez pour ${item.label} (${gs.pez_total}/${item.cost})`);
        }
        newGs.pez_total = gs.pez_total - item.cost;
        const furniture = { ...(gs.furniture || {}) };
        furniture[payload.itemId] = (furniture[payload.itemId] || 0) + 1;
        newGs.furniture = furniture;
        logMsg = `🛋️ Acheté: ${item.label} pour ${item.cost} Pez`;
      } else {
        logMsg = `🛋️ Aménager : Le magasin de meubles arrive bientôt ! (stub)`;
      }
      newDanceBoost = boost;
      break;
    }
    case 'danser': {
      if (cycle.actions_used.length === 2) {
        newPendingDanceBoost = true;
        newDanceBoost = false;
        logMsg = `💃 Danse ! Le boost ×2 sera actif dès le prochain cycle.`;
      } else {
        newDanceBoost = true;
        logMsg = `💃 Danse ! La prochaine action qui gagne des ressources sera ×2`;
      }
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
      const potagerR = { ...gs.zones.potager, points: 0 };
      newGs.zones = { ...gs.zones, potager: potagerR };
      logMsg = `🌾 Récolter ! +1 énergie de base (${newGs.energy_base}/10). Points potager remis à 0.`;
      newDanceBoost = false;
      break;
    }
    case 'explorer': {
      const msgs = [
        'Tu aperçois un terrain vague... peut-être un futur parking ?',
        'Une piscine serait superbe ici ! Encore quelques efforts...',
        "Les voisins parlent d'un potager communautaire possible...",
        'Un sentier mène vers une forêt mystérieuse au loin...',
        "Tu rêves d'un jacuzzi sur la terrasse..."
      ];
      logMsg = `🧭 Explorer : ${msgs[Math.floor(Math.random() * msgs.length)]}`;
      newDanceBoost = boost;
      break;
    }
    case 'aller_crossfit': {
      const pts = Math.floor(Math.random() * 10) + 1;
      const playerName = s.player.name || 'Joueur';
      newGs.crossfit.scores[playerName] = (newGs.crossfit.scores[playerName] || 0) + pts;
      logMsg = `🏋️ Crossfit ! +${pts} pts bogossitude (${newGs.crossfit.scores[playerName]} total)`;
      newDanceBoost = boost;
      break;
    }
    default:
      return addLog(s, `❌ Action inconnue : ${actionType}`);
  }

  const newActions = godMode
    ? cycle.actions_used
    : [...cycle.actions_used, actionType];

  s = {
    ...s,
    game_state: newGs,
    cycle: {
      ...cycle,
      actions_used: newActions,
      dance_boost: newDanceBoost,
      pending_dance_boost: newPendingDanceBoost
    }
  };

  return addLog(s, logMsg);
}

// ---- React hook ----
import { useState, useEffect, useCallback } from 'react';

export function useGameStore() {
  const [state, setStateRaw] = useState(() => loadState() || defaultState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const dispatchAction = useCallback((actionOrObj) => {
    setStateRaw(prev => {
      let actionType, payload;
      if (typeof actionOrObj === 'string') {
        actionType = actionOrObj;
        payload = {};
      } else {
        actionType = actionOrObj.type;
        payload = actionOrObj.payload || {};
      }
      return dispatch(prev, actionType, payload);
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

  const toggleGodMode = useCallback(() => {
    setStateRaw(prev => ({
      ...prev,
      player: { ...prev.player, god_mode: !prev.player.god_mode }
    }));
  }, []);

  return { state, dispatchAction, updatePlayer, resetGame, toggleGodMode, HABITAT_NAMES };
}

export { HABITAT_NAMES, HABITAT_COSTS, COSMETICS_META, COSMETICS_POOL, FURNITURE_META, defaultState };
