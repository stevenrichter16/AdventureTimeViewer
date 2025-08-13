// pages/EpisodePage.jsx - Updated with clickable characters
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Users, MapPin, FileText } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import Character from '../components/Character';
import { episodeService } from '../services/episodeService';
import { formatDate, formatEpisodeCode } from '../utils/formatEpisode';

function EpisodePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [episode, setEpisode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showTranscript, setShowTranscript] = useState(false);

  useEffect(() => {
    fetchEpisode();
  }, [id]);

  const fetchEpisode = async () => {
    try {
      setLoading(true);
      const data = await episodeService.getEpisodeById(id);
      setEpisode(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching episode:', err);
    } finally {
      setLoading(false);
    }
  };

  // Navigate to character page
  const handleCharacterClick = (characterName) => {
    // Encode the character name for URL (handles spaces and special characters)
    const encodedName = encodeURIComponent(characterName);
    navigate(`/character/${encodedName}`);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchEpisode} />;
  }

  if (!episode) {
    return <ErrorMessage message="Episode not found" />;
  }

  return (
    <div className="container-small">
      <button onClick={() => navigate('/')} className="back-button">
        <ArrowLeft size={20} />
        Back to Episodes
      </button>

      <div className="detail-card">
        <div className="detail-header">
          <h1 className="detail-title">{episode.title}</h1>
          <span className="episode-badge">
            {formatEpisodeCode(episode.season, episode.episodeNumber)}
          </span>
        </div>

        <div className="metadata-grid">
          <div className="metadata-item">
            <Calendar size={20} />
            <div className="metadata-content">
              <p>Air Date</p>
              <p>{formatDate(episode.airDate)}</p>
            </div>
          </div>

          <div className="metadata-item">
            <Clock size={20} />
            <div className="metadata-content">
              <p>Runtime</p>
              <p>{episode.runtimeMinutes} minutes</p>
            </div>
          </div>

          {episode.focusCharacter && (
            <div className="metadata-item">
              <Users size={20} />
              <div className="metadata-content">
                <p>Focus Character</p>
                <div style={{ marginTop: '4px', cursor: 'pointer' }}>
                  <Character 
                    name={episode.focusCharacter}
                    variant="avatar"
                    size="small"
                    showName={true}
                    onClick={() => handleCharacterClick(episode.focusCharacter)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {episode.synopsis && (
        <div className="detail-card">
          <h2 className="section-title">Synopsis</h2>
          <p className="section-text">{episode.synopsis}</p>
        </div>
      )}

      {episode.plot && (
        <div className="detail-card">
          <h2 className="section-title">Full Plot</h2>
          <div className="section-text">{episode.plot}</div>
        </div>
      )}

      {(episode.majorCharacters?.length > 0 || episode.minorCharacters?.length > 0) && (
        <div className="detail-card">
          <h2 className="section-title">Characters</h2>
          
          {episode.majorCharacters?.length > 0 && (
            <div>
              <h3 style={{ fontSize: '0.875rem', color: '#6B7280', marginBottom: '8px' }}>
                Major Characters
              </h3>
              <div className="tag-container">
                {episode.majorCharacters.map((character, index) => (
                  <Character 
                    key={index}
                    name={character}
                    variant="tag"
                    size="medium"
                    isMinor={false}
                    showName={true}
                    onClick={() => handleCharacterClick(character)}
                    className="clickable-character"
                  />
                ))}
              </div>
            </div>
          )}

          {episode.minorCharacters?.length > 0 && (
            <div style={{ marginTop: '16px' }}>
              <h3 style={{ fontSize: '0.875rem', color: '#6B7280', marginBottom: '8px' }}>
                Minor Characters
              </h3>
              <div className="tag-container">
                {episode.minorCharacters.map((character, index) => (
                  <Character 
                    key={index}
                    name={character}
                    variant="tag"
                    size="medium"
                    isMinor={true}
                    showName={true}
                    onClick={() => handleCharacterClick(character)}
                    className="clickable-character"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {episode.locations?.length > 0 && (
        <div className="detail-card">
          <h2 className="section-title">Locations</h2>
          <div className="tag-container">
            {episode.locations.map((location, index) => (
              <span key={index} className="location-tag">
                <MapPin size={12} />
                {location}
              </span>
            ))}
          </div>
        </div>
      )}

      {episode.transcriptText && (
        <div className="detail-card">
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className="transcript-toggle"
          >
            <FileText size={20} />
            Episode Transcript
            <span>({showTranscript ? 'Hide' : 'Show'})</span>
          </button>
          
          {showTranscript && (
            <div className="transcript-content">
              <pre className="transcript-text">
                {episode.transcriptText}
              </pre>
            </div>
          )}
        </div>
      )}

      <div className="episode-info-footer">
        {episode.productionCode && (
          <p>Production Code: {episode.productionCode}</p>
        )}
        {episode.dialogueLineCount && (
          <p>{episode.dialogueLineCount} dialogue lines</p>
        )}
      </div>
    </div>
  );
}

export default EpisodePage;