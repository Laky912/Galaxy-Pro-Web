const base = () => (process.env.BOT_API_URL || "").replace(/\/$/, "");

async function botRequest(path: string, init: RequestInit = {}) {
  const url = base();
  const token = process.env.DASHBOARD_API_TOKEN;
  if (!url || !token) throw new Error("Bot API is not configured. Set BOT_API_URL and DASHBOARD_API_TOKEN in Netlify.");
  const response = await fetch(`${url}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...init.headers },
    cache: "no-store"
  });
  const text = await response.text();
  const data = text ? (() => { try { return JSON.parse(text); } catch { return { message: text }; } })() : null;
  if (!response.ok) throw new Error(data?.error || data?.message || `Bot API returned ${response.status}`);
  return data;
}

export async function getBotGuilds(): Promise<any[]> {
  const data = await botRequest("/api/v1/guilds");
  if (Array.isArray(data)) return data;
  return data?.guilds || data?.data || [];
}

export async function getGuildSettings(guildId: string) {
  const data = await botRequest(`/api/v1/guilds/${encodeURIComponent(guildId)}/settings`);
  return data?.settings || {};
}

export async function patchGuildSettings(guildId: string, settings: Record<string, unknown>) {
  return botRequest(`/api/v1/guilds/${encodeURIComponent(guildId)}/settings`, {
    method: "PATCH",
    body: JSON.stringify({ settings })
  });
}