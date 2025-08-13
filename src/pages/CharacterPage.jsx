// pages/CharacterPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Film } from 'lucide-react';
import Character from '../components/Character';
import EpisodeCard from '../components/EpisodeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { episodeService } from '../services/episodeService';

function CharacterPage() {
  const { name } = useParams();
  const navigate = useNavigate();
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Decode the URL parameter (handles spaces and special characters)
  const characterName = decodeURIComponent(name);

  useEffect(() => {
    fetchCharacterEpisodes();
  }, [characterName]);

  const fetchCharacterEpisodes = async () => {
    try {
      setLoading(true);
      // Fetch all episodes
      const allEpisodes = await episodeService.getAllEpisodes();
      
      // Filter episodes where this character appears
      const characterEpisodes = allEpisodes.filter(episode => {
        const inMajor = episode.majorCharacters?.includes(characterName);
        const inMinor = episode.minorCharacters?.includes(characterName);
        const isFocus = episode.focusCharacter === characterName;
        return inMajor || inMinor || isFocus;
      });
      
      // Sort by season and episode number
      characterEpisodes.sort((a, b) => {
        if (a.season !== b.season) return a.season - b.season;
        return a.episodeNumber - b.episodeNumber;
      });
      
      setEpisodes(characterEpisodes);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching character episodes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEpisodeClick = (episodeId) => {
    navigate(`/episode/${episodeId}`);
  };

  // Get character stats
  const getCharacterStats = () => {
    const stats = {
      totalEpisodes: episodes.length,
      asFocus: episodes.filter(e => e.focusCharacter === characterName).length,
      asMajor: episodes.filter(e => e.majorCharacters?.includes(characterName)).length,
      asMinor: episodes.filter(e => e.minorCharacters?.includes(characterName)).length,
      seasons: [...new Set(episodes.map(e => e.season))].length
    };
    return stats;
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const stats = getCharacterStats();

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} className="back-button">
        <ArrowLeft size={20} />
        Back
      </button>

      {/* Character Header */}
      <div className="character-page-header">
        <Character 
          name={characterName}
          variant="profile"
          episodeCount={stats.totalEpisodes}
        />
      </div>

      {/* Character Stats */}
      <div className="character-stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.totalEpisodes}</div>
          <div className="stat-label">Total Episodes</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.asFocus}</div>
          <div className="stat-label">Focus Episodes</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.asMajor}</div>
          <div className="stat-label">Major Appearances</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.seasons}</div>
          <div className="stat-label">Seasons</div>
        </div>
      </div>

      {/* Episodes Section */}
      <div className="character-episodes-section">
        <h2 className="section-header">
          <Film size={24} />
          Episodes featuring {characterName}
        </h2>

        {episodes.length === 0 ? (
          <div className="empty-state">
            <p>No episodes found for this character.</p>
          </div>
        ) : (
          <div>
            {/* Focus Episodes */}
            {episodes.filter(e => e.focusCharacter === characterName).length > 0 && (
              <div className="episode-category">
                <h3 className="category-title">Focus Episodes</h3>
                <div className="episode-grid">
                  {episodes
                    .filter(e => e.focusCharacter === characterName)
                    .map(episode => (
                      <EpisodeCard
                        key={episode.id}
                        episode={episode}
                        onClick={() => handleEpisodeClick(episode.id)}
                      />
                    ))}
                </div>
              </div>
            )}

            {/* Major Appearances */}
            {episodes.filter(e => e.majorCharacters?.includes(characterName) && e.focusCharacter !== characterName).length > 0 && (
              <div className="episode-category">
                <h3 className="category-title">Major Appearances</h3>
                <div className="episode-grid">
                  {episodes
                    .filter(e => e.majorCharacters?.includes(characterName) && e.focusCharacter !== characterName)
                    .map(episode => (
                      <EpisodeCard
                        key={episode.id}
                        episode={episode}
                        onClick={() => handleEpisodeClick(episode.id)}
                      />
                    ))}
                </div>
              </div>
            )}

            {/* Minor Appearances */}
            {episodes.filter(e => e.minorCharacters?.includes(characterName)).length > 0 && (
              <div className="episode-category">
                <h3 className="category-title">Minor Appearances</h3>
                <div className="episode-grid">
                  {episodes
                    .filter(e => e.minorCharacters?.includes(characterName))
                    .map(episode => (
                      <EpisodeCard
                        key={episode.id}
                        episode={episode}
                        onClick={() => handleEpisodeClick(episode.id)}
                      />
                    ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CharacterPage;