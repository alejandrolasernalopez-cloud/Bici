// ============================================================================
// NODE.JS SERVER (Express + WebSocket) FOR BMX INFINITE RIDGE
// File: server.js (Node.js backend only; does not contain game HTML)
// Dependencies in package.json: express (^4.19.2) and ws (^8.17.1)
// Start: npm start -> http://localhost:3000
// ============================================================================
'use strict';

const fs = require('fs');
const http = require('http');
const path = require('path');
const express = require('express');
const { WebSocketServer, WebSocket } = require('ws');

// ----------------------------------------------------------------------------
// SERVER AND ROOM CONFIGURATION
// ----------------------------------------------------------------------------
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const MAX_ROOMS = 200;
const MAX_PLAYERS_PER_ROOM = 16;
const MAX_PAYLOAD_BYTES = 16 * 1024; // 16 KB max per WS message
const HEARTBEAT_INTERVAL_MS = 30000; // 30 s to detect dropped connections
const STATE_MIN_INTERVAL_MS = 30; // Max ~33 updates/s per client
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 5;

const app = express();
app.disable('x-powered-by');

// ----------------------------------------------------------------------------
// STATIC HTTP ROUTES (blocks direct access to server.js and package.json)
// ----------------------------------------------------------------------------
function sendFirstExisting(res, candidates, notFoundMsg) {
  for (const fileName of candidates) {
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
    'Neither index.html nor bmx_infinite_ridge.html was found next to server.js.'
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
// HTTP + WEBSOCKET SERVER
// ----------------------------------------------------------------------------
const server = http.createServer(app);
const wss = new WebSocketServer({
  server,
  maxPayload: MAX_PAYLOAD_BYTES
});

// Room map: code -> { code, seed, createdAt, clients: Map<id, { ws, info }> }
const rooms = new Map();
let nextClientId = 1;

// ----------------------------------------------------------------------------
// ROOM UTILITIES, VALIDATION AND SANITIZATION
// ----------------------------------------------------------------------------
function generateRoomCode() {
  for (let attempt = 0; attempt < 500; attempt++) {
    let code = '';
    for (let i = 0; i < CODE_LENGTH; i++) {
      code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    }
    if (!rooms.has(code)) return code;
  }
  return null;
}

function generateSeed() {
  return Math.floor(Math.random() * 9000000) + 100000;
}

function sanitizeName(value, fallback = 'Rider') {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/[\x00-\x1F\x7F]/g, '').trim().slice(0, 16);
  return cleaned || fallback;
}

function sanitizeColor(value, fallback = '#ff6b35') {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim().slice(0, 32);
  if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed)) return trimmed;
  if (/^(hsl|rgb)a?\(\s*[\d.,\s%]+\)$/.test(trimmed)) return trimmed;
  return fallback;
}

function sanitizeBikeTier(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(4, Math.floor(n)));
}

function toFiniteNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? Number(n.toFixed(3)) : fallback;
}

