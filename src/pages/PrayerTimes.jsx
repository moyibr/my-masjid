import { useState, useEffect } from 'react';
import { Clock, MapPin, Compass, Calendar } from 'lucide-react';
import { getPrayerTimesByCoordinates, getNextPrayer, formatTimeRemaining } from '../services/prayerTimes';
import { getCurrentLocation, getCityFromCoordinates } from '../utils/location';
import { storage } from '../utils/storage';
import './PrayerTimes.css';

function PrayerTimes() {
    const [timings, setTimings] = useState(null);
    const [location, setLocation] = useState(null);
    const [nextPrayer, setNextPrayer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [islamicDate, setIslamicDate] = useState('');

    useEffect(() => {
        loadPrayerTimes();

        // Update next prayer every minute
        const interval = setInterval(() => {
            if (timings) {
                setNextPrayer(getNextPrayer(timings));
            }
        }, 60000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (timings) {
            setNextPrayer(getNextPrayer(timings));
        }
    }, [timings]);

    async function loadPrayerTimes() {
        try {
            setLoading(true);
            setError(null);

            // Try to get saved location first
            let savedLocation = storage.get('userLocation');

            if (!savedLocation) {
                // Get current location
                const coords = await getCurrentLocation();
                const cityData = await getCityFromCoordinates(coords.latitude, coords.longitude);

                savedLocation = {
                    latitude: coords.latitude,
                    longitude: coords.longitude,
                    city: cityData.city,
                    country: cityData.country,
                };

                storage.set('userLocation', savedLocation);
            }

            setLocation(savedLocation);

            // Fetch prayer times
            const data = await getPrayerTimesByCoordinates(
                savedLocation.latitude,
                savedLocation.longitude
            );

            setTimings(data.timings);
            setIslamicDate(data.date.hijri.date + ' ' + data.date.hijri.month.en + ' ' + data.date.hijri.year);
        } catch (err) {
            setError('Unable to load prayer times. Please check your location settings.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    const prayerNames = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

    if (loading) {
        return (
            <div className="prayer-times-page">
                <div className="container">
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Loading prayer times...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="prayer-times-page">
                <div className="container">
                    <div className="error-container">
                        <p className="error-message">{error}</p>
                        <button onClick={loadPrayerTimes} className="btn btn-primary">
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="prayer-times-page">
            <div className="container">
                <div className="page-header">
                    <h1>Prayer Times</h1>
                    <p className="location-text">
                        <MapPin size={16} />
                        {location?.city}, {location?.country}
                    </p>
                </div>

                {/* Next Prayer Card */}
                {nextPrayer && (
                    <div className="next-prayer-card card-glass">
                        <div className="next-prayer-label">Next Prayer</div>
                        <h2 className="next-prayer-name">{nextPrayer.name}</h2>
                        <div className="next-prayer-time">{nextPrayer.time}</div>
                        <div className="next-prayer-countdown">
                            <Clock size={18} />
                            {formatTimeRemaining(nextPrayer.timeInMinutes)}
                            {nextPrayer.isTomorrow && ' (Tomorrow)'}
                        </div>
                    </div>
                )}

                {/* Islamic Date */}
                <div className="islamic-date-card">
                    <Calendar size={20} />
                    <span>{islamicDate}</span>
                </div>

                {/* Prayer Times List */}
                <div className="prayer-times-list">
                    {prayerNames.map((prayer) => {
                        const isNext = nextPrayer?.name === prayer;

                        return (
                            <div
                                key={prayer}
                                className={`prayer-time-item ${isNext ? 'active' : ''}`}
                            >
                                <div className="prayer-info">
                                    <span className="prayer-name">{prayer}</span>
                                    {isNext && <span className="badge">Next</span>}
                                </div>
                                <span className="prayer-time">{timings[prayer]}</span>
                            </div>
                        );
                    })}
                </div>

                {/* Qibla Direction Card */}
                <div className="qibla-card card">
                    <div className="qibla-header">
                        <Compass size={24} />
                        <h3>Qibla Direction</h3>
                    </div>
                    <p className="text-secondary">
                        Use the compass tool to find the direction of Qibla for prayer
                    </p>
                    <a href="/tools" className="btn btn-secondary btn-sm">
                        Open Qibla Compass
                    </a>
                </div>
            </div>
        </div>
    );
}

export default PrayerTimes;
