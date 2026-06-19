// Mock announcements data
// In production, this would connect to a backend API

export const announcements = [
    {
        id: 1,
        title: 'Ramadan 2024 Schedule Announced',
        mosque: 'Central Grand Mosque',
        mosqueId: 1,
        date: '2024-12-20',
        content: 'We are pleased to announce the Ramadan prayer schedule. Taraweeh prayers will begin at 8:30 PM. Iftar will be served daily starting 30 minutes before Maghrib.',
        category: 'Event',
        pinned: true,
    },
    {
        id: 2,
        title: 'Islamic Studies Class for Children',
        mosque: 'Islamic Community Center',
        mosqueId: 2,
        date: '2024-12-18',
        content: 'New Islamic studies classes for children ages 6-12 starting next month. Register at the office or online.',
        category: 'Education',
        pinned: false,
    },
    {
        id: 3,
        title: 'Community Iftar This Friday',
        mosque: 'Masjid Al-Noor',
        mosqueId: 3,
        date: '2024-12-15',
        content: 'Join us for a community iftar this Friday. All are welcome. Please RSVP to help us plan food.',
        category: 'Event',
        pinned: true,
    },
    {
        id: 4,
        title: 'Quran Recitation Competition',
        mosque: 'Green Valley Mosque',
        mosqueId: 4,
        date: '2024-12-10',
        content: 'Annual Quran recitation competition for youth. Prizes for first, second, and third place. Register by Dec 20th.',
        category: 'Competition',
        pinned: false,
    },
    {
        id: 5,
        title: 'Fundraising Campaign for Renovation',
        mosque: 'Baitul Mukarram Mosque',
        mosqueId: 5,
        date: '2024-12-05',
        content: 'We are launching a fundraising campaign to renovate the prayer hall. Your donations are greatly appreciated.',
        category: 'Fundraising',
        pinned: false,
    },
    {
        id: 6,
        title: 'Weekly Halaqa Every Sunday',
        mosque: 'Central Grand Mosque',
        mosqueId: 1,
        date: '2024-12-01',
        content: 'Join our weekly knowledge circle every Sunday after Maghrib. This week\'s topic: "Patience in Islam".',
        category: 'Education',
        pinned: false,
    },
];

/**
 * Get all announcements
 */
export function getAllAnnouncements() {
    return Promise.resolve(
        announcements.sort((a, b) => {
            if (a.pinned && !b.pinned) return -1;
            if (!a.pinned && b.pinned) return 1;
            return new Date(b.date) - new Date(a.date);
        })
    );
}

/**
 * Get announcements by mosque ID
 */
export function getAnnouncementsByMosque(mosqueId) {
    const results = announcements.filter(a => a.mosqueId === mosqueId);
    return Promise.resolve(results);
}

/**
 * Get announcements by category
 */
export function getAnnouncementsByCategory(category) {
    const results = announcements.filter(a => a.category === category);
    return Promise.resolve(results);
}
