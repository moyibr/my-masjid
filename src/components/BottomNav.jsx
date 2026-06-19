import { Link, useLocation } from 'react-router-dom';
import { Home, Clock, MapPin, Bell, Heart, BookOpen } from 'lucide-react';
import './BottomNav.css';

function BottomNav() {
    const location = useLocation();

    const navItems = [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/prayer-times', icon: Clock, label: 'Prayer' },
        { path: '/mosques', icon: MapPin, label: 'Mosques' },
        { path: '/announcements', icon: Bell, label: 'News' },
        { path: '/donate', icon: Heart, label: 'Donate' },
        { path: '/tools', icon: BookOpen, label: 'Tools' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bottom-nav">
            {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);

                return (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`bottom-nav-item ${active ? 'active' : ''}`}
                    >
                        <Icon size={20} />
                        <span className="bottom-nav-label">{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}

export default BottomNav;
