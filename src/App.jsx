import { useState } from 'react';
import useJamendo from './hooks/useJamendo';

function App() {
  const [query, setQuery] = useState('');
  const { tracks, loading, searchMusic } = useJamendo();

  return (
    <div className="p-8 bg-black min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">The Wet Tea Podcast</h1>
      
      <div className="flex gap-2 mb-8">
        <input 
          type="text" 
          placeholder="Search for an artist..." 
          className="p-2 rounded bg-gray-800 text-white border border-gray-700 w-64"
          onChange={(e) => setQuery(e.target.value)}
        />
        <button 
          onClick={() => searchMusic(query)} 
          className="bg-blue-600 px-6 py-2 rounded hover:bg-blue-500 transition"
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tracks.map(track => (
          <div key={track.id} className="flex items-center gap-4 bg-gray-900 p-4 rounded-xl border border-gray-800">
            <img src={track.image} alt={track.name} className="w-20 h-20 rounded-lg shadow-lg" />
            <div className="flex-1 overflow-hidden">
              <h3 className="font-bold truncate">{track.name}</h3>
              <p className="text-sm text-gray-400 truncate">{track.artist_name}</p>
              <audio src={track.audio} controls className="mt-2 w-full h-8" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;