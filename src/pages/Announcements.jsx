import { useState, useEffect } from 'react';
import { Bell, Pin, Calendar as CalendarIcon } from 'lucide-react';
import { getAllAnnouncements } from '../services/announcements';
import { format } from 'date-fns';
import './Announcements.css';

function Announcements() {
    const [announcements, setAnnouncements] = useState([]);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAnnouncements();
    }, []);

    async function loadAnnouncements() {
        try {
            const data = await getAllAnnouncements();
            setAnnouncements(data);
        } catch (error) {
            console.error('Error loading announcements:', error);
        } finally {
            setLoading(false);
        }
    }

    const filteredAnnouncements =
        filter === 'all'
            ? announcements
            : announcements.filter(a => a.category === filter);

    const categories = ['all', 'Event', 'Education', 'Fundraising', 'Competition'];

    if (loading) {
        return (
            <div className="announcements-page">
                <div className="container">
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Loading announcements...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="announcements-page">
            <div className="container">
                <div className="page-header">
                    <h1>Announcements</h1>
                    <p>Stay updated with community news and events</p>
                </div>

                {/* Category Filter */}
                <div className="category-filter">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setFilter(category)}
                            className={`filter-btn ${filter === category ? 'active' : ''}`}
                        >
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Announcements List */}
                <div className="announcements-list">
                    {filteredAnnouncements.map((announcement) => (
                        <div
                            key={announcement.id}
                            className={`announcement-card card ${announcement.pinned ? 'pinned' : ''}`}
                        >
                            {announcement.pinned && (
                                <div className="pinned-badge">
                                    <Pin size={16} />
                                    Pinned
                                </div>
                            )}

                            <div className="announcement-header">
                                <div>
                                    <h3 className="announcement-title">{announcement.title}</h3>
                                    <p className="announcement-mosque">{announcement.mosque}</p>
                                </div>
                                <span className="announcement-category badge badge-accent">
                                    {announcement.category}
                                </span>
                            </div>

                            <p className="announcement-content">{announcement.content}</p>

                            <div className="announcement-footer">
                                <div className="announcement-date">
                                    <CalendarIcon size={16} />
                                    {format(new Date(announcement.date), 'MMM dd, yyyy')}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredAnnouncements.length === 0 && (
                    <div className="no-results">
                        <Bell size={48} />
                        <p>No announcements found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Announcements;
