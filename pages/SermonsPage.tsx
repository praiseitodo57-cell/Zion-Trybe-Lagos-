import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sermon } from '../types';

const SermonCard: React.FC<{ sermon: Sermon }> = ({ sermon }) => (
  <a 
    href={`https://www.youtube.com/watch?v=${sermon.youtubeVideoId}`} 
    target="_blank" 
    rel="noopener noreferrer"
    className="group block bg-white rounded-lg shadow-xl overflow-hidden transform hover:-translate-y-2 transition-transform duration-300"
    aria-label={`Watch sermon: ${sermon.title}`}
  >
    <div className="relative">
      <img src={sermon.thumbnailUrl} alt={sermon.title} className="w-full h-48 object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
    <div className="p-4">
      <h3 className="text-lg font-bold text-zion-dark group-hover:text-zion-maroon transition-colors duration-300 truncate" title={sermon.title}>{sermon.title}</h3>
      <p className="text-gray-600 text-sm">{sermon.speaker}</p>
    </div>
  </a>
);

const SermonsPage: React.FC = () => {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<React.ReactNode | null>(null);
  
  const YOUTUBE_CHANNEL_ID = 'UCz22c-aB5Gg_YwT-n2S1Y_A';

  const fetchSermons = async (key: string) => {
    if (!key) {
      setError("API Key is required to fetch sermons.");
      return;
    }
    setLoading(true);
    setError(null);

    const API_URL = `https://www.googleapis.com/youtube/v3/search?key=${key}&channelId=${YOUTUBE_CHANNEL_ID}&part=snippet,id&order=date&maxResults=12&type=video`;

    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (data.error) {
        throw new Error(data.error.message);
      }
      
      if (!data.items || data.items.length === 0) {
        setError("Successfully connected, but no recent videos were found on the channel. Please check if videos have been uploaded.");
        setSermons([]);
        return;
      }

      const fetchedSermons: Sermon[] = data.items
        .filter((item: any) => item.id && item.id.videoId) // Ensure item is a video
        .map((item: any) => ({
          id: item.id.videoId,
          title: item.snippet.title,
          speaker: 'Yomi Hassan', // Assuming speaker is consistent
          youtubeVideoId: item.id.videoId,
          thumbnailUrl: item.snippet.thumbnails.high.url,
        }));

      setSermons(fetchedSermons);
    } catch (err: any) {
      const message = err.message || 'An unknown error occurred.';
      const enableApiMatch = message.match(/Enable it by visiting (https:\/\/[^\s]+)/);

      if (enableApiMatch && enableApiMatch[1]) {
        const enableUrl = enableApiMatch[1];
        setError(
          <div className="text-left">
            <h2 className="text-2xl font-bold mb-2 text-center">Action Required: Enable API</h2>
            <p className="mb-4 text-center">The YouTube API is not enabled for your project. It's a quick fix!</p>
            <ol className="list-decimal list-inside space-y-2 my-6 pl-4">
              <li>Click the button below to open the Google Cloud Console in a new tab.</li>
              <li>On that page, click the big blue <strong className="font-bold">"ENABLE"</strong> button.</li>
              <li>Wait about a minute for the change to take effect.</li>
              <li>Come back to this tab and try loading the sermons again.</li>
            </ol>
            <div className="text-center">
                <a 
                    href={enableUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300"
                >
                    Enable API Now
                </a>
            </div>
          </div>
        );
      } else {
        setError(`Failed to fetch sermons: ${message}. Please check your API key and network connection.`);
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchClick = () => {
    fetchSermons(apiKey);
  };
  
  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center py-10">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-zion-maroon"></div>
        </div>
      );
    }
    
    if (error) {
      return (
         <div className="text-center p-8 bg-red-100 text-red-800 rounded-lg">
            {error}
          </div>
      );
    }
    
    if (sermons.length > 0) {
      return (
        <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sermons.map((sermon) => (
                <SermonCard key={sermon.id} sermon={sermon} />
              ))}
            </div>
            <div className="text-center mt-16">
                 <a 
                    href={`https://www.youtube.com/channel/${YOUTUBE_CHANNEL_ID}`}
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="bg-zion-gold text-zion-dark font-bold py-4 px-10 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg transform hover:scale-105 inline-block"
                    >
                    View All Sermons on YouTube
                </a>
            </div>
        </>
      );
    }

    return (
      <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-2xl border text-center">
        <h2 className="text-2xl font-serif text-zion-dark mb-4">Enter YouTube API Key</h2>
        <p className="text-gray-600 mb-6">To view the latest sermons, please provide a valid YouTube Data API v3 key. This key is used only for this session and is not stored.</p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Paste your API key here"
            className="w-full p-3 border border-gray-300 rounded-lg flex-grow"
            aria-label="YouTube API Key"
          />
          <button
            onClick={handleFetchClick}
            className="bg-zion-maroon text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-80 transition-colors duration-300"
          >
            Load Sermons
          </button>
        </div>
         <p className="text-xs text-gray-500 mt-4">Need help? <a href="https://developers.google.com/youtube/v3/getting-started" target="_blank" rel="noopener noreferrer" className="underline hover:text-zion-maroon">Learn how to get an API key</a>.</p>
      </div>
    );
  };

  return (
    <>
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center py-24 md:py-32"
        style={{ backgroundImage: `url('https://res.cloudinary.com/drwlwrkbd/image/upload/v1762182750/back_image_rvy3bw.jpg')` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <h1 className="text-5xl font-serif text-zion-gold mb-4">Sermon Archives</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Catch up on past messages and find encouragement throughout your week.
          </p>
        </div>
      </section>

      {/* Sermons Content Section */}
      <section className="py-20 bg-zion-off-white">
        <div className="container mx-auto px-6">
          {renderContent()}
        </div>
      </section>

      {/* Analytics CTA Section */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif text-zion-maroon mb-4">See Our Impact</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Curious about our church's growth? View our analytics to see how our community is expanding through God's grace and your faithful partnership.
          </p>
          <Link
            to="/analytics"
            className="bg-zion-gold text-zion-dark font-bold py-4 px-10 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg transform hover:scale-105 inline-block"
          >
            View Growth Analytics
          </Link>
        </div>
      </section>
    </>
  );
};

export default SermonsPage;