// ============================================================================
// SERVIDOR NODE.JS (Express + WebSocket) PARA BMX INFINITE RIDGE
// Archivo: servidores.js (solo backend Node.js; no contiene HTML del juego)
// Dependencias en package.json: express (^4.19.2) y ws (^8.17.1)
// Arranque: npm start -> http://localhost:3000
// ============================================================================
'use strict';

const fs = require('fs');
const http = require('http');
const ruta = require('ruta');
const express = require('express');
const { WebSocketServer, WebSocket } = require('ws');

// ----------------------------------------------------------------------------
// CONFIGURACIÓN DEL SERVIDOR Y DE SALAS
// ----------------------------------------------------------------------------
const PUERTO = Número(proceso.env.PUERTO) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const MAX_HABITACIONES = 200;
const MAX_PLAYERS_PER_ROOM = 16;
constante MAX_PAYLOAD_BYTES = 16 * 1024; // 16 KB máx. por mensaje WS
constante HEARTBEAT_INTERVAL_MS = 30000; // 30 s para detectar conexiones caídas
constante STATE_MIN_INTERVAL_MS = 30; // Máx. ~33 actualizaciones/s por cliente
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const LONGITUD_DEL_CÓDIGO = 5;

const app = express();
app.disable('x-powered-by');

// ----------------------------------------------------------------------------
// RUTAS HTTP ESTÁTICAS (bloquea acceso directo a servidores.js y package.json)
// ----------------------------------------------------------------------------
función sendFirstExisting(res, candidatos, notFoundMsg) {
  para (const fileName de candidatos) {
    const fullPath = path.join(__dirname, fileName);
    if (fs.existsSync(fullPath)) {
      return res.sendFile(fullPath);
    }
  }
  return res.status(404).type('text/plain; charset=utf-8').send(notFoundMsg);
}

app.get('/', (req, res) => {
  return sendFirstExisting(
    res,
    ['index.html', 'bmx_infinite_ridge.html'],
    'No se encontró index.html ni bmx_infinite_ridge.html junto a servidores.js.'
  );
});

app.get('/index.html', (req, res) => {
  const indexPath = path.join(__dirname, 'index.html');
  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }
  return res.redirect('/');
});

app.get('/bmx_infinite_ridge.html', (req, res) => {
  const altPath = path.join(__dirname, 'bmx_infinite_ridge.html');
  if (fs.existsSync(altPath)) {
    return res.sendFile(altPath);
  }
  return res.redirect('/');
});

app.get('/style.css', (req, res) => {
  const cssPath = path.join(__dirname, 'style.css');
  if (fs.existsSync(cssPath)) {
    return res.sendFile(cssPath);
  }
  return res.status(404).end();
});

app.get('/favicon.ico', (req, res) => res.status(204).end());

const jsDir = path.join(__dirname, 'js');
if (fs.existsSync(jsDir)) {
  app.use('/js', express.static(jsDir, { index: false, dotfiles: 'ignore' }));
}

// ----------------------------------------------------------------------------
// SERVIDOR HTTP + WEBSOCKET
// ----------------------------------------------------------------------------
const servidor = http.createServer(app);
const wss = new WebSocketServer({
  servidor,
  maxPayload: MAX_PAYLOAD_BYTES
});

// Mapa de salas: code -> { code, seed, createdAt, clients: Map<id, { ws, info }> }
const habitaciones = nuevo Mapa();
let nextClientId = 1;

// ----------------------------------------------------------------------------
// UTILIDADES DE SALAS, VALIDACIÓN Y SANEAMIENTO
// ----------------------------------------------------------------------------
función generateRoomCode() {
  para (sea intento = 0; intento < 500; intento++) {
    let código = '';
    para (sea i = 0; i < LONGITUD_DEL_CÓDIGO; i++) {
      código += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    }
    Si (!rooms.has(code)) devuelve code;
  }
  devolver nulo;
}

función generateSeed() {
  return Math.floor(Math.random() * 9000000) + 100000;
}

