/**
 * Request browser notification permission
 */
export async function requestNotificationPermission() {
    if (!('Notification' in window)) {
        console.log('This browser does not support notifications');
        return false;
    }

    if (Notification.permission === 'granted') {
        return true;
    }

    if (Notification.permission !== 'denied') {
        const permission = await Notification.requestPermission();
        return permission === 'granted';
    }

    return false;
}

/**
 * Show a browser notification
 */
export function showNotification(title, options = {}) {
    if (Notification.permission === 'granted') {
        return new Notification(title, {
            icon: '/logo.svg',
            badge: '/logo.svg',
            ...options,
        });
    }
    return null;
}

/**
 * Schedule prayer time notifications
 */
export function schedulePrayerNotification(prayerName, timeString, minutesBefore = 10) {
    const [hours, minutes] = timeString.split(':').map(Number);
    const now = new Date();
    const prayerTime = new Date(now);
    prayerTime.setHours(hours, minutes - minutesBefore, 0, 0);

    const timeUntilNotification = prayerTime - now;

    if (timeUntilNotification > 0) {
        setTimeout(() => {
            showNotification(`${prayerName} Prayer`, {
                body: `${prayerName} prayer is in ${minutesBefore} minutes`,
                tag: `prayer-${prayerName}`,
                requireInteraction: false,
            });
        }, timeUntilNotification);

        return true;
    }

    return false;
}
