// Servidor de señalización PeerJS (solo presenta a los jugadores; el juego va directo entre ellos).
const { PeerServer } = require('peer');
const port = Number(process.env.PORT) || 9000;

PeerServer({
  port,
  host: '0.0.0.0',
  path: '/',
  proxied: true,                 // detrás del proxy de Render/Railway/Fly
  corsOptions: { origin: true }, // permite abrir el juego desde cualquier dominio (CrazyGames, itch, tu web...)
  allow_discovery: false,
  concurrent_limit: 5000
}, () => console.log('PeerServer escuchando en el puerto ' + port));
