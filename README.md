# Servidor PeerJS para Seal Slam Arena

1. Sube esta carpeta a un repositorio de GitHub (los 3 archivos: package.json, server.js, README.md).
2. En https://render.com crea un "Web Service" desde ese repositorio:
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
   - Plan: Free
3. Cuando termine, Render te da una URL tipo `mi-servidor.onrender.com`.
4. Abre `https://mi-servidor.onrender.com/` en el navegador: debe mostrar un JSON con el nombre "PeerJS Server".
5. En el juego (index.html y Seal_Slam_Arena.html) pon: `const SIG_HOST='mi-servidor.onrender.com',SIG_PORT=443,SIG_PATH='/',SIG_SECURE=true;`

Nota: el plan gratuito de Render duerme el servidor tras ~15 min sin uso; la primera conexión después tarda hasta un minuto en despertarlo.
