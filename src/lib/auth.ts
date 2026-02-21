const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "password";
const ADMIN_TOKEN =
  process.env.ADMIN_TOKEN ?? "credit-score-ng-admin-token";
const COOKIE_NAME = "admin_session";

export function verifyPassword(password: string): boolean {
  return password === ADMIN_PASSWORD;
}

export function getAuthCookieValue(): string {
  return ADMIN_TOKEN;
}

export function isAuthenticated(cookieValue: string | undefined): boolean {
  if (!cookieValue) return false;
  return cookieValue === ADMIN_TOKEN;
}

export { COOKIE_NAME };
