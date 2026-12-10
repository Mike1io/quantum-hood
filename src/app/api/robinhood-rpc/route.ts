import { NextRequest, NextResponse } from 'next/server';

const UPSTREAM_ROBINHOOD_RPC_ENDPOINTS = [
  'https://rpc.mainnet.chain.robinhood.com',
];

const UPSTREAM_ROBINHOOD_TESTNET_ENDPOINTS = [
  'https://rpc.testnet.chain.robinhood.com',
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const network = request.nextUrl.searchParams.get('network');
    const endpoints =
      network === 'testnet'
        ? UPSTREAM_ROBINHOOD_TESTNET_ENDPOINTS
        : UPSTREAM_ROBINHOOD_RPC_ENDPOINTS;

    for (const upstream of endpoints) {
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
        // Continue to next upstream endpoint
      }
    }

    return NextResponse.json(
      {
        jsonrpc: '2.0',
        error: { code: -32603, message: 'All Robinhood Chain RPC endpoints failed' },
        id: null,
      },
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
  return NextResponse.json({
    status: 'ok',
    protocol: 'Quantum Hood',
    network: 'robinhood-chain-mainnet',
    chainId: 4663,
    standard: 'QRC-20',
  });
}
