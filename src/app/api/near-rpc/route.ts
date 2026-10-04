import { NextRequest, NextResponse } from 'next/server';

const UPSTREAM_NEAR_RPC_ENDPOINTS = [
  'https://rpc.mainnet.near.org',
  'https://free.rpc.fastnear.com',
  'https://near.lava.build',
  'https://1rpc.io/near',
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();

    for (const upstream of UPSTREAM_NEAR_RPC_ENDPOINTS) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);

        const response = await fetch(upstream, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body,
          signal: controller.signal,
          cache: 'no-store',
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.json();
          if (data && !data.error?.message?.includes('403')) {
            return NextResponse.json(data);
          }
        }
      } catch {
        // Continue to next upstream node
      }
    }

    return NextResponse.json(
      { jsonrpc: '2.0', error: { code: -32603, message: 'All NEAR RPC endpoints failed' }, id: null },
      { status: 502 }
    );
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : 'Internal RPC Proxy Error';
    return NextResponse.json(
      { jsonrpc: '2.0', error: { code: -32603, message: errMsg }, id: null },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ status: 'ok', network: 'near-mainnet', standard: 'NRC-20' });
}
