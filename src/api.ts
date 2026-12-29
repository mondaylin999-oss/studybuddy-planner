import type { Plan, Subject } from "./types";

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data as T;
}

export function getPlan() {
  return request<Plan>("/api/plan");
}

export function savePlan(payload: {
  studentName: string;
  dailyHours: number;
  startDate: string;
  subjects: Subject[];
}) {
  return request<Plan>("/api/plan", { method: "PUT", body: JSON.stringify(payload) });
}

export function generatePlan() {
  return request<Plan>("/api/plan/generate", { method: "POST" });
}

export function setSessionStatus(id: string, status: "planned" | "done" | "missed") {
  return request<Plan>(`/api/sessions/${id}/status`, {
    method: "POST",
    body: JSON.stringify({ status }),
  });
}

export function rebalancePlan() {
  return request<Plan>("/api/plan/rebalance", { method: "POST" });
}

export function extractSyllabus(syllabus: string) {
  return request<{ topics: string[]; source: string; note?: string }>("/api/syllabus/extract", {
    method: "POST",
    body: JSON.stringify({ syllabus }),
  });
}

export function resetPlan() {
  return request<Plan>("/api/reset", { method: "POST" });
}