function sanitizeState(rawState) {
  if (!rawState || typeof rawState !== 'object' || Array.isArray(rawState)) {
    return null;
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
    roll: toFiniteNumber(rawState.roll, 0),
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
  if (typeof value !== 'string') return '';
  return value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
}

function safeSend(ws, payload) {
  if (!ws || ws.readyState !== WebSocket.OPEN) return;
  try {
    ws.send(JSON.stringify(payload));
  } catch {
    // Socket may have closed right as the message was sent
  }
}

function broadcastRoom(room, payload, excludeId = null) {
  if (!room) return;
  const serialized = JSON.stringify(payload);
  for (const [id, entry] of room.clients.entries()) {
    if (id !== excludeId && entry.ws.readyState === WebSocket.OPEN) {
      try {
        entry.ws.send(serialized);
      } catch {
        // Ignore transient failure for a closing client
      }
    }
  }
}

function buildPlayerSnapshot(id, info) {
  return {
    id,
    name: info.name,
    color: info.color,
    bikeTier: info.bikeTier,
    state: info.state
  };
}

function getOtherPlayers(room, excludeId) {
  const players = [];
  for (const [id, entry] of room.clients.entries()) {
    if (id !== excludeId) {
      players.push(buildPlayerSnapshot(id, entry.info));
    }
  }
  return players;
}

function removeFromCurrentRoom(client) {
  if (!client.roomCode) return;
  const prevCode = client.roomCode;
  client.roomCode = null;

  const room = rooms.get(prevCode);
  if (!room) return;

  room.clients.delete(client.id);
  if (room.clients.size === 0) {
    rooms.delete(prevCode);
  } else {
    broadcastRoom(room, {
      type: 'player_left',
      id: client.id,
      count: room.clients.size
    });
  }
}

// ----------------------------------------------------------------------------
// ROOM PROTOCOL HANDLERS
// ----------------------------------------------------------------------------
function handleCreateRoom(client, data) {
  const currentRoom = client.roomCode ? rooms.get(client.roomCode) : null;
  const willFreeSlot = Boolean(currentRoom && currentRoom.clients.size === 1);

  if (!willFreeSlot && rooms.size >= MAX_ROOMS) {
    safeSend(client.ws, {
      type: 'room_error',
      message: 'Maximum active rooms limit reached.'
    });
    return;
  }

  removeFromCurrentRoom(client);

  const code = generateRoomCode();
  if (!code) {
    safeSend(client.ws, {
      type: 'room_error',
      message: 'Could not generate a unique room code. Please try again.'
    });
    return;
  }

  const seed = generateSeed();
  client.info.name = sanitizeName(data?.name, client.info.name);
  client.info.color = sanitizeColor(data?.color, client.info.color);
  client.info.bikeTier = sanitizeBikeTier(data?.bikeTier);
  client.info.state = null;

  const room = {
    code,
    seed,
    createdAt: Date.now(),
    clients: new Map()
  };

  room.clients.set(client.id, { ws: client.ws, info: client.info });
  rooms.set(code, room);
  client.roomCode = code;

  safeSend(client.ws, {
    type: 'room_joined',
    code,
    seed,
    players: [],
    count: room.clients.size
  });
}

function handleJoinRoom(client, data) {
  const code = sanitizeRoomCode(data?.code);
  if (code.length < 3) {
    safeSend(client.ws, {
      type: 'room_error',
      message: 'Please enter a valid room code.'
    });
    return;
  }

  const room = rooms.get(code);
  if (!room) {
    safeSend(client.ws, {
      type: 'room_error',
      message: `Room "${code}" not found.`
    });
    return;
  }

  const alreadyInRoom = client.roomCode === code;
  if (!alreadyInRoom && room.clients.size >= MAX_PLAYERS_PER_ROOM) {
    safeSend(client.ws, {
      type: 'room_error',
      message: `Room "${code}" is full (max. ${MAX_PLAYERS_PER_ROOM} riders).`
    });
    return;
  }

  client.info.name = sanitizeName(data?.name, client.info.name);
  client.info.color = sanitizeColor(data?.color, client.info.color);
  client.info.bikeTier = sanitizeBikeTier(data?.bikeTier);

  // Avoid deleting the room if the client is already inside and is the only member
  if (!alreadyInRoom) {
    removeFromCurrentRoom(client);
    client.info.state = null;
    room.clients.set(client.id, { ws: client.ws, info: client.info });
    client.roomCode = code;
  }

  safeSend(client.ws, {
    type: 'room_joined',
    code: room.code,
    seed: room.seed,
    players: getOtherPlayers(room, client.id),
    count: room.clients.size
  });

  if (!alreadyInRoom) {
    broadcastRoom(
      room,
      {
        type: 'player_joined',
        player: buildPlayerSnapshot(client.id, client.info),
        count: room.clients.size
      },
      client.id
    );
  }
}

function handleLeaveRoom(client) {
  removeFromCurrentRoom(client);
  safeSend(client.ws, { type: 'room_left' });
}

function handleStateUpdate(client, data) {
  if (!client.roomCode) return;

  const now = Date.now();
  if (now - client.lastStateAt < STATE_MIN_INTERVAL_MS) return;

  const room = rooms.get(client.roomCode);
  if (!room) {
    client.roomCode = null;
    return;
  }

  const cleanState = sanitizeState(data?.state);
  if (!cleanState) return;

  client.lastStateAt = now;
  client.info.bikeTier = sanitizeBikeTier(data?.bikeTier);
  if (data?.name !== undefined) {
    client.info.name = sanitizeName(data.name, client.info.name);
  }
  if (data?.color !== undefined) {
    client.info.color = sanitizeColor(data.color, client.info.color);
  }
  client.info.state = cleanState;

  broadcastRoom(
    room,
    {
      type: 'player_state',
      id: client.id,
      name: client.info.name,
      color: client.info.color,
      bikeTier: client.info.bikeTier,
      state: cleanState
    },
    client.id
  );
}

// ----------------------------------------------------------------------------
// WEBSOCKET CONNECTION LIFECYCLE
// ----------------------------------------------------------------------------
wss.on('connection', (ws) => {
  ws.isAlive = true;

  const client = {
    id: `p_${nextClientId++}`,
    ws,
    roomCode: null,
    lastStateAt: 0,
    info: {
      name: 'Rider',
      color: '#ff6b35',
      bikeTier: 0,
      state: null
    }
  };

  ws.on('pong', () => {
    ws.isAlive = true;
  });

  safeSend(ws, { type: 'welcome', id: client.id });

  ws.on('message', (raw, isBinary) => {
    if (isBinary) return;

    let data;
    try {
      data = JSON.parse(raw.toString('utf8'));
    } catch {
      return;
    }

    // Strict validation to avoid TypeError with JSON null or primitives
    if (!data || typeof data !== 'object' || Array.isArray(data) || typeof data.type !== 'string') {
      return;
    }

    switch (data.type) {
      case 'create_room':
        handleCreateRoom(client, data);
        break;
      case 'join_room':
        handleJoinRoom(client, data);
        break;
      case 'leave_room':
        handleLeaveRoom(client);
        break;
      case 'state':
        handleStateUpdate(client, data);
        break;
      case 'ping':
        safeSend(ws, { type: 'pong', ts: Date.now() });
        break;
      default:
        break;
    }
  });

  ws.on('close', () => {
    removeFromCurrentRoom(client);
  });

  ws.on('error', () => {
    removeFromCurrentRoom(client);
  });
});

// ----------------------------------------------------------------------------
// HEARTBEAT: detects and drops dead connections without clean close
// ----------------------------------------------------------------------------
const heartbeatTimer = setInterval(() => {
  for (const ws of wss.clients) {
    if (ws.isAlive === false) {
      ws.terminate();
      continue;
    }
    ws.isAlive = false;
    try {
      ws.ping();
    } catch {
      ws.terminate();
    }
  }
}, HEARTBEAT_INTERVAL_MS);

wss.on('close', () => {
  clearInterval(heartbeatTimer);
});

// ----------------------------------------------------------------------------
// SERVER STARTUP AND GRACEFUL SHUTDOWN
// ----------------------------------------------------------------------------
server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error(`Error: Port ${PORT} is already in use. Close the other process or run PORT=3001 npm start.`);
  } else {
    console.error('HTTP server error:', err);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`BMX Infinite Ridge — WebSocket room server active at http://localhost:${PORT}`);
});

function shutdown() {
  clearInterval(heartbeatTimer);
  for (const ws of wss.clients) {
    try {
      ws.close(1001, 'Server shutting down');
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
