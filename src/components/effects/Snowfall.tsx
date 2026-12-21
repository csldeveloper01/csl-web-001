import React from 'react';

interface SnowflakeConfig {
  id: number;
  left: string;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  drift: number;
  tone: 'white' | 'ice';
}

const SNOWFLAKES: SnowflakeConfig[] = [
  { id: 1, left: '3%', size: 4, opacity: 0.55, duration: 14, delay: -2, drift: 18, tone: 'ice' },
  { id: 2, left: '7%', size: 6, opacity: 0.45, duration: 17, delay: -9, drift: -15, tone: 'white' },
  { id: 3, left: '11%', size: 3.5, opacity: 0.65, duration: 12, delay: -5, drift: 12, tone: 'ice' },
  { id: 4, left: '15%', size: 5, opacity: 0.5, duration: 16, delay: -11, drift: -20, tone: 'white' },
  { id: 5, left: '19%', size: 4.5, opacity: 0.6, duration: 13, delay: -3, drift: 14, tone: 'ice' },
  { id: 6, left: '23%', size: 6.5, opacity: 0.4, duration: 19, delay: -14, drift: -12, tone: 'white' },
  { id: 7, left: '27%', size: 4, opacity: 0.55, duration: 15, delay: -7, drift: 22, tone: 'ice' },
  { id: 8, left: '31%', size: 5.5, opacity: 0.48, duration: 18, delay: -1, drift: -18, tone: 'white' },
  { id: 9, left: '35%', size: 3.5, opacity: 0.7, duration: 11.5, delay: -6, drift: 10, tone: 'ice' },
  { id: 10, left: '39%', size: 5, opacity: 0.5, duration: 16.5, delay: -13, drift: -14, tone: 'white' },
  { id: 11, left: '43%', size: 4.5, opacity: 0.6, duration: 13.5, delay: -4, drift: 16, tone: 'ice' },
  { id: 12, left: '47%', size: 6, opacity: 0.42, duration: 18.5, delay: -10, drift: -22, tone: 'white' },
  { id: 13, left: '51%', size: 4, opacity: 0.58, duration: 14.5, delay: -8, drift: 15, tone: 'ice' },
  { id: 14, left: '55%', size: 5.5, opacity: 0.46, duration: 17.5, delay: -15, drift: -16, tone: 'white' },
  { id: 15, left: '59%', size: 3.5, opacity: 0.68, duration: 12.5, delay: -2.5, drift: 12, tone: 'ice' },
  { id: 16, left: '63%', size: 5, opacity: 0.52, duration: 15.5, delay: -12, drift: -19, tone: 'white' },
  { id: 17, left: '67%', size: 6.5, opacity: 0.4, duration: 19.5, delay: -6.5, drift: 20, tone: 'ice' },
  { id: 18, left: '71%', size: 4, opacity: 0.62, duration: 13, delay: -9.5, drift: -13, tone: 'white' },
  { id: 19, left: '75%', size: 5, opacity: 0.5, duration: 16, delay: -3.5, drift: 17, tone: 'ice' },
  { id: 20, left: '79%', size: 4.5, opacity: 0.56, duration: 14, delay: -11.5, drift: -15, tone: 'white' },
  { id: 21, left: '83%', size: 6, opacity: 0.44, duration: 18, delay: -5.5, drift: 14, tone: 'ice' },
  { id: 22, left: '87%', size: 3.5, opacity: 0.66, duration: 12, delay: -14.5, drift: -11, tone: 'white' },
  { id: 23, left: '91%', size: 5.5, opacity: 0.48, duration: 17, delay: -7.5, drift: 19, tone: 'ice' },
  { id: 24, left: '95%', size: 4, opacity: 0.58, duration: 15, delay: -1.5, drift: -17, tone: 'white' },
  { id: 25, left: '98%', size: 4.5, opacity: 0.52, duration: 14.5, delay: -8.5, drift: 11, tone: 'ice' },
];

export function Snowfall() {
  return (
    <div
      className="csl-snowfall fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="csl-snowflake"
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              '--snow-drift': `${flake.drift}px`,
              backgroundColor: flake.tone === 'ice' ? 'rgba(219, 234, 254, 0.92)' : 'rgba(255, 255, 255, 0.95)',
              boxShadow:
                flake.tone === 'ice'
                  ? '0 0 6px rgba(147, 197, 253, 0.45)'
                  : '0 0 5px rgba(20, 85, 184, 0.16)',
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
