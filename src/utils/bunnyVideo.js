/**
 * Generate Bunny.net video embed URL
 * @param {string} videoId - The Bunny.net video ID (e.g., "9296d17c-1c66-4f3f-9ad8-2c86540209b7")
 * @param {string} libraryId - Bunny.net video library ID (optional, from env)
 * @returns {string} - Bunny.net iframe embed URL
 */
export const getBunnyVideoUrl = (videoId, libraryId = null) => {
  if (!videoId) return null;

  // Get library ID from environment variable or use provided one
  const bunnyLibraryId = libraryId || import.meta.env.VITE_BUNNY_LIBRARY_ID;

  if (!bunnyLibraryId) {
    console.warn(
      "Bunny.net Library ID not configured. Please set VITE_BUNNY_LIBRARY_ID in .env"
    );
    return null;
  }

  // Bunny.net iframe embed URL format
  return `https://iframe.mediadelivery.net/embed/${bunnyLibraryId}/${videoId}?autoplay=false&loop=false&muted=false&preload=true&responsive=true`;
};

/**
 * Generate Bunny.net HLS streaming URL (alternative method)
 * @param {string} videoId - The Bunny.net video ID
 * @param {string} libraryId - Bunny.net video library ID
 * @returns {string} - Bunny.net HLS URL
 */
export const getBunnyHlsUrl = (videoId, libraryId = null) => {
  if (!videoId) return null;

  const bunnyLibraryId = libraryId || import.meta.env.VITE_BUNNY_LIBRARY_ID;

  if (!bunnyLibraryId) {
    return null;
  }

  // Bunny.net HLS URL format
  return `https://vz-${bunnyLibraryId}.b-cdn.net/${videoId}/play_720p.mp4`;
};
