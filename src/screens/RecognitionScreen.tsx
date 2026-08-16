import React, { useState } from 'react';
import { Check, Frown } from 'lucide-react';
import { ScreenType } from '../types';

interface RecognitionScreenProps {
  onNavigate: (screen: ScreenType) => void;
  isSuccessInitial?: boolean;
}

export const RecognitionScreen: React.FC<RecognitionScreenProps> = ({
  onNavigate,
  isSuccessInitial = true,
}) => {
  const [isSuccess, setIsSuccess] = useState(isSuccessInitial);

  return (
    <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#ffffff', position: 'relative' }}>
      {/* Title */}
      <h2 style={{ textAlign: 'center', fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: '24px' }}>
        Recognizing Flash Card...
      </h2>

      {/* State Toggle Bar for Demo Verification */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
        <button
          onClick={() => setIsSuccess(true)}
          style={{
            padding: '4px 10px',
            fontSize: '0.75rem',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: isSuccess ? '#22c55e' : '#e2e8f0',
            color: isSuccess ? '#fff' : '#475569',
            cursor: 'pointer',
          }}
        >
          Show Recognized (Success)
        </button>
        <button
          onClick={() => setIsSuccess(false)}
          style={{
            padding: '4px 10px',
            fontSize: '0.75rem',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: !isSuccess ? '#ef4444' : '#e2e8f0',
            color: !isSuccess ? '#fff' : '#475569',
            cursor: 'pointer',
          }}
        >
          Show Error State
        </button>
      </div>

      {isSuccess ? (
        /* SUCCESS RECOGNITION STATE */
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, justifyContent: 'space-between' }}>
          {/* Circular Progress Ring */}
          <div style={{ position: 'relative', width: '100px', height: '100px', margin: '8px 0' }}>
            <svg width="100" height="100" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" stroke="#e2e8f0" strokeWidth="8" fill="none" />
              <circle
                cx="50"
                cy="50"
                r="42"
                stroke="#3b82f6"
                strokeWidth="8"
                fill="none"
                strokeDasharray="264"
                strokeDashoffset="66" // 75% progress
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.2rem', color: '#0f172a' }}>
              75%
            </div>
          </div>

          {/* Recognized Card Preview */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', width: '130px', backgroundColor: '#fff' }}>
              <img
                src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&auto=format&fit=crop&q=80"
                alt="Recognized Dog"
                style={{ width: '100%', height: '110px', objectFit: 'cover' }}
              />
              <div style={{ padding: '6px', textAlign: 'center', fontWeight: 800, color: '#0f172a', fontSize: '0.9rem' }}>
                DOG
              </div>

              {/* Green Recognized Pill Badge */}
              <div
                style={{
                  position: 'absolute',
                  top: '8px',
                  right: '-6px',
                  backgroundColor: '#22c55e',
                  color: '#ffffff',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  padding: '3px 8px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px',
                }}
              >
                <Check size={12} strokeWidth={3} />
                <span>Recognized</span>
              </div>
            </div>

            {/* Confidence Label */}
            <div style={{ color: '#64748b', fontSize: '0.8rem', fontWeight: 600 }}>
              Confidence: <span style={{ color: '#0f172a', fontWeight: 700 }}>92%</span>
            </div>
          </div>

          {/* Green View Card Button */}
          <button
            className="btn-green"
            onClick={() => onNavigate('detail')}
            style={{ marginTop: 'auto', marginBottom: '20px', padding: '14px' }}
          >
            View Card
          </button>
        </div>
      ) : (
        /* FAILED RECOGNITION STATE */
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, justifyContent: 'center' }}>
          {/* Dotted Red Error Container Box */}
          <div
            style={{
              width: '100%',
              border: '2px dashed #fca5a5',
              backgroundColor: '#fef2f2',
              borderRadius: '20px',
              padding: '32px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '28px',
            }}
          >
            <Frown size={48} color="#ef4444" strokeWidth={1.5} />
            <span style={{ color: '#ef4444', fontWeight: 700, fontSize: '1rem' }}>
              Card Not Recognized
            </span>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
            <button className="btn-blue" onClick={() => onNavigate('scan')} style={{ flex: 1 }}>
              Try Again
            </button>
            <button className="btn-outline" onClick={() => onNavigate('categories')} style={{ flex: 1 }}>
              Choose Manually
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
