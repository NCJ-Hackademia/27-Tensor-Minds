// This service will be used to integrate with Google Cloud Translation API
// Replace 'YOUR_GOOGLE_TRANSLATE_API_KEY' with your actual API key

const API_KEY = process.env.REACT_APP_GOOGLE_TRANSLATE_API_KEY;
const TRANSLATE_API_URL = 'https://translation.googleapis.com/language/translate/v2';

export const translateText = async (text, targetLanguage) => {
  try {
    const response = await fetch(
      `${TRANSLATE_API_URL}?key=${API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          q: text,
          target: targetLanguage,
          format: 'text',
        }),
      }
    );

    if (!response.ok) {
      throw new Error('Translation failed');
    }

    const data = await response.json();
    return data.data.translations[0].translatedText;
  } catch (error) {
    console.error('Translation error:', error);
    return text; // Return original text if translation fails
  }
};

export const detectLanguage = async (text) => {
  try {
    const response = await fetch(
      `https://translation.googleapis.com/language/translate/v2/detect?key=${API_KEY}&q=${encodeURIComponent(text)}`
    );
    
    if (!response.ok) {
      throw new Error('Language detection failed');
    }

    const data = await response.json();
    return data.data.detections[0][0].language;
  } catch (error) {
    console.error('Language detection error:', error);
    return 'en'; // Default to English if detection fails
  }
};
