import { useState, useEffect } from 'react';
import { ChevronLeft, BookOpen, Search, Settings } from 'lucide-react';
import { getAllSurahs, getSurah, searchQuran, AVAILABLE_TRANSLATIONS, ARABIC_EDITIONS } from '../services/quranService';
import './QuranReader.css';

function QuranReader({ onBack }) {
    const [surahs, setSurahs] = useState([]);
    const [selectedSurah, setSelectedSurah] = useState(null);
    const [currentSurah, setCurrentSurah] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [searching, setSearching] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [arabicEdition, setArabicEdition] = useState('quran-simple');
    const [translation, setTranslation] = useState('en.sahih');
    const [fontSize, setFontSize] = useState('medium');

    useEffect(() => {
        loadSurahs();
    }, []);

    useEffect(() => {
        if (selectedSurah) {
            loadSurah(selectedSurah);
        }
    }, [selectedSurah, arabicEdition, translation]);

    async function loadSurahs() {
        try {
            const data = await getAllSurahs();
            setSurahs(data);
        } catch (error) {
            console.error('Error loading Surahs:', error);
        } finally {
            setLoading(false);
        }
    }

    async function loadSurah(surahNumber) {
        try {
            setLoading(true);
            const data = await getSurah(surahNumber, arabicEdition, translation);
            setCurrentSurah(data);
            setSearchQuery('');
            setSearchResults([]);
        } catch (error) {
            console.error('Error loading Surah:', error);
        } finally {
            setLoading(false);
        }
    }

    async function handleSearch() {
        if (!searchQuery.trim()) return;

        try {
            setSearching(true);
            const results = await searchQuran(searchQuery);
            setSearchResults(results);
        } catch (error) {
            console.error('Error searching:', error);
        } finally {
            setSearching(false);
        }
    }

    const fontSizeClass = {
        small: 'font-sm',
        medium: 'font-md',
        large: 'font-lg',
        xlarge: 'font-xl',
    }[fontSize];

    if (loading && !currentSurah) {
        return (
            <div className="quran-reader">
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Loading Quran...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="quran-reader">
            {/* Header */}
            <div className="quran-header">
                <button onClick={onBack} className="back-btn">
                    <ChevronLeft size={24} />
                    Back to Tools
                </button>
                <h2>
                    <BookOpen size={24} />
                    Holy Quran
                </h2>
                <button onClick={() => setShowSettings(!showSettings)} className="settings-btn">
                    <Settings size={20} />
                </button>
            </div>

            {/* Settings Panel */}
            {showSettings && (
                <div className="settings-panel card">
                    <h4>Reader Settings</h4>
                    <div className="setting-group">
                        <label>Arabic Script</label>
                        <select
                            value={arabicEdition}
                            onChange={(e) => setArabicEdition(e.target.value)}
                            className="input"
                        >
                            {ARABIC_EDITIONS.map(ed => (
                                <option key={ed.id} value={ed.id}>{ed.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="setting-group">
                        <label>Translation</label>
                        <select
                            value={translation}
                            onChange={(e) => setTranslation(e.target.value)}
                            className="input"
                        >
                            {AVAILABLE_TRANSLATIONS.map(tr => (
                                <option key={tr.id} value={tr.id}>{tr.name} ({tr.language})</option>
                            ))}
                        </select>
                    </div>
                    <div className="setting-group">
                        <label>Font Size</label>
                        <select
                            value={fontSize}
                            onChange={(e) => setFontSize(e.target.value)}
                            className="input"
                        >
                            <option value="small">Small</option>
                            <option value="medium">Medium</option>
                            <option value="large">Large</option>
                            <option value="xlarge">Extra Large</option>
                        </select>
                    </div>
                </div>
            )}

            {/* Search */}
            <div className="search-section">
                <div className="search-bar">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search in Quran..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        className="search-input"
                    />
                    <button onClick={handleSearch} className="btn btn-primary btn-sm" disabled={searching}>
                        {searching ? 'Searching...' : 'Search'}
                    </button>
                </div>
            </div>

            {/* Search Results */}
            {searchResults.length > 0 && (
                <div className="search-results">
                    <h4>{searchResults.length} result(s) found</h4>
                    <div className="results-list">
                        {searchResults.slice(0, 10).map((result, index) => (
                            <div
                                key={index}
                                className="result-item card"
                                onClick={() => {
                                    setSelectedSurah(result.surah.number);
                                    setSearchResults([]);
                                }}
                            >
                                <div className="result-reference">
                                    Surah {result.surah.name} ({result.surah.englishName}) - Ayah {result.numberInSurah}
                                </div>
                                <p className="result-text">{result.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Main Content */}
            {!currentSurah ? (
                // Surah List
                <div className="surah-list">
                    <h3>Select a Surah</h3>
                    <div className="surah-grid">
                        {surahs.map((surah) => (
                            <div
                                key={surah.number}
                                className="surah-item card"
                                onClick={() => setSelectedSurah(surah.number)}
                            >
                                <div className="surah-number">{surah.number}</div>
                                <div className="surah-info">
                                    <h4>{surah.englishName}</h4>
                                    <p className="arabic-name">{surah.name}</p>
                                    <p className="surah-meta">
                                        {surah.englishNameTranslation} • {surah.numberOfAyahs} Ayahs • {surah.revelationType}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                // Surah Reader
                <div className="surah-content">
                    <div className="surah-header-info card">
                        <button onClick={() => setCurrentSurah(null)} className="btn btn-secondary btn-sm">
                            ← All Surahs
                        </button>
                        <div className="surah-title">
                            <h2>{currentSurah.englishName}</h2>
                            <p className="arabic-name-large">{currentSurah.name}</p>
                            <p className="surah-subtitle">
                                {currentSurah.englishNameTranslation} • {currentSurah.numberOfAyahs} Ayahs • {currentSurah.revelationType}
                            </p>
                        </div>
                    </div>

                    {/* Bismillah (except for Surah 1 and 9) */}
                    {currentSurah.number !== 1 && currentSurah.number !== 9 && (
                        <div className="bismillah card">
                            <p className="arabic-text">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
                            <p className="translation-text">In the name of Allah, the Entirely Merciful, the Especially Merciful.</p>
                        </div>
                    )}

                    {/* Ayahs */}
                    <div className={`ayahs-container ${fontSizeClass}`}>
                        {loading ? (
                            <div className="loading-container">
                                <div className="spinner"></div>
                            </div>
                        ) : (
                            currentSurah.ayahs.map((ayah) => (
                                <div key={ayah.number} className="ayah-item">
                                    <div className="ayah-number-badge">{ayah.numberInSurah}</div>
                                    <div className="ayah-content">
                                        <p className="ayah-arabic">{ayah.text}</p>
                                        <p className="ayah-translation">{ayah.translation}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default QuranReader;
