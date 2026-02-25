import { projectId, publicAnonKey } from '/utils/supabase/info';

const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-8d422836`;

interface FetchOptions extends RequestInit {
  requiresAuth?: boolean;
  accessToken?: string;
}

async function apiFetch(endpoint: string, options: FetchOptions = {}) {
  const { requiresAuth = false, accessToken, ...fetchOptions } = options;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...fetchOptions.headers,
  };

  // Use access token if provided, otherwise use public anon key
  const authToken = accessToken || publicAnonKey;
  headers['Authorization'] = `Bearer ${authToken}`;

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...fetchOptions,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(`API Error on ${endpoint}:`, data);
      throw new Error(data.error || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error(`Failed to fetch ${endpoint}:`, error);
    throw error;
  }
}

// Artworks API
export const artworksApi = {
  getAll: () => apiFetch('/artworks'),
  
  getById: (id: string) => apiFetch(`/artworks/${id}`),
  
  create: (artwork: any, accessToken: string) => 
    apiFetch('/artworks', {
      method: 'POST',
      body: JSON.stringify(artwork),
      accessToken,
      requiresAuth: true,
    }),
};

// Exhibitions API
export const exhibitionsApi = {
  getAll: () => apiFetch('/exhibitions'),
  
  create: (exhibition: any, accessToken: string) => 
    apiFetch('/exhibitions', {
      method: 'POST',
      body: JSON.stringify(exhibition),
      accessToken,
      requiresAuth: true,
    }),
};

// Sales API
export const salesApi = {
  getAll: (accessToken: string) => 
    apiFetch('/sales', {
      accessToken,
      requiresAuth: true,
    }),
  
  create: (sale: any, accessToken: string) => 
    apiFetch('/sales', {
      method: 'POST',
      body: JSON.stringify(sale),
      accessToken,
      requiresAuth: true,
    }),
};

// Auth API
export const authApi = {
  signup: (userData: { email: string; password: string; name: string; role: string }) =>
    apiFetch('/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
};

// Health check
export const healthCheck = () => apiFetch('/health');
