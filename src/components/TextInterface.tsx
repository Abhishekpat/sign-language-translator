import { useState } from 'react';
import { MessageSquare, Send, ArrowRight } from 'lucide-react';

interface TextInterfaceProps {
  recognizedText: string;
  onTextSubmit: (text: string) => void;
}

export default function TextInterface({ recognizedText, onTextSubmit }: TextInterfaceProps) {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onTextSubmit(inputText);
      setInputText('');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <MessageSquare className="w-5 h-5 text-slate-600" />
        <h2 className="text-xl font-semibold text-gray-800">Text Translation</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Recognized Text (from Sign Language)
          </label>
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 min-h-[100px] flex items-center">
            {recognizedText ? (
              <p className="text-gray-800 text-lg">{recognizedText}</p>
            ) : (
              <p className="text-gray-400 italic">
                Start camera to recognize sign language...
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="bg-gray-200 rounded-full p-2">
            <ArrowRight className="w-5 h-5 text-gray-600" />
          </div>
        </div>

        <div>
          <label htmlFor="textInput" className="block text-sm font-medium text-gray-700 mb-2">
            Text Input (to convert to Sign Language)
          </label>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              id="textInput"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message to convert to sign language..."
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
                inputText.trim()
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Send className="w-4 h-4" />
              Convert
            </button>
          </form>
        </div>
      </div>

      <div className="mt-4 p-3 bg-slate-50 rounded-lg">
        <p className="text-sm text-slate-700">
          <strong>Translation Flow:</strong> Sign Language → Text (top) or Text → Sign Language (bottom)
        </p>
      </div>
    </div>
  );
}
