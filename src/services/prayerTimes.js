import axios from 'axios';

const ALADHAN_API_BASE = 'https://api.aladhan.com/v1';

/**
 * Get prayer times for today by city
 */
export async function getPrayerTimesByCity(city, country, method = 2) {
    try {
        const response = await axios.get(`${ALADHAN_API_BASE}/timingsByCity`, {
            params: {
                city,
                country,
                method, // 2 = ISNA (Islamic Society of North America)
            },
        });
        return response.data.data;
    } catch (error) {
        console.error('Error fetching prayer times:', error);
        throw error;
    }
}

/**
 * Get prayer times by coordinates (latitude, longitude)
 */
export async function getPrayerTimesByCoordinates(latitude, longitude, method = 2) {
    try {
        const response = await axios.get(`${ALADHAN_API_BASE}/timings`, {
            params: {
                latitude,
                longitude,
                method,
            },
        });
        return response.data.data;
    } catch (error) {
        console.error('Error fetching prayer times:', error);
        throw error;
    }
}

/**
 * Get monthly prayer times calendar
 */
export async function getMonthlyCalendar(latitude, longitude, month, year, method = 2) {
    try {
        const response = await axios.get(`${ALADHAN_API_BASE}/calendar`, {
            params: {
                latitude,
                longitude,
                month,
                year,
                method,
            },
        });
        return response.data.data;
    } catch (error) {
        console.error('Error fetching monthly calendar:', error);
        throw error;
    }
}

/**
 * Calculate Qibla direction from coordinates
 */
export function calculateQiblaDirection(latitude, longitude) {
    // Kaaba coordinates
    const kaabaLat = 21.4225;
    const kaabaLng = 39.8262;

    const lat1 = (latitude * Math.PI) / 180;
    const lat2 = (kaabaLat * Math.PI) / 180;
    const dLng = ((kaabaLng - longitude) * Math.PI) / 180;

    const y = Math.sin(dLng) * Math.cos(lat2);
    const x =
        Math.cos(lat1) * Math.sin(lat2) -
        Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);

    let bearing = Math.atan2(y, x);
    bearing = (bearing * 180) / Math.PI;
    bearing = (bearing + 360) % 360;

    return bearing;
}

/**
 * Get next prayer time from current time
 */
export function getNextPrayer(timings) {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    const prayerOrder = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

    for (const prayer of prayerOrder) {
        const [hours, minutes] = timings[prayer].split(':').map(Number);
        const prayerTime = hours * 60 + minutes;

        if (prayerTime > currentTime) {
            return {
                name: prayer,
                time: timings[prayer],
                timeInMinutes: prayerTime - currentTime,
            };
        }
    }

    // If no prayer found today, return Fajr for tomorrow
    const [hours, minutes] = timings.Fajr.split(':').map(Number);
    const fajrTime = hours * 60 + minutes;
    const minutesUntilMidnight = (24 * 60) - currentTime;

    return {
        name: 'Fajr',
        time: timings.Fajr,
        timeInMinutes: minutesUntilMidnight + fajrTime,
        isTomorrow: true,
    };
}

/**
 * Format time remaining until prayer
 */
export function formatTimeRemaining(minutes) {
    if (minutes < 60) {
        return `${minutes} minute${minutes !== 1 ? 's' : ''}`;
    }

    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (mins === 0) {
        return `${hours} hour${hours !== 1 ? 's' : ''}`;
    }

    return `${hours}h ${mins}m`;
}
