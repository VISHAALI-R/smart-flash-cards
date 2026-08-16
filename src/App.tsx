import React, { useState } from 'react';
import { ScreenType, FlashCardItem } from './types';
import { ANIMALS_DATA } from './data/mockData';
import { LoginScreen } from './screens/LoginScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ScanScreen } from './screens/ScanScreen';
import { RecognitionScreen } from './screens/RecognitionScreen';
import { CategoriesScreen } from './screens/CategoriesScreen';
import { CardListScreen } from './screens/CardListScreen';
import { DetailScreen } from './screens/DetailScreen';

export const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('login');
  const [selectedCard, setSelectedCard] = useState<FlashCardItem>(ANIMALS_DATA[0]);
  const [scanSuccess, setScanSuccess] = useState<boolean>(true);

  const getScreenInfo = () => {
    switch (currentScreen) {
      case 'login':
        return { num: '1', title: 'LOGIN SCREEN (USER)' };
      case 'home':
        return { num: '2', title: 'HOME / DASHBOARD' };
      case 'scan':
        return { num: '3', title: 'SCAN FLASH CARD' };
      case 'recognition':
        return { num: '4', title: 'CARD RECOGNITION' };
      case 'categories':
        return { num: '5', title: 'CATEGORIES' };
      case 'card_list':
        return { num: '6', title: 'CARD LIST (ANIMALS)' };
      case 'detail':
        return { num: '7', title: 'FLASH CARD DETAIL' };
      default:
        return { num: '1', title: 'LOGIN SCREEN (USER)' };
    }
  };

  const screenInfo = getScreenInfo();

  return (
    <div className="app-container">
      {/* Top Flow Header Bar with Screen Indicator */}
      <div className="top-bar-flow">
        <span className="student-tag">STUDENT FLOW</span>
        <span className="screen-tag">
          <span className="screen-badge">{screenInfo.num}</span>
          {screenInfo.title}
        </span>
      </div>

      {/* Screen Selection Pills for Direct Navigation & Testing */}
      <div
        style={{
          display: 'flex',
          gap: '6px',
          overflowX: 'auto',
          maxWidth: '420px',
          width: '100%',
          marginBottom: '14px',
          paddingBottom: '4px',
        }}
      >
        {[
          { id: 'login', label: '1. Login' },
          { id: 'home', label: '2. Home' },
          { id: 'scan', label: '3. Scan' },
          { id: 'recognition', label: '4. Recognition' },
          { id: 'categories', label: '5. Categories' },
          { id: 'card_list', label: '6. Card List' },
          { id: 'detail', label: '7. Detail' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentScreen(item.id as ScreenType)}
            style={{
              padding: '4px 10px',
              fontSize: '0.7rem',
              fontWeight: 600,
              borderRadius: '12px',
              border: 'none',
              whiteSpace: 'nowrap',
              backgroundColor: currentScreen === item.id ? '#22c55e' : '#ffffff',
              color: currentScreen === item.id ? '#ffffff' : '#64748b',
              cursor: 'pointer',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Phone Device Viewport */}
      <div className="phone-frame">
        <div className="screen-content">
          {currentScreen === 'login' && (
            <LoginScreen onLoginSuccess={() => setCurrentScreen('home')} />
          )}

          {currentScreen === 'home' && (
            <HomeScreen onNavigate={(screen) => setCurrentScreen(screen)} />
          )}

          {currentScreen === 'scan' && (
            <ScanScreen
              onNavigate={(screen) => setCurrentScreen(screen)}
              onScanComplete={(success) => setScanSuccess(success)}
            />
          )}

          {currentScreen === 'recognition' && (
            <RecognitionScreen
              onNavigate={(screen) => setCurrentScreen(screen)}
              isSuccessInitial={scanSuccess}
            />
          )}

          {currentScreen === 'categories' && (
            <CategoriesScreen
              onNavigate={(screen) => setCurrentScreen(screen)}
              onSelectCategory={(_catId) => {}}
            />
          )}

          {currentScreen === 'card_list' && (
            <CardListScreen
              onNavigate={(screen) => setCurrentScreen(screen)}
              onSelectCard={(card) => setSelectedCard(card)}
            />
          )}

          {currentScreen === 'detail' && (
            <DetailScreen
              card={selectedCard}
              onNavigate={(screen) => setCurrentScreen(screen)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
