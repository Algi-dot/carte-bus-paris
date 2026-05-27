export default async function handler(req, res) {
  // Autoriser les appels depuis le navigateur (CORS)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'apikey, Accept');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Récupère la clé API depuis les headers ou depuis la variable d'environnement Vercel
  const apiKey = req.headers['apikey'] || process.env.PRIM_API_KEY;
  if (!apiKey) {
    res.status(401).json({ error: 'Clé API manquante' });
    return;
  }

  // Endpoint PRIM
  const endpoint = req.query.endpoint || 'gtfs-rt/vehicle-positions';
  const url = `https://prim.iledefrance-mobilites.fr/marketplace/${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        'apikey': apiKey,
        'Accept': 'application/json'
      }
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}