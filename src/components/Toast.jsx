import { Check, X } from 'lucide-react';

export default function Toast({ message, type = 'success', isVisible, onClose }) {
  if (!isVisible) return null;

  const bgColors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  };

  return (
    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-slide-down">
      <div className={`${bgColors[type]} text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2`}>
        {type === 'success' ? (
          <Check className="w-5 h-5" />
        ) : type === 'error' ? (
          <X className="w-5 h-5" />
        ) : null}
        <span className="font-medium">{message}</span>
        <button
          onClick={onClose}
          className="ml-2 hover:bg-white/20 rounded-full p-1 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
