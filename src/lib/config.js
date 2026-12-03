// API + Socket.IO endpoints. Production REST goes through api.mrwhitegloves.com
// (Firebase Hosting → Cloud Run); sockets must use the Cloud Run URL directly
// because Firebase Hosting does not proxy WebSockets (same as the admin dashboard).
export const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/$/, "");
export const SOCKET_URL = (import.meta.env.VITE_SOCKET_URL || API_BASE.replace(/\/api\/?$/, "")).replace(/\/$/, "");
export const SALES_API = `${API_BASE}/franchise-sales`;
export const TOKEN_KEY = "salesToken";

// Shown inside the admin dashboard (franchise lead screen, AO6): the admin opens /embed#lead=…&t=…,
// the Sales session lives only in this tab's sessionStorage and the app shows the page without its menu.
export const EMBED_TOKEN_KEY = "salesEmbedToken";
export const isEmbedded = () => { try { return !!sessionStorage.getItem(EMBED_TOKEN_KEY); } catch { return false; } };
