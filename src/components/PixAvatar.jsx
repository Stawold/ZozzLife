// =====================================================================
//  ZOZZ LIFE — PixAvatar component (CSS-based pixel avatar)
// =====================================================================

import { COSMETICS_META } from '../store/gameStore';

const SKINS = ['#F2C49B', '#E8B07A', '#C68A5E', '#8D5A3C', '#F7D2B0'];
export { SKINS };

// Resolve shirt color from equipped object or direct prop
function resolveShirtColor(equipped, shirtProp) {
  if (equipped && equipped.shirt) {
    const meta = COSMETICS_META[equipped.shirt];
    if (meta) return meta.color;
  }
  return shirtProp || '#3FA0DA';
}

function resolveHatColor(equipped, hatProp) {
  if (equipped && equipped.hat) {
    const meta = COSMETICS_META[equipped.hat];
    if (meta) return meta.color;
  }
  return hatProp || null;
}

function resolveGlassesColor(equipped, glassesProp) {
  if (equipped && equipped.glasses) {
    const meta = COSMETICS_META[equipped.glasses];
    if (meta) return meta.color;
  }
  return glassesProp ? 'rgba(26,18,6,.85)' : null;
}

export default function PixAvatar({
  seed = 0,
  size = 44,
  hair = '#3A2A18',
  shirt = '#3FA0DA',
  hat = null,
  glasses = false,
  ring = null,
  equipped = null
}) {
  const skin = SKINS[seed % SKINS.length];
  const s = size;

  // If equipped object provided, derive colors from it
  const shirtColor = resolveShirtColor(equipped, shirt);
  const hatColor = resolveHatColor(equipped, hat);
  const glassesColor = resolveGlassesColor(equipped, glasses);

  return (
    <span style={{
      position: 'relative', width: s, height: s, display: 'inline-block',
      filter: 'drop-shadow(2px 2px 0 rgba(26,18,6,.25))',
      flexShrink: 0
    }}>
      {ring && (
        <span style={{
          position: 'absolute', inset: -4, borderRadius: '50%',
          border: `3px solid ${ring}`
        }} />
      )}
      {/* torso */}
      <span style={{
        position: 'absolute', left: '50%', top: '42%', transform: 'translateX(-50%)',
        width: s * 0.72, height: s * 0.52, background: shirtColor,
        border: '2px solid var(--line)',
        borderRadius: `${s * 0.18}px ${s * 0.18}px 4px 4px`
      }} />
      {/* head */}
      <span style={{
        position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%)',
        width: s * 0.54, height: s * 0.54, background: skin,
        border: '2px solid var(--line)', borderRadius: '50%'
      }} />
      {/* hair */}
      {!hatColor && (
        <span style={{
          position: 'absolute', left: '50%', top: -2, transform: 'translateX(-50%)',
          width: s * 0.58, height: s * 0.3, background: hair,
          border: '2px solid var(--line)',
          borderRadius: `${s * 0.3}px ${s * 0.3}px 0 0`
        }} />
      )}
      {/* hat */}
      {hatColor && (
        <span style={{
          position: 'absolute', left: '50%', top: -s * 0.12, transform: 'translateX(-50%)',
          width: s * 0.66, height: s * 0.26, background: hatColor,
          border: '2px solid var(--line)',
          borderRadius: `${s * 0.2}px ${s * 0.2}px 3px 3px`
        }} />
      )}
      {/* glasses */}
      {glassesColor && (
        <span style={{
          position: 'absolute', left: '50%', top: s * 0.2, transform: 'translateX(-50%)',
          width: s * 0.42, height: s * 0.12,
          background: glassesColor, border: '2px solid var(--line)', borderRadius: 3
        }} />
      )}
    </span>
  );
}
