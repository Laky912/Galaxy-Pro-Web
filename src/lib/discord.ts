export type DiscordGuild = {
  id: string;
  name: string;
  icon: string | null;
  owner: boolean;
  permissions: string;
};

const API = "https://discord.com/api/v10";

export async function discordFetch(path: string, token: string, init: RequestInit = {}) {
  return fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...init.headers },
    cache: "no-store"
  });
}

export function canManageGuild(guild: DiscordGuild) {
  const permissions = BigInt(guild.permissions || "0");
  const ADMINISTRATOR = 1n << 3n;
  const MANAGE_GUILD = 1n << 5n;
  return guild.owner || (permissions & ADMINISTRATOR) === ADMINISTRATOR || (permissions & MANAGE_GUILD) === MANAGE_GUILD;
}

export function botInviteUrl() {
  const id = process.env.NEXT_PUBLIC_BOT_CLIENT_ID || process.env.DISCORD_CLIENT_ID;
  if (!id) return "https://discord.com/developers/applications";
  const params = new URLSearchParams({ client_id: id, scope: "bot applications.commands", permissions: "0" });
  return `https://discord.com/oauth2/authorize?${params.toString()}`;
}

export function avatarUrl(user: { id: string; avatar?: string | null }) {
  return user.avatar
    ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128`
    : `https://cdn.discordapp.com/embed/avatars/0.png`;
}