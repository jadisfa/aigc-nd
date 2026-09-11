import { apiFetch } from "@/shared/api/sys/http";
import { buildPageSearchParams } from "@/shared/api/sys/paging";

export type PageResult = {
  pageNo: number;
  pageSize: number;
  total: number;
};

export type Plan = {
  planId: string;
  name: string;
  computeValue: number;
  price: number;
};

export type Order = {
  orderId: string;
  orderNo: string;
  status: string;
  amount: number;
  createdAt: string | null;
  paidAt: string | null;
};

export type OrderCreated = {
  orderId: string;
  orderNo: string;
  channel: string;
  amountCents: number;
  currency: string;
  status: string;
};

export async function listPlans(): Promise<{ items: Plan[] }> {
  return apiFetch<{ items: Plan[] }>("/api/admin/ops/plans", { method: "GET" });
}

export async function listOrders(params: { pageNo: number; pageSize: number; total?: number }): Promise<{ page: PageResult; items: Order[] }> {
  const qs = buildPageSearchParams(params);
  return apiFetch<{ page: PageResult; items: Order[] }>(`/api/admin/ops/orders?${qs.toString()}`, { method: "GET" });
}

export async function createOrder(params: { planId: string; channel: string }): Promise<OrderCreated> {
  return apiFetch<OrderCreated>("/api/admin/ops/orders", { method: "POST", body: JSON.stringify(params) });
}
