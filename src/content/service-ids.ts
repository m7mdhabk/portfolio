export const serviceIds = ["full-stack", "landing", "frontend", "backend", "responsive", "performance", "maintenance", "security"] as const;
export type ServiceId = (typeof serviceIds)[number];
