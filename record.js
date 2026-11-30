const trackerUrl = 'https://globalhub9393.github.io/TradeinRecord/';

export async function onRequest({request}) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    return new Response(null, {status: 405, headers: {Allow: 'GET, HEAD'}});
  }

  try {
    const tracker = await fetch(trackerUrl, {method: request.method});
    if (tracker.ok && tracker.headers.get('content-type')?.includes('text/html')) {
      return new Response(tracker.body, {headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store'
      }});
    }
  } catch {
    // A failed upstream connection uses the same retry response as a failed fetch status.
  }
  return new Response(request.method === 'HEAD' ? null : 'The trade tracker is temporarily unavailable. Please try again shortly.', {
    status: 503, headers: {'Cache-Control': 'no-store', 'Retry-After': '60'}
  });
}
