import { useEffect, useRef, useState } from 'react';
import { Video, VideoOff, Camera } from 'lucide-react';

interface VideoCaptureProps {
  isCapturing: boolean;
  onToggleCapture: () => void;
  onRecognitionResult?: (text: string) => void;
}

export default function VideoCapture({
  isCapturing,
  onToggleCapture,
  onRecognitionResult
}: VideoCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [hasPermission, setHasPermission] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isCapturing) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isCapturing]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setHasPermission(true);
      setError(null);

      simulateRecognition();
    } catch (err) {
      setError('Camera access denied. Please allow camera permissions.');
      console.error('Error accessing camera:', err);
      setHasPermission(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const simulateRecognition = () => {
    const demoMessages = [
      "Hello, how are you?",
      "Thank you very much",
      "Nice to meet you",
      "Have a great day",
      "I'm learning sign language"
    ];

    setTimeout(() => {
      if (isCapturing && onRecognitionResult) {
        const randomMessage = demoMessages[Math.floor(Math.random() * demoMessages.length)];
        onRecognitionResult(randomMessage);
      }
    }, 3000);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Camera className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-800">Sign Language Input</h2>
        </div>
        <button
          onClick={onToggleCapture}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            isCapturing
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {isCapturing ? (
            <>
              <VideoOff className="w-4 h-4" />
              Stop
            </>
          ) : (
            <>
              <Video className="w-4 h-4" />
              Start Camera
            </>
          )}
        </button>
      </div>

      <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video">
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white p-4 text-center">
            <div>
              <VideoOff className="w-12 h-12 mx-auto mb-2 text-red-400" />
              <p>{error}</p>
            </div>
          </div>
        )}

        {!isCapturing && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white">
            <div className="text-center">
              <Camera className="w-16 h-16 mx-auto mb-4 text-gray-600" />
              <p className="text-gray-400">Click "Start Camera" to begin</p>
            </div>
          </div>
        )}

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />

        {isCapturing && hasPermission && (
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            Recording
          </div>
        )}
      </div>

      {isCapturing && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>AI Recognition Active:</strong> Processing sign language in real-time...
          </p>
        </div>
      )}
    </div>
  );
}
