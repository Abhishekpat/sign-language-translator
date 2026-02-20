import { useEffect, useState } from 'react';
import { History, Video, Type } from 'lucide-react';
import { Translation } from '../lib/supabase';
import { getTranslationHistory } from '../lib/db';

interface TranslationHistoryProps {
  sessionId: string;
  refreshTrigger: number;
}

export default function TranslationHistory({ sessionId, refreshTrigger }: TranslationHistoryProps) {
  const [history, setHistory] = useState<Translation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, [sessionId, refreshTrigger]);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const data = await getTranslationHistory(sessionId);
      setHistory(data);
    } catch (error) {
      console.error('Error loading history:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <History className="w-5 h-5 text-slate-600" />
        <h2 className="text-xl font-semibold text-gray-800">Translation History</h2>
        <span className="ml-auto text-sm text-gray-500">{history.length} translations</span>
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-2">Loading history...</p>
          </div>
        ) : history.length === 0 ? (
          <div className="text-center py-8">
            <History className="w-12 h-12 mx-auto text-gray-400 mb-2" />
            <p className="text-gray-500">No translations yet</p>
            <p className="text-sm text-gray-400 mt-1">Start translating to see your history here</p>
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className="border-l-4 border-slate-300 bg-gray-50 rounded-r-lg p-4 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {item.input_type === 'video' ? (
                    <Video className="w-4 h-4 text-blue-600" />
                  ) : (
                    <Type className="w-4 h-4 text-green-600" />
                  )}
                  <span className="text-xs font-medium text-gray-600 uppercase">
                    {item.input_type} → {item.output_type}
                  </span>
                </div>
                <span className="text-xs text-gray-500">{formatTime(item.created_at)}</span>
              </div>
              <p className="text-gray-800">{item.input_text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
