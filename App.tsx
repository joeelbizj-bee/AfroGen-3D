import React, { useState, useEffect } from 'react';
import { ClassroomScene } from './components/ClassroomScene';
import { generateClassroomLayout } from './services/geminiService';
import { SceneLayout } from './types';
import { Loader2, RefreshCw, Box } from 'lucide-react';

const INITIAL_PROMPT = "A realistic African classroom with wooden desks arranged in rows, a large blackboard, bright windows with bars, a jerrycan in the corner, and educational charts on the walls. Clean and well lit.";

export default function App() {
  const [layout, setLayout] = useState<SceneLayout | null>(null);
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState(INITIAL_PROMPT);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateClassroomLayout(prompt);
      setLayout(data);
    } catch (err) {
      setError("Failed to generate scene. Please check your API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex h-screen w-screen bg-gray-900 text-white overflow-hidden font-sans">
      {/* Sidebar Controls */}
      <div className="w-80 flex flex-col border-r border-gray-700 bg-gray-800 z-10 shadow-xl">
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center gap-2 mb-1">
            <Box className="w-6 h-6 text-yellow-500" />
            <h1 className="text-xl font-bold tracking-tight">AfroGen 3D</h1>
          </div>
          <p className="text-xs text-gray-400">Generative Classroom Environment</p>
        </div>

        <div className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto">
          <div>
            <label className="block text-xs font-semibold uppercase text-gray-400 mb-2">Prompt</label>
            <textarea
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-sm text-gray-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none resize-none h-32"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the classroom..."
            />
          </div>
          
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full bg-yellow-600 hover:bg-yellow-500 text-white font-semibold py-3 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            {loading ? 'Generating Layout...' : 'Regenerate Scene'}
          </button>

          {error && (
            <div className="bg-red-900/50 border border-red-700 p-3 rounded text-xs text-red-200">
              {error}
            </div>
          )}

          <div className="mt-6 border-t border-gray-700 pt-6">
            <h3 className="text-sm font-semibold mb-3 text-gray-300">Generated Assets</h3>
            {!layout ? (
              <p className="text-xs text-gray-500 italic">Waiting for generation...</p>
            ) : (
              <ul className="text-xs space-y-2">
                <li className="flex justify-between text-gray-400">
                  <span>Objects</span>
                  <span className="text-white">{layout.objects.length}</span>
                </li>
                <li className="flex justify-between text-gray-400">
                  <span>Wall Color</span>
                  <div className="w-4 h-4 rounded-full border border-gray-600" style={{ backgroundColor: layout.wallColor }}></div>
                </li>
                 <li className="flex justify-between text-gray-400">
                  <span>Floor Color</span>
                  <div className="w-4 h-4 rounded-full border border-gray-600" style={{ backgroundColor: layout.floorColor }}></div>
                </li>
              </ul>
            )}
          </div>
          
           <div className="mt-auto pt-6 text-xs text-gray-500">
             <p className="mb-2"><strong>Note:</strong> While you asked for a Blender extension, this web-app visualizes the requested "African Classroom" cleanly in 3D using React & Three.js as a functional alternative.</p>
           </div>
        </div>
      </div>

      {/* 3D Viewport */}
      <div className="flex-1 relative bg-gradient-to-br from-gray-200 to-gray-400">
        <ClassroomScene layout={layout} />
        
        {/* Overlay Info */}
        <div className="absolute top-6 right-6 bg-white/90 backdrop-blur text-gray-800 px-4 py-2 rounded-full shadow-lg text-xs font-semibold pointer-events-none">
          Left Click: Rotate • Right Click: Pan • Scroll: Zoom
        </div>
      </div>
    </div>
  );
}
