import { useEffect, useState } from 'react';
import { User, Play, Pause } from 'lucide-react';

interface AvatarDisplayProps {
  text: string;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export default function AvatarDisplay({ text, isPlaying, onTogglePlay }: AvatarDisplayProps) {
  const [currentGesture, setCurrentGesture] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isPlaying && text) {
      const words = text.split(' ');
      const interval = setInterval(() => {
        setCurrentGesture(prev => {
          const next = prev + 1;
          if (next >= words.length) {
            onTogglePlay();
            return 0;
          }
          return next;
        });
      }, 1500);

      return () => clearInterval(interval);
    }
  }, [isPlaying, text, onTogglePlay]);

  useEffect(() => {
    if (isPlaying) {
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) return 0;
          return prev + 2;
        });
      }, 30);

      return () => clearInterval(progressInterval);
    } else {
      setProgress(0);
    }
  }, [isPlaying]);

  const words = text ? text.split(' ') : [];
  const currentWord = words[currentGesture] || '';

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-green-600" />
          <h2 className="text-xl font-semibold text-gray-800">Sign Language Output</h2>
        </div>
        <button
          onClick={onTogglePlay}
          disabled={!text}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            text
              ? isPlaying
                ? 'bg-orange-500 hover:bg-orange-600 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isPlaying ? (
            <>
              <Pause className="w-4 h-4" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Play
            </>
          )}
        </button>
      </div>

      <div className="relative bg-gradient-to-br from-green-50 to-blue-50 rounded-lg overflow-hidden aspect-video">
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {!text ? (
            <div className="text-center">
              <User className="w-20 h-20 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500">Enter text to generate sign language</p>
            </div>
          ) : (
            <div className="text-center px-4">
              <div className="relative mb-8">
                <div className="w-40 h-40 mx-auto bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-xl transform transition-all duration-500 animate-pulse">
                  <User className="w-24 h-24 text-white" />
                </div>
                {isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 border-4 border-green-400 rounded-full animate-ping opacity-30" />
                  </div>
                )}
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 mb-4 min-h-[80px] flex items-center justify-center">
                {isPlaying ? (
                  <div>
                    <p className="text-3xl font-bold text-gray-800 mb-2 animate-bounce">
                      {currentWord}
                    </p>
                    <p className="text-sm text-gray-600">
                      Word {currentGesture + 1} of {words.length}
                    </p>
                  </div>
                ) : (
                  <p className="text-gray-700 text-lg">{text}</p>
                )}
              </div>

              {isPlaying && (
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-green-500 h-full transition-all duration-300 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {isPlaying && (
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            Playing
          </div>
        )}
      </div>

      <div className="mt-4 p-3 bg-green-50 rounded-lg">
        <p className="text-sm text-green-800">
          <strong>Avatar Mode:</strong> {text ? 'Ready to display sign language animation' : 'Waiting for text input'}
        </p>
      </div>
    </div>
  );
}
