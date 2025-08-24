import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n, { languages } from '../../i18n/i18n';
import { FiChevronDown, FiGlobe } from 'react-icons/fi';

const LanguageSelector = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const currentLanguage = i18n.language || 'en';
  const currentLangData = languages[currentLanguage] || { name: 'English', flag: '🌐' };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1 text-gray-300 hover:text-white focus:outline-none"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <FiGlobe className="h-5 w-5" />
        <span className="hidden md:inline">{currentLangData.flag} {currentLangData.name}</span>
        <FiChevronDown className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-md shadow-lg py-1 z-50 border border-gray-700">
          <div className="px-3 py-2 text-xs text-gray-400 uppercase font-medium">
            Select Language
          </div>
          {Object.entries(languages).map(([code, { name, flag }]) => (
            <button
              key={code}
              onClick={() => changeLanguage(code)}
              className={`w-full text-left px-4 py-2 text-sm flex items-center space-x-2 ${
                currentLanguage === code
                  ? 'bg-blue-900/50 text-blue-100'
                  : 'text-gray-300 hover:bg-gray-700/50'
              }`}
            >
              <span className="text-lg">{flag}</span>
              <span>{name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