función sanitizeName(valor, fallback = 'Rider') {
  Si (typeof value !== 'string') devuelve un valor alternativo;
  const cleaned = value.replace(/[\x00-\x1F\x7F]/g, '').trim().slice(0, 16);
  devolver limpio || alternativa;
}

función sanitizeColor(valor, fallback = '#ff6b35') {
  Si (typeof value !== 'string') devuelve un valor alternativo;
  const recortado = valor.recortar().rebanar(0, 32);
  si (/^#[0-9a-fA-F]{3,8}$/.test(recortado)) devolver recortado;
  si (/^(hsl|rgb)a?\(\s*[\d.,\s%]+\)$/.test(recortado)) devolver recortado;
  devolver alternativa;
}

function sanitizeBikeTier(value) {
  const n = Número(valor);
  Si (!Number.isFinite(n)) devuelve 0;
  return Math.max(0, Math.min(4, Math.floor(n)));
}

función toFiniteNumber(valor, fallback = 0) {
  const n = Número(valor);
  return Number.isFinite(n) ? Number(n.toFixed(3)) : fallback;
}

function sanitizeState(rawState) {
  if (!rawState || typeof rawState !== 'object' || Array.isArray(rawState)) {
    devolver nulo;
  }
  const trickName = typeof rawState.trk === 'string'
    ? rawState.trk.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 16)
    : '';

  return {
    x: toFiniteNumber(rawState.x, 0),
    y: toFiniteNumber(rawState.y, 0),
    z: toFiniteNumber(rawState.z, 0),
    yaw: toFiniteNumber(rawState.yaw, 0),
    pitch: toFiniteNumber(rawState.pitch, 0),
    rollo: toFiniteNumber(rawState.roll, 0),
    spd: Math.max(0, Math.min(200, toFiniteNumber(rawState.spd, 0))),
    str: Math.max(-2, Math.min(2, toFiniteNumber(rawState.str, 0))),
    gnd: rawState.gnd ? 1 : 0,
    trk: trickName,
    trkT: Math.max(0, Math.min(1, toFiniteNumber(rawState.trkT, 0))),
    trb: rawState.trb ? 1 : 0,
    crs: rawState.crs ? 1 : 0
  };
}

function sanitizeRoomCode(value) {
  Si (typeof value !== 'string') devuelve '';
  valor de retorno.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
}

función safeSend(ws, payload) {
  Si (!ws || ws.readyState !== WebSocket.OPEN) regresar;
  try {
    ws.send(JSON.stringify(payload));
  } catch {
    // El enchufe pudo cerrarse justo durante el envío
  }
}

función broadcastRoom(room, payload, excludeId = null) {
  if (!room) return;
  const serializado = JSON.stringify(payload);
  para (const [id, entrada] de room.clients.entries()) {
    Si (id !== excludeId && entry.ws.readyState === WebSocket.OPEN) {
      try {
        entry.ws.send(serialized);
      } catch {
        // Ignora fallo puntual de un cliente cerrándose
      }
    }
  }
}

función buildPlayerSnapshot(id, info) {
  return {
    id,
    nombre: info.name,
    color: info.color,
    bikeTier: info.bikeTier,
    estado: info.state
  };
}

función obtenerOtrosJugadores(sala, excludeId) {
  const jugadores = [];
  para (const [id, entrada] de room.clients.entries()) {
    si (id !== excludeId) {
      jugadores.push(buildPlayerSnapshot(id, entry.info));
    }
  }
  jugadores devueltos;
}

function removeFromCurrentRoom(client) {
  if (!client.roomCode) return;
  const prevCode = client.roomCode;
  client.roomCode = null;

  const room = rooms.get(prevCode);
  if (!room) return;

  room.clients.delete(client.id);
  Si (room.clients.size === 0) {
    rooms.delete(prevCode);
  } else {
    broadcastRoom(room, {
      tipo: 'player_left',
      id: client.id,
      count: room.clients.size
    });
  }
}

