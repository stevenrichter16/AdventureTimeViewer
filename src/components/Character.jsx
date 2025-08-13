// components/Character.jsx
import React from 'react';
import { User } from 'lucide-react';

// Import all character images with ?url for Vite
import finnImg from '../assets/finn.png?url';
import jakeImg from '../assets/jake.png?url';
import bmoImg from '../assets/bmo.png?url';
import peppermintButlerImg from '../assets/peppermint_butler.png?url';
import demonCatImg from '../assets/demon_cat.png?url';

// Map character names to their images
const characterImages = {
  'Finn': finnImg,
  'Jake': jakeImg,
  'BMO': bmoImg,
  'Bmo': bmoImg, // Handle different capitalizations
  'Peppermint Butler': peppermintButlerImg,
  'Demon Cat': demonCatImg,
  // Add variations for full names
  'Finn the Human': finnImg,
  'Jake the Dog': jakeImg,
};

// Helper function to get character image
const getCharacterImage = (characterName) => {
  // Direct match
  if (characterImages[characterName]) {
    return characterImages[characterName];
  }
  
  // Try removing "the [descriptor]" suffix
  const simpleName = characterName
    .replace(' the Dog', '')
    .replace(' the Human', '')
    .replace(' the Vampire Queen', '')
    .replace(' the Vampire', '');
    
  if (characterImages[simpleName]) {
    return characterImages[simpleName];
  }
  
  return null;
};

/**
 * Reusable Character Component
 * @param {string} name - Character name
 * @param {string} variant - Display variant: 'tag', 'card', 'avatar', 'profile'
 * @param {string} size - Size: 'small', 'medium', 'large'
 * @param {boolean} showName - Whether to show the character name
 * @param {boolean} isMinor - Whether this is a minor character (affects styling)
 * @param {function} onClick - Click handler
 * @param {number} episodeCount - Number of episodes (for card variant)
 * @param {string} description - Character description (for card/profile variants)
 */
function Character({ 
  name, 
  variant = 'tag',
  size = 'medium',
  showName = true,
  isMinor = false,
  onClick,
  episodeCount,
  description,
  className = ''
}) {
  const imagePath = getCharacterImage(name);
  
  // Size configurations
  const sizeConfig = {
    small: { image: 20, text: '0.75rem', padding: '4px 8px' },
    medium: { image: 24, text: '0.875rem', padding: '4px 12px' },
    large: { image: 32, text: '1rem', padding: '6px 16px' }
  };

  const currentSize = sizeConfig[size];

  // Render as a tag (like in episode detail page)
  if (variant === 'tag') {
    return (
      <span 
        className={`character-tag ${isMinor ? 'character-tag-minor' : ''} ${imagePath ? 'character-with-image' : ''} ${className}`}
        onClick={onClick}
        style={{ cursor: onClick ? 'pointer' : 'default' }}
      >
        {imagePath && (
          <img 
            src={imagePath} 
            alt={name}
            className="character-thumbnail"
            style={{ 
              width: currentSize.image, 
              height: currentSize.image 
            }}
            onError={(e) => {
              console.error(`Failed to load image for ${name}`);
              e.target.style.display = 'none';
            }}
          />
        )}
        {showName && name}
      </span>
    );
  }

  // Render as an avatar (circular image only)
  if (variant === 'avatar') {
    return (
      <div 
        className={`character-avatar ${className}`}
        onClick={onClick}
        style={{ cursor: onClick ? 'pointer' : 'default' }}
      >
        {imagePath ? (
          <img 
            src={imagePath} 
            alt={name}
            className="character-avatar-img"
            style={{ 
              width: size === 'small' ? 32 : size === 'large' ? 64 : 48,
              height: size === 'small' ? 32 : size === 'large' ? 64 : 48
            }}
            onError={(e) => {
              console.error(`Failed to load image for ${name}`);
              e.target.style.display = 'none';
            }}
          />
        ) : (
          <div 
            className="character-avatar-placeholder"
            style={{ 
              width: size === 'small' ? 32 : size === 'large' ? 64 : 48,
              height: size === 'small' ? 32 : size === 'large' ? 64 : 48
            }}
          >
            <User size={size === 'small' ? 16 : size === 'large' ? 32 : 24} />
          </div>
        )}
        {showName && (
          <span className="character-avatar-name" style={{ fontSize: currentSize.text }}>
            {name}
          </span>
        )}
      </div>
    );
  }

  // Render as a card
  if (variant === 'card') {
    return (
      <div 
        className={`character-card ${className}`}
        onClick={onClick}
        style={{ cursor: onClick ? 'pointer' : 'default' }}
      >
        <div className="character-card-image">
          {imagePath ? (
            <img 
              src={imagePath} 
              alt={name}
              onError={(e) => {
                console.error(`Failed to load image for ${name}`);
                e.target.style.display = 'none';
              }}
            />
          ) : (
            <div className="character-card-placeholder">
              <User size={48} />
            </div>
          )}
        </div>
        <div className="character-card-content">
          <h3 className="character-card-name">{name}</h3>
          {description && (
            <p className="character-card-description">{description}</p>
          )}
          {episodeCount !== undefined && (
            <span className="character-card-episodes">
              {episodeCount} episode{episodeCount !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>
    );
  }

  // Render as a profile (larger, detailed view)
  if (variant === 'profile') {
    return (
      <div className={`character-profile ${className}`}>
        <div className="character-profile-image">
          {imagePath ? (
            <img 
              src={imagePath} 
              alt={name}
              onError={(e) => {
                console.error(`Failed to load image for ${name}`);
                e.target.style.display = 'none';
              }}
            />
          ) : (
            <div className="character-profile-placeholder">
              <User size={64} />
            </div>
          )}
        </div>
        <div className="character-profile-info">
          <h2 className="character-profile-name">{name}</h2>
          {description && (
            <p className="character-profile-description">{description}</p>
          )}
          {episodeCount !== undefined && (
            <div className="character-profile-stats">
              <span className="stat-label">Episodes:</span>
              <span className="stat-value">{episodeCount}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default: render as tag
  return (
    <span 
      className={`character-tag ${isMinor ? 'character-tag-minor' : ''} ${imagePath ? 'character-with-image' : ''} ${className}`}
      onClick={onClick}
    >
      {imagePath && (
        <img 
          src={imagePath} 
          alt={name}
          className="character-thumbnail"
          style={{ width: currentSize.image, height: currentSize.image }}
        />
      )}
      {showName && name}
    </span>
  );
}

export default Character;