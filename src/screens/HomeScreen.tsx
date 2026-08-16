import React from 'react';
import { Camera, LayoutGrid, Home, Settings } from 'lucide-react';
import { ScreenType } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', backgroundColor: '#ffffff' }}>
      {/* Header Greeting */}
      <div style={{ marginTop: '16px', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          Welcome! <span role="img" aria-label="wave">👋</span>
        </h1>
        <p style={{ color: '#64748b', fontSize: '0.95rem', fontWeight: 500 }}>
          Let's learn something new today.
        </p>
      </div>

      {/* Main Action Cards / Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
        {/* Blue Scan Flash Card Button Card */}
        <button
          onClick={() => onNavigate('scan')}
          style={{
            backgroundColor: '#3b82f6',
            color: '#ffffff',
            border: 'none',
            borderRadius: '20px',
            padding: '32px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            cursor: 'pointer',
            boxShadow: '0 10px 15px -3px rgba(59, 130, 246, 0.3)',
            transition: 'transform 0.2s ease, background-color 0.2s ease',
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.98)')}
          onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', padding: '16px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Camera size={42} color="#ffffff" strokeWidth={2.2} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.2px' }}>
            Scan Flash Card
          </span>
        </button>

        {/* Green View Categories Button Card */}
        <button
          onClick={() => onNavigate('categories')}
          style={{
            backgroundColor: '#22c55e',
            color: '#ffffff',
            border: 'none',
            borderRadius: '20px',
            padding: '32px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            cursor: 'pointer',
            boxShadow: '0 10px 15px -3px rgba(34, 197, 94, 0.3)',
            transition: 'transform 0.2s ease, background-color 0.2s ease',
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.98)')}
          onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', padding: '16px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <LayoutGrid size={42} color="#ffffff" strokeWidth={2.2} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.2px' }}>
            View Categories
          </span>
        </button>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <button className="nav-item active" onClick={() => onNavigate('home')}>
          <Home size={22} color="#22c55e" />
          <span style={{ color: '#22c55e' }}>Home</span>
        </button>
        <button className="nav-item" onClick={() => alert('Settings menu')}>
          <Settings size={22} color="#94a3b8" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};
