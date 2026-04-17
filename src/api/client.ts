import { config } from "@/constants/config";
import { getUserId } from "@/utils/userId";
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

export const apiClient = axios.create({
  baseURL: config.apiUrl,
  timeout: config.apiTimeout,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

let cachedUserId: string | null = null;

apiClient.interceptors.request.use(
  async (requestConfig: InternalAxiosRequestConfig) => {
    if (!cachedUserId) {
      cachedUserId = await getUserId();
    }

    requestConfig.headers.Authorization = `Bearer ${cachedUserId}`;

    if (__DEV__) {
      console.log(
        `🚀 ${requestConfig.method?.toUpperCase()} ${requestConfig.url}`,
      );
    }

    return requestConfig;
  },
  (error: AxiosError) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => {
    if (__DEV__) {
      console.log(`✅ ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error: AxiosError) => {
    if (__DEV__) {
      console.error(`❌ API Error:`, {
        url: error.config?.url,
        status: error.response?.status,
        message: error.message,
        data: error.response?.data,
      });
    }
    return Promise.reject(error);
  },
);

export const api = {
  get: <T>(url: string, params?: Record<string, any>) =>
    apiClient.get<T>(url, { params }),
  post: <T>(url: string, data?: any) => apiClient.post<T>(url, data),
  put: <T>(url: string, data?: any) => apiClient.put<T>(url, data),
  delete: <T>(url: string) => apiClient.delete<T>(url),
};
