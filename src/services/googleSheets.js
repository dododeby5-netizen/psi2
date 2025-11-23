export const submitBooking = async (data) => {
    // Try to get the URL from localStorage configuration
    let SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL";

    try {
        const savedConfig = localStorage.getItem('psiSiteConfig');
        if (savedConfig) {
            const config = JSON.parse(savedConfig);
            if (config.scriptUrl) {
                SCRIPT_URL = config.scriptUrl;
            }
        }
    } catch (e) {
        console.error("Error reading config from localStorage:", e);
    }

    if (!SCRIPT_URL || SCRIPT_URL === "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL") {
        console.warn("Google Apps Script URL not set. Simulating success.");
        // Simulate network delay
        return new Promise(resolve => setTimeout(resolve, 1000));
    }

    try {
        const response = await fetch(SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Important for Google Apps Script
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        return response;
    } catch (error) {
        console.error("Error submitting booking:", error);
        throw error;
    }
};
