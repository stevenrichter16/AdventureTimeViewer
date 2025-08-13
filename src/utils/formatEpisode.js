// utils/formatters.js
// Utility functions for formatting data

/**
 * Format episode code (e.g., S01E18)
 */
export const formatEpisodeCode = (season, episodeNumber) => {
  return `S${season.toString().padStart(2, '0')}E${episodeNumber.toString().padStart(2, '0')}`;
};

/**
 * Format date to readable string
 */
export const formatDate = (dateString) => {
  try {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch {
    return 'Unknown date';
  }
};