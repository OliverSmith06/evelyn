import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [noButtonText, setNoButtonText] = useState('No');
  const [noButtonStyle, setNoButtonStyle] = useState({});
  const [showStars, setShowStars] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [subText, setSubText] = useState<string | undefined>();
  const [stars, setStars] = useState<Array<{ id: number; left: number; delay: number }>>([]);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const noButtonPhrases = [
    'No',
    'Are you sure?',
    'Really?',
    'But I tried...',
    'Pretty please?',
    'Think about it...',
    'Come on!',
    'Please? 🥺',
    'You sure?',
    'Last chance!',
  ];

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Auto-fill with "Evelyn (Baby)" on any character input
    setName('Evelyn (Baby)');
    setSubText('You really thought you needed to enter your nameeee? this is just for you bb 😘')
  };

  const handleNoButtonClick = () => {
    const margin = 16;
    const button = noButtonRef.current;

    // Fallback sizes in case ref isn't ready yet
    const buttonWidth = button?.offsetWidth ?? 120;
    const buttonHeight = button?.offsetHeight ?? 48;

    const maxX = Math.max(
      margin,
      window.innerWidth - buttonWidth - margin
    );
    const maxY = Math.max(
      margin,
      window.innerHeight - buttonHeight - margin
    );

    const randomX = margin + Math.random() * (maxX - margin);
    const randomY = margin + Math.random() * (maxY - margin);

    // Shrink button
    const scale = 0.7 + Math.random() * 0.2; // Random scale between 0.7 and 0.9

    setNoButtonStyle({
      position: 'fixed' as const,
      left: `${randomX}px`,
      top: `${randomY}px`,
      transform: `scale(${scale})`,
      transition: 'all 0.3s ease',
      zIndex: 50,
    });

    // Cycle through phrases
    const currentIndex = noButtonPhrases.indexOf(noButtonText);
    const nextIndex = (currentIndex + 1) % noButtonPhrases.length;
    setNoButtonText(noButtonPhrases[nextIndex]);
  };

  const handleYesButtonClick = () => {
    // Create falling stars
    const starCount = 50;
    const newStars = Array.from({ length: starCount }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setStars(newStars);
    setShowStars(true);

    // Show modal after delay
    setTimeout(() => {
      setShowModal(true);
    }, 2000);
  };

  // Heart SVG as data URL
  const heartSvg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ff69b4'%3E%3Cpath d='M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'/%3E%3C/svg%3E";

  return (
    <div className="app-container">
      <div className="content">
        <img src={heartSvg} alt="Heart" className="heart-image" />
        
        <div className="name-section">
          <p className="name-prompt">Enter your name:</p>
          <input
            type="text"
            value={name}
            onChange={handleNameChange}
            className="name-input"
            placeholder="Type your name..."
          />
          <p className='name-subtext'>{subText}</p>
        </div>

        <div className="invitation-section">
          <p className="invitation-text">Will you be my Valentine?</p>
          <div className="buttons-container">
            <button className="yes-button" onClick={handleYesButtonClick}>
              Yes
            </button>
            <button
              ref={noButtonRef}
              className="no-button"
              onClick={handleNoButtonClick}
              style={noButtonStyle}
            >
              {noButtonText}
            </button>
          </div>
        </div>
      </div>

      {/* Falling Stars Animation */}
      {showStars && (
        <div className="stars-container">
          {stars.map((star) => (
            <>
            <div
              key={star.id}
              className="star"
              style={{
                left: `${star.left}%`,
                animationDelay: `${star.delay}s`,
              }}
            >
              ❤️
            </div>
            <div
            key={star.id+stars.length}
            className="star"
            style={{
              left: `${(star.left + (Math.random()*100)) % 100}%`,
              animationDelay: `${star.delay}s`,
            }}
          >
            😘
          </div>
          <div
          key={star.id+(stars.length*2)}
          className="star"
          style={{
            left: `${(star.left + (Math.random()*100)) % 100}%`,
            animationDelay: `${star.delay}s`,
          }}
        >
          💕
        </div>
        <div
        key={star.id+(stars.length*3)}
        className="star"
        style={{
          left: `${(star.left + (Math.random()*100)) % 100}%`,
          animationDelay: `${star.delay}s`,
        }}
      >
        ✨
      </div>
      </>
          ))}
        </div>
      )}

      {/* Modal with Flight Information */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => {
              setShowModal(false)
              setShowStars(false)
              }}>
              ×
            </button>
            <h2>✈️ Flight Information</h2>
            <div className="flight-info">
              <div className="flight-row">
                <span className="flight-label">Passenger:</span>
                <span className="flight-value">Evelyn (Baby)</span>
              </div>
              <div className="flight-row">
                <span className="flight-label">Destination:</span>
                <span className="flight-value">My Heart ❤️</span>
              </div>
              <div className="flight-row">
                <span className="flight-label">Date:</span>
                <span className="flight-value">Forever</span>
              </div>
              <div className="flight-row">
                <span className="flight-label">Flight Number:</span>
                <span className="flight-value">LOVE-2026</span>
              </div>
              <div className="flight-row">
                <span className="flight-label">Status:</span>
                <span className="flight-value confirmed">Confirmed ✨</span>
              </div>
            </div>
            <p className="flight-message">
              You're all set for the journey of a lifetime! 💕
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
