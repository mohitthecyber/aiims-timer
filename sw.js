const targetDate = new Date("May 2, 2027 14:00:00").getTime();
let loopRunning = false;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('message', (event) => {
    if (event.data.action === 'startAutomation' && !loopRunning) {
        loopRunning = true;
        runNotificationEngine();
    }
});

function runNotificationEngine() {
    setTimeout(() => {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference > 0) {
            const totalSeconds = Math.floor(difference / 1000);
            const totalMinutes = Math.floor(totalSeconds / 60);
            const totalHours = Math.floor(totalMinutes / 60);

            const clockMinutes = totalMinutes % 60;

            // Notification pushes continuous countdown values directly to your OS
            self.registration.showNotification("🎯 MISSION AIIMS DELHI", {
                body: `🔥 Total Remaining Time: ${totalHours.toLocaleString()} Hours and ${clockMinutes} Minutes. Stay locked in!`,
                icon: 'https://raw.githubusercontent.com/fortawesome/Font-Awesome/master/svgs/solid/stethoscope.svg',
                badge: 'https://raw.githubusercontent.com/fortawesome/Font-Awesome/master/svgs/solid/stethoscope.svg',
                tag: 'aiims-hourly-pulse',
                renotify: true,
                requireInteraction: false
            });

            runNotificationEngine();
        }
    }, 3600000);
}