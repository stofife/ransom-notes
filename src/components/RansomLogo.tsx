import React from 'react';

const LINE_1 = [
  { ch: 'R', rot: -2.2 },
  { ch: 'a', rot: 1.5 },
  { ch: 'n', rot: -1.2 },
  { ch: 's', rot: 2.1 },
  { ch: 'o', rot: -1.6 },
  { ch: 'm', rot: 1.1 },
];

const LINE_2 = [
  { ch: 'N', rot: 1.8 },
  { ch: 'o', rot: -2.0 },
  { ch: 't', rot: 1.2 },
  { ch: 'e', rot: -1.5 },
  { ch: 's', rot: 2.3 },
];

const SUB_TILES = [
  { text: 'the', rot: -1.8 },
  { text: 'ridiculous', rot: 1.2 },
  { text: 'word', rot: -1.1 },
  { text: 'magnet', rot: 1.6 },
  { text: 'game', rot: -0.9 },
];

export const RansomLogo: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  if (compact) {
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', userSelect: 'none' }}>
        <span
          style={{
            fontFamily: 'var(--font-typewriter)',
            fontWeight: 700,
            fontSize: '1.15rem',
            color: '#181410',
            background: '#f4ead2',
            padding: '0.16rem 0.45rem 0.08rem',
            borderRadius: '3px',
            border: '1px solid #2b2620',
            transform: 'rotate(-1.2deg)',
          }}
        >
          Ransom
        </span>
        <span
          style={{
            fontFamily: 'var(--font-typewriter)',
            fontWeight: 700,
            fontSize: '1.15rem',
            color: '#181410',
            background: '#ebd8b0',
            padding: '0.16rem 0.45rem 0.08rem',
            borderRadius: '3px',
            border: '1px solid #2b2620',
            transform: 'rotate(1.4deg)',
          }}
        >
          Notes
        </span>
      </div>
    );
  }

  return (
    <div className="rn-logo">
      <div className="rn-logo-row">
        {LINE_1.map((l, i) => (
          <span
            key={`l1-${i}`}
            className="rn-letter"
            style={{ transform: `rotate(${l.rot}deg)` }}
          >
            {l.ch}
          </span>
        ))}
        <span style={{ width: '0.65rem' }} />
        {LINE_2.map((l, i) => (
          <span
            key={`l2-${i}`}
            className="rn-letter"
            style={{ transform: `rotate(${l.rot}deg)` }}
          >
            {l.ch}
          </span>
        ))}
      </div>
      <div className="rn-subtitle-magnets">
        {SUB_TILES.map((t, i) => (
          <span
            key={`sub-${i}`}
            className="rn-sub-tile"
            style={{ transform: `rotate(${t.rot}deg)` }}
          >
            {t.text}
          </span>
        ))}
      </div>
    </div>
  );
};
