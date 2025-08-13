// services/episodeService.js
// Service for fetching episode data from the .NET API

const API_BASE_URL = 'http://localhost:5256/api';

export const episodeService = {
  /**
   * Fetch all episodes from the API
   */
  async getAllEpisodes() {
    const response = await fetch(`${API_BASE_URL}/episodes`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch episodes: ${response.status}`);
    }
    
    return response.json();
  },

  /**
   * Fetch a single episode by ID
   */
  async getEpisodeById(id) {
    const response = await fetch(`${API_BASE_URL}/episodes/${id}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch episode: ${response.status}`);
    }
    
    return response.json();
  }
};