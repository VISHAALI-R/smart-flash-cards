import React from 'react';
import { ChevronLeft, Users, UserCheck, Zap, Sparkles, Home as HomeIcon, Heart } from 'lucide-react';
import { ScreenType, FlashCardItem } from '../types';

interface DetailScreenProps {
  card: FlashCardItem;
  onNavigate: (screen: ScreenType) => void;
}

export const DetailScreen: React.FC<DetailScreenProps> = ({ card, onNavigate }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#ffffff', position: 'relative' }}>
      {/* Top Header Bar */}
      <div style={{ padding: '12px 16px', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, display: 'flex', alignItems: 'center' }}>
        <button
          onClick={() => onNavigate('card_list')}
          style={{ background: 'rgba(255,255,255,0.85)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <ChevronLeft size={22} color="#0f172a" />
        </button>
      </div>

      {/* Main Dog Image Header */}
      <div style={{ width: '100%', height: '210px', overflow: 'hidden' }}>
        <img
          src={card.image}
          alt={card.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Card Detail Content */}
      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Title */}
        <h2 style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', letterSpacing: '0.5px', marginBottom: '20px' }}>
          {card.name.toUpperCase()}
        </h2>

        {/* Metadata Key-Value List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
          {/* Group */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontSize: '0.9rem', fontWeight: 600 }}>
              <Users size={18} color="#64748b" />
              <span>Group</span>
            </div>
            <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.9rem' }}>{card.group}</span>
          </div>

          {/* Use */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontSize: '0.9rem', fontWeight: 600 }}>
              <UserCheck size={18} color="#64748b" />
              <span>Use</span>
            </div>
            <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.9rem' }}>{card.use}</span>
          </div>

          {/* Action */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontSize: '0.9rem', fontWeight: 600 }}>
              <Zap size={18} color="#64748b" />
              <span>Action</span>
            </div>
            <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.9rem' }}>{card.action}</span>
          </div>

          {/* Properties */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontSize: '0.9rem', fontWeight: 600 }}>
              <Sparkles size={18} color="#64748b" />
              <span>Properties</span>
            </div>
            <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.9rem' }}>{card.properties}</span>
          </div>

          {/* Location */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontSize: '0.9rem', fontWeight: 600 }}>
              <HomeIcon size={18} color="#64748b" />
              <span>Location</span>
            </div>
            <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.9rem' }}>{card.location}</span>
          </div>

          {/* Association */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontSize: '0.9rem', fontWeight: 600 }}>
              <Heart size={18} color="#64748b" />
              <span>Association</span>
            </div>
            <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.9rem' }}>{card.association}</span>
          </div>
        </div>


      </div>
    </div>
  );
};
