import React from 'react';
import { formatDate, formatEpisodeCode } from '../utils/formatEpisode';

function EpisodeCard({ episode, onClick }) {
  return (
    <div onClick={onClick} className="episode-card">
      <div className="episode-card-header">
        <p className="episode-code">
          {formatEpisodeCode(episode.season, episode.episodeNumber)}
        </p>
      </div>
      <div className="episode-card-body">
        <h3 className="episode-title">{episode.title}</h3>
      </div>
    </div>
  );
}

export default EpisodeCard;