// Falcon Portal - Vercel API proxy for Google Apps Script Drive connector
// This avoids browser CORS/cross-origin failures when the hosted portal talks to script.google.com.

function setCors(res) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function readBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body); } catch (_) { return {}; }
}

function cleanWebAppUrl(url) {
  const value = String(url || '').trim();
  if (!value) return '';
  // Accept script.google.com Apps Script Web App URLs ending with /exec or /dev.
  if (!/^https:\/\/script\.google\.com\/macros\/s\//.test(value)) return '';
  return value;
}

async function forwardToAppsScript(webAppUrl, payload) {
  const response = await fetch(webAppUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow'
  });

  const text = await response.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch (err) {
    return {
      ok: false,
      error: 'Apps Script returned a non-JSON response. Redeploy as Web App with access set to Anyone.',
      status: response.status,
      preview: text.slice(0, 240)
    };
  }

  return json;
}

module.exports = async function handler(req, res) {
  setCors(res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      message: 'Falcon Drive proxy is running.',
      note: 'Use POST from the Falcon portal to forward requests to Google Apps Script.'
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  try {
    const body = readBody(req);
    const envUrl = process.env.FALCON_APPS_SCRIPT_URL || process.env.GAS_WEB_APP_URL || '';
    const webAppUrl = cleanWebAppUrl(envUrl || body.webAppUrl);

    if (!webAppUrl) {
      return res.status(400).json({
        ok: false,
        error: 'Missing or invalid Apps Script Web App URL. Use a URL like https://script.google.com/macros/s/.../exec.'
      });
    }

    const payload = { ...body };
    delete payload.webAppUrl;

    const out = await forwardToAppsScript(webAppUrl, payload);
    return res.status(out && out.ok ? 200 : 400).json(out);
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err && err.message ? err.message : 'Drive proxy failed.'
    });
  }
};
