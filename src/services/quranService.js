import axios from 'axios';

/**
 * Al-Quran Cloud API - Open Source Quran API
 * Docs: https://alquran.cloud/api
 * Free and no API key required!
 */

const QURAN_API_BASE = 'https://api.alquran.cloud/v1';

/**
 * Get list of all Surahs
 */
export async function getAllSurahs() {
    try {
        const response = await axios.get(`${QURAN_API_BASE}/surah`);
        return response.data.data;
    } catch (error) {
        console.error('Error fetching Surahs:', error);
        return [];
    }
}

/**
 * Get a specific Surah by number with Arabic text and English translation
 * @param {number} surahNumber - Surah number (1-114)
 * @param {string} edition - Arabic edition identifier (default: quran-simple)
 * @param {string} translation - Translation edition (default: en.sahih - Sahih International)
 */
export async function getSurah(surahNumber, edition = 'quran-simple', translation = 'en.sahih') {
    try {
        // Get both Arabic and translation in one request
        const response = await axios.get(
            `${QURAN_API_BASE}/surah/${surahNumber}/editions/${edition},${translation}`
        );

        if (response.data.data && response.data.data.length >= 2) {
            const arabic = response.data.data[0];
            const translationData = response.data.data[1];

            // Combine Arabic and translation for each ayah
            const ayahs = arabic.ayahs.map((ayah, index) => ({
                number: ayah.number,
                numberInSurah: ayah.numberInSurah,
                text: ayah.text,
                translation: translationData.ayahs[index]?.text || '',
            }));

            return {
                number: arabic.number,
                name: arabic.name,
                englishName: arabic.englishName,
                englishNameTranslation: arabic.englishNameTranslation,
                revelationType: arabic.revelationType,
                numberOfAyahs: arabic.numberOfAyahs,
                ayahs,
            };
        }

        return null;
    } catch (error) {
        console.error('Error fetching Surah:', error);
        return null;
    }
}

/**
 * Get a specific Ayah by reference (Surah:Ayah)
 */
export async function getAyah(surahNumber, ayahNumber, edition = 'quran-simple') {
    try {
        const response = await axios.get(
            `${QURAN_API_BASE}/ayah/${surahNumber}:${ayahNumber}/editions/${edition},en.sahih`
        );

        if (response.data.data && response.data.data.length >= 2) {
            return {
                arabic: response.data.data[0].text,
                translation: response.data.data[1].text,
                surah: response.data.data[0].surah,
                numberInSurah: response.data.data[0].numberInSurah,
            };
        }

        return null;
    } catch (error) {
        console.error('Error fetching Ayah:', error);
        return null;
    }
}

/**
 * Search Quran text
 */
export async function searchQuran(query, surahNumber = null, language = 'en') {
    try {
        const url = surahNumber
            ? `${QURAN_API_BASE}/search/${query}/${surahNumber}/${language}.sahih`
            : `${QURAN_API_BASE}/search/${query}/all/${language}.sahih`;

        const response = await axios.get(url);

        if (response.data.data && response.data.data.matches) {
            return response.data.data.matches;
        }

        return [];
    } catch (error) {
        console.error('Error searching Quran:', error);
        return [];
    }
}

/**
 * Get Juz (Para) by number (1-30)
 */
export async function getJuz(juzNumber, edition = 'quran-simple') {
    try {
        const response = await axios.get(
            `${QURAN_API_BASE}/juz/${juzNumber}/editions/${edition},en.sahih`
        );
        return response.data.data;
    } catch (error) {
        console.error('Error fetching Juz:', error);
        return null;
    }
}

/**
 * Available translations
 */
export const AVAILABLE_TRANSLATIONS = [
    { id: 'en.sahih', name: 'Sahih International', language: 'English' },
    { id: 'en.pickthall', name: 'Pickthall', language: 'English' },
    { id: 'en.yusufali', name: 'Yusuf Ali', language: 'English' },
    { id: 'en.asad', name: 'Muhammad Asad', language: 'English' },
    { id: 'ur.jalandhry', name: 'Jalandhry', language: 'Urdu' },
    { id: 'ur.maududi', name: 'Maududi', language: 'Urdu' },
    { id: 'hi.hindi', name: 'Farooq Khan & Ahmed', language: 'Hindi' },
    { id: 'fr.hamidullah', name: 'Hamidullah', language: 'French' },
];

/**
 * Arabic editions
 */
export const ARABIC_EDITIONS = [
    { id: 'quran-simple', name: 'Simple (No Tashkeel)' },
    { id: 'quran-uthmani', name: 'Uthmani (With Tashkeel)' },
    { id: 'quran-simple-clean', name: 'Simple Clean' },
];
