// pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EpisodeCard from '../components/EpisodeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { episodeService } from '../services/episodeService';

function HomePage() {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEpisodes();
  }, []);

  const fetchEpisodes = async () => {
    try {
      setLoading(true);
      const data = await episodeService.getAllEpisodes();
      setEpisodes(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching episodes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEpisodeClick = (episodeId) => {
    navigate(`/episode/${episodeId}`);
  };

  // Group episodes by season
  const episodesBySeason = episodes.reduce((acc, episode) => {
    const season = episode.season;
    if (!acc[season]) {
      acc[season] = [];
    }
    acc[season].push(episode);
    return acc;
  }, {});

  // Sort episodes within each season by episode number
  Object.keys(episodesBySeason).forEach(season => {
    episodesBySeason[season].sort((a, b) => a.episodeNumber - b.episodeNumber);
  });

  // Get sorted season numbers
  const sortedSeasons = Object.keys(episodesBySeason).sort((a, b) => parseInt(a) - parseInt(b));

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchEpisodes} />;
  }

  return (
    <div className="container">
      <h1 className="page-title">Adventure Time Episodes</h1>
      
      {sortedSeasons.map(season => (
        <div key={season} className="season-section">
          <h2 className="season-header">
            Season {parseInt(season)}
            <span className="episode-count">
              {episodesBySeason[season].length} episodes
            </span>
          </h2>
          
          <div className="episode-grid">
            {episodesBySeason[season].map((episode) => (
              <EpisodeCard
                key={episode.id}
                episode={episode}
                onClick={() => handleEpisodeClick(episode.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default HomePage;