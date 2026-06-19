import { useState } from 'react';
import { BookOpen, Plus, Minus, RotateCcw, Compass, Calendar, BookMarked } from 'lucide-react';
import QuranReader from '../components/QuranReader';
import HadithReader from '../components/HadithReader';
import './IslamicTools.css';

function IslamicTools() {
    const [selectedTool, setSelectedTool] = useState('tasbih');
    const [tasbihCount, setTasbihCount] = useState(0);
    const [tasbihTarget, setTasbihTarget] = useState(33);
    const [showQuranReader, setShowQuranReader] = useState(false);
    const [showHadithReader, setShowHadithReader] = useState(false);

    const tools = [
        { id: 'tasbih', name: 'Digital Tasbih', icon: Plus },
        { id: 'quran', name: 'Quran', icon: BookOpen },
        { id: 'hadith', name: 'Hadith', icon: BookMarked },
        { id: 'qibla', name: 'Qibla Finder', icon: Compass },
        { id: 'calendar', name: 'Islamic Calendar', icon: Calendar },
    ];

    const handleTasbihClick = () => {
        if (tasbihCount < tasbihTarget) {
            setTasbihCount(tasbihCount + 1);
        } else {
            setTasbihCount(0);
        }
    };

    const resetTasbih = () => {
        setTasbihCount(0);
    };

    const duas = [
        {
            title: 'Before Eating',
            arabic: 'بِسْمِ اللهِ',
            transliteration: 'Bismillah',
            translation: 'In the name of Allah',
        },
        {
            title: 'After Eating',
            arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
            transliteration: 'Alhamdu lillahil-lathee at\'amana wa saqana wa ja\'alana muslimeen',
            translation: 'All praise is due to Allah who has fed us and given us drink and made us Muslims',
        },
        {
            title: 'When Leaving Home',
            arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ',
            transliteration: 'Bismillah, tawakkaltu \'alallah, wa la hawla wa la quwwata illa billah',
            translation: 'In the name of Allah, I trust in Allah; there is no might and no power but in Allah',
        },
    ];

    // If Quran reader is active, show it exclusively
    if (showQuranReader) {
        return <QuranReader onBack={() => setShowQuranReader(false)} />;
    }

    // If Hadith reader is active, show it exclusively
    if (showHadithReader) {
        return <HadithReader onBack={() => setShowHadithReader(false)} />;
    }

    return (
        <div className="islamic-tools-page">
            <div className="container">
                <div className="page-header">
                    <h1>Islamic Tools</h1>
                    <p>Essential tools for your daily Islamic practice</p>
                </div>

                {/* Tool Selector */}
                <div className="tool-selector">
                    {tools.map((tool) => {
                        const Icon = tool.icon;
                        return (
                            <button
                                key={tool.id}
                                onClick={() => setSelectedTool(tool.id)}
                                className={`tool-btn ${selectedTool === tool.id ? 'active' : ''}`}
                            >
                                <Icon size={24} />
                                <span>{tool.name}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Tool Content */}
                <div className="tool-content">
                    {/* Tasbih Counter */}
                    {selectedTool === 'tasbih' && (
                        <div className="tasbih-container">
                            <div className="tasbih-card card">
                                <h2>Digital Tasbih</h2>
                                <p className="text-secondary">Click the counter to keep track of your dhikr</p>

                                <div className="tasbih-counter" onClick={handleTasbihClick}>
                                    <div className="counter-display">
                                        <div className="counter-number">{tasbihCount}</div>
                                        <div className="counter-target">of {tasbihTarget}</div>
                                    </div>
                                </div>

                                <div className="tasbih-controls">
                                    <button onClick={resetTasbih} className="btn btn-secondary">
                                        <RotateCcw size={20} />
                                        Reset
                                    </button>
                                    <div className="target-controls">
                                        <button
                                            onClick={() => setTasbihTarget(Math.max(1, tasbihTarget - 1))}
                                            className="btn btn-secondary btn-sm"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span>Target: {tasbihTarget}</span>
                                        <button
                                            onClick={() => setTasbihTarget(tasbihTarget + 1)}
                                            className="btn btn-secondary btn-sm"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>

                                <div className="dhikr-suggestions">
                                    <h4>Common Dhikr:</h4>
                                    <div className="dhikr-list">
                                        <div className="dhikr-item">
                                            <p className="arabic-text">سُبْحَانَ اللهِ</p>
                                            <p>SubhanAllah (33x)</p>
                                        </div>
                                        <div className="dhikr-item">
                                            <p className="arabic-text">الْحَمْدُ لِلَّهِ</p>
                                            <p>Alhamdulillah (33x)</p>
                                        </div>
                                        <div className="dhikr-item">
                                            <p className="arabic-text">اللهُ أَكْبَرُ</p>
                                            <p>Allahu Akbar (34x)</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quran Reader */}
                    {selectedTool === 'quran' && (
                        <div className="quran-container">
                            <div className="quran-card card">
                                <h2>Holy Quran</h2>
                                <p className="text-secondary mb-lg">Read the complete Quran with translation</p>

                                <div className="quran-features">
                                    <div className="feature-item">
                                        <BookOpen size={32} color="var(--primary)" />
                                        <h4>Complete Quran</h4>
                                        <p>All 114 Surahs with Arabic text</p>
                                    </div>
                                    <div className="feature-item">
                                        <BookOpen size={32} color="var(--accent)" />
                                        <h4>Multiple Translations</h4>
                                        <p>English, Urdu, Hindi, French & more</p>
                                    </div>
                                    <div className="feature-item">
                                        <BookOpen size={32} color="var(--info)" />
                                        <h4>Search Feature</h4>
                                        <p>Search across the entire Quran</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setShowQuranReader(true)}
                                    className="btn btn-primary btn-lg"
                                    style={{ width: '100%', marginTop: 'var(--spacing-lg)' }}
                                >
                                    <BookOpen size={20} />
                                    Open Quran Reader
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Hadith Reader */}
                    {selectedTool === 'hadith' && (
                        <div className="hadith-container">
                            <div className="hadith-card card">
                                <h2>Sahih Bukhari</h2>
                                <p className="text-secondary mb-lg">Read authentic Hadiths from Sahih Bukhari</p>

                                <div className="quran-features">
                                    <div className="feature-item">
                                        <BookMarked size={32} color="var(--accent)" />
                                        <h4>Complete Collection</h4>
                                        <p>All 7,563 Hadiths from Sahih Bukhari</p>
                                    </div>
                                    <div className="feature-item">
                                        <BookMarked size={32} color="var(--primary)" />
                                        <h4>97 Books</h4>
                                        <p>Organized by topic for easy navigation</p>
                                    </div>
                                    <div className="feature-item">
                                        <BookMarked size={32} color="var(--info)" />
                                        <h4>Arabic & English</h4>
                                        <p>Original Arabic with English translation</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setShowHadithReader(true)}
                                    className="btn btn-accent btn-lg"
                                    style={{ width: '100%', marginTop: 'var(--spacing-lg)' }}
                                >
                                    <BookMarked size={20} />
                                    Open Hadith Reader
                                </button>

                                <div className="other-collections-preview mt-lg">
                                    <p className="text-secondary text-sm">Coming soon: Sahih Muslim, Sunan Abu Dawud, and more...</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Qibla Finder */}
                    {selectedTool === 'qibla' && (
                        <div className="qibla-container">
                            <div className="qibla-card card">
                                <h2>Qibla Finder</h2>
                                <p className="text-secondary">Find the direction to Kaaba for prayer</p>

                                <div className="compass-display">
                                    <Compass size={120} className="compass-icon" />
                                    <p className="mt-lg">
                                        Allow location access to find Qibla direction
                                    </p>
                                </div>

                                <button className="btn btn-primary">
                                    Enable Location
                                </button>

                                <p className="mt-lg text-secondary text-center">
                                    Note: This feature requires device orientation sensors.
                                    For best results, use on a mobile device.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Islamic Calendar */}
                    {selectedTool === 'calendar' && (
                        <div className="calendar-container">
                            <div className="calendar-card card">
                                <h2>Islamic Calendar</h2>
                                <p className="text-secondary">Current Islamic date and important dates</p>

                                <div className="current-date-display">
                                    <Calendar size={48} />
                                    <div className="date-info">
                                        <h3>15 Jumada Al-Awwal 1446</h3>
                                        <p>Hijri Date</p>
                                    </div>
                                </div>

                                <div className="important-dates">
                                    <h4>Upcoming Important Dates:</h4>
                                    <div className="dates-list">
                                        <div className="date-item">
                                            <span className="date-name">Ramadan Begins</span>
                                            <span className="date-value">1 Ramadan 1446</span>
                                        </div>
                                        <div className="date-item">
                                            <span className="date-name">Laylat al-Qadr</span>
                                            <span className="date-value">27 Ramadan 1446</span>
                                        </div>
                                        <div className="date-item">
                                            <span className="date-name">Eid al-Fitr</span>
                                            <span className="date-value">1 Shawwal 1446</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Duas Section */}
                <div className="duas-section">
                    <h2>Daily Duas</h2>
                    <div className="duas-grid">
                        {duas.map((dua, index) => (
                            <div key={index} className="dua-card card">
                                <h4>{dua.title}</h4>
                                <p className="arabic-text">{dua.arabic}</p>
                                <p className="transliteration">{dua.transliteration}</p>
                                <p className="translation">{dua.translation}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default IslamicTools;
