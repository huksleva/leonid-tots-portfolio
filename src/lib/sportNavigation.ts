/** Whether the history entry before this one is the home page of this site. */
export function previousIsHome(previousUrl: string | undefined, origin: string): boolean {
  if (!previousUrl) return false;
  const url = new URL(previousUrl);
  return url.origin === origin && url.pathname === "/";
}
