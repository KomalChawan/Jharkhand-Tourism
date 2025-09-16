import React from 'react';
import { Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const SOSButton: React.FC = () => {
  const { t } = useTranslation();

  const handleSOS = () => {
    // Emergency contact logic
    const emergencyNumber = '100'; // Indian emergency number
    window.open(`tel:${emergencyNumber}`);
  };

  return (
    <button
      onClick={handleSOS}
      className="fixed bottom-6 right-6 bg-accent hover:bg-accent/90 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110 z-50"
      title={t('emergency')}
    >
      <Phone size={24} />
    </button>
  );
};

export default SOSButton;