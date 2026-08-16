import React from 'react';
import { ChevronLeft, Home, Settings } from 'lucide-react';
import { ScreenType, FlashCardItem } from '../types';
import { ANIMALS_DATA } from '../data/mockData';

interface CardListScreenProps {
  onNavigate: (screen: ScreenType) => void;
  onSelectCard: (card: FlashCardItem) => void;
}

export const CardListScreen: React.FC<CardListScreenProps> = ({
  onNavigate,
  onSelectCard,
}) => {
  return (
    <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#ffffff', position: 'relative' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
        <button
          onClick={() => onNavigate('categories')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '4px' }}
        >
          <ChevronLeft size={24} color="#0f172a" />
        </button>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>
          Animals
        </h2>
      </div>

      {/* 2x3 Grid of Animal Flash Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', flex: 1, overflowY: 'auto', paddingBottom: '70px' }}>
        {ANIMALS_DATA.map((card) => (
          <div
            key={card.id}
            onClick={() => {
              onSelectCard(card);
              onNavigate('detail');
            }}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.97)')}
            onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <div style={{ width: '100%', height: '85px', borderRadius: '12px', overflow: 'hidden', marginBottom: '8px' }}>
              <img
                src={card.image}
                alt={card.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>
              {card.name}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <button className="nav-item" onClick={() => onNavigate('home')}>
          <Home size={22} color="#94a3b8" />
          <span>Home</span>
        </button>
        <button className="nav-item" onClick={() => alert('Settings menu')}>
          <Settings size={22} color="#94a3b8" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};
