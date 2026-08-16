import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, Zap, Camera as CameraIcon, Image as ImageIcon, RefreshCw, AlertCircle } from 'lucide-react';
import { ScreenType } from '../types';

interface ScanScreenProps {
  onNavigate: (screen: ScreenType) => void;
  onScanComplete: (success: boolean) => void;
}

export const ScanScreen: React.FC<ScanScreenProps> = ({ onNavigate, onScanComplete }) => {
  const [simulatedFail, setSimulatedFail] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isFlashOn, setIsFlashOn] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Initialize live device camera stream
  const startCamera = async () => {
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API is not supported in this browser.');
      }
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });

      streamRef.current = mediaStream;
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play();
      }
      setCameraActive(true);
    } catch (err: any) {
      console.warn('Camera access issue:', err);
      setCameraError(err.message || 'Unable to access camera.');
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  const handleCapture = () => {
    stopCamera();
    onScanComplete(!simulatedFail);
    onNavigate('recognition');
  };

  const handleGalleryClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleCapture();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#000000', position: 'relative' }}>
      {/* Hidden File Input for Gallery Selection */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      {/* Navigation Header */}
      <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#ffffff', borderBottom: '1px solid #f1f5f9', zIndex: 10 }}>
        <button
          onClick={() => {
            stopCamera();
            onNavigate('home');
          }}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '4px' }}
        >
          <ChevronLeft size={24} color="#0f172a" />
        </button>

        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#334155' }}>
          Place the flash card inside the frame
        </span>

        <button
          onClick={() => setIsFlashOn(!isFlashOn)}
          style={{ background: isFlashOn ? '#fef08a' : 'none', border: 'none', borderRadius: '50%', padding: '6px', cursor: 'pointer' }}
        >
          <Zap size={20} color={isFlashOn ? '#ca8a04' : '#0f172a'} />
        </button>
      </div>

      {/* Main Camera Viewport Area */}
      <div
        style={{
          flex: 1,
          backgroundColor: '#1e293b',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Live Camera Video Feed */}
        <video
          ref={videoRef}
          playsInline
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: cameraActive ? 'block' : 'none',
            filter: isFlashOn ? 'brightness(1.2)' : 'none',
          }}
        />

        {/* Fallback Preview if Camera is Inactive or Denied */}
        {!cameraActive && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#a38268',
              backgroundImage: 'radial-gradient(#7c5c43 1px, transparent 1px)',
              backgroundSize: '16px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            {cameraError ? (
              <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.85)', padding: '16px 20px', borderRadius: '16px', color: '#fff', textAlign: 'center', maxWidth: '280px', marginBottom: '20px' }}>
                <AlertCircle size={28} color="#f87171" style={{ marginBottom: '8px' }} />
                <p style={{ fontSize: '0.85rem', marginBottom: '12px', fontWeight: 500 }}>
                  Camera Permission Required or Unavailable in Preview.
                </p>
                <button
                  onClick={startCamera}
                  style={{
                    backgroundColor: '#22c55e',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <RefreshCw size={14} /> Retry Camera
                </button>
              </div>
            ) : null}

            {/* Default Physical Card Visual Fallback */}
            <div
              style={{
                width: '180px',
                backgroundColor: '#ffffff',
                borderRadius: '12px',
                padding: '12px',
                boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&auto=format&fit=crop&q=80"
                alt="Dog flash card"
                style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '8px' }}
              />
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', letterSpacing: '1px' }}>
                DOG
              </span>
            </div>
          </div>
        )}

        {/* Scanning Reticle Frame Corners Overlay */}
        <div
          style={{
            position: 'absolute',
            width: '240px',
            height: '310px',
            pointerEvents: 'none',
            zIndex: 5,
          }}
        >
          {/* Top-Left Corner */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '32px', height: '32px', borderTop: '4px solid #ffffff', borderLeft: '4px solid #ffffff', borderRadius: '6px 0 0 0', boxShadow: '-2px -2px 6px rgba(0,0,0,0.3)' }}></div>
          {/* Top-Right Corner */}
          <div style={{ position: 'absolute', top: 0, right: 0, width: '32px', height: '32px', borderTop: '4px solid #ffffff', borderRight: '4px solid #ffffff', borderRadius: '0 6px 0 0', boxShadow: '2px -2px 6px rgba(0,0,0,0.3)' }}></div>
          {/* Bottom-Left Corner */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, width: '32px', height: '32px', borderBottom: '4px solid #ffffff', borderLeft: '4px solid #ffffff', borderRadius: '0 0 0 6px', boxShadow: '-2px 2px 6px rgba(0,0,0,0.3)' }}></div>
          {/* Bottom-Right Corner */}
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: '32px', height: '32px', borderBottom: '4px solid #ffffff', borderRight: '4px solid #ffffff', borderRadius: '0 0 6px 0', boxShadow: '2px 2px 6px rgba(0,0,0,0.3)' }}></div>
        </div>

        {/* Simulation Fail Switch */}
        <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(255,255,255,0.9)', padding: '4px 8px', borderRadius: '8px', fontSize: '0.7rem', display: 'flex', gap: '4px', alignItems: 'center', zIndex: 10 }}>
          <span>Simulate Fail?</span>
          <input
            type="checkbox"
            checked={simulatedFail}
            onChange={(e) => setSimulatedFail(e.target.checked)}
          />
        </div>
      </div>

      {/* Bottom Controls Area */}
      <div style={{ height: '100px', backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '0 24px', zIndex: 10 }}>
        {/* Large Green Camera Trigger Button */}
        <button
          onClick={handleCapture}
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: '#22c55e',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(34, 197, 94, 0.4)',
            transition: 'transform 0.15s ease',
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.92)')}
          onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          title="Scan Flash Card"
        >
          <CameraIcon size={28} color="#ffffff" />
        </button>

        {/* Gallery / Image Select Button */}
        <button
          onClick={handleGalleryClick}
          style={{
            position: 'absolute',
            right: '32px',
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: '#f1f5f9',
            border: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
          title="Select from gallery"
        >
          <ImageIcon size={20} color="#475569" />
        </button>
      </div>
    </div>
  );
};
