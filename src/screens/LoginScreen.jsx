// =====================================================================
//  ZOZZ LIFE — LoginScreen
// =====================================================================

import { useState } from 'react';
import logoImg from '../assets/zozz-logo.png';
import sceneImg from '../assets/scene-world.jpg';
import PixAvatar, { SKINS } from '../components/PixAvatar';

export default function LoginScreen({ onLogin }) {
  const [name, setName] = useState('');
  const [seed, setSeed] = useState(0);
  const [error, setError] = useState('');
  const [logoClicks, setLogoClicks] = useState(0);

  // God mode: click logo 3× then submit with name "god" (any case)
  const godMode = logoClicks >= 3 && name.trim().toLowerCase() === 'god';

  function handleLogoClick() {
    setLogoClicks(c => c + 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Entre ton prénom pour continuer !');
      return;
    }
    onLogin({ name: godMode ? '⚡ God' : name.trim(), seed, god_mode: godMode });
  }

  return (
    <div style={{
      minHeight: '100dvh', width: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: 'var(--world-sky)'
    }}>
      {/* background scene */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <img
          src={sceneImg}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(rgba(26,18,6,.10) 0%, rgba(26,18,6,.72) 100%)'
        }} />
      </div>

      {/* card */}
      <div style={{
        position: 'relative', zIndex: 1,
        width: '100%', maxWidth: 360,
        padding: '0 20px 32px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0
      }}>
        {/* logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <img
            src={logoImg}
            alt="Zozz Life"
            onClick={handleLogoClick}
            style={{
              width: 200, filter: 'drop-shadow(3px 4px 0 rgba(26,18,6,.5))',
              cursor: 'default', userSelect: 'none'
            }}
          />
          {/* subtle God mode hint — only visible after 3 clicks */}
          {logoClicks >= 3 && (
            <div style={{
              fontFamily: 'var(--font-tag)', fontSize: 10,
              color: 'rgba(255,220,80,.85)', letterSpacing: '.5px',
              textTransform: 'uppercase', marginTop: 4
            }}>
              ⚡ Entre "god" pour activer le mode test
            </div>
          )}
          <p style={{
            fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 16, color: '#fff',
            margin: '8px 0 0', textShadow: '1px 2px 0 rgba(26,18,6,.6)'
          }}>
            La demeure coopérative
          </p>
        </div>

        {/* form card */}
        <form
          onSubmit={handleSubmit}
          style={{
            width: '100%', background: 'var(--cream)',
            border: '3px solid var(--line)', borderRadius: 14,
            boxShadow: '6px 6px 0 0 rgba(26,18,6,.35)',
            overflow: 'hidden'
          }}
        >
          {/* header bar */}
          <div style={{
            background: 'linear-gradient(var(--zozz-gold-light), var(--zozz-gold))',
            borderBottom: '3px solid var(--line)',
            padding: '10px 16px',
            fontFamily: 'var(--font-display)', fontSize: 15, color: 'var(--zozz-ink)'
          }}>
            CRÉER TON PERSONNAGE
          </div>

          <div style={{ padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* name input */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{
                fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px',
                textTransform: 'uppercase', color: 'var(--text-muted)'
              }}>
                Ton prénom
              </label>
              <input
                className="zz-input"
                type="text"
                value={name}
                onChange={e => { setName(e.target.value); setError(''); }}
                placeholder="ex : Maya"
                maxLength={20}
                autoFocus
              />
              {error && (
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--danger)' }}>
                  {error}
                </span>
              )}
            </div>

            {/* skin picker */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label style={{
                fontFamily: 'var(--font-tag)', fontSize: 11, letterSpacing: '.5px',
                textTransform: 'uppercase', color: 'var(--text-muted)'
              }}>
                Carnation
              </label>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                {SKINS.map((color, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSeed(i)}
                    style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: color,
                      border: seed === i ? '3px solid var(--line)' : '2px solid var(--line-soft)',
                      boxShadow: seed === i ? '0 0 0 3px var(--zozz-gold)' : 'none',
                      cursor: 'pointer',
                      transition: 'box-shadow .1s'
                    }}
                    aria-label={`Carnation ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* avatar preview */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '12px 14px',
              background: 'var(--world-sky)',
              border: '2.5px solid var(--line)', borderRadius: 10,
              boxShadow: 'var(--sh-inset)'
            }}>
              <PixAvatar seed={seed} size={60} ring="var(--zozz-gold)" />
              <div>
                <div style={{
                  fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: 18, color: '#fff',
                  textShadow: '1px 2px 0 rgba(26,18,6,.4)'
                }}>
                  {name || 'Ton perso'}
                </div>
                <div style={{
                  fontFamily: 'var(--font-tag)', fontSize: 10, color: 'rgba(255,255,255,.75)',
                  textTransform: 'uppercase', letterSpacing: '.5px', marginTop: 2
                }}>
                  Nouveau coloc
                </div>
              </div>
            </div>
          </div>

          {/* submit */}
          <div style={{ padding: '0 16px 18px' }}>
            <button
              type="submit"
              className="zz-btn zz-btn--primary zz-btn--lg"
              style={{
                width: '100%',
                ...(godMode ? { background: 'var(--world-violet)', borderColor: 'var(--line)' } : {})
              }}
            >
              {godMode ? '⚡ Entrer en God Mode' : '🏠 Entrer dans la maison'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
