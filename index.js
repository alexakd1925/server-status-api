const express = require('express');
const os = require('os');
const app = express();
const port = 8090;

app.get('/health', (req, res) => {
  res.json({
    status: "OK",
    message: "El servidor de infraestructura está operando correctamente.",
    hostname: os.hostname(),
    platform: os.platform(),
    timestamp: new Date().toISOString()
  });
});

app.listen(port, () => {
  console.log(`[API START] Escuchando en el puerto ${port}`);
});
