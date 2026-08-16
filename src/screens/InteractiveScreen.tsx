import React, { useState } from 'react';
import { Home, Volume2, ChevronLeft } from 'lucide-react';
import { ScreenType, FlashCardItem } from '../types';

interface InteractiveScreenProps {
  card: FlashCardItem;
  onNavigate: (screen: ScreenType) => void;
}

export const InteractiveScreen: React.FC<InteractiveScreenProps> = ({ card, onNavigate }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handlePlayAudio = () => {
    setIsPlayingAudio(true);
    if ('speechSynthesis' in window) {
      const speech = new SpeechSynthesisUtterance(`${card.name} is a mammal. It is warm-blooded and has fur.`);
      speech.onend = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(speech);
    } else {
      setTimeout(() => setIsPlayingAudio(false), 2000);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#ffffff', overflowY: 'auto' }}>
      {/* Top Header Bar */}
      <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', backgroundColor: '#ffffff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => onNavigate('detail')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '4px' }}
            title="Back to Detail"
          >
            <ChevronLeft size={22} color="#0f172a" />
          </button>
          <button
            onClick={() => onNavigate('home')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '4px' }}
            title="Go to Home"
          >
            <Home size={20} color="#0f172a" />
          </button>
        </div>

        <button
          onClick={handlePlayAudio}
          style={{
            background: isPlayingAudio ? '#22c55e' : '#f1f5f9',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
          }}
          title="Play Audio Explanation"
        >
          <Volume2 size={20} color={isPlayingAudio ? '#ffffff' : '#0f172a'} />
        </button>
      </div>

      {/* Main Animals Banner Visual (Dog, Cat, Cow, Horse group as in reference image) */}
      <div style={{ width: '100%', height: '175px', backgroundColor: '#f8fafc', overflow: 'hidden', position: 'relative', borderBottom: '1px solid #e2e8f0' }}>
        <img
          src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&auto=format&fit=crop&q=80"
          alt="Domestic Animals Group Banner (Dog, Cat, Cow, Horse)"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
        />
      </div>

      {/* Main Explanation Subtitle Box */}
      <div style={{ padding: '14px 20px', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'center' }}>
        <p style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', margin: 0, lineHeight: 1.4 }}>
          Dog is a mammal. It is warm-blooded and has fur.
        </p>
      </div>

      {/* Concept Cards Container */}
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px', flex: 1, backgroundColor: '#ffffff' }}>
        {/* Top Row: Group Card & Use Card */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {/* Group Card */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '12px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.03)' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '2px' }}>Group</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', display: 'block', marginBottom: '8px' }}>{card.group}</span>
            <div style={{ width: '100%', height: '65px', borderRadius: '10px', overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=300&auto=format&fit=crop&q=80"
                alt="Mammals Group Animals"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Use Card */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '12px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.03)' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '2px' }}>Use</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', display: 'block', marginBottom: '8px' }}>{card.use}</span>
            <div style={{ width: '100%', height: '65px', borderRadius: '10px', overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=300&auto=format&fit=crop&q=80"
                alt="Boy with Pet Dog Companion"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Row: 3 Concept Cards (Properties, Location, Association) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
          {/* Properties Card */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '10px 8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.03)' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '2px' }}>Properties</span>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#0f172a', display: 'block', marginBottom: '6px' }}>{card.properties}</span>
            <div style={{ width: '100%', height: '55px', borderRadius: '8px', overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=200&auto=format&fit=crop&q=80"
                alt="Properties Furry Four Legs"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Location Card */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '10px 8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.03)' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '2px' }}>Location</span>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#0f172a', display: 'block', marginBottom: '6px' }}>{card.location}</span>
            <div style={{ width: '100%', height: '55px', borderRadius: '8px', overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=200&auto=format&fit=crop&q=80"
                alt="House and Yard Location"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Association Card */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '10px 8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.03)' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '2px' }}>Association</span>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#0f172a', display: 'block', marginBottom: '6px' }}>{card.association}</span>
            <div style={{ width: '100%', height: '55px', borderRadius: '8px', overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1534361960057-19889db9621e?w=200&auto=format&fit=crop&q=80"
                alt="Boy Hugging Dog Loyal Friendly"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar matching reference image Screen 8 */}
      <div style={{ padding: '12px 16px', display: 'flex', gap: '8px', borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff' }}>
        <button className="btn-outline" style={{ flex: 1, padding: '10px', fontSize: '0.85rem', fontWeight: 600 }} onClick={() => alert('Edit Card')}>
          Edit Card
        </button>
        <button className="btn-outline" style={{ flex: 1, padding: '10px', fontSize: '0.85rem', fontWeight: 600 }} onClick={() => alert('Save Draft')}>
          Save Draft
        </button>
        <button className="btn-green" style={{ flex: 1, padding: '10px', fontSize: '0.85rem', fontWeight: 700 }} onClick={() => alert('Publish')}>
          Publish
        </button>
      </div>
    </div>
  );
};
