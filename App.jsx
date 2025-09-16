import { useState } from 'react';

function App() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!prompt) {
      alert("Please enter a prompt!");
      return;
    }

    setIsLoading(true);
    setImageUrl("");
    setError(null);

    try {
      const response = await fetch('/.netlify/functions/generateImage', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: prompt }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setImageUrl(data.imageUrl);

    } catch (error) {
      console.error("Failed to generate image:", error);
      setError("Failed to generate image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center p-4 font-sans">
      
      <header className="text-center my-8">
        <h1 className="text-5xl font-bold text-blue-400">ImagiGen AI</h1>
        <p className="text-gray-400 mt-2">Turn your words into art with the power of AI</p>
      </header>

      <main className="w-full max-w-2xl">
        {/* Input and Button Form */}
        <div className="flex gap-4 mb-8">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="flex-grow p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="A cat in a spacesuit, oil painting style..."
            disabled={isLoading}
          />
          <button
            onClick={handleGenerate}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:bg-gray-500"
            disabled={isLoading}
          >
            {isLoading ? 'Generating...' : 'Generate'}
          </button>
        </div>

        {/* Image Display Area */}
        <div className="bg-gray-800 border border-dashed border-gray-600 rounded-lg h-96 flex items-center justify-center">
          {isLoading && <div className="text-gray-400">Creating your vision... ✨</div>}
          {error && <div className="text-red-400">{error}</div>}
          {imageUrl && !isLoading && <img src={imageUrl} alt={prompt} className="w-full h-full object-contain rounded-lg" />}
          {!imageUrl && !isLoading && !error && <div className="text-gray-500">Your generated image will appear here</div>}
        </div>
      </main>
    </div>
  );
}

export default App;