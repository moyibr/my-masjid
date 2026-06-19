import { Link } from 'react-router-dom';
import { Clock, MapPin, Bell, Heart, BookOpen, Compass, ArrowRight } from 'lucide-react';
import './Home.css';

function Home() {
    const features = [
        {
            icon: Clock,
            title: 'Prayer Times',
            description: 'Get accurate prayer times based on your location',
            link: '/prayer-times',
            color: 'var(--primary)',
        },
        {
            icon: MapPin,
            title: 'Find Mosques',
            description: 'Discover mosques near you with detailed information',
            link: '/mosques',
            color: 'var(--accent)',
        },
        {
            icon: Bell,
            title: 'Announcements',
            description: 'Stay updated with community news and events',
            link: '/announcements',
            color: 'var(--info)',
        },
        {
            icon: Heart,
            title: 'Donate',
            description: 'Support your mosque and community',
            link: '/donate',
            color: 'var(--error)',
        },
        {
            icon: BookOpen,
            title: 'Islamic Tools',
            description: 'Quran, Tasbih, Duas, and more',
            link: '/tools',
            color: 'var(--primary)',
        },
        {
            icon: Compass,
            title: 'Qibla Finder',
            description: 'Find the direction to Kaaba from anywhere',
            link: '/tools',
            color: 'var(--accent)',
        },
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Welcome to <span className="gradient-text">My Mosque</span>
                        </h1>
                        <p className="hero-description">
                            Your digital companion for prayer times, mosque discovery, and Islamic tools.
                            Everything you need to strengthen your faith and connect with your community.
                        </p>
                        <div className="hero-actions">
                            <Link to="/prayer-times" className="btn btn-primary btn-lg">
                                View Prayer Times
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/mosques" className="btn btn-secondary btn-lg">
                                Find Mosques
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Explore Features</h2>
                    <div className="features-grid">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <Link
                                    key={index}
                                    to={feature.link}
                                    className="feature-card card"
                                    style={{ '--feature-color': feature.color }}
                                >
                                    <div className="feature-icon">
                                        <Icon size={32} />
                                    </div>
                                    <h3 className="feature-title">{feature.title}</h3>
                                    <p className="feature-description">{feature.description}</p>
                                    <div className="feature-link">
                                        Explore <ArrowRight size={16} />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card card-glass">
                        <h2>Support Your Community</h2>
                        <p>
                            Your donations help maintain mosques and support community programs
                        </p>
                        <Link to="/donate" className="btn btn-accent btn-lg">
                            <Heart size={20} />
                            Donate Now
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
