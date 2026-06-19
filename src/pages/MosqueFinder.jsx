import { useState, useEffect } from 'react';
import { Search, MapPin, Phone, ExternalLink, Star } from 'lucide-react';
import { getAllMosques, getMosquesNearby } from '../services/mosqueData';
import { getCurrentLocation, getCityFromCoordinates } from '../utils/location';
import { storage } from '../utils/storage';
import './MosqueFinder.css';

function MosqueFinder() {
    const [mosques, setMosques] = useState([]);
    const [filteredMosques, setFilteredMosques] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [favorites, setFavorites] = useState(() => storage.get('favoriteMosques', []));
    const [selectedMosque, setSelectedMosque] = useState(null);

    useEffect(() => {
        loadMosques();
    }, []);

    useEffect(() => {
        filterMosques();
    }, [searchQuery, mosques]);

    async function loadMosques() {
        try {
            setLoading(true);

            // Get user's current location
            let userLocation = storage.get('userLocation');

            if (!userLocation) {
                try {
                    const coords = await getCurrentLocation();
                    const cityData = await getCityFromCoordinates(coords.latitude, coords.longitude);

                    userLocation = {
                        latitude: coords.latitude,
                        longitude: coords.longitude,
                        city: cityData.city,
                        country: cityData.country,
                    };

                    storage.set('userLocation', userLocation);
                } catch (locationError) {
                    console.warn('Could not get location, using default');
                    // Default to a central location if geolocation fails
                    userLocation = {
                        latitude: 40.7128,
                        longitude: -74.0060,
                        city: 'New York',
                        country: 'USA',
                    };
                }
            }

            // Fetch mosques near user location (5km radius)
            const data = await getMosquesNearby(
                userLocation.latitude,
                userLocation.longitude,
                5000 // 5km in meters
            );

            setMosques(data);
            setFilteredMosques(data);
        } catch (error) {
            console.error('Error loading mosques:', error);
            // Even on error, try to show mock data
            const fallbackData = await getAllMosques();
            setMosques(fallbackData);
            setFilteredMosques(fallbackData);
        } finally {
            setLoading(false);
        }
    }

    function filterMosques() {
        if (!searchQuery.trim()) {
            setFilteredMosques(mosques);
            return;
        }

        const query = searchQuery.toLowerCase();
        const results = mosques.filter(
            m =>
                m.name.toLowerCase().includes(query) ||
                m.address.toLowerCase().includes(query) ||
                m.city.toLowerCase().includes(query)
        );
        setFilteredMosques(results);
    }

    function toggleFavorite(mosqueId) {
        const newFavorites = favorites.includes(mosqueId)
            ? favorites.filter(id => id !== mosqueId)
            : [...favorites, mosqueId];

        setFavorites(newFavorites);
        storage.set('favoriteMosques', newFavorites);
    }

    if (loading) {
        return (
            <div className="mosque-finder-page">
                <div className="container">
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Loading mosques...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="mosque-finder-page">
            <div className="container">
                <div className="page-header">
                    <h1>Find Mosques</h1>
                    <p>Discover mosques in your area</p>
                </div>

                {/* Search Bar */}
                <div className="search-bar">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search by name, address, or city..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                </div>

                {/* Results Count */}
                <div className="results-info">
                    <p>{filteredMosques.length} mosque{filteredMosques.length !== 1 ? 's' : ''} found</p>
                </div>

                {/* Mosques Grid */}
                <div className="mosques-grid">
                    {filteredMosques.map((mosque) => (
                        <div key={mosque.id} className="mosque-card card">
                            <div className="mosque-card-header">
                                <h3 className="mosque-name">{mosque.name}</h3>
                                <button
                                    onClick={() => toggleFavorite(mosque.id)}
                                    className={`favorite-btn ${favorites.includes(mosque.id) ? 'active' : ''}`}
                                    aria-label="Toggle favorite"
                                >
                                    <Star size={20} fill={favorites.includes(mosque.id) ? 'currentColor' : 'none'} />
                                </button>
                            </div>

                            <div className="mosque-info">
                                <div className="mosque-info-item">
                                    <MapPin size={16} />
                                    <span>{mosque.address}</span>
                                </div>
                                {mosque.phone && (
                                    <div className="mosque-info-item">
                                        <Phone size={16} />
                                        <span>{mosque.phone}</span>
                                    </div>
                                )}
                                {mosque.rating > 0 && (
                                    <div className="mosque-info-item">
                                        <Star size={16} fill="#f59e0b" color="#f59e0b" />
                                        <span>{mosque.rating.toFixed(1)} ({mosque.userRatingsTotal || 0} reviews)</span>
                                    </div>
                                )}
                            </div>

                            <p className="mosque-description">{mosque.description}</p>

                            {mosque.facilities && mosque.facilities.length > 0 && (
                                <div className="mosque-facilities">
                                    {mosque.facilities.slice(0, 3).map((facility, index) => (
                                        <span key={index} className="badge">
                                            {facility}
                                        </span>
                                    ))}
                                    {mosque.facilities.length > 3 && (
                                        <span className="badge">+{mosque.facilities.length - 3} more</span>
                                    )}
                                </div>
                            )}

                            <div className="mosque-card-actions">
                                <button
                                    onClick={() => setSelectedMosque(mosque)}
                                    className="btn btn-primary btn-sm"
                                >
                                    View Details
                                </button>
                                {mosque.website && (
                                    <a
                                        href={`https://${mosque.website}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-secondary btn-sm"
                                    >
                                        <ExternalLink size={16} />
                                        Website
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {filteredMosques.length === 0 && (
                    <div className="no-results">
                        <p>No mosques found matching your search.</p>
                    </div>
                )}

                {/* Mosque Details Modal */}
                {selectedMosque && (
                    <div className="modal-overlay" onClick={() => setSelectedMosque(null)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>{selectedMosque.name}</h2>
                                <button onClick={() => setSelectedMosque(null)} className="modal-close">
                                    ×
                                </button>
                            </div>

                            <div className="modal-body">
                                <div className="detail-section">
                                    <h4>Contact Information</h4>
                                    <p><strong>Address:</strong> {selectedMosque.address}</p>
                                    <p><strong>Phone:</strong> {selectedMosque.phone}</p>
                                    <p><strong>Email:</strong> {selectedMosque.email}</p>
                                    {selectedMosque.website && (
                                        <p>
                                            <strong>Website:</strong>{' '}
                                            <a href={`https://${selectedMosque.website}`} target="_blank" rel="noopener noreferrer">
                                                {selectedMosque.website}
                                            </a>
                                        </p>
                                    )}
                                </div>

                                <div className="detail-section">
                                    <h4>Prayer Times</h4>
                                    <div className="prayer-times-grid">
                                        {Object.entries(selectedMosque.prayerTimes).map(([prayer, time]) => (
                                            <div key={prayer} className="prayer-time-row">
                                                <span>{prayer}</span>
                                                <span className="text-primary-color font-semibold">{time}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="mt-md"><strong>Jummah:</strong> {selectedMosque.jummahTime}</p>
                                </div>

                                <div className="detail-section">
                                    <h4>Facilities</h4>
                                    <div className="facilities-list">
                                        {selectedMosque.facilities.map((facility, index) => (
                                            <span key={index} className="badge">
                                                {facility}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="detail-section">
                                    <h4>About</h4>
                                    <p>{selectedMosque.description}</p>
                                    <p className="mt-md"><strong>Capacity:</strong> {selectedMosque.capacity} people</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default MosqueFinder;
