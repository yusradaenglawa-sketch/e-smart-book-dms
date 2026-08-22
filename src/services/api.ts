import { AuthSession, MaterialModuleData, DriverSubmissionData, OperationLeadLinkData, OpLeadUser } from '../types';

const AUTH_STORAGE_KEY = 'esb_auth_session_v1';

// Session Storage Helpers (Only for Auth Session Token, NOT for materials/submissions/links data)
export function getStoredSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveSession(session: AuthSession): void {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

// Get Auth Headers for Protected Endpoints
function getAuthHeaders(): Record<string, string> {
  const session = getStoredSession();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (session?.token) {
    headers['Authorization'] = `Bearer ${session.token}`;
  }
  return headers;
}

// 1. Auth API
export async function login(username: string, password: string): Promise<AuthSession> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(json.message || 'Gagal login. Periksa username dan password.');
  }

  const session: AuthSession = json.data;
  saveSession(session);
  return session;
}

export async function logout(): Promise<void> {
  const session = getStoredSession();
  if (session?.token) {
    await fetch('/api/auth/logout', {
      method: 'POST',
      headers: getAuthHeaders(),
    }).catch(() => {});
  }
  clearSession();
}

// 2. Materials API
export async function fetchMaterials(): Promise<MaterialModuleData[]> {
  const res = await fetch('/api/materials');
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Gagal mengambil data modul materi dari server.');
  }
  return json.data || [];
}

export async function updateMaterials(modules: MaterialModuleData[]): Promise<MaterialModuleData[]> {
  const res = await fetch('/api/materials', {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ modules }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Gagal menyelaraskan modul materi ke database.');
  }
  return json.data || [];
}

// 3. Driver Submissions API
export async function fetchSubmissions(params?: {
  cabang?: string;
  driverType?: string;
  search?: string;
}): Promise<DriverSubmissionData[]> {
  const urlParams = new URLSearchParams();
  if (params?.cabang) urlParams.set('cabang', params.cabang);
  if (params?.driverType) urlParams.set('driverType', params.driverType);
  if (params?.search) urlParams.set('search', params.search);

  const url = `/api/submissions${urlParams.toString() ? `?${urlParams.toString()}` : ''}`;
  const res = await fetch(url, { headers: getAuthHeaders() });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Gagal mengambil data submission driver dari server.');
  }
  return json.data || [];
}

export async function saveDriverSubmission(data: Partial<DriverSubmissionData>): Promise<DriverSubmissionData> {
  const res = await fetch('/api/submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Gagal menyimpan data submission driver ke server.');
  }
  return json.data;
}

// 4. Operation Lead Links API
export async function fetchLinks(): Promise<OperationLeadLinkData[]> {
  const res = await fetch('/api/links', { headers: getAuthHeaders() });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Gagal mengambil data link dari server.');
  }
  return json.data || [];
}

export async function createLink(data: Partial<OperationLeadLinkData>): Promise<OperationLeadLinkData> {
  const res = await fetch('/api/links', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Gagal membuat link onboarding baru.');
  }
  return json.data;
}

// 6. User Management API
export async function fetchUsers(): Promise<OpLeadUser[]> {
  const res = await fetch('/api/users', {
    headers: getAuthHeaders(),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Gagal mengambil data user OpLead dari server.');
  }
  return json.data || [];
}

export async function saveUserApi(userData: Partial<OpLeadUser>): Promise<OpLeadUser> {
  const res = await fetch('/api/users', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(userData),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Gagal menyimpan user ke database.');
  }
  return json.data;
}

export async function deleteUserApi(id: string): Promise<void> {
  const res = await fetch(`/api/users/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Gagal menghapus user dari database.');
  }
}

export async function resetUserPasswordApi(id: string, newPassword: string): Promise<void> {
  const res = await fetch(`/api/users/${id}/reset-password`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify({ newPassword }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Gagal mereset password user.');
  }
}

export async function changeOwnPasswordApi(currentPass: string, newPass: string): Promise<void> {
  const res = await fetch('/api/auth/change-password', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ currentPass, newPass }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || 'Gagal mengubah password.');
  }
}

export const changeAdminPasswordApi = changeOwnPasswordApi;