// ----------------------------------------------------------------------------
// MANIPULADORES DEL PROTOCOLO DE SALAS
// ----------------------------------------------------------------------------
función handleCreateRoom(cliente, datos) {
  const currentRoom = client.roomCode ? rooms.get(client.roomCode) : null;
  const willFreeSlot = Boolean(currentRoom && currentRoom.clients.size === 1);

  Si (!willFreeSlot && rooms.size >= MAX_ROOMS) {
    safeSend(client.ws, {
      tipo: 'room_error',
      mensaje: 'Se ha alcanzado el límite máximo de salas activas.'
    });
    devolver;
  }

  removeFromCurrentRoom(cliente);

  const código = generarCódigoDeHabitación();
  if (!code) {
    safeSend(client.ws, {
      tipo: 'room_error',
      mensaje: 'No se pudo generar un código de sala único. Inténtalo de nuevo.'
    });
    devolver;
  }

  const semilla = generarSemilla();
  client.info.name = sanitizeName(data.name, client.info.name);
  cliente.info.color = sanitizeColor(data.color, cliente.info.color);
  client.info.bikeTier = sanitizeBikeTier(data.bikeTier);
  client.info.state = null;

  const habitación = {
    código,
    semilla,
    createdAt: Date.now(),
    clientes: nuevo Mapa()
  };

  room.clients.set(client.id, { ws: client.ws, info: client.info });
  rooms.set(code, room);
  client.roomCode = código;

  safeSend(client.ws, {
    tipo: 'room_joined',
    código,
    semilla,
    jugadores: [],
    count: room.clients.size
  });
}

función handleJoinRoom(cliente, datos) {
  const código = sanitizarCódigoDeHabitación(datos.código);
  Si (code.length < 3) {
    safeSend(client.ws, {
      tipo: 'room_error',
      mensaje: 'Introduce un código de sala válido.'
    });
    devolver;
  }

  const room = rooms.get(code);
  if (!room) {
    safeSend(client.ws, {
      tipo: 'room_error',
      mensaje: `Sala "${code}" no encontrada.`
    });
    devolver;
  }

  const alreadyInRoom = client.roomCode === code;
  Si (!alreadyInRoom && room.clients.size >= MAX_PLAYERS_PER_ROOM) {
    safeSend(client.ws, {
      tipo: 'room_error',
      mensaje: `La sala "${code}" está llena (máx. ${MAX_PLAYERS_PER_ROOM} jinetes).`
    });
    devolver;
  }

  client.info.name = sanitizeName(data.name, client.info.name);
  cliente.info.color = sanitizeColor(data.color, cliente.info.color);
  client.info.bikeTier = sanitizeBikeTier(data.bikeTier);

  // Evita borrar la sala si el cliente ya está dentro y es el único miembro
  if (!alreadyInRoom) {
    removeFromCurrentRoom(cliente);
    client.info.state = null;
    room.clients.set(client.id, { ws: client.ws, info: client.info });
    client.roomCode = código;
  }

  safeSend(client.ws, {
    tipo: 'room_joined',
    código: room.code,
    semilla: room.seed,
    jugadores: getOtherPlayers(room, client.id),
    count: room.clients.size
  });

  if (!alreadyInRoom) {
    BroadcastRoom(
      habitación,
      {
        tipo: 'player_joined',
        jugador: buildPlayerSnapshot(client.id, client.info),
        count: room.clients.size
      },
      client.id
    );
  }
}

function handleLeaveRoom(client) {
  removeFromCurrentRoom(cliente);
  safeSend(client.ws, { type: 'room_left' });
}

