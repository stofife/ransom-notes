import React, { useEffect, useRef, useState } from 'react';
import { Clock, Infinity as InfinityIcon } from 'lucide-react';
import { sfx } from '../utils/sounds';

interface TimerBarProps {
  roundEndsAt: number | null;
  clockOffsetMs: number;
  totalSeconds: number;
}

export const TimerBar: React.FC<TimerBarProps> = ({
  roundEndsAt,
  clockOffsetMs,
  totalSeconds,
}) => {
  const [remainingMs, setRemainingMs] = useState<number>(() => {
    if (!roundEndsAt) return 0;
    return Math.max(0, roundEndsAt - (Date.now() + clockOffsetMs));
  });

  const lastTickSecRef = useRef<number | null>(null);

  useEffect(() => {
    if (!roundEndsAt) {
      setRemainingMs(0);
      lastTickSecRef.current = null;
      return;
    }

    const update = () => {
      const rem = Math.max(0, roundEndsAt - (Date.now() + clockOffsetMs));
      setRemainingMs(rem);
      const sec = Math.ceil(rem / 1000);

      if (sec !== lastTickSecRef.current) {
        if (sec <= 10 && sec > 0) {
          sfx.playTick(sec <= 5);
        } else if (sec === 0 && lastTickSecRef.current !== null && lastTickSecRef.current > 0) {
          sfx.playTimesUp();
        }
        lastTickSecRef.current = sec;
      }
    };

    update();
    const id = setInterval(update, 150);
    return () => clearInterval(id);
  }, [roundEndsAt, clockOffsetMs]);

  if (!roundEndsAt || totalSeconds <= 0) {
    return (
      <div className="timer-pill">
        <InfinityIcon size={17} />
        <span>No Timer</span>
      </div>
    );
  }

  const seconds = Math.ceil(remainingMs / 1000);
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const formatted = `${mins}:${secs.toString().padStart(2, '0')}`;
  const isUrgent = seconds <= 10;
  const isWarning = !isUrgent && seconds <= 25;

  return (
    <div className={`timer-pill ${isUrgent ? 'urgent' : isWarning ? 'warning' : ''}`}>
      <Clock size={16} />
      <span>{formatted}</span>
    </div>
  );
};
