import React from 'react';
import { PromptCard as PromptCardType } from '../types/game';

interface PromptCardProps {
  card: PromptCardType;
  compact?: boolean;
}

export const PromptCardView: React.FC<PromptCardProps> = ({ card, compact = false }) => {
  return (
    <div className="prompt-card-wrap">
      <div key={card.id} className={`prompt-card ${compact ? 'compact' : ''}`}>
        {card.nsfw && <span className="nsfw-stamp">18+ NSFW</span>}
        <p className="prompt-card-text">{card.text}</p>
      </div>
    </div>
  );
};
