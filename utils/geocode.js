const https = require('https');

const geocode = (query) => new Promise((resolve, reject) => {
    const url = new URL('https://nominatim.openstreetmap.org/search');
    url.search = new URLSearchParams({ q: query, format: 'json', limit: '1' }).toString();

    const req = https.get(url, { headers: { 'User-Agent': 'WhereDidITravel/1.0' } }, (res) => {
        let body = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => { body += chunk; });
        res.on('end', () => {
            if (res.statusCode !== 200) {
                return reject(new Error(`Geocoding failed with status ${res.statusCode}`));
            }
            try {
                const [place] = JSON.parse(body);
                resolve(place ? { lat: Number(place.lat), lng: Number(place.lon) } : null);
            } catch (error) {
                reject(error);
            }
        });
    });
    req.on('error', reject);
    req.setTimeout(10000, () => req.destroy(new Error('Geocoding timed out')));
});

module.exports = geocode;
