export function handler(run, demo=false) {
  return async (req,res) => {
    res.setHeader('Cache-Control','private, no-store')
    res.setHeader('Content-Type','application/json')
    const send = (status,data) => { res.statusCode=status; res.end(JSON.stringify(data)) }
    try {
      if (req.method!=='POST' || req.headers['x-tour']!=='1' ||
        req.headers['content-type']?.split(';')[0]!=='application/json' ||
        (req.headers.origin && new URL(req.headers.origin).host!==req.headers.host)) return send(403,{error:'denied'})
      let body
      try { body=req.body } catch { return send(400,{error:'invalid'}) }
      if (!body) {
        let raw=''
        req.setEncoding('utf8')
        for await (const part of req) {
          raw+=part
          if (raw.length>16000) return send(413,{error:'invalid'})
        }
        body=JSON.parse(raw)
      }
      if (typeof body==='string') body=JSON.parse(body)
      if (!body || typeof body.action!=='string' || JSON.stringify(body).length>16000) return send(400,{error:'invalid'})
      const cookies=Object.fromEntries((req.headers.cookie||'').split(';').map(c=>c.trim().split('=')))
      const result=await run(body,cookies)
      if (result.set.length) res.setHeader('Set-Cookie',result.set.map(c=>demo?c:c+'; Secure'))
      send(200,{...result.data,demo})
    } catch (err) {
      if (err.publicCode) return send(err.publicCode==='denied'?403:409,{error:err.publicCode})
      if (err instanceof SyntaxError) return send(400,{error:'invalid'})
      console.error('tour request failed',err.code || err.name)
      send(503,{error:'offline'})
    }
  }
}
