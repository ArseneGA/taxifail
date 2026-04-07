/** Retourne un ID de session anonyme persistant (localStorage) */
export function getSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  const key = "taxifail_session";
  let id = localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}
