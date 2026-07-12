// api/track.ts
export default async function handler(req: any, res: any) {
  try {
    // 1. Security Check: Restrict to POST requests only
    if (req.method !== 'POST') {
      return res.status(405).json({ error: "Method not allowed. Use POST." });
    }

    const { message } = req.body;

    // 2. Security Check: Prevent buffer-overflow / excessive size attacks (max 4KB)
    if (!message || typeof message !== 'string' || message.length > 4000) {
      return res.status(400).json({ error: "Invalid payload size or format" });
    }

    // 3. Security Check: Restrict forwarding to predefined templates (prevents using your bot as a general spammer)
    if (!message.includes("New Portfolio Visit")) {
      return res.status(400).json({ error: "Unauthorized payload structure" });
    }

    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    if (!BOT_TOKEN || !CHAT_ID) {
      return res.status(500).json({ error: "Missing environment variables (TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID)" });
    }

    const telegramRes = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: 'HTML', // Using HTML mode to prevent parser crashes from User-Agent/URLs
      }),
    });

    const data = await telegramRes.json();
    if (!telegramRes.ok || !data.ok) {
      return res.status(502).json({ 
        error: "Telegram API error", 
        details: data.description || "Unknown error" 
      });
    }

    return res.status(200).json({ success: true });
  } catch (error: any) {
    return res.status(500).json({ error: "Internal server error", details: error.message });
  }
}
