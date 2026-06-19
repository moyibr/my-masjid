import { useState, useEffect } from 'react';
import { ChevronLeft, BookMarked, Search } from 'lucide-react';
import { BUKHARI_BOOKS, getBukhariHadithsAlt, HADITH_COLLECTIONS } from '../services/hadithService';
import './HadithReader.css';

function HadithReader({ onBack }) {
    const [selectedCollection, setSelectedCollection] = useState('bukhari');
    const [books, setBooks] = useState(BUKHARI_BOOKS);
    const [selectedBook, setSelectedBook] = useState(null);
    const [hadiths, setHadiths] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const [fontSize, setFontSize] = useState('medium');

    useEffect(() => {
        if (selectedBook) {
            loadHadiths(selectedBook, currentPage);
        }
    }, [selectedBook, currentPage]);

    async function loadHadiths(bookNumber, page = 1) {
        try {
            setLoading(true);
            const data = await getBukhariHadithsAlt(bookNumber, page, 10);

            if (data && data.hadiths) {
                setHadiths(data.hadiths);
            }
        } catch (error) {
            console.error('Error loading hadiths:', error);
        } finally {
            setLoading(false);
        }
    }

    const fontSizeClass = {
        small: 'font-sm',
        medium: 'font-md',
        large: 'font-lg',
        xlarge: 'font-xl',
    }[fontSize];

    const currentCollection = HADITH_COLLECTIONS.find(c => c.id === selectedCollection);

    return (
        <div className="hadith-reader">
            {/* Header */}
            <div className="hadith-header">
                <button onClick={onBack} className="back-btn">
                    <ChevronLeft size={24} />
                    Back to Tools
                </button>
                <h2>
                    <BookMarked size={24} />
                    {currentCollection?.name}
                </h2>
                <div className="header-actions">
                    <select
                        value={fontSize}
                        onChange={(e) => setFontSize(e.target.value)}
                        className="font-size-select"
                    >
                        <option value="small">Small</option>
                        <option value="medium">Medium</option>
                        <option value="large">Large</option>
                        <option value="xlarge">XL</option>
                    </select>
                </div>
            </div>

            {/* Collection Info */}
            <div className="collection-info card">
                <div className="collection-details">
                    <h3 className="arabic-name">{currentCollection?.arabicName}</h3>
                    <p className="collection-meta">
                        {currentCollection?.totalHadiths} Hadiths • 97 Books
                    </p>
                </div>
            </div>

            {/* Main Content */}
            {!selectedBook ? (
                // Books List
                <div className="books-list">
                    <h3>Select a Book</h3>
                    <div className="books-grid">
                        {books.map((book) => (
                            <div
                                key={book.number}
                                className="book-item card"
                                onClick={() => {
                                    setSelectedBook(book.number);
                                    setCurrentPage(1);
                                }}
                            >
                                <div className="book-number">{book.number}</div>
                                <div className="book-info">
                                    <h4>{book.name}</h4>
                                    <p className="arabic-name-small">{book.arabicName}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                // Hadiths List
                <div className="hadiths-content">
                    <div className="hadiths-header card">
                        <button onClick={() => setSelectedBook(null)} className="btn btn-secondary btn-sm">
                            ← All Books
                        </button>
                        <div className="book-title">
                            <h2>Book {selectedBook}: {books.find(b => b.number === selectedBook)?.name}</h2>
                            <p className="arabic-name">{books.find(b => b.number === selectedBook)?.arabicName}</p>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner"></div>
                            <p>Loading hadiths...</p>
                        </div>
                    ) : (
                        <>
                            <div className={`hadiths-list ${fontSizeClass}`}>
                                {hadiths.map((hadith, index) => (
                                    <div key={index} className="hadith-item card">
                                        <div className="hadith-number-badge">
                                            Hadith {hadith.number}
                                        </div>
                                        <div className="hadith-content">
                                            {hadith.arab && (
                                                <p className="hadith-arabic">{hadith.arab}</p>
                                            )}
                                            <p className="hadith-text">{hadith.id}</p>
                                            {hadith.grades && hadith.grades.length > 0 && (
                                                <div className="hadith-grade">
                                                    <strong>Grade:</strong> {hadith.grades[0].grade} - {hadith.grades[0].name}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            <div className="pagination">
                                <button
                                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                    disabled={currentPage === 1}
                                    className="btn btn-secondary"
                                >
                                    Previous
                                </button>
                                <span className="page-number">Page {currentPage}</span>
                                <button
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    className="btn btn-secondary"
                                    disabled={hadiths.length < 10}
                                >
                                    Next
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )}

            {/* Info Section */}
            <div className="hadith-info-section">
                <div className="info-card card">
                    <h3>About Sahih Bukhari</h3>
                    <p>
                        Sahih al-Bukhari is one of the six major hadith collections in Sunni Islam.
                        It was compiled by Imam Muhammad al-Bukhari and is considered the most authentic
                        collection of hadith after the Quran.
                    </p>
                    <ul className="info-list">
                        <li>Compiled by: Imam Muhammad al-Bukhari (810-870 CE)</li>
                        <li>Total Hadiths: 7,563 (including repetitions)</li>
                        <li>Unique Hadiths: ~2,602</li>
                        <li>Books (Chapters): 97</li>
                        <li>Compilation Period: 16 years</li>
                    </ul>
                </div>

                <div className="other-collections card">
                    <h3>Other Hadith Collections</h3>
                    <p className="text-secondary">Coming soon:</p>
                    <div className="collections-list">
                        {HADITH_COLLECTIONS.filter(c => c.id !== 'bukhari').map(collection => (
                            <div key={collection.id} className="collection-badge">
                                {collection.name}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HadithReader;