función handleStateUpdate(cliente, datos) {
  if (!client.roomCode) return;

  const ahora = Fecha.ahora();
  si (ahora - cliente.últimoEstadoEn < ESTADO_MIN_INTERVALO_MS) regresar;

  const room = rooms.get(client.roomCode);
  if (!room) {
    client.roomCode = null;
    devolver;
  }

  const cleanState = sanitizeState(data.state);
  if (!cleanState) return;

  client.lastStateAt = now;
  client.info.bikeTier = sanitizeBikeTier(data.bikeTier);
  Si (data.name !== undefined) {
    client.info.name = sanitizeName(data.name, client.info.name);
  }
  si (data.color !== undefined) {
    cliente.info.color = sanitizeColor(data.color, cliente.info.color);
  }
  client.info.state = cleanState;

  BroadcastRoom(
    habitación,
    {
      tipo: 'player_state',
      id: client.id,
      nombre: client.info.name,
      color: client.info.color,
      bikeTier: client.info.bikeTier,
      estado: estado limpio
    },
    client.id
  );
}

// ----------------------------------------------------------------------------
// CICLO DE CONEXIÓN WEBSOCKET
// ----------------------------------------------------------------------------
wss.on('connection', (ws) => {
  ws.isAlive = true;

  const cliente = {
    id: `p_${nextClientId++}`,
    ws,
    roomCode: null,
    lastStateAt: 0,
    info: {
      nombre: 'Rider',
      color: '#ff6b35',
      bikeTier: 0,
      estado: nulo
    }
  };

  ws.on('pong', () => {
    ws.isAlive = true;
  });

  safeSend(ws, { type: 'welcome', id: client.id });

  ws.on('mensaje', (sin formato, esBinario) => {
    if (isBinary) return;

    let data;
    try {
      datos = JSON.parse(raw.toString('utf8'));
    } catch {
      devolver;
    }

    // Validación estricta para evitar TypeError con JSON null o primitivos
    if (!data || typeof data !== 'object' || Array.isArray(data) || typeof data.type !== 'string') {
      devolver;
    }

    switch (data.type) {
      caso 'create_room':
        handleCreateRoom(cliente, datos);
        break;
      caso 'join_room':
        handleJoinRoom(cliente, datos);
        break;
      caso 'salir_de_la_habitación':
        handleLeaveRoom(cliente);
        break;
      caso 'estado':
        handleStateUpdate(cliente, datos);
        break;
      caso 'ping':
        safeSend(ws, { type: 'pong', ts: Date.now() });
        break;
      predeterminado:
        break;
    }
  });

  ws.on('close', () => {
    removeFromCurrentRoom(cliente);
  });

  ws.on('error', () => {
    removeFromCurrentRoom(cliente);
  });
});

// ----------------------------------------------------------------------------
// HEARTBEAT: detecta y expulsa clientes caídos sin cierre limpio
// ----------------------------------------------------------------------------
const heartbeatTimer = setInterval(() => {
  para (const ws de wss.clients) {
    Si (ws.isAlive === falso) {
      ws.terminate();
      continuar;
    }
    ws.isAlive = false;
    try {
      ws.ping();
    } catch {
      ws.terminate();
    }
  }
}, INTERVALO_LATIDO_MS);

wss.on('close', () => {
  clearInterval(heartbeatTimer);
});

// ----------------------------------------------------------------------------
// ARRANQUE Y CIERRE CONTROLADO DEL SERVIDOR
// ----------------------------------------------------------------------------
servidor.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error(`Error: El puerto ${PORT} ya está en uso. Cierra el otro proceso o usa PORT=3001 npm start.`);
  } else {
    console.error('Error en el servidor HTTP:', err);
  }
  process.exit(1);
});

servidor.listen(PUERTO, HOST, () => {
  console.log(`BMX Infinite Ridge — Servidor WebSocket de salas activo en http://localhost:${PORT}`);
});

función shutdown() {
  clearInterval(heartbeatTimer);
  para (const ws de wss.clients) {
    try {
      ws.close(1001, 'Servidor cerrándose');
    } catch {
      ws.terminate();
    }
  }
  wss.close(() => {
    server.close(() => process.exit(0));
  });
  setTimeout(() => process.exit(0), 2000).unref();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
