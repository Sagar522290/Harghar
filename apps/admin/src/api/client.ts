export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface LoginResponse {
  token: string;
  user: AdminUser;
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const API_BASE_URL = (import.meta.env.VITE_API_URL?.trim() || "http://localhost:5000").replace(/\/+$/, "");
const TOKEN_KEY = "admin_token";
const USER_KEY = "admin_user";

export function getAuthToken(): string | null {
  return typeof window === "undefined" ? null : window.localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token: string | null): void {
  if (typeof window === "undefined") return;
  if (token) {
    window.localStorage.setItem(TOKEN_KEY, token);
  } else {
    window.localStorage.removeItem(TOKEN_KEY);
  }
}

export function clearAuth(): void {
  setAuthToken(null);
  if (typeof window !== "undefined") window.localStorage.removeItem(USER_KEY);
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  redirectOnUnauthorized = true,
): Promise<T> {
  const headers = new Headers(options.headers);
  const token = getAuthToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  if (response.status === 401) {
    clearAuth();
    if (redirectOnUnauthorized && typeof window !== "undefined" && window.location.pathname !== "/login") {
      window.location.assign("/login");
    }
  }

  const payload: unknown = await response.json();
  if (!response.ok) {
    const message =
      typeof payload === "object" && payload !== null && "message" in payload && typeof payload.message === "string"
        ? payload.message
        : `API returned HTTP ${response.status}.`;
    throw new ApiError(response.status, message);
  }
  return payload as T;
}

export function login(email: string, password: string): Promise<LoginResponse> {
  return apiRequest<LoginResponse>(
    "/api/auth/login",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    },
    false,
  );
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  stock: number;
  images: string[];
  isActive: boolean;
  compareAtPrice?: number | null;
  discountPercent?: number;
  offerName?: string;
  offerEndsAt?: string | null;
  createdAt?: string;
}

export interface ProductListResponse {
  success: boolean;
  data: Product[];
  pagination: { page: number; limit: number; total: number; pages: number };
}

export interface CategoryListResponse {
  success: boolean;
  data: Category[];
}

export function listProducts(search = ""): Promise<ProductListResponse> {
  const query = search.trim() ? `?q=${encodeURIComponent(search.trim())}&limit=100` : "?limit=100";
  return apiRequest<ProductListResponse>(`/api/products${query}`);
}

export function listCategories(): Promise<CategoryListResponse> {
  return apiRequest<CategoryListResponse>("/api/categories");
}

export function createProduct(input: {
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  images: string[];
}): Promise<{ success: boolean; data: Product }> {
  return apiRequest("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
}

export function updateProduct(id: string, input: {
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  images: string[];
  compareAtPrice?: number | null;
  discountPercent?: number;
  offerName?: string;
  offerEndsAt?: string | null;
}): Promise<{ success: boolean; data: Product }> {
  return apiRequest(`/api/products/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
}

export function removeProduct(id: string): Promise<{ success: boolean; message: string }> {
  return apiRequest(`/api/products/${id}`, { method: "DELETE" });
}

export interface Order {
  _id: string;
  idempotencyKey: string;
  items: Array<{ name: string; unitPrice: number; quantity: number }>;
  shippingAddress: {
    name: string;
    phone: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  total: number;
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
  user?: { name?: string; email?: string };
  createdAt: string;
}

export function listAdminOrders(status = "all", search = ""): Promise<{ success: boolean; data: Order[] }> {
  const params = new URLSearchParams({ status });
  if (search.trim()) params.set("search", search.trim());
  return apiRequest(`/api/orders/admin/all?${params.toString()}`);
}

export function updateAdminOrder(id: string, status: Order["status"]): Promise<{ success: boolean; data: Order }> {
  return apiRequest(`/api/orders/admin/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  orderCount: number;
  spent: number;
  lastOrderAt: string | null;
}

export interface ReturnRequest {
  _id: string;
  total: number;
  status: Order["status"];
  user?: { name?: string; email?: string };
  shippingAddress: { name: string };
  items: Array<{ name: string; quantity: number; unitPrice: number }>;
  returnRequest: {
    status: "requested" | "approved" | "rejected" | "refunded";
    reason: string;
    refundAmount: number;
    notes: string;
    requestedAt: string;
    processedAt: string | null;
  };
}

export function listAdminCustomers(search = ""): Promise<{ success: boolean; data: Customer[] }> {
  const params = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";
  return apiRequest(`/api/users/admin/all${params}`);
}

export function listReturnRequests(status = "all"): Promise<{ success: boolean; data: ReturnRequest[] }> {
  return apiRequest(`/api/orders/admin/returns?status=${encodeURIComponent(status)}`);
}

export function updateReturnRequest(
  orderId: string,
  status: "approved" | "rejected" | "refunded",
  refundAmount = 0,
  notes = "",
): Promise<{ success: boolean; data: ReturnRequest }> {
  return apiRequest(`/api/orders/admin/${orderId}/return`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status, refundAmount, notes }),
  });
}
