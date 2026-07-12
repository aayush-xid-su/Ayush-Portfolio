import { useEffect } from 'react';

export const useVisitorTracker = () => {
  useEffect(() => {
    // Avoid double tracking in React StrictMode or navigation re-mounts
    if (typeof window !== "undefined") {
      if (sessionStorage.getItem('portfolio_tracked') === 'true') {
        return;
      }
      sessionStorage.setItem('portfolio_tracked', 'true');
    }

    const trackVisitor = async () => {
      const data: any = {
        timestamp: new Date().toISOString(),
        url: window.location.href,
        referrer: document.referrer || "direct",
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        screen: `${screen.width}x${screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      };

      // IP Detection with secure HTTPS fallbacks (ip-api.com requires paid key for HTTPS)
      const ipApis = ['https://ipapi.co/json/', 'https://freeipapi.com/api/json'];
      for (const api of ipApis) {
        try {
          const res = await fetch(api, { signal: AbortSignal.timeout(5000) });
          if (res.ok) {
            const ipData = await res.json();
            data.ip = ipData.ip || ipData.query;
            data.city = ipData.city || ipData.cityName;
            data.region = ipData.region || ipData.regionName;
            data.country = ipData.country || ipData.country_name;
            data.isp = ipData.org || ipData.isp;
            data.latitude = ipData.latitude;
            data.longitude = ipData.longitude;
            data.org = ipData.org || ipData.asn_org || ipData.org_name;
            data.asn = ipData.asn || ipData.as || ipData.asn;
            break;
          }
        } catch {}
      }

      const escapeHtml = (unsafe: string) => {
        return (unsafe || '')
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
      };

      const message = `
🚀 <b>New Portfolio Visit</b>

📅 <b>Time</b>: ${escapeHtml(data.timestamp)}
🌐 <b>URL</b>: ${escapeHtml(data.url)}
🔗 <b>Referrer</b>: ${escapeHtml(data.referrer)}

🖥️ <b>Device</b>: ${escapeHtml(data.platform)}
🌍 <b>Browser</b>: ${escapeHtml(data.userAgent)}
🗣️ <b>Language</b>: ${escapeHtml(data.language)}
🕒 <b>Timezone</b>: ${escapeHtml(data.timezone)}
📱 <b>Screen</b>: ${escapeHtml(data.screen)}

📍 <b>IP</b>: ${escapeHtml(data.ip || "N/A")}
🏙️ <b>City</b>: ${escapeHtml(data.city || "N/A")}, ${escapeHtml(data.region || "")}
🇺🇳 <b>Country</b>: ${escapeHtml(data.country || "N/A")}
🏢 <b>ISP</b>: ${escapeHtml(data.isp || "N/A")}
🗺️ <b>Coordinates</b>: ${escapeHtml(data.latitude ? `${data.latitude}, ${data.longitude}` : "N/A")}
🏫 <b>Org</b>: ${escapeHtml(data.org || "N/A")}
🔢 <b>ASN</b>: ${escapeHtml(data.asn || "N/A")}
      `.trim();

      // Send to Vercel API Proxy (Token is hidden)
      try {
        await fetch('/api/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message }),
        });
      } catch (err) {
        console.log("Tracked");
      }
    };

    const timer = setTimeout(trackVisitor, 1200); // Wait 1.2s to prioritize page load
    return () => clearTimeout(timer);
  }, []);
};