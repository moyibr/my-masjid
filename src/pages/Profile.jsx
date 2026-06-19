import { User, Settings, Bell, MapPin, Moon, Sun } from 'lucide-react';
import './Profile.css';

function Profile() {
    return (
        <div className="profile-page">
            <div className="container">
                <div className="page-header">
                    <h1>Profile</h1>
                    <p>Manage your account and preferences</p>
                </div>

                <div className="profile-grid">
                    {/* User Info */}
                    <div className="profile-card card">
                        <div className="profile-avatar">
                            <User size={64} />
                        </div>
                        <h2>Guest User</h2>
                        <p className="text-secondary">guest@mymosque.app</p>
                        <button className="btn btn-primary">
                            Sign In / Register
                        </button>
                    </div>

                    {/* Settings Sections */}
                    <div className="settings-section">
                        {/* Notification Settings */}
                        <div className="settings-card card">
                            <div className="settings-header">
                                <Bell size={24} />
                                <h3>Notification Preferences</h3>
                            </div>
                            <div className="settings-list">
                                <div className="setting-item">
                                    <div>
                                        <h4>Prayer Time Reminders</h4>
                                        <p>Get notified before each prayer time</p>
                                    </div>
                                    <label className="toggle">
                                        <input type="checkbox" defaultChecked />
                                        <span className="toggle-slider"></span>
                                    </label>
                                </div>
                                <div className="setting-item">
                                    <div>
                                        <h4>Announcements</h4>
                                        <p>Receive notifications for new announcements</p>
                                    </div>
                                    <label className="toggle">
                                        <input type="checkbox" defaultChecked />
                                        <span className="toggle-slider"></span>
                                    </label>
                                </div>
                                <div className="setting-item">
                                    <div>
                                        <h4>Event Reminders</h4>
                                        <p>Get reminded about upcoming events</p>
                                    </div>
                                    <label className="toggle">
                                        <input type="checkbox" />
                                        <span className="toggle-slider"></span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Location Settings */}
                        <div className="settings-card card">
                            <div className="settings-header">
                                <MapPin size={24} />
                                <h3>Location Settings</h3>
                            </div>
                            <div className="settings-list">
                                <div className="setting-item">
                                    <div>
                                        <h4>Auto-detect Location</h4>
                                        <p>Automatically use your current location for prayer times</p>
                                    </div>
                                    <label className="toggle">
                                        <input type="checkbox" defaultChecked />
                                        <span className="toggle-slider"></span>
                                    </label>
                                </div>
                                <div className="location-info">
                                    <p><strong>Current Location:</strong> New York, USA</p>
                                    <button className="btn btn-secondary btn-sm">Change Location</button>
                                </div>
                            </div>
                        </div>

                        {/* Prayer Calculation Method */}
                        <div className="settings-card card">
                            <div className="settings-header">
                                <Settings size={24} />
                                <h3>Prayer Calculation</h3>
                            </div>
                            <div className="settings-list">
                                <div className="form-group">
                                    <label htmlFor="calculation-method">Calculation Method</label>
                                    <select id="calculation-method" className="input">
                                        <option value="2">ISNA (Islamic Society of North America)</option>
                                        <option value="1">University of Islamic Sciences, Karachi</option>
                                        <option value="3">Muslim World League</option>
                                        <option value="4">Umm Al-Qura University, Makkah</option>
                                        <option value="5">Egyptian General Authority of Survey</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="madhab">Madhab (School of Thought)</label>
                                    <select id="madhab" className="input">
                                        <option value="shafi">Shafi, Maliki, Hanbali</option>
                                        <option value="hanafi">Hanafi</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* About */}
                        <div className="settings-card card">
                            <h3>About My Mosque</h3>
                            <p className="text-secondary">
                                Version 1.0.0
                            </p>
                            <p className="text-secondary mt-md">
                                Your digital companion for prayer times, mosque discovery, and Islamic tools.
                            </p>
                            <div className="about-links mt-lg">
                                <a href="#" className="text-primary-color">Privacy Policy</a>
                                <a href="#" className="text-primary-color">Terms of Service</a>
                                <a href="#" className="text-primary-color">Contact Support</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;
