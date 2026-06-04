// =====================================================================
//  ZOZZ LIFE — TimerBadge (countdown to next cycle reset)
// =====================================================================

import { useState, useEffect } from 'react';

function getNextReset() {
  const now = new Date();
  const resets = [2, 14];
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
  return next;
}

function formatDuration(ms) {
  if (ms <= 0) return '00:00';
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) {
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

export default function TimerBadge() {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    function tick() {
      const next = getNextReset();
      setRemaining(next - Date.now());
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '4px 9px', background: 'var(--paper)',
      border: '2px solid var(--line)', borderRadius: 999,
      fontFamily: 'var(--font-mono)', fontSize: 16, color: 'var(--zozz-ink)',
      boxShadow: 'var(--sh-inset)'
    }}>
      <span style={{ fontSize: 13 }}>⏱</span>
      {formatDuration(remaining)}
    </span>
  );
}
