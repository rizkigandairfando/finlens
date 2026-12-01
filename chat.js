// Vercel Serverless Function: proxy aman ke Anthropic API (API key tidak terekspos ke browser)
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'ANTHROPIC_API_KEY belum diatur di Vercel Environment Variables.' });
  try {
    const { messages = [], summary = {} } = req.body || {};
    const clean = messages.slice(-12).map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content || '').slice(0, 4000)
    }));
    if (!clean.length || clean[0].role !== 'user') return res.status(400).json({ error: 'Pesan tidak valid.' });
    const system = `Anda adalah analis keuangan pribadi yang ramah dan teliti. Jawab dalam Bahasa Indonesia, ringkas, berbasis angka dari data pengguna, dan beri langkah yang konkret. Mata uang Rupiah. Jangan mengarang data yang tidak ada. Anda bukan penasihat keuangan berlisensi; untuk keputusan besar sarankan konsultasi profesional.\n\nRingkasan data pengguna (JSON):\n${JSON.stringify(summary).slice(0, 12000)}`;
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5', max_tokens: 1200, system, messages: clean })
    });
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: data.error?.message || 'Gagal memanggil AI.' });
    res.status(200).json({ reply: (data.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n') });
  } catch (e) { res.status(500).json({ error: 'Server error: ' + e.message }); }
};
