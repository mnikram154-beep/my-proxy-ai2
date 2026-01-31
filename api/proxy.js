export default async function handler(req, res) {
    const { url } = req.query;
    if (!url) return res.status(400).json({ error: 'No URL' });

    try {
        const response = await fetch(url);
        const contentType = response.headers.get('content-type');
        let data = await response.text();

        const origin = new URL(url).origin;
        data = data.replace(/(src|href|action)="\/(?!\/)/g, `$1="${origin}/`);

        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Content-Type', contentType || 'text/html');
        return res.status(200).send(data);
    } catch (e) {
        return res.status(500).json({ error: 'Fetch failed' });
    }
}
