import { useEffect, useState } from 'react';

export default function OpenBadge() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkIfOpen = () => {
      const now = new Date();
      const day = now.getDay();
      const hours = now.getHours();

      if (day === 6) {
        setIsOpen(hours >= 8 && hours < 14);
      } else if (day === 0) {
        setIsOpen(hours >= 9 && hours < 14);
      } else {
        setIsOpen(false);
      }
    };

    checkIfOpen();
    const interval = setInterval(checkIfOpen, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-heading font-bold border-4 ${
        isOpen ? 'bg-golden-300 text-brown-800 border-brown-800' : 'bg-brown-300 text-brown-700 border-brown-600'
      }`}
    >
      <div className={`w-3 h-3 rounded-full ${isOpen ? 'bg-brown-800 animate-pulse' : 'bg-brown-600'}`} />
      {isOpen ? 'Open Now' : 'Closed'}
    </div>
  );
}
