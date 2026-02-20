import { useState } from 'react';
import { Languages, Info } from 'lucide-react';
import VideoCapture from './components/VideoCapture';
import AvatarDisplay from './components/AvatarDisplay';
import TextInterface from './components/TextInterface';
import TranslationHistory from './components/TranslationHistory';
import { saveTranslation, generateSessionId } from './lib/db';

function App() {
  const [isCapturing, setIsCapturing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [sessionId] = useState(() => generateSessionId());
  const [historyRefresh, setHistoryRefresh] = useState(0);

  const handleToggleCapture = () => {
    setIsCapturing(!isCapturing);
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleRecognitionResult = async (text: string) => {
    setRecognizedText(text);
    try {
      await saveTranslation('video', text, 'text', sessionId);
      setHistoryRefresh(prev => prev + 1);
    } catch (error) {
      console.error('Error saving translation:', error);
    }
  };

  const handleTextSubmit = async (text: string) => {
    setOutputText(text);
    setIsPlaying(true);
    try {
      await saveTranslation('text', text, 'video', sessionId);
      setHistoryRefresh(prev => prev + 1);
    } catch (error) {
      console.error('Error saving translation:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-green-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 to-green-600 p-2 rounded-lg">
                <Languages className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Sign Language Translator
                </h1>
                <p className="text-gray-600 text-sm">Real-time AI-powered translation</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
              <Info className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-blue-800">Session Active</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 bg-white rounded-lg p-4 shadow-sm border-l-4 border-blue-600">
          <p className="text-gray-700">
            <strong>Welcome!</strong> This application helps bridge communication gaps by translating between sign language and text in real-time.
            Use your camera to convert sign language to text, or type text to see it displayed as sign language by an avatar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <VideoCapture
            isCapturing={isCapturing}
            onToggleCapture={handleToggleCapture}
            onRecognitionResult={handleRecognitionResult}
          />
          <AvatarDisplay
            text={outputText}
            isPlaying={isPlaying}
            onTogglePlay={handleTogglePlay}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TextInterface
              recognizedText={recognizedText}
              onTextSubmit={handleTextSubmit}
            />
          </div>
          <div>
            <TranslationHistory
              sessionId={sessionId}
              refreshTrigger={historyRefresh}
            />
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <p className="text-center text-gray-600 text-sm">
            Empowering communication for the hearing impaired community through AI technology
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
