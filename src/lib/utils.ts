export async function getDolarBlue() {
    try {
        const res = await fetch('https://api.bluelytics.com.ar/v2/latest');
        const data = await res.json();
        return {
            value: data.blue.value_avg,
            last_update: data.last_update
        };
    } catch (error) {
        console.error('Error fetching dolar blue:', error);
        return null;
    }
}
