import type { CountryNode, RedeemStatus } from '../types/vpn';

export const COUNTRIES: CountryNode[] = [
  {
    code: 'US',
    name: 'USA',
    city: 'New York',
    region: 'Americas',
    sampleIp: '198.51.100.24',
    sampleIpCode: 'US-4821',
    mapX: 282,
    mapY: 162,
    protocolNote: 'East Coast Hub',
  },
  {
    code: 'GB',
    name: 'UK',
    city: 'London',
    region: 'Europe',
    sampleIp: '198.51.100.42',
    sampleIpCode: 'UK-7319',
    mapX: 492,
    mapY: 132,
    protocolNote: 'Thames Gateway',
  },
  {
    code: 'IN',
    name: 'India',
    city: 'Mumbai',
    region: 'Asia-Pacific',
    sampleIp: '203.0.113.55',
    sampleIpCode: 'IN-2048',
    mapX: 696,
    mapY: 222,
    protocolNote: 'West Coast Exchange',
  },
  {
    code: 'DE',
    name: 'Germany',
    city: 'Frankfurt',
    region: 'Europe',
    sampleIp: '192.0.2.88',
    sampleIpCode: 'DE-6104',
    mapX: 526,
    mapY: 138,
    protocolNote: 'Central Europe Core',
  },
  {
    code: 'SG',
    name: 'Singapore',
    city: 'Singapore',
    region: 'Asia-Pacific',
    sampleIp: '203.0.113.91',
    sampleIpCode: 'SG-8840',
    mapX: 785,
    mapY: 266,
    protocolNote: 'Maritime Transit',
  },
  {
    code: 'JP',
    name: 'Japan',
    city: 'Tokyo',
    region: 'Asia-Pacific',
    sampleIp: '203.0.113.112',
    sampleIpCode: 'JP-3517',
    mapX: 878,
    mapY: 170,
    protocolNote: 'Pacific Relay',
  },
  {
    code: 'CA',
    name: 'Canada',
    city: 'Toronto',
    region: 'Americas',
    sampleIp: '198.51.100.67',
    sampleIpCode: 'CA-5293',
    mapX: 256,
    mapY: 140,
    protocolNote: 'Great Lakes Node',
  },
  {
    code: 'FR',
    name: 'France',
    city: 'Paris',
    region: 'Europe',
    sampleIp: '192.0.2.134',
    sampleIpCode: 'FR-4072',
    mapX: 504,
    mapY: 150,
    protocolNote: 'Ile-de-France Point',
  },
  {
    code: 'NL',
    name: 'Netherlands',
    city: 'Amsterdam',
    region: 'Europe',
    sampleIp: '192.0.2.164',
    sampleIpCode: 'NL-9156',
    mapX: 514,
    mapY: 128,
    protocolNote: 'North Sea Hub',
  },
  {
    code: 'AU',
    name: 'Australia',
    city: 'Sydney',
    region: 'Asia-Pacific',
    sampleIp: '203.0.113.204',
    sampleIpCode: 'AU-6620',
    mapX: 906,
    mapY: 368,
    protocolNote: 'Tasman Link',
  },
];

export interface DemoRedeemRule {
  code: string;
  label: string;
  status: Extract<RedeemStatus, 'valid' | 'expired'>;
  message: string;
}

export const DEMO_REDEEM_CODES: DemoRedeemRule[] = [
  {
    code: 'NOVA2026',
    label: 'Demo Access Pass',
    status: 'valid',
    message: 'Demo access code verified (simulation only).',
  },
  {
    code: 'NOVAPRO',
    label: 'Pro Preview',
    status: 'valid',
    message: 'Pro preview code applied for this demo session.',
  },
  {
    code: 'DEMO100',
    label: 'Sandbox Pass',
    status: 'valid',
    message: 'Sandbox pass accepted. Ready to simulate connection.',
  },
  {
    code: 'SHIELD30',
    label: '30-Day Preview',
    status: 'valid',
    message: '30-day preview code validated for demonstration.',
  },
  {
    code: 'EXPIRED',
    label: 'Expired Test Code',
    status: 'expired',
    message: 'This demo redeem code has expired. Try NOVA2026 instead.',
  },
];

export const CONNECT_STEPS = [
  'Validating demo configuration',
  'Checking redeem code status',
  'Allocating simulated endpoint',
  'Finalizing session preview',
];

export function evaluateRedeemCode(rawCode: string): {
  status: RedeemStatus;
  label: string;
  message: string;
} {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    return {
      status: 'none',
      label: 'Not applied',
      message: 'Please enter a redeem code before applying.',
    };
  }

  const matched = DEMO_REDEEM_CODES.find((item) => item.code === normalized);
  if (matched) {
    return {
      status: matched.status,
      label: matched.status === 'valid' ? `Verified · ${matched.label}` : 'Expired code',
      message: matched.message,
    };
  }

  return {
    status: 'invalid',
    label: 'Invalid code',
    message: `"${normalized}" is not a recognized demo code. Try NOVA2026.`,
  };
}
