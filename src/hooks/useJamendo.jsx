import { useState } from 'react';

const JAMENDO_CLIENT_ID = '4738779d'; // Move this to .env later!

const useJamendo = () => {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchMusic = async (query) => {
    if (!query) return;
    setLoading(true);
    
    const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&limit=12&namesearch=${query}&audioformat=mp32`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      setTracks(data.results || []);
    } catch (error) {
      console.error("Jamendo Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // We return the DATA and the FUNCTION, not JSX
  return { tracks, loading, searchMusic };
};

export default useJamendo;