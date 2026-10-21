export type MockSession = {
  user: { email: string };
  remember: boolean;
  createdAt: string;
};

let currentSession: MockSession | null = null;

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function createMockSession(email: string, remember: boolean): Promise<MockSession> {
  // This intentionally simulates a tiny network delay; replace this module with the auth API later.
  await new Promise((resolve) => setTimeout(resolve, 650));
  currentSession = { user: { email: email.trim().toLowerCase() }, remember, createdAt: new Date().toISOString() };
  return currentSession;
}

export function getMockSession() {
  return currentSession;
}

export function clearMockSession() {
  currentSession = null;
}
