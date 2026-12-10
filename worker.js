export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Edge RPC Proxy for Robinhood Chain (Chain ID 4663)
    if (url.pathname === '/api/robinhood-rpc') {
      if (request.method === 'GET') {
        return Response.json({
          status: 'ok',
          protocol: 'Quantum Hood',
          network: 'robinhood-chain-mainnet',
          chainId: 4663,
          standard: 'QRC-20',
        });
      }

      if (request.method === 'POST') {
        try {
          const body = await request.text();
          const upstream =
            url.searchParams.get('network') === 'testnet'
              ? 'https://rpc.testnet.chain.robinhood.com'
              : 'https://rpc.mainnet.chain.robinhood.com';

          const upstreamRes = await fetch(upstream, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body,
          });
          const data = await upstreamRes.text();
          return new Response(data, {
            status: upstreamRes.status,
            headers: { 'Content-Type': 'application/json' },
          });
        } catch (err) {
          return Response.json(
            {
              jsonrpc: '2.0',
              error: { code: -32603, message: 'Robinhood Chain RPC proxy error' },
              id: null,
            },
            { status: 502 }
          );
        }
      }
    }

    const response = await env.ASSETS.fetch(request);
    if (response.status === 404) {
      return env.ASSETS.fetch(new Request(new URL('/', request.url), request));
    }
    return response;
  },
};
