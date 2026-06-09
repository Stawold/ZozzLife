// =====================================================================
//  ZOZZ LIFE — ActionButton
// =====================================================================

const ACTION_META = {
  au_taf:        { emoji: '💼', label: 'Au taf',       note: '+10 Pez',        accent: '#FFC81A' },
  faire_courses: { emoji: '🛒', label: 'Courses',      note: '+10 frigo',      accent: '#3FA0DA' },
  manger:        { emoji: '🍽️', label: 'Manger',       note: '−1 frigo',       accent: '#C0392B' },
  se_reposer:    { emoji: '😴', label: 'Se reposer',   note: '+ cosmétique',   accent: '#7E5BD0' },
  construire:    { emoji: '🔨', label: 'Construire',   note: '+20 pez demeure',accent: '#FF8A00' },
  amenager:      { emoji: '🛋️', label: 'Aménager',     note: 'mobilier',       accent: '#E84F8C' },
  danser:        { emoji: '💃', label: 'Danser',        note: '×2 prochain',    accent: '#7E5BD0' },
  cultiver:      { emoji: '🌱', label: 'Cultiver',     note: '+10 pts potager',accent: '#5BA630' },
  recolter:      { emoji: '🌾', label: 'Récolter',     note: '+ énergie',      accent: '#3E7C1F' },
  explorer:      { emoji: '🧭', label: 'Explorer',     note: 'découvrir',      accent: '#5BB8E6' },
  aller_crossfit:{ emoji: '🏋️', label: 'Crossfit',     note: '+ bogossitude',  accent: '#FF8A00' },
};

export { ACTION_META };

export default function ActionButton({ id, used = false, locked = false, danceBoost = false, onAction }) {
  const meta = ACTION_META[id];
  if (!meta) return null;

  const isPrimary = id === 'danser' && danceBoost;
  const isDisabled = used || locked;

  // Color states
  let bg = 'linear-gradient(var(--paper), var(--sand-50))';
  let shadow = '0 4px 0 0 var(--line-soft), var(--sh-inset)';
  let iconBg = meta.accent;

  if (used) {
    bg = 'var(--sand-100)';
    shadow = 'none';
    iconBg = '#B8A87E';
  } else if (danceBoost && (id === 'au_taf' || id === 'construire' || id === 'faire_courses')) {
    // Highlight resource actions when dance boost active
    bg = 'linear-gradient(var(--zozz-gold-pale), #FFF1B8)';
    shadow = '0 4px 0 0 var(--zozz-orange-deep), var(--sh-inset)';
  }

  return (
    <button
      disabled={isDisabled}
      onClick={() => !isDisabled && onAction(id)}
      style={{
        position: 'relative',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 4, padding: '10px 6px',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        background: bg,
        border: '3px solid var(--line)', borderRadius: 10,
        boxShadow: shadow,
        filter: isDisabled ? 'grayscale(.7) opacity(.55)' : 'none',
        fontFamily: 'var(--font-ui)',
        minWidth: 70,
        transition: 'transform .04s steps(2), box-shadow .04s steps(2)',
      }}
      onMouseDown={e => {
        if (!isDisabled) {
          e.currentTarget.style.transform = 'translateY(4px)';
          e.currentTarget.style.boxShadow = '0 0 0 0 var(--line-soft), var(--sh-inset)';
        }
      }}
      onMouseUp={e => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = shadow;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = shadow;
      }}
    >
      <span style={{
        width: 40, height: 40, display: 'grid', placeItems: 'center',
        background: used ? 'var(--sand-100)' : iconBg,
        border: '2.5px solid var(--line)', borderRadius: 8,
        boxShadow: used ? 'none' : 'var(--sh-inset)',
        fontSize: 20
      }}>
        {used ? '✓' : meta.emoji}
      </span>
      <span style={{ fontWeight: 700, fontSize: 12, color: used ? 'var(--text-muted)' : 'var(--text)', textAlign: 'center' }}>
        {meta.label}
      </span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', lineHeight: 1, textAlign: 'center' }}>
        {meta.note}
      </span>
      {locked && (
        <span style={{ position: 'absolute', top: 5, right: 5, fontSize: 12 }}>🔒</span>
      )}
      {used && (
        <span style={{ position: 'absolute', top: 5, right: 5, fontSize: 11, color: 'var(--success)' }}>✓</span>
      )}
    </button>
  );
}
