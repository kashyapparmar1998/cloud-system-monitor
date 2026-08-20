const express = require('express');
const os = require('os');
const app = express();
const PORT = process.env.PORT || 3000;

// System Metrics Function
function getSystemMetrics() {
  const totalMem = (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2);
  const freeMem = (os.freemem() / (1024 * 1024 * 1024)).toFixed(2);
  const usedMem = (totalMem - freeMem).toFixed(2);
  const uptime = (os.uptime() / 60).toFixed(2);

  return {
    status: 'ONLINE',
    uptimeMinutes: uptime,
    totalMemoryGB: totalMem,
    usedMemoryGB: usedMem,
    freeMemoryGB: freeMem,
    platform: os.platform(),
    arch: os.arch()
  };
}

// REST API Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    timestamp: new Date().toISOString(),
    system: getSystemMetrics()
  });
});

// Beautiful Live Dashboard UI
app.get('/', (req, res) => {
  const metrics = getSystemMetrics();
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Live Cloud System Monitor</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #0f172a; color: #f8fafc; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
        .card { background: #1e293b; padding: 30px; border-radius: 16px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); width: 420px; border: 1px solid #334155; }
        h1 { font-size: 22px; color: #38bdf8; margin-top: 0; text-align: center; }
        .badge { background: #22c55e; color: #000; font-weight: bold; padding: 4px 10px; border-radius: 20px; font-size: 12px; }
        .metric { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #334155; font-size: 14px; }
        .metric:last-child { border-bottom: none; }
        .label { color: #94a3b8; }
        .val { font-weight: 600; color: #f1f5f9; }
        .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #64748b; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>⚡ System Health Monitor</h1>
        <div style="text-align: center; margin-bottom: 20px;">
          <span class="badge">● ${metrics.status}</span>
        </div>
        <div class="metric"><span class="label">OS Platform</span><span class="val">${metrics.platform} (${metrics.arch})</span></div>
        <div class="metric"><span class="label">System Uptime</span><span class="val">${metrics.uptimeMinutes} mins</span></div>
        <div class="metric"><span class="label">Total RAM</span><span class="val">${metrics.totalMemoryGB} GB</span></div>
        <div class="metric"><span class="label">Used RAM</span><span class="val">${metrics.usedMemoryGB} GB</span></div>
        <div class="metric"><span class="label">Free RAM</span><span class="val">${metrics.freeMemoryGB} GB</span></div>
        <div class="footer">DevOps CI/CD Automated Project</div>
      </div>
    </body>
    </html>
  `);
});

module.exports = { app, getSystemMetrics };

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}
