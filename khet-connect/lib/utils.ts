import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format currency in Indian Rupees */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/** Format weight */
export function formatWeight(kg: number, unit: string = "kg"): string {
  if (unit === "kg" && kg >= 1000) {
    return `${(kg / 1000).toFixed(1)} tonnes`;
  }
  return `${kg} ${unit}`;
}

/** Calculate farmer transport share */
export function calcTransportShare(
  farmerQuantity: number,
  totalRouteQuantity: number,
  totalRouteCost: number
): number {
  if (totalRouteQuantity === 0) return 0;
  return (farmerQuantity / totalRouteQuantity) * totalRouteCost;
}

/** Calculate farmer net payout */
export function calcFarmerPayout({
  agreedPricePerUnit,
  quantity,
  transportShare,
  commissionRate = 0.03, // 3% platform commission
}: {
  agreedPricePerUnit: number;
  quantity: number;
  transportShare: number;
  commissionRate?: number;
}): {
  grossAmount: number;
  commission: number;
  transportDeduction: number;
  netToFarmer: number;
  perUnitNet: number;
} {
  const grossAmount = agreedPricePerUnit * quantity;
  const commission = grossAmount * commissionRate;
  const transportDeduction = transportShare;
  const netToFarmer = grossAmount - commission - transportDeduction;
  const perUnitNet = netToFarmer / quantity;
  return { grossAmount, commission, transportDeduction, netToFarmer, perUnitNet };
}

/** Calculate individual vs. shared transport savings */
export function calcRouteSavings(
  sharedTransportCost: number,
  individualTransportEstimate: number
): { saved: number; pct: number } {
  const saved = Math.max(0, individualTransportEstimate - sharedTransportCost);
  const pct = individualTransportEstimate > 0
    ? Math.round((saved / individualTransportEstimate) * 100)
    : 0;
  return { saved, pct };
}

/** Compute Farmer Trust Score from components */
export function computeTrustScore(params: {
  successfulDeliveries: number;
  totalDeliveries: number;
  qualityMismatchCount: number;
  onTimePct: number;
  complaintCount: number;
}): number {
  const { successfulDeliveries, totalDeliveries, qualityMismatchCount, onTimePct, complaintCount } = params;
  if (totalDeliveries === 0) return 100;

  const deliverySuccessRate = (successfulDeliveries / totalDeliveries) * 100;
  const qualityConsistency = Math.max(0, 100 - (qualityMismatchCount / totalDeliveries) * 100 * 2);
  const complaintPenalty = Math.min(50, complaintCount * 5);

  // Weighted average
  const score =
    deliverySuccessRate * 0.35 +
    qualityConsistency  * 0.35 +
    onTimePct           * 0.20 +
    Math.max(0, 100 - complaintPenalty) * 0.10;

  return Math.round(Math.min(100, Math.max(0, score)));
}

/** Haversine distance between two lat/lng points (in km) */
export function haversineDistance(
  lat1: number, lng1: number,
  lat2: number, lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Truncate text to N characters */
export function truncate(text: string, n: number): string {
  return text.length > n ? text.slice(0, n) + "…" : text;
}

/** Format relative time */
export function timeAgo(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const seconds = Math.floor((Date.now() - d.getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}
