/**
 * Cloudflare Worker Proxy for Multi-Web Viewer
 * 
 * This worker acts as a proxy to bypass CORS and iframe restrictions.
 * It fetches content from any URL and serves it with proper headers.
 * 
 * DEPLOYMENT INSTRUCTIONS:
 * 
 * 1. Go to https://dash.cloudflare.com/
 * 2. Sign up for a free account (if you don't have one)
 * 3. Go to "Workers & Pages" in the sidebar
 * 4. Click "Create Application" → "Create Worker"
 * 5. Give it a name (e.g., "web-proxy")
 * 6. Click "Deploy"
 * 7. Click "Edit Code"
 * 8. Replace ALL the code with this file's content
 * 9. Click "Save and Deploy"
 * 10. Copy the worker URL (e.g., https://web-proxy.your-subdomain.workers.dev)
 * 11. Paste it in the visor-multi-web.html file as PROXY_URL
 * 
 * FREE TIER LIMITS:
 * - 100,000 requests per day
 * - More than enough for personal use
 */

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  // Get the URL to proxy from query parameter
  const url = new URL(request.url)
  const targetUrl = url.searchParams.get('url')
  const deviceMode = url.searchParams.get('mode') || 'desktop' // 'mobile' or 'desktop'
  
  // If no URL provided, return instructions
  if (!targetUrl) {
    return new Response(
      `
      <html>
        <head>
          <title>Multi-Web Viewer Proxy</title>
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              max-width: 800px;
              margin: 50px auto;
              padding: 20px;
              line-height: 1.6;
            }
            h1 { color: #667eea; }
            code {
              background: #f4f4f4;
              padding: 2px 6px;
              border-radius: 3px;
            }
            .example {
              background: #f9f9f9;
              padding: 15px;
              border-left: 4px solid #667eea;
              margin: 20px 0;
            }
          </style>
        </head>
        <body>
          <h1>🌐 Multi-Web Viewer Proxy</h1>
          <p>This is a proxy server for the Multi-Web Viewer.</p>
          
          <h2>Usage</h2>
          <p>Add <code>?url=</code> parameter with the URL you want to proxy:</p>
          
          <div class="example">
            <strong>Example:</strong><br>
            <code>${url.origin}/?url=https://example.com</code>
          </div>
          
          <h2>Status</h2>
          <p>✅ Proxy is running and ready to use!</p>
          
          <h2>Configuration</h2>
          <p>Copy this URL and paste it in your visor-multi-web.html file:</p>
          <div class="example">
            <code>const PROXY_URL = '${url.origin}';</code>
          </div>
        </body>
      </html>
      `,
      {
        headers: {
          'content-type': 'text/html;charset=UTF-8',
        },
      }
    )
  }
  
  try {
    // Validate URL
    let targetURL
    try {
      targetURL = new URL(targetUrl)
    } catch (e) {
      return new Response('Invalid URL', { status: 400 })
    }
    
    // Create cache key
    const cacheKey = new Request(request.url, request)
    const cache = caches.default
    
    // Try to get from cache first
    let cachedResponse = await cache.match(cacheKey)
    if (cachedResponse) {
      return cachedResponse
    }
    
    // Set User-Agent based on device mode
    const userAgents = {
      mobile: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.2 Mobile/15E148 Safari/604.1',
      desktop: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
    
    const userAgent = userAgents[deviceMode] || userAgents.desktop
    
    // Fetch the target URL with additional headers to avoid rate limiting
    const response = await fetch(targetURL.toString(), {
      method: request.method,
      headers: {
        'User-Agent': userAgent,
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Accept-Encoding': 'gzip, deflate, br',
        'DNT': '1',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Cache-Control': 'max-age=0',
      },
    })
    
    // Check for rate limiting
    if (response.status === 429) {
      return new Response(
        `
        <html>
          <head>
            <title>Rate Limited</title>
            <style>
              body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                max-width: 600px;
                margin: 50px auto;
                padding: 20px;
                text-align: center;
              }
              h1 { color: #f59e0b; }
              .warning { background: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0; }
              .btn {
                background: #667eea;
                color: white;
                padding: 10px 20px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-size: 1rem;
                margin-top: 10px;
              }
            </style>
          </head>
          <body>
            <h1>⚠️ Rate Limited</h1>
            <div class="warning">
              <strong>Too many requests to:</strong> ${targetUrl}<br>
              The target website is rate limiting requests.
            </div>
            <p>Try again in a few seconds or try a different website.</p>
            <button class="btn" onclick="location.reload()">Retry</button>
          </body>
        </html>
        `,
        {
          status: 429,
          headers: {
            'content-type': 'text/html;charset=UTF-8',
          },
        }
      )
    }
    
    // Get the response body
    let body = await response.text()
    
    // Modify HTML to fix relative URLs and remove frame-busting scripts
    if (response.headers.get('content-type')?.includes('text/html')) {
      // Remove X-Frame-Options and CSP headers by rewriting the HTML
      body = body.replace(/<head>/i, `<head><base href="${targetURL.origin}">`)
      
      // Remove frame-busting scripts
      body = body.replace(/if\s*\(\s*top\s*!==?\s*self\s*\)/gi, 'if(false)')
      body = body.replace(/if\s*\(\s*window\s*!==?\s*window\.top\s*\)/gi, 'if(false)')
      body = body.replace(/if\s*\(\s*parent\s*!==?\s*window\s*\)/gi, 'if(false)')
    }
    
    // Create new response with modified headers
    const newResponse = new Response(body, {
      status: response.status,
      statusText: response.statusText,
    })
    
    // Set headers to allow iframe embedding and CORS
    newResponse.headers.set('Access-Control-Allow-Origin', '*')
    newResponse.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    newResponse.headers.set('Access-Control-Allow-Headers', '*')
    newResponse.headers.set('Access-Control-Allow-Credentials', 'true')
    newResponse.headers.set('Access-Control-Expose-Headers', '*')
    newResponse.headers.delete('X-Frame-Options')
    newResponse.headers.delete('Content-Security-Policy')
    newResponse.headers.delete('Content-Security-Policy-Report-Only')
    newResponse.headers.set('X-Content-Type-Options', 'nosniff')
    
    // Handle preflight requests
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': '*',
        },
      })
    }
    
    // Copy content-type from original response
    const contentType = response.headers.get('content-type')
    if (contentType) {
      newResponse.headers.set('Content-Type', contentType)
    }
    
    // Add cache headers (cache for 5 minutes)
    newResponse.headers.set('Cache-Control', 'public, max-age=300')
    
    // Store in cache
    await cache.put(cacheKey, newResponse.clone())
    
    return newResponse
    
  } catch (error) {
    return new Response(
      `
      <html>
        <head>
          <title>Proxy Error</title>
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              max-width: 600px;
              margin: 50px auto;
              padding: 20px;
              text-align: center;
            }
            h1 { color: #e74c3c; }
            .error { background: #fee; padding: 15px; border-radius: 8px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <h1>❌ Proxy Error</h1>
          <div class="error">
            <strong>Could not fetch:</strong> ${targetUrl}<br>
            <strong>Error:</strong> ${error.message}
          </div>
          <p>The target website might be down or blocking requests.</p>
        </body>
      </html>
      `,
      {
        status: 500,
        headers: {
          'content-type': 'text/html;charset=UTF-8',
        },
      }
    )
  }
}
