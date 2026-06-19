import axios from 'axios';

/**
 * IMPORTANT: Add your Google Places API key here
 * Get your API key from: https://console.cloud.google.com
 * Enable "Places API" and "Places API (New)"
 */
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_PLACES_API_KEY || '';

// Use CORS proxy for development (Google Places API doesn't support CORS directly)
const USE_PROXY = true;
const PROXY_URL = 'https://cors-anywhere.herokuapp.com/';

// Mock mosque data as fallback
const MOCK_MOSQUES = [
    {
        id: 'mock-1',
        name: 'Central Grand Mosque',
        address: '123 Main Street, Downtown',
        city: 'New York',
        country: 'USA',
        latitude: 40.7128,
        longitude: -74.0060,
        phone: '+1 (555) 123-4567',
        email: 'info@centralgrand.org',
        website: 'www.centralgrand.org',
        capacity: 500,
        facilities: ['Parking', 'Wudu Area', 'Library', 'Classroom'],
        prayerTimes: {
            Fajr: '05:30',
            Dhuhr: '12:45',
            Asr: '15:30',
            Maghrib: '18:15',
            Isha: '19:45',
        },
        jummahTime: '13:00',
        description: 'A beautiful mosque serving the community for over 50 years.',
        rating: 4.5,
        userRatingsTotal: 120,
    },
    {
        id: 'mock-2',
        name: 'Islamic Community Center',
        address: '456 Oak Avenue, Westside',
        city: 'New York',
        country: 'USA',
        latitude: 40.7589,
        longitude: -73.9851,
        phone: '+1 (555) 234-5678',
        email: 'contact@iccenter.org',
        website: 'www.iccenter.org',
        capacity: 300,
        facilities: ['Parking', 'Wudu Area', 'Women Section', 'Youth Programs'],
        prayerTimes: {
            Fajr: '05:30',
            Dhuhr: '12:45',
            Asr: '15:30',
            Maghrib: '18:15',
            Isha: '19:45',
        },
        jummahTime: '13:30',
        description: 'Modern facility with programs for all ages.',
        rating: 4.3,
        userRatingsTotal: 85,
    },
];

/**
 * Get mosques near coordinates using Google Places API
 */
export async function getMosquesNearby(latitude, longitude, radiusMeters = 5000) {
    // If no API key, return mock data
    if (!GOOGLE_API_KEY) {
        console.warn('Google Places API key not found. Using mock data. Add VITE_GOOGLE_PLACES_API_KEY to .env file.');
        return MOCK_MOSQUES;
    }

    try {
        const baseUrl = 'https://maps.googleapis.com/maps/api/place/nearbysearch/json';
        const url = USE_PROXY ? PROXY_URL + baseUrl : baseUrl;

        const response = await axios.get(url, {
            params: {
                location: `${latitude},${longitude}`,
                radius: radiusMeters,
                type: 'mosque',
                keyword: 'mosque|masjid|islamic center',
                key: GOOGLE_API_KEY,
            },
        });

        if (response.data.status === 'OK') {
            return response.data.results.map(place => ({
                id: place.place_id,
                name: place.name,
                address: place.vicinity,
                latitude: place.geometry.location.lat,
                longitude: place.geometry.location.lng,
                rating: place.rating || 0,
                userRatingsTotal: place.user_ratings_total || 0,
                isOpen: place.opening_hours?.open_now,
                photos: place.photos || [],
                // Default values for fields not provided by Google Places
                phone: null,
                email: null,
                website: null,
                capacity: null,
                facilities: [],
                prayerTimes: {
                    Fajr: '05:30',
                    Dhuhr: '12:45',
                    Asr: '15:30',
                    Maghrib: '18:15',
                    Isha: '19:45',
                },
                jummahTime: '13:00',
                description: place.types?.join(', ') || 'Mosque',
            }));
        } else {
            console.warn('Google Places API returned status:', response.data.status);
            return MOCK_MOSQUES;
        }
    } catch (error) {
        console.error('Error fetching mosques from Google Places:', error);
        // Return mock data as fallback
        return MOCK_MOSQUES;
    }
}

/**
 * Get detailed information about a specific mosque
 */
export async function getMosqueDetails(placeId) {
    if (!GOOGLE_API_KEY) {
        return MOCK_MOSQUES.find(m => m.id === placeId) || null;
    }

    try {
        const baseUrl = 'https://maps.googleapis.com/maps/api/place/details/json';
        const url = USE_PROXY ? PROXY_URL + baseUrl : baseUrl;

        const response = await axios.get(url, {
            params: {
                place_id: placeId,
                fields: 'name,formatted_address,formatted_phone_number,website,opening_hours,rating,reviews,photos,geometry',
                key: GOOGLE_API_KEY,
            },
        });

        if (response.data.status === 'OK') {
            const place = response.data.result;
            return {
                id: placeId,
                name: place.name,
                address: place.formatted_address,
                latitude: place.geometry.location.lat,
                longitude: place.geometry.location.lng,
                phone: place.formatted_phone_number,
                website: place.website,
                rating: place.rating,
                reviews: place.reviews,
                openingHours: place.opening_hours,
                photos: place.photos,
            };
        }
    } catch (error) {
        console.error('Error fetching mosque details:', error);
    }

    return null;
}

/**
 * Get all mosques (fallback to mock data)
 */
export async function getAllMosques() {
    // For now, just return mock mosques
    // In production, this would fetch from your backend
    return MOCK_MOSQUES;
}

/**
 * Search mosques by query
 */
export async function searchMosques(query, latitude, longitude) {
    if (!GOOGLE_API_KEY) {
        const lowerQuery = query.toLowerCase();
        return MOCK_MOSQUES.filter(
            m =>
                m.name.toLowerCase().includes(lowerQuery) ||
                m.address.toLowerCase().includes(lowerQuery)
        );
    }

    try {
        const baseUrl = 'https://maps.googleapis.com/maps/api/place/textsearch/json';
        const url = USE_PROXY ? PROXY_URL + baseUrl : baseUrl;

        const response = await axios.get(url, {
            params: {
                query: `${query} mosque`,
                location: latitude && longitude ? `${latitude},${longitude}` : undefined,
                radius: 10000,
                key: GOOGLE_API_KEY,
            },
        });

        if (response.data.status === 'OK') {
            return response.data.results.map(place => ({
                id: place.place_id,
                name: place.name,
                address: place.formatted_address,
                latitude: place.geometry.location.lat,
                longitude: place.geometry.location.lng,
                rating: place.rating || 0,
                description: place.types?.join(', ') || 'Mosque',
            }));
        }
    } catch (error) {
        console.error('Error searching mosques:', error);
    }

    return [];
}
