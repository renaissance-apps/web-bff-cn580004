const http = require('http');

const SERVICE = 'web-bff-cn580004';
const info = () => ({ service: SERVICE, tech: 'nodejs', networkCode: 'CN580004', version: '1.0.0' });

function handler(req, res) {
  if (req.url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('ok');
  }
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(info()));
}

if (require.main === module) {
  const port = Number(process.env.PORT || 8080);
  http.createServer(handler).listen(port, () => console.log(`${SERVICE} listening on ${port}`));
}

module.exports = { info, handler };
