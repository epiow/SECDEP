// ============================================
// API Client — Future FastAPI Integration
// ============================================

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

interface RequestConfig extends RequestInit {
  params?: Record<string, string>;
}

interface ApiError {
  message: string;
  status: number;
  detail?: string;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private buildUrl(endpoint: string, params?: Record<string, string>): string {
    const url = new URL(`${this.baseUrl}${endpoint}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }
    return url.toString();
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error: ApiError = {
        message: `API Error: ${response.statusText}`,
        status: response.status,
      };
      try {
        const body = await response.json();
        error.detail = body.detail || body.message;
      } catch {
        // Response body is not JSON
      }
      throw error;
    }
    return response.json();
  }

  async get<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    const { params, ...fetchConfig } = config || {};
    const url = this.buildUrl(endpoint, params);
    const response = await fetch(url, {
      ...fetchConfig,
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...fetchConfig?.headers,
      },
    });
    return this.handleResponse<T>(response);
  }

  async post<T>(endpoint: string, data?: unknown, config?: RequestConfig): Promise<T> {
    const { params, ...fetchConfig } = config || {};
    const url = this.buildUrl(endpoint, params);
    const response = await fetch(url, {
      ...fetchConfig,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...fetchConfig?.headers,
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    return this.handleResponse<T>(response);
  }

  async put<T>(endpoint: string, data?: unknown, config?: RequestConfig): Promise<T> {
    const { params, ...fetchConfig } = config || {};
    const url = this.buildUrl(endpoint, params);
    const response = await fetch(url, {
      ...fetchConfig,
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...fetchConfig?.headers,
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    return this.handleResponse<T>(response);
  }

  async delete<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    const { params, ...fetchConfig } = config || {};
    const url = this.buildUrl(endpoint, params);
    const response = await fetch(url, {
      ...fetchConfig,
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...fetchConfig?.headers,
      },
    });
    return this.handleResponse<T>(response);
  }
}

export const apiClient = new ApiClient(BASE_URL);
export default apiClient;
