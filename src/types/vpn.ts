export type CountryCode =
  | 'US'
  | 'GB'
  | 'IN'
  | 'DE'
  | 'SG'
  | 'JP'
  | 'CA'
  | 'FR'
  | 'NL'
  | 'AU';

export type WorldRegion = 'Americas' | 'Europe' | 'Asia-Pacific';

export interface CountryNode {
  code: CountryCode;
  name: string;
  city: string;
  region: WorldRegion;
  sampleIp: string;
  sampleIpCode: string;
  /** Approximate equirectangular coordinates on a 1000x500 SVG world canvas */
  mapX: number;
  mapY: number;
  protocolNote: string;
}

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'failed';

export type RedeemStatus = 'none' | 'valid' | 'invalid' | 'expired';

export type ActiveView = 'dashboard' | 'locations' | 'history';

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  description?: string;
}

export interface SessionLogEntry {
  id: string;
  timestamp: Date;
  event: string;
  detail: string;
  tone: 'neutral' | 'success' | 'error' | 'warning';
}

export interface ValidationErrors {
  country?: string;
  ipAddress?: string;
  ipCode?: string;
  redeemCode?: string;
}
