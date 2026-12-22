<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BMX Infinite Ridge — 4 Biomas Procedurales</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <style>
    :root {
      --bg-glass: rgba(14, 18, 24, 0.78);
      --border-glass: rgba(255, 255, 255, 0.16);
      --text-main: #f4f7fb;
      --text-muted: #a9b7ca;
      --accent: #ff6b2b;
      --gold: #f5b942;
      --cyan: #31d0ff;
      --green: #3ddc84;
      --danger: #ef476f;
    }

    * {
      box-sizing: border-box;
      user-select: none;
    }

    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #10151c;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      color: var(--text-main);
    }

    #game-container {
      position: fixed;
      inset: 0;
    }

    #game-container canvas {
      display: block;
      width: 100%;
      height: 100%;
    }

    #hud {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 10;
    }

    .glass-panel {
      background: var(--bg-glass);
      border: 1px solid var(--border-glass);
      border-radius: 12px;
      backdrop-filter: blur(8px);
      pointer-events: auto;
    }

    .hidden {
      display: none !important;
    }

    .btn {
      background: rgba(255, 255, 255, 0.11);
      color: var(--text-main);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      padding: 6px 11px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.1s, background 0.15s;
    }
    .btn:hover { background: rgba(255, 255, 255, 0.22); }
    .btn:active { transform: scale(0.96); }
    .btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .btn-accent { background: var(--accent); border-color: #ff8c5a; color: #fff; }
    .btn-accent:hover { background: #ff7e45; }
    .btn-gold { background: rgba(245, 185, 66, 0.2); border-color: var(--gold); color: var(--gold); }
    .btn-gold:hover { background: rgba(245, 185, 66, 0.34); }
    .btn-mini {
      background: rgba(255, 255, 255, 0.14);
      color: #fff;
      border: none;
      border-radius: 6px;
      padding: 3px 8px;
      font-size: 11px;
      cursor: pointer;
    }
    .btn-mini:hover { background: rgba(255, 255, 255, 0.26); }
    .btn-danger { background: rgba(239, 71, 111, 0.25); color: #ff9cb3; border: 1px solid rgba(239, 71, 111, 0.5); }

    input[type="text"] {
      background: rgba(0, 0, 0, 0.45);
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 7px;
      padding: 6px 8px;
      font-size: 12px;
      outline: none;
      user-select: text;
    }
    input[type="text"]:focus { border-color: var(--cyan); }

    /* Multijugador (arriba izquierda) */
    #mp-panel {
      position: absolute;
      top: 12px;
      left: 12px;
      padding: 9px 11px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      max-width: calc(100vw - 24px);
    }
    .mp-row {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    #input-room-code {
      width: 78px;
      text-transform: uppercase;
      text-align: center;
      letter-spacing: 1px;
      font-weight: 700;
    }
    .mp-active {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      flex-wrap: wrap;
    }
    .badge-live { color: var(--green); font-weight: 600; }
    .mp-status { font-size: 11px; color: var(--text-muted); }

    /* Trucos (arriba centro) */
    #trick-hud {
      position: absolute;
      top: 16px;
      left: 50%;
      transform: translateX(-50%);
      text-align: center;
      pointer-events: none;
    }
    #trick-live {
      background: rgba(14, 18, 24, 0.84);
      border: 1px solid rgba(49, 208, 255, 0.5);
      border-radius: 20px;
      padding: 6px 16px;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      letter-spacing: 0.5px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
    }
    #trick-name { color: #fff; font-size: 14px; }
    #trick-mult { color: var(--cyan); font-size: 15px; }
    #trick-preview { color: var(--gold); font-size: 13px; }
    #trick-result {
      margin-top: 6px;
      font-size: 15px;
      font-weight: 800;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.88);
    }
    #trick-result.clean { color: var(--green); }
    #trick-result.sketchy { color: var(--gold); }
    #trick-result.fail { color: var(--danger); }

    /* Arriba derecha: monedas + minimapa circular de biomas */
    #top-right {
      position: absolute;
      top: 12px;
      right: 12px;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
    }
    .hud-actions {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 6px 9px;
    }
    .coin-box {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 16px;
      font-weight: 800;
      color: var(--gold);
      padding-right: 4px;
    }
    .coin-icon { font-size: 14px; }

    .minimap-wrap {
      padding: 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      width: 186px;
    }
    #minimap {
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.28);
      background: #141a22;
      display: block;
      width: 168px;
      height: 168px;
      box-shadow: inset 0 0 12px rgba(0, 0, 0, 0.5);
    }
    #biome-badge {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      font-weight: 700;
      color: #fff;
      background: rgba(0, 0, 0, 0.35);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 999px;
      padding: 3px 9px;
      width: 100%;
      justify-content: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    #biome-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      flex-shrink: 0;
      background: #c99b5e;
    }
    #biome-legend {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3px 8px;
      width: 100%;
      font-size: 10px;
      color: var(--text-muted);
      padding: 0 2px;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .legend-swatch {
      width: 8px;
      height: 8px;
      border-radius: 2px;
      flex-shrink: 0;
    }
    #compass-hint {
      font-size: 11px;
      color: var(--text-muted);
      text-align: center;
    }

    /* HUD Carrera */
    #race-hud {
      position: absolute;
      top: 72px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 7px 14px;
      font-size: 13px;
    }
    .race-pos strong { font-size: 20px; color: var(--gold); }
    .race-cp strong { font-size: 16px; color: var(--cyan); }
    .race-time { font-variant-numeric: tabular-nums; font-weight: 700; }

    /* Indicador radial de carga de carrera (5s) */
    #ring-charge-ui {
      position: absolute;
      top: 34%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 148px;
      height: 148px;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }
    #ring-charge-ui svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }
    .ring-bg { fill: rgba(10, 14, 20, 0.72); stroke: rgba(255, 255, 255, 0.16); stroke-width: 7; }
    .ring-fg {
      fill: none;
      stroke: var(--cyan);
      stroke-width: 7;
      stroke-linecap: round;
      stroke-dasharray: 314.16;
      stroke-dashoffset: 314.16;
      transition: stroke-dashoffset 0.05s linear;
    }
    .ring-text { text-align: center; z-index: 2; }
    .ring-title { font-size: 10px; font-weight: 800; color: var(--cyan); letter-spacing: 0.7px; }
    #ring-seconds { font-size: 24px; font-weight: 900; }
    .ring-sub { font-size: 10px; color: var(--text-muted); }

    #race-banner {
      position: absolute;
      top: 26%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 54px;
      font-weight: 900;
      letter-spacing: 2px;
      color: #fff;
      text-shadow: 0 4px 24px rgba(0, 0, 0, 0.9), 0 0 18px rgba(49, 208, 255, 0.7);
      pointer-events: none;
    }

    /* Abajo derecha: Velocidad y Turbo */
    #bottom-right {
      position: absolute;
      bottom: 14px;
      right: 14px;
      width: 208px;
      padding: 10px 13px;
    }
    .speed-row {
      display: flex;
      align-items: baseline;
      justify-content: flex-end;
      gap: 6px;
    }
    #hud-speed { font-size: 34px; font-weight: 900; line-height: 1; font-variant-numeric: tabular-nums; }
    .unit { font-size: 11px; color: var(--text-muted); font-weight: 700; }
    .bike-tag {
      text-align: right;
      font-size: 11px;
      color: var(--gold);
      margin-bottom: 7px;
      font-weight: 600;
    }
    .bar-group { margin-top: 6px; }
    .bar-label {
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      font-weight: 700;
      color: var(--text-muted);
      margin-bottom: 3px;
    }
    .bar-track {
      height: 7px;
      background: rgba(255, 255, 255, 0.12);
      border-radius: 4px;
      overflow: hidden;
    }
    .bar-fill { height: 100%; width: 0%; transition: width 0.05s linear; }
    .bar-fill.hop { background: linear-gradient(90deg, var(--green), var(--gold)); }
    .bar-fill.turbo { background: linear-gradient(90deg, var(--cyan), #ff6b2b); }

    /* Controles rápidos (abajo izquierda) */
    #controls-hint {
      position: absolute;
      bottom: 14px;
      left: 14px;
      padding: 7px 11px;
      display: flex;
      flex-wrap: wrap;
      gap: 9px;
      font-size: 11px;
      color: var(--text-muted);
      max-width: min(540px, calc(100vw - 245px));
      pointer-events: none;
    }
    #controls-hint b { color: #fff; }

    /* Modales */
    .modal {
      position: fixed;
      inset: 0;
      background: rgba(6, 9, 14, 0.72);
      backdrop-filter: blur(6px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 50;
    }
    .modal-card {
      background: #141a23;
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 14px;
      padding: 20px 22px;
      width: min(860px, 92vw);
      max-height: 88vh;
      overflow-y: auto;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
    }
    .pause-card, .result-card { width: min(500px, 92vw); }
    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 14px;
      gap: 12px;
    }
    .modal-header h2, .pause-card h2, .result-card h2 { margin: 0 0 4px 0; font-size: 20px; }
    .muted { color: var(--text-muted); font-size: 13px; margin: 0; }
    .shop-balance { font-size: 16px; color: var(--gold); white-space: nowrap; }

    .shop-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(225px, 1fr));
      gap: 12px;
    }
    .bike-card {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 10px;
      padding: 13px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .bike-card.equipped { border-color: var(--green); background: rgba(61, 220, 132, 0.08); }
    .bike-card.ultimate { border-color: var(--gold); box-shadow: inset 0 0 24px rgba(245, 185, 66, 0.12); }
    .bike-card-head { display: flex; justify-content: space-between; align-items: center; }
    .bike-swatch {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.6);
    }
    .bike-title { font-weight: 800; font-size: 15px; }
    .bike-desc { font-size: 11px; color: var(--text-muted); min-height: 30px; }
    .stat-row { display: flex; align-items: center; gap: 6px; font-size: 11px; }
    .stat-row span { width: 72px; color: var(--text-muted); }
    .stat-bar { flex: 1; height: 5px; background: rgba(255, 255, 255, 0.12); border-radius: 3px; overflow: hidden; }
    .stat-bar i { display: block; height: 100%; background: var(--cyan); }
    .bike-card.ultimate .stat-bar i { background: linear-gradient(90deg, var(--gold), var(--accent)); }
    .bike-price-row { display: flex; justify-content: space-between; align-items: center; margin-top: 6px; }
    .price-tag { font-weight: 800; color: var(--gold); font-size: 14px; }

    .modal-footer { display: flex; justify-content: flex-end; margin-top: 16px; }
    .pause-field { display: flex; flex-direction: column; gap: 6px; margin: 14px 0; }
    .pause-field label { font-size: 12px; color: var(--text-muted); }
    .controls-summary {
      background: rgba(0, 0, 0, 0.3);
      border-radius: 8px;
      padding: 10px 12px;
      font-size: 12px;
      line-height: 1.5;
      color: var(--text-muted);
    }
    .controls-summary b { color: #fff; }
    .pause-actions { display: flex; gap: 10px; margin-top: 16px; flex-wrap: wrap; }

    .res-table { margin-top: 12px; display: flex; flex-direction: column; gap: 6px; }
    .res-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 10px;
      border-radius: 7px;
      background: rgba(255, 255, 255, 0.05);
      font-size: 13px;
    }
    .res-row.is-player { background: rgba(49, 208, 255, 0.18); border: 1px solid rgba(49, 208, 255, 0.5); font-weight: 700; }

    @media (max-width: 720px) {
      #controls-hint { display: none; }
      .minimap-wrap { width: 144px; }
      #minimap { width: 126px; height: 126px; }
      #bottom-right { width: 168px; }
    }
  </style>
</head>
<body>
  <div id="game-container"></div>

  <div id="hud">
    <!-- Multijugador (arriba izquierda) -->
    <div id="mp-panel" class="glass-panel">
      <div class="mp-row">
        <button id="btn-create-room" class="btn btn-accent">Crear sala</button>
        <input id="input-room-code" type="text" maxlength="5" placeholder="CÓDIGO" autocomplete="off" />
        <button id="btn-join-room" class="btn">Unirse</button>
      </div>
      <div id="mp-active-bar" class="mp-active hidden">
        <span class="badge-live">● SALA <strong id="mp-code-label">-----</strong></span>
        <span id="mp-count-label">1 rider</span>
        <button id="btn-copy-code" class="btn-mini" title="Copiar código">Copiar</button>
        <button id="btn-leave-room" class="btn-mini btn-danger">Salir</button>
      </div>
      <div id="mp-status" class="mp-status">Modo solitario</div>
    </div>

    <!-- Indicador discreto de trucos -->
    <div id="trick-hud">
      <div id="trick-live" class="hidden">
        <span id="trick-name">BARSPIN</span>
        <span id="trick-mult">x1</span>
        <span id="trick-preview">+85</span>
      </div>
      <div id="trick-result" class="hidden"></div>
    </div>

    <!-- Monedas, Tienda, Pausa y Minimapa circular de Biomas -->
    <div id="top-right">
      <div class="hud-actions glass-panel">
        <div class="coin-box">
          <span class="coin-icon">●</span>
          <span id="hud-coins">0</span>
        </div>
        <button id="btn-shop" class="btn btn-gold">Tienda [T]</button>
        <button id="btn-pause" class="btn">Pausa [Esc]</button>
      </div>
      <div class="minimap-wrap glass-panel">
        <canvas id="minimap" width="168" height="168"></canvas>
        <div id="biome-badge">
          <span id="biome-dot"></span>
          <span id="biome-text">Desierto · Clásico</span>
        </div>
        <div id="biome-legend">
          <div class="legend-item"><span class="legend-swatch" style="background:#c99b5e"></span>Desierto</div>
          <div class="legend-item"><span class="legend-swatch" style="background:#3a7d4a"></span>Bosque</div>
          <div class="legend-item"><span class="legend-swatch" style="background:#f294bd"></span>Sakura</div>
          <div class="legend-item"><span class="legend-swatch" style="background:#dcedff"></span>Nevado</div>
        </div>
        <div id="compass-hint">Aro carrera: -- m</div>
      </div>
    </div>

    <!-- Panel de carrera activa -->
    <div id="race-hud" class="glass-panel hidden">
      <div class="race-pos">POS <strong id="race-pos-val">1</strong><span>/6</span></div>
      <div class="race-cp">ARO <strong id="race-cp-val">0</strong>/<span id="race-cp-total">10</span></div>
      <div class="race-time" id="race-time-val">00:00.0</div>
      <button id="btn-abort-race" class="btn-mini btn-danger">Abandonar</button>
    </div>

    <!-- Carga radial de 5s para iniciar carrera -->
    <div id="ring-charge-ui" class="hidden">
      <svg viewBox="0 0 120 120">
        <circle class="ring-bg" cx="60" cy="60" r="50"></circle>
        <circle id="ring-progress" class="ring-fg" cx="60" cy="60" r="50"></circle>
      </svg>
      <div class="ring-text">
        <div class="ring-title">INICIANDO CARRERA</div>
        <div id="ring-seconds">5.0s</div>
        <div class="ring-sub">Mantente dentro del aro</div>
      </div>
    </div>

    <div id="race-banner" class="hidden"></div>

    <!-- Velocímetro y Turbo -->
    <div id="bottom-right" class="glass-panel">
      <div class="speed-row">
        <span id="hud-speed">0</span>
        <span class="unit">KM/H</span>
      </div>
      <div class="bike-tag" id="hud-bike-name">Rusty Street</div>
      <div class="bar-group">
        <div class="bar-label"><span>SALTO</span><span id="hud-state-badge">TIERRA</span></div>
        <div class="bar-track"><div id="hop-bar" class="bar-fill hop"></div></div>
      </div>
      <div id="turbo-group" class="bar-group hidden">
        <div class="bar-label"><span>TURBO [F / E]</span><span id="hud-turbo-pct">100%</span></div>
        <div class="bar-track"><div id="turbo-bar" class="bar-fill turbo"></div></div>
      </div>
    </div>

    <!-- Ayuda de controles -->
    <div id="controls-hint" class="glass-panel">
      <span><b>W/S</b> Pedal/Freno</span>
      <span><b>A/D</b> Giro/Aire</span>
      <span><b>Espacio</b> Bunny Hop</span>
      <span><b>Q/E</b> Peso / Manual</span>
      <span><b>J K L U I</b> Trucos</span>
      <span><b>Shift/B</b> Freno Del.</span>
      <span><b>F/E</b> Turbo</span>
      <span><b>R</b> Reubicar</span>
    </div>
  </div>

  <!-- MODAL TIENDA -->
  <div id="modal-shop" class="modal hidden">
    <div class="modal-card shop-card">
      <div class="modal-header">
        <div>
          <h2>TALLER Y TIENDA BMX</h2>
          <p class="muted">Mejora agarre, aceleración, rebote y desbloquea la bicicleta definitiva con turbo.</p>
        </div>
        <div class="shop-balance">Monedas: <strong id="shop-coins">0</strong></div>
      </div>
      <div id="shop-list" class="shop-grid"></div>
      <div class="modal-footer">
        <button id="btn-close-shop" class="btn btn-accent">Volver a rodar</button>
      </div>
    </div>
  </div>

  <!-- MODAL PAUSA -->
  <div id="modal-pause" class="modal hidden">
    <div class="modal-card pause-card">
      <h2>PAUSA</h2>
      <div class="pause-field">
        <label for="input-player-name">Nombre del rider (salas)</label>
        <input id="input-player-name" type="text" maxlength="16" placeholder="Tu nombre" />
      </div>
      <div class="controls-summary">
        <p><b>Biomas:</b> Desierto (clásico) · Bosque (+derrape) · Sakura (baja gravedad) · Nevado (montañas gigantes)</p>
        <p><b>Conducción:</b> W/↑ Pedalea · S/↓ Freno trasero/derrape · Shift/B Freno delantero · A/D Girar</p>
        <p><b>Peso y Salto:</b> Mantén Espacio y suelta para Bunny Hop · Q Inclinar atrás (Manual) · E Inclinar adelante (Bombeo) / Turbo</p>
        <p><b>En el aire:</b> W/S Frontflip/Backflip · A/D 360° · J Barspin · K Tailwhip · L Superman · U No-Hander · I Tabletop (o 1–5)</p>
        <p><b>Turbo (Apex Turbo X):</b> F o E · <b>Mando:</b> RT Acelera · LT Freno · LB Freno del. · RB Turbo · A Salto</p>
      </div>
      <div class="pause-actions">
        <button id="btn-resume" class="btn btn-accent">Continuar</button>
        <button id="btn-reset-pos" class="btn">Reubicar [R]</button>
        <button id="btn-mute" class="btn">Sonido: ON</button>
      </div>
    </div>
  </div>

  <!-- MODAL RESULTADO CARRERA -->
  <div id="modal-race-result" class="modal hidden">
    <div class="modal-card result-card">
      <h2 id="res-title">¡CARRERA TERMINADA!</h2>
      <p id="res-subtitle" class="muted"></p>
      <div id="res-table" class="res-table"></div>
      <div class="modal-footer">
        <button id="btn-close-result" class="btn btn-accent">Seguir explorando</button>
      </div>
    </div>
  </div>

  <script>
    (function () {
      'use strict';

      // ======================================================================
      // 1. CONFIGURACIÓN CENTRAL Y CONSTANTES DE JUGABILIDAD
      // ======================================================================
      const WORLD_CONFIG = {
        CHUNK_SIZE: 80,
        CHUNK_SEGMENTS: 32,
        VIEW_RADIUS: 3,
        MAX_CHUNKS_PER_FRAME: 2,
        RACE_CELL_SIZE: 260,
        START_RING_RADIUS: 7.5,
        START_RING_HOLD_TIME: 5.0,
        BIOME_CELL_SIZE: 240,
        BIOME_WARP_AMP: 32
      };

      const PHYSICS_CONFIG = {
        FIXED_DT: 1 / 60,
        GRAVITY: 19.5,            // Gravedad base (Desierto/Bosque/Nevado)
        SAKURA_GRAVITY: 10.8,     // Baja gravedad en el bioma Sakura
        FOREST_GRIP_MULT: 0.40,   // Mayor derrape en el bioma Bosque
        WHEELBASE: 1.15,
        WHEEL_RADIUS: 0.34,
        SUSPENSION_REST: 0.22,
        AIR_DRAG: 0.008,
        ROLL_RESIST: 0.32,
        CLEAN_LAND_DOT: 0.84,
        SKETCHY_LAND_DOT: 0.62,
        CLEAN_YAW_DIFF: 0.42,
        SKETCHY_YAW_DIFF: 0.85,
        CRASH_DURATION: 1.55
      };

      const BIOME_META = {
        desert: {
          key: 'desert',
          name: 'Desierto',
          effect: 'CLÁSICO',
          colorHex: '#c99b5e',
          sky: 0x9ec6e0,
          fogDensity: 0.0022,
          hemiSky: 0xd9f0ff,
          hemiGround: 0x7b5c3e,
          kickerColor: 0xb28758,
          dustColor: 0xcbb08c,
          skidColor: 0x4b3826
        },
        forest: {
          key: 'forest',
          name: 'Bosque',
          effect: 'MÁS DERRAPE',
          colorHex: '#3a7d4a',
          sky: 0x8fb8a6,
          fogDensity: 0.0026,
          hemiSky: 0xcde6d8,
          hemiGround: 0x3f5e36,
          kickerColor: 0x7a5c42,
          dustColor: 0x735b44,
          skidColor: 0x261d14
        },
        sakura: {
          key: 'sakura',
          name: 'Sakura',
          effect: 'BAJA GRAVEDAD',
          colorHex: '#f294bd',
          sky: 0xf2cadc,
          fogDensity: 0.0023,
          hemiSky: 0xffe6f0,
          hemiGround: 0xc98fa8,
          kickerColor: 0xd49db2,
          dustColor: 0xf7b9d4,
          skidColor: 0x8a5b6f
        },
        snow: {
          key: 'snow',
          name: 'Nevado',
          effect: 'MONTAÑAS GIGANTES',
          colorHex: '#dcedff',
          sky: 0xcfe4f5,
          fogDensity: 0.0016,
          hemiSky: 0xf0f7ff,
          hemiGround: 0x99b3cc,
          kickerColor: 0xe6f1fc,
          dustColor: 0xf2f8ff,
          skidColor: 0x9dbcd9
        }
      };

      const BIOME_KEYS = ['desert', 'forest', 'sakura', 'snow'];

      const TRICK_CONFIG = {
        MIN_COINS: 50,
        MAX_COINS: 350,
        MIN_AIR_HEIGHT: 0.85,
        LIST: {
          barspin:  { label: 'BARSPIN',   base: 42, duration: 0.46, key: 'KeyJ' },
          tailwhip: { label: 'TAILWHIP',  base: 58, duration: 0.58, key: 'KeyK' },
          superman: { label: 'SUPERMAN',  base: 64, duration: 0.64, key: 'KeyL' },
          nohander: { label: 'NO-HANDER', base: 46, duration: 0.48, key: 'KeyU' },
          tabletop: { label: 'TABLETOP',  base: 52, duration: 0.52, key: 'KeyI' }
        }
      };

      const RACE_CONFIG = {
        CHECKPOINTS: 10,
        CHECKPOINT_SPACING: 68,
        CHECKPOINT_RADIUS: 8.5,
        AI_COUNT: 5,
        REWARD_1ST: 500,
        REWARD_2ND: 150,
        REWARD_3RD: 75,
        COUNTDOWN_SECONDS: 3.0
      };

      const NET_CONFIG = {
        SEND_INTERVAL: 1 / 18,
        INTERP_SPEED: 12.0,
        STALE_MS: 8000
      };

      const BIKE_CATALOG = [
        {
          id: 0,
          name: 'Rusty Street',
          price: 0,
          desc: 'Acero pesado de batalla. Noble para aprender trucos y bombas.',
          frameColor: 0xc95f3c,
          accentColor: 0x3b424c,
          rimColor: 0x9aa3ad,
          accel: 16.5,
          topSpeed: 24.0,
          grip: 7.2,
          airControl: 1.0,
          hopForce: 13.4,
          hasTurbo: false
        },
        {
          id: 1,
          name: 'Dirt Hopper',
          price: 450,
          desc: 'Cuadro cromoly ligero con cubiertas taqueadas para tierra suelta.',
          frameColor: 0x2ea87e,
          accentColor: 0xe6f2ec,
          rimColor: 0x222830,
          accel: 19.5,
          topSpeed: 27.5,
          grip: 8.4,
          airControl: 1.15,
          hopForce: 14.6,
          hasTurbo: false
        },
        {
          id: 2,
          name: 'Trail Blazer',
          price: 1500,
          desc: 'Geometría de slopestyle: más rebote, estabilidad aérea y agarre en curva.',
          frameColor: 0x2684ff,
          accentColor: 0xffd166,
          rimColor: 0xd9e4f5,
          accel: 23.0,
          topSpeed: 31.0,
          grip: 9.6,
          airControl: 1.32,
          hopForce: 15.9,
          hasTurbo: false
        },
        {
          id: 3,
          name: 'Carbon Pro',
          price: 4200,
          desc: 'Monocasco de carbono de competición. Aceleración explosiva y giros quirúrgicos.',
          frameColor: 0x232731,
          accentColor: 0xff4d6d,
          rimColor: 0xff4d6d,
          accel: 26.8,
          topSpeed: 35.0,
          grip: 11.0,
          airControl: 1.5,
          hopForce: 17.3,
          hasTurbo: false
        },
        {
          id: 4,
          name: 'Apex Turbo X',
          price: 10000,
          desc: 'La leyenda definitiva. Chasis oro/carbono con TURBO recargable por trucos y aros.',
          frameColor: 0xf5b942,
          accentColor: 0x31d0ff,
          rimColor: 0xf5b942,
          accel: 31.0,
          topSpeed: 39.5,
          grip: 12.6,
          airControl: 1.72,
          hopForce: 18.8,
          hasTurbo: true,
          turboBoost: 24.0,
          turboTopSpeed: 54.0
        }
      ];

      // ======================================================================
      // 2. MOTOR DE SONIDO PROCEDURAL (Web Audio API)
      // ======================================================================
      class AudioEngine {
        constructor() {
          this.ctx = null;
          this.muted = false;
          this.initialized = false;
          this.rollGain = null;
          this.rollFilter = null;
          this.skidGain = null;
          this.turboGain = null;
          this.turboOsc = null;
        }

        unlock() {
          if (this.initialized) {
            try {
              if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
            } catch (e) {}
            return;
          }
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;

          try {
            this.ctx = new AudioCtx();
            this.initialized = true;

            const length = this.ctx.sampleRate * 2;
            const noiseBuf = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
            const data = noiseBuf.getChannelData(0);
            for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;

            const rollSrc = this.ctx.createBufferSource();
            rollSrc.buffer = noiseBuf;
            rollSrc.loop = true;
            this.rollFilter = this.ctx.createBiquadFilter();
            this.rollFilter.type = 'bandpass';
            this.rollFilter.frequency.value = 260;
            this.rollFilter.Q.value = 0.9;
            this.rollGain = this.ctx.createGain();
            this.rollGain.gain.value = 0;
            rollSrc.connect(this.rollFilter).connect(this.rollGain).connect(this.ctx.destination);
            rollSrc.start();

            const skidSrc = this.ctx.createBufferSource();
            skidSrc.buffer = noiseBuf;
            skidSrc.loop = true;
            const skidFilter = this.ctx.createBiquadFilter();
            skidFilter.type = 'highpass';
            skidFilter.frequency.value = 950;
            this.skidGain = this.ctx.createGain();
            this.skidGain.gain.value = 0;
            skidSrc.connect(skidFilter).connect(this.skidGain).connect(this.ctx.destination);
            skidSrc.start();

            const turboNoise = this.ctx.createBufferSource();
            turboNoise.buffer = noiseBuf;
            turboNoise.loop = true;
            const turboFilter = this.ctx.createBiquadFilter();
            turboFilter.type = 'bandpass';
            turboFilter.frequency.value = 520;
            this.turboOsc = this.ctx.createOscillator();
            this.turboOsc.type = 'sawtooth';
            this.turboOsc.frequency.value = 95;
            this.turboGain = this.ctx.createGain();
            this.turboGain.gain.value = 0;
            turboNoise.connect(turboFilter).connect(this.turboGain);
            this.turboOsc.connect(this.turboGain);
            this.turboGain.connect(this.ctx.destination);
            turboNoise.start();
            this.turboOsc.start();
          } catch (e) {
            this.initialized = false;
          }
        }

        toggleMute() {
          this.muted = !this.muted;
          if (this.muted && this.initialized) {
            try {
              this.rollGain.gain.value = 0;
              this.skidGain.gain.value = 0;
              this.turboGain.gain.value = 0;
            } catch (e) {}
          }
          return this.muted;
        }

        updateContinuous(speed, grounded, skidAmount, turboActive) {
          if (!this.initialized || this.muted) return;
          try {
            const now = this.ctx.currentTime;
            const speedNorm = Math.min(speed / 35, 1.3);
            const targetRoll = grounded ? Math.min(0.11, speedNorm * 0.085) : 0;
            this.rollGain.gain.setTargetAtTime(targetRoll, now, 0.06);
            this.rollFilter.frequency.setTargetAtTime(180 + speedNorm * 420, now, 0.08);
            const targetSkid = grounded ? Math.min(0.14, skidAmount * 0.14) : 0;
            this.skidGain.gain.setTargetAtTime(targetSkid, now, 0.04);
            const targetTurbo = turboActive ? 0.12 : 0;
            this.turboGain.gain.setTargetAtTime(targetTurbo, now, 0.05);
            if (turboActive) {
              this.turboOsc.frequency.setTargetAtTime(110 + speedNorm * 120, now, 0.06);
            }
          } catch (e) {}
        }

        playTone(freq, duration, type, volume, slideTo) {
          if (!this.initialized || this.muted) return;
          const dur = duration || 0.12;
          const vol = volume || 0.12;
          try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type || 'triangle';
            osc.frequency.setValueAtTime(freq, now);
            if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
            gain.gain.setValueAtTime(vol, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
            osc.connect(gain).connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + dur + 0.01);
          } catch (e) {}
        }

        playHop() { this.playTone(150, 0.14, 'sine', 0.12, 340); }
        playLanding(impact) {
          const imp = impact || 0.5;
          this.playTone(115, 0.16, 'triangle', Math.min(0.2, 0.06 + imp * 0.12), 42);
        }
        playCrash() {
          this.playTone(180, 0.25, 'sawtooth', 0.16, 45);
          this.playTone(95, 0.35, 'square', 0.12, 30);
        }
        playTrick(comboCount) {
          const base = 420 + Math.min(comboCount, 8) * 65;
          this.playTone(base, 0.11, 'triangle', 0.11, base * 1.25);
        }
        playCoins() {
          this.playTone(660, 0.09, 'sine', 0.11);
          setTimeout(() => this.playTone(880, 0.13, 'sine', 0.12), 70);
          setTimeout(() => this.playTone(1174, 0.18, 'triangle', 0.11), 140);
        }
        playCheckpoint() {
          this.playTone(523, 0.1, 'triangle', 0.12);
          setTimeout(() => this.playTone(784, 0.16, 'triangle', 0.12), 85);
        }
        playCountdown(isGo) {
          this.playTone(isGo ? 880 : 440, isGo ? 0.28 : 0.12, 'sine', 0.14);
        }
        playVictory() {
          [523, 659, 784, 1046].forEach((n, idx) => {
            setTimeout(() => this.playTone(n, 0.22, 'triangle', 0.14), idx * 110);
          });
        }
      }

      // ======================================================================
      // 3. MUNDO PROCEDURAL CON 4 BIOMAS, RUIDO, TEXTURAS Y PARTÍCULAS
      // ======================================================================
      function mulberry32(seed) {
        let a = seed >>> 0;
        return function () {
          a |= 0;
          a = (a + 0x6D2B79F5) | 0;
          let t = Math.imul(a ^ (a >>> 15), 1 | a);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }

      function hash2D(ix, iz, seed) {
        let h = (ix * 374761393 + iz * 668265263 + seed * 1442695041) | 0;
        h = (h ^ (h >>> 13)) * 1274126177;
        return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
      }

      function smoothstep(edge0, edge1, x) {
        const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
        return t * t * (3 - 2 * t);
      }

      class Noise2D {
        constructor(seed) {
          this.seed = seed | 0;
          const rng = mulberry32(this.seed);
          this.perm = new Uint8Array(512);
          const p = new Uint8Array(256);
          for (let i = 0; i < 256; i++) p[i] = i;
          for (let i = 255; i > 0; i--) {
            const j = Math.floor(rng() * (i + 1));
            const tmp = p[i]; p[i] = p[j]; p[j] = tmp;
          }
          for (let i = 0; i < 512; i++) this.perm[i] = p[i & 255];
        }

        grad(hash, x, y) {
          const h = hash & 7;
          const u = h < 4 ? x : y;
          const v = h < 4 ? y : x;
          return ((h & 1) ? -u : u) + ((h & 2) ? -2.0 * v : 2.0 * v);
        }

        noise(x, y) {
          const X = Math.floor(x) & 255;
          const Y = Math.floor(y) & 255;
          const xf = x - Math.floor(x);
          const yf = y - Math.floor(y);
          const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
          const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);

          const aa = this.perm[this.perm[X] + Y];
          const ab = this.perm[this.perm[X] + Y + 1];
          const ba = this.perm[this.perm[X + 1] + Y];
          const bb = this.perm[this.perm[X + 1] + Y + 1];

          const x1 = this.grad(aa, xf, yf) * (1 - u) + this.grad(ba, xf - 1, yf) * u;
          const x2 = this.grad(ab, xf, yf - 1) * (1 - u) + this.grad(bb, xf - 1, yf - 1) * u;
          return (x1 * (1 - v) + x2 * v) * 0.45;
        }

        fbm(x, y, octaves) {
          const oct = octaves || 3;
          let val = 0, amp = 0.5, freq = 1;
          for (let i = 0; i < oct; i++) {
            val += this.noise(x * freq, y * freq) * amp;
            freq *= 2.03;
            amp *= 0.48;
          }
          return val;
        }

        ridged(x, y) {
          const n = 1.0 - Math.abs(this.noise(x, y) * 1.45);
          const clamped = Math.max(0, Math.min(1, n));
          return clamped * clamped * (3 - 2 * clamped);
        }
      }

      function createTerrainTextures() {
        const size = 256;
        const diffCanvas = document.createElement('canvas');
        diffCanvas.width = size; diffCanvas.height = size;
        const dCtx = diffCanvas.getContext('2d');

        const bumpCanvas = document.createElement('canvas');
        bumpCanvas.width = size; bumpCanvas.height = size;
        const bCtx = bumpCanvas.getContext('2d');

        const dImg = dCtx.createImageData(size, size);
        const bImg = bCtx.createImageData(size, size);
        const rng = mulberry32(90210);

        for (let i = 0; i < size * size; i++) {
          const grain = rng();
          const pebble = rng() > 0.94 ? (rng() * 65 - 20) : 0;
          const base = 192 + (grain - 0.5) * 44 + pebble;
          const c = Math.max(105, Math.min(250, base));

          const idx = i * 4;
          dImg.data[idx]     = c;
          dImg.data[idx + 1] = c * 0.98;
          dImg.data[idx + 2] = c * 0.95;
          dImg.data[idx + 3] = 255;

          const bVal = Math.max(0, Math.min(255, 128 + (grain - 0.5) * 130 + pebble * 1.6));
          bImg.data[idx] = bImg.data[idx + 1] = bImg.data[idx + 2] = bVal;
          bImg.data[idx + 3] = 255;
        }

        dCtx.putImageData(dImg, 0, 0);
        bCtx.putImageData(bImg, 0, 0);

        const map = new THREE.CanvasTexture(diffCanvas);
        map.wrapS = map.wrapT = THREE.RepeatWrapping;
        map.repeat.set(9, 9);

        const bumpMap = new THREE.CanvasTexture(bumpCanvas);
        bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
        bumpMap.repeat.set(9, 9);

        return { map: map, bumpMap: bumpMap };
      }

      class World {
        constructor(scene, seed) {
          this.scene = scene;
          this.seed = seed || 424242;
          this.noise = new Noise2D(this.seed);
          this.chunks = new Map();
          this.startRingMeshes = new Map();

          this.tempNormal = new THREE.Vector3();
          this.tempWeights = { desert: 1, forest: 0, sakura: 0, snow: 0 };
          this.tempUp = new THREE.Vector3(0, 1, 0);

          this.cDesertDirt = new THREE.Color(0xb88952);
          this.cDesertDust = new THREE.Color(0xd2a86e);
          this.cDesertGravel = new THREE.Color(0x947958);
          this.cDesertRock = new THREE.Color(0x6e5e4e);

          this.cForestGrass = new THREE.Color(0x4b7f4a);
          this.cForestMud = new THREE.Color(0x68513c);
          this.cForestRock = new THREE.Color(0x5b615d);

          this.cSakuraMeadow = new THREE.Color(0xf0b2cd);
          this.cSakuraPath = new THREE.Color(0xd992ad);
          this.cSakuraGravel = new THREE.Color(0xb3949f);
          this.cSakuraRock = new THREE.Color(0x8a7c85);

          this.cSnowWhite = new THREE.Color(0xeef5fc);
          this.cSnowIce = new THREE.Color(0xbcd6f0);
          this.cSnowRock = new THREE.Color(0x505a66);

          this.cBiomeTemp = new THREE.Color();
          this.cMix = new THREE.Color();

          const tex = createTerrainTextures();
          this.terrainMaterial = new THREE.MeshStandardMaterial({
            vertexColors: true,
            map: tex.map,
            bumpMap: tex.bumpMap,
            bumpScale: 0.42,
            roughness: 0.94,
            metalness: 0.02
          });

          this.rockGeo = new THREE.DodecahedronGeometry(1.0, 0);
          this.rockMatDesert = new THREE.MeshStandardMaterial({ color: 0x7c6a57, roughness: 0.96, flatShading: true });
          this.rockMatForest = new THREE.MeshStandardMaterial({ color: 0x616760, roughness: 0.96, flatShading: true });
          this.rockMatSakura = new THREE.MeshStandardMaterial({ color: 0x9c8f99, roughness: 0.92, flatShading: true });
          this.rockMatSnow = new THREE.MeshStandardMaterial({ color: 0x738599, roughness: 0.85, flatShading: true });

          this.trunkGeo = new THREE.CylinderGeometry(0.16, 0.28, 2.4, 6);
          this.trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4330, roughness: 0.95 });
          this.sakuraTrunkMat = new THREE.MeshStandardMaterial({ color: 0x4b3838, roughness: 0.94 });

          this.pineGeo1 = new THREE.ConeGeometry(1.65, 3.1, 7);
          this.pineGeo2 = new THREE.ConeGeometry(1.25, 2.8, 7);
          this.pineGeo3 = new THREE.ConeGeometry(0.82, 2.2, 7);
          this.pineMatDark = new THREE.MeshStandardMaterial({ color: 0x2d5e37, roughness: 0.9, flatShading: true });
          this.pineMatMid = new THREE.MeshStandardMaterial({ color: 0x3b7a45, roughness: 0.9, flatShading: true });
          this.snowCapGeo = new THREE.ConeGeometry(1.08, 1.5, 7);
          this.snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.78 });

          this.bushGeo = new THREE.DodecahedronGeometry(0.75, 0);
          this.bushMatDesert = new THREE.MeshStandardMaterial({ color: 0x6c7a49, roughness: 0.94, flatShading: true });
          this.bushMatForest = new THREE.MeshStandardMaterial({ color: 0x396b3d, roughness: 0.92, flatShading: true });
          this.bushMatSakura = new THREE.MeshStandardMaterial({ color: 0xf49ec3, roughness: 0.86, flatShading: true });

          this.cactusBodyGeo = new THREE.CylinderGeometry(0.24, 0.28, 2.3, 7);
          this.cactusArmGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.95, 6);
          this.cactusMat = new THREE.MeshStandardMaterial({ color: 0x4c8a47, roughness: 0.88, flatShading: true });

          this.sakuraCanopyGeo = new THREE.DodecahedronGeometry(1.3, 1);
          this.sakuraMat1 = new THREE.MeshStandardMaterial({ color: 0xf9b8d4, roughness: 0.85, flatShading: true });
          this.sakuraMat2 = new THREE.MeshStandardMaterial({ color: 0xf284b6, roughness: 0.85, flatShading: true });
          this.sakuraMat3 = new THREE.MeshStandardMaterial({ color: 0xffd1e6, roughness: 0.85, flatShading: true });

          this.smBaseGeo = new THREE.SphereGeometry(0.68, 10, 8);
          this.smTorsoGeo = new THREE.SphereGeometry(0.50, 10, 8);
          this.smHeadGeo = new THREE.SphereGeometry(0.34, 10, 8);
          this.smEyeGeo = new THREE.SphereGeometry(0.045, 6, 6);
          this.smButtonGeo = new THREE.SphereGeometry(0.055, 6, 6);
          this.smNoseGeo = new THREE.ConeGeometry(0.06, 0.34, 6);
          this.smArmGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.78, 5);
          this.smScarfGeo = new THREE.TorusGeometry(0.30, 0.075, 6, 12);
          this.smHatBrimGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.05, 10);
          this.smHatTopGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.38, 10);

          this.coalMat = new THREE.MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.9 });
          this.carrotMat = new THREE.MeshStandardMaterial({ color: 0xff7722, roughness: 0.75 });
          this.scarfMat = new THREE.MeshStandardMaterial({ color: 0xd9384a, roughness: 0.82 });

          this.kickerGeo = this._buildKickerGeometry();
          this.kickerMats = {
            desert: new THREE.MeshStandardMaterial({ color: BIOME_META.desert.kickerColor, map: tex.map, bumpMap: tex.bumpMap, bumpScale: 0.25, roughness: 0.92 }),
            forest: new THREE.MeshStandardMaterial({ color: BIOME_META.forest.kickerColor, map: tex.map, bumpMap: tex.bumpMap, bumpScale: 0.25, roughness: 0.92 }),
            sakura: new THREE.MeshStandardMaterial({ color: BIOME_META.sakura.kickerColor, map: tex.map, bumpMap: tex.bumpMap, bumpScale: 0.22, roughness: 0.88 }),
            snow:   new THREE.MeshStandardMaterial({ color: BIOME_META.snow.kickerColor,   map: tex.map, bumpMap: tex.bumpMap, bumpScale: 0.20, roughness: 0.82 })
          };

          this.startRingGeo = new THREE.TorusGeometry(WORLD_CONFIG.START_RING_RADIUS, 0.28, 10, 36);
          this.startRingMat = new THREE.MeshBasicMaterial({ color: 0x31d0ff });
          this.beaconGeo = new THREE.CylinderGeometry(0.22, 1.3, 52, 10, 1, true);
          this.beaconMat = new THREE.MeshBasicMaterial({
            color: 0x31d0ff,
            transparent: true,
            opacity: 0.22,
            side: THREE.DoubleSide,
            depthWrite: false
          });

          this._initSkidMarks();
          this._initDustPool();
          this._initAmbientParticles();
        }

        _buildKickerGeometry() {
          const geo = new THREE.PlaneGeometry(6.2, 10.5, 6, 12);
          geo.rotateX(-Math.PI / 2);
          const pos = geo.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const z = pos.getZ(i);
            const t = (z + 5.25) / 10.5;
            pos.setY(i, Math.pow(t, 1.85) * 3.8);
          }
          geo.computeVertexNormals();
          return geo;
        }

        setSeed(newSeed) {
          this.seed = newSeed;
          this.noise = new Noise2D(newSeed);
          this.clearAllChunks();
          this.resetEffects();
        }

        clearAllChunks() {
          for (const chunk of this.chunks.values()) this._disposeChunk(chunk);
          this.chunks.clear();
          for (const ring of this.startRingMeshes.values()) this.scene.remove(ring.group);
          this.startRingMeshes.clear();
        }

        _getBiomeForCell(cx, cz) {
          if (cx === 0 && cz === 0) return 'desert';
          if (cx === -1 && cz === 0) return 'forest';
          if (cx === 1 && cz === 0) return 'sakura';
          if (cx === 0 && cz === 1) return 'snow';
          if (cx === -1 && cz === 1) return 'forest';
          if (cx === 1 && cz === 1) return 'sakura';
          if (cx === 0 && cz === -1) return 'desert';

          const h = hash2D(cx, cz, this.seed + 541);
          if (h < 0.25) return 'desert';
          if (h < 0.50) return 'forest';
          if (h < 0.75) return 'sakura';
          return 'snow';
        }

        getBiomeWeights(x, z, out) {
          const w = out || { desert: 0, forest: 0, sakura: 0, snow: 0 };
          w.desert = 0; w.forest = 0; w.sakura = 0; w.snow = 0;

          const size = WORLD_CONFIG.BIOME_CELL_SIZE;
          const warp = WORLD_CONFIG.BIOME_WARP_AMP;
          const wx = x + this.noise.noise(x * 0.0045 + 3.1, z * 0.0045 - 7.7) * warp;
          const wz = z + this.noise.noise(x * 0.0045 - 9.4, z * 0.0045 + 5.2) * warp;

          const baseCx = Math.round(wx / size);
          const baseCz = Math.round(wz / size);
          let total = 0;
          const invSigma2 = 1.0 / (size * size * 0.44);

          for (let dx = -1; dx <= 1; dx++) {
            for (let dz = -1; dz <= 1; dz++) {
              const cx = baseCx + dx;
              const cz = baseCz + dz;
              const ddx = wx - cx * size;
              const ddz = wz - cz * size;
              const k = Math.exp(-(ddx * ddx + ddz * ddz) * invSigma2);
              if (k > 0.0001) {
                w[this._getBiomeForCell(cx, cz)] += k;
                total += k;
              }
            }
          }

          if (total > 0) {
            const inv = 1.0 / total;
            w.desert *= inv; w.forest *= inv; w.sakura *= inv; w.snow *= inv;
          } else {
            w.desert = 1;
          }
          return w;
        }

        getDominantBiome(x, z) {
          const w = this.getBiomeWeights(x, z, this.tempWeights);
          let best = 'desert';
          let bestVal = w.desert;
          if (w.forest > bestVal) { best = 'forest'; bestVal = w.forest; }
          if (w.sakura > bestVal) { best = 'sakura'; bestVal = w.sakura; }
          if (w.snow > bestVal) { best = 'snow'; }
          return best;
        }

        getGravityAt(x, z) {
          const w = this.getBiomeWeights(x, z, this.tempWeights);
          return PHYSICS_CONFIG.GRAVITY * (1 - w.sakura) + PHYSICS_CONFIG.SAKURA_GRAVITY * w.sakura;
        }

        getGripMultiplierAt(x, z) {
          const w = this.getBiomeWeights(x, z, this.tempWeights);
          return 1.0 - w.forest * (1.0 - PHYSICS_CONFIG.FOREST_GRIP_MULT);
        }

        getHeight(x, z) {
          const w = this.getBiomeWeights(x, z, this.tempWeights);
          const snowAmp = w.snow;

          // Montañas ~3.2x más altas en el bioma Nevado (picos ~95-120m)
          const ridgeScale = 36.0 + snowAmp * 82.0;
          const midScale = 15.5 + snowAmp * 26.0;

          const ridgeMask = smoothstep(0.14, 0.86, this.noise.fbm(x * 0.0022 + 11.3, z * 0.0022 - 7.1, 2) + 0.5);
          const macroRidge = this.noise.ridged(x * 0.0040, z * 0.0040) * ridgeScale * (ridgeMask * 0.85 + snowAmp * 0.25);
          const midHills = this.noise.fbm(x * 0.0092, z * 0.0092, 2) * midScale;
          const rollerWave = Math.sin(x * 0.085 + this.noise.noise(x * 0.02, z * 0.02) * 3.0) *
                             Math.cos(z * 0.085) * 0.78;
          const micro = this.noise.noise(x * 0.045, z * 0.045) * 1.15;

          const spawnFlat = smoothstep(14, 48, Math.hypot(x, z));
          return (macroRidge + midHills + rollerWave + micro) * (0.25 + 0.75 * spawnFlat);
        }

        getNormal(x, z, target) {
          const out = target || new THREE.Vector3();
          const eps = 0.6;
          const hL = this.getHeight(x - eps, z);
          const hR = this.getHeight(x + eps, z);
          const hD = this.getHeight(x, z - eps);
          const hU = this.getHeight(x, z + eps);
          out.set(hL - hR, 2 * eps, hD - hU).normalize();
          return out;
        }

        getRoughness(x, z) {
          const n = this.getNormal(x, z, this.tempNormal);
          const slope = 1.0 - n.y;
          const grit = Math.abs(this.noise.noise(x * 0.35, z * 0.35));
          return Math.min(1.0, 0.2 + slope * 1.5 + grit * 0.5);
        }

        getStartRingInCell(cx, cz) {
          const size = WORLD_CONFIG.RACE_CELL_SIZE;
          if (cx === 0 && cz === 0) {
            const rx = 52, rz = -64;
            return { id: '0,0', x: rx, y: this.getHeight(rx, rz), z: rz, heading: -0.65 };
          }
          const r1 = hash2D(cx, cz, this.seed + 71);
          const r2 = hash2D(cx, cz, this.seed + 193);
          const r3 = hash2D(cx, cz, this.seed + 317);
          const x = cx * size + (r1 - 0.5) * size * 0.55;
          const z = cz * size + (r2 - 0.5) * size * 0.55;
          return { id: cx + ',' + cz, x: x, y: this.getHeight(x, z), z: z, heading: r3 * Math.PI * 2 };
        }

        getNearbyStartRings(px, pz, cellRadius) {
          const rad = cellRadius !== undefined ? cellRadius : 1;
          const size = WORLD_CONFIG.RACE_CELL_SIZE;
          const baseX = Math.round(px / size);
          const baseZ = Math.round(pz / size);
          const list = [];
          for (let dx = -rad; dx <= rad; dx++) {
            for (let dz = -rad; dz <= rad; dz++) {
              list.push(this.getStartRingInCell(baseX + dx, baseZ + dz));
            }
          }
          return list;
        }

        update(playerX, playerZ, playerY, dt, time) {
          const size = WORLD_CONFIG.CHUNK_SIZE;
          const pCx = Math.floor(playerX / size);
          const pCz = Math.floor(playerZ / size);
          const rad = WORLD_CONFIG.VIEW_RADIUS;

          const needed = new Set();
          const toCreate = [];

          for (let dx = -rad; dx <= rad; dx++) {
            for (let dz = -rad; dz <= rad; dz++) {
              const cx = pCx + dx;
              const cz = pCz + dz;
              const key = cx + ',' + cz;
              needed.add(key);
              if (!this.chunks.has(key)) {
                toCreate.push({ cx: cx, cz: cz, key: key, dist: dx * dx + dz * dz });
              }
            }
          }

          for (const [key, chunk] of this.chunks.entries()) {
            if (!needed.has(key)) {
              this._disposeChunk(chunk);
              this.chunks.delete(key);
            }
          }

          toCreate.sort((a, b) => a.dist - b.dist);
          let created = 0;
          for (let i = 0; i < toCreate.length; i++) {
            if (created >= WORLD_CONFIG.MAX_CHUNKS_PER_FRAME) break;
            const item = toCreate[i];
            this.chunks.set(item.key, this._createChunk(item.cx, item.cz));
            created++;
          }

          this._updateStartRings(playerX, playerZ, time);
          this._updateEffects(dt);
          this._updateAmbientParticles(playerX, playerY, playerZ, dt);
        }

        _createSnowman(scale) {
          const g = new THREE.Group();
          const base = new THREE.Mesh(this.smBaseGeo, this.snowMat);
          base.position.y = 0.52; base.castShadow = true;
          const torso = new THREE.Mesh(this.smTorsoGeo, this.snowMat);
          torso.position.y = 1.42; torso.castShadow = true;
          const head = new THREE.Mesh(this.smHeadGeo, this.snowMat);
          head.position.y = 2.08; head.castShadow = true;

          const scarf = new THREE.Mesh(this.smScarfGeo, this.scarfMat);
          scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.82;
          const brim = new THREE.Mesh(this.smHatBrimGeo, this.coalMat);
          brim.position.y = 2.38;
          const top = new THREE.Mesh(this.smHatTopGeo, this.coalMat);
          top.position.y = 2.58;

          const eyeL = new THREE.Mesh(this.smEyeGeo, this.coalMat);
          eyeL.position.set(-0.12, 2.15, 0.30);
          const eyeR = new THREE.Mesh(this.smEyeGeo, this.coalMat);
          eyeR.position.set(0.12, 2.15, 0.30);

          const btn1 = new THREE.Mesh(this.smButtonGeo, this.coalMat);
          btn1.position.set(0, 1.56, 0.46);
          const btn2 = new THREE.Mesh(this.smButtonGeo, this.coalMat);
          btn2.position.set(0, 1.38, 0.48);
          const btn3 = new THREE.Mesh(this.smButtonGeo, this.coalMat);
          btn3.position.set(0, 1.20, 0.45);

          const nose = new THREE.Mesh(this.smNoseGeo, this.carrotMat);
          nose.rotation.x = Math.PI / 2; nose.position.set(0, 2.06, 0.48);

          const armL = new THREE.Mesh(this.smArmGeo, this.trunkMat);
          armL.rotation.z = 1.05; armL.position.set(-0.72, 1.52, 0);
          const armR = new THREE.Mesh(this.smArmGeo, this.trunkMat);
          armR.rotation.z = -1.05; armR.position.set(0.72, 1.52, 0);

          g.add(base, torso, head, scarf, brim, top, eyeL, eyeR, btn1, btn2, btn3, nose, armL, armR);
          g.scale.setScalar(scale || 1.0);
          return g;
        }

        _createCactus(scale) {
          const g = new THREE.Group();
          const body = new THREE.Mesh(this.cactusBodyGeo, this.cactusMat);
          body.position.y = 1.1; body.castShadow = true;
          const arm1 = new THREE.Mesh(this.cactusArmGeo, this.cactusMat);
          arm1.rotation.z = 0.65; arm1.position.set(-0.42, 1.25, 0);
          const arm2 = new THREE.Mesh(this.cactusArmGeo, this.cactusMat);
          arm2.rotation.z = -0.65; arm2.position.set(0.42, 1.48, 0);
          g.add(body, arm1, arm2);
          g.scale.setScalar(scale || 1.0);
          return g;
        }

        _createPineTree(scale, snowy) {
          const g = new THREE.Group();
          const trunk = new THREE.Mesh(this.trunkGeo, this.trunkMat);
          trunk.position.y = 1.1;
          const c1 = new THREE.Mesh(this.pineGeo1, this.pineMatDark);
          c1.position.y = 3.0; c1.castShadow = true;
          const c2 = new THREE.Mesh(this.pineGeo2, this.pineMatMid);
          c2.position.y = 4.6; c2.castShadow = true;
          const c3 = new THREE.Mesh(this.pineGeo3, this.pineMatDark);
          c3.position.y = 6.0; c3.castShadow = true;
          g.add(trunk, c1, c2, c3);
          if (snowy) {
            const cap = new THREE.Mesh(this.snowCapGeo, this.snowMat);
            cap.position.y = 6.45;
            g.add(cap);
          }
          g.scale.setScalar(scale || 1.0);
          return g;
        }

        _createSakuraTree(scale, rng) {
          const g = new THREE.Group();
          const trunk = new THREE.Mesh(this.trunkGeo, this.sakuraTrunkMat);
          trunk.position.y = 1.25;
          trunk.rotation.z = (rng() - 0.5) * 0.25;
          trunk.scale.set(1.1, 1.25, 1.1);
          trunk.castShadow = true;
          g.add(trunk);

          const mats = [this.sakuraMat1, this.sakuraMat2, this.sakuraMat3];
          const offsets = [
            [0, 3.3, 0, 1.35],
            [-1.15, 2.95, 0.35, 0.95],
            [1.1, 3.1, -0.3, 1.0],
            [0.2, 4.1, 0.25, 0.85]
          ];
          for (let i = 0; i < offsets.length; i++) {
            const o = offsets[i];
            const puff = new THREE.Mesh(this.sakuraCanopyGeo, mats[(i + Math.floor(rng() * 3)) % 3]);
            puff.position.set(o[0], o[1], o[2]);
            puff.scale.set(o[3] * 1.12, o[3] * 0.78, o[3]);
            puff.castShadow = true;
            g.add(puff);
          }
          g.scale.setScalar(scale || 1.0);
          return g;
        }

        _createChunk(cx, cz) {
          const size = WORLD_CONFIG.CHUNK_SIZE;
          const segs = WORLD_CONFIG.CHUNK_SEGMENTS;
          const worldX = cx * size;
          const worldZ = cz * size;

          const geo = new THREE.PlaneGeometry(size, size, segs, segs);
          geo.rotateX(-Math.PI / 2);

          const pos = geo.attributes.position;
          const colors = new Float32Array(pos.count * 3);
          const nVec = this.tempNormal;
          const bw = this.tempWeights;
          const cBio = this.cBiomeTemp;
          const cMix = this.cMix;

          for (let i = 0; i < pos.count; i++) {
            const lx = pos.getX(i);
            const lz = pos.getZ(i);
            const wx = worldX + lx + size * 0.5;
            const wz = worldZ + lz + size * 0.5;
            const wy = this.getHeight(wx, wz);
            pos.setY(i, wy);

            this.getNormal(wx, wz, nVec);
            this.getBiomeWeights(wx, wz, bw);
            const slope = 1.0 - nVec.y;
            const patch = this.noise.noise(wx * 0.04, wz * 0.04) * 0.5 + 0.5;

            cMix.setRGB(0, 0, 0);

            if (bw.desert > 0.001) {
              cBio.copy(this.cDesertDirt).lerp(this.cDesertDust, patch * 0.55);
              if (slope > 0.07) cBio.lerp(this.cDesertGravel, smoothstep(0.07, 0.18, slope));
              if (slope > 0.18) cBio.lerp(this.cDesertRock, smoothstep(0.18, 0.34, slope));
              cMix.r += cBio.r * bw.desert; cMix.g += cBio.g * bw.desert; cMix.b += cBio.b * bw.desert;
            }
            if (bw.forest > 0.001) {
              cBio.copy(this.cForestGrass).lerp(this.cForestMud, patch * 0.45);
              if (slope > 0.15) cBio.lerp(this.cForestRock, smoothstep(0.15, 0.30, slope));
              cMix.r += cBio.r * bw.forest; cMix.g += cBio.g * bw.forest; cMix.b += cBio.b * bw.forest;
            }
            if (bw.sakura > 0.001) {
              cBio.copy(this.cSakuraMeadow).lerp(this.cSakuraPath, patch * 0.42);
              if (slope > 0.09) cBio.lerp(this.cSakuraGravel, smoothstep(0.09, 0.22, slope));
              if (slope > 0.20) cBio.lerp(this.cSakuraRock, smoothstep(0.20, 0.36, slope));
              cMix.r += cBio.r * bw.sakura; cMix.g += cBio.g * bw.sakura; cMix.b += cBio.b * bw.sakura;
            }
            if (bw.snow > 0.001) {
              cBio.copy(this.cSnowWhite).lerp(this.cSnowIce, smoothstep(0.06, 0.22, slope) * 0.65);
              if (slope > 0.24) cBio.lerp(this.cSnowRock, smoothstep(0.24, 0.42, slope));
              cMix.r += cBio.r * bw.snow; cMix.g += cBio.g * bw.snow; cMix.b += cBio.b * bw.snow;
            }

            colors[i * 3] = cMix.r;
            colors[i * 3 + 1] = cMix.g;
            colors[i * 3 + 2] = cMix.b;
          }

          geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
          geo.computeVertexNormals();

          const group = new THREE.Group();
          const terrainMesh = new THREE.Mesh(geo, this.terrainMaterial);
          terrainMesh.position.set(worldX + size * 0.5, 0, worldZ + size * 0.5);
          terrainMesh.receiveShadow = true;
          group.add(terrainMesh);

          const rng = mulberry32((cx * 73856093) ^ (cz * 19349663) ^ this.seed);
          for (let i = 0; i < 11; i++) {
            const px = worldX + rng() * size;
            const pz = worldZ + rng() * size;
            if (Math.hypot(px, pz) < 16 || (Math.abs(px) < 7 && pz > 8 && pz < 40)) continue;

            const py = this.getHeight(px, pz);
            this.getNormal(px, pz, nVec);
            const slope = 1.0 - nVec.y;
            if (slope > 0.30) continue;

            const biome = this.getDominantBiome(px, pz);
            const roll = rng();

            if (biome === 'snow') {
              if (roll < 0.36 && slope < 0.20) {
                const sm = this._createSnowman(0.9 + rng() * 0.35);
                sm.position.set(px, py - 0.08, pz);
                sm.rotation.y = rng() * Math.PI * 2;
                group.add(sm);
              } else if (roll < 0.72 && slope < 0.25) {
                const pine = this._createPineTree(0.85 + rng() * 0.65, true);
                pine.position.set(px, py - 0.15, pz);
                group.add(pine);
              } else {
                const rock = new THREE.Mesh(this.rockGeo, this.rockMatSnow);
                const s = 0.7 + rng() * 1.5;
                rock.scale.set(s * 1.1, s * 0.68, s);
                rock.position.set(px, py + s * 0.22, pz);
                rock.rotation.set(rng() * 3, rng() * 3, rng() * 3);
                rock.castShadow = true; rock.receiveShadow = true;
                group.add(rock);
              }
            } else if (biome === 'sakura') {
              if (roll < 0.50 && slope < 0.24) {
                const tree = this._createSakuraTree(0.85 + rng() * 0.55, rng);
                tree.position.set(px, py - 0.12, pz);
                tree.rotation.y = rng() * Math.PI * 2;
                group.add(tree);
              } else if (roll < 0.78) {
                const bush = new THREE.Mesh(this.bushGeo, this.bushMatSakura);
                const sc = 0.65 + rng() * 0.75;
                bush.scale.set(sc * 1.2, sc * 0.75, sc * 1.2);
                bush.position.set(px, py + 0.18, pz);
                group.add(bush);
              } else {
                const rock = new THREE.Mesh(this.rockGeo, this.rockMatSakura);
                const s = 0.6 + rng() * 1.2;
                rock.scale.set(s, s * 0.62, s);
                rock.position.set(px, py + s * 0.2, pz);
                rock.rotation.set(rng() * 3, rng() * 3, rng() * 3);
                rock.castShadow = true;
                group.add(rock);
              }
            } else if (biome === 'forest') {
              if (roll < 0.55 && slope < 0.24) {
                const pine = this._createPineTree(0.8 + rng() * 0.65, false);
                pine.position.set(px, py - 0.15, pz);
                group.add(pine);
              } else if (roll < 0.80) {
                const bush = new THREE.Mesh(this.bushGeo, this.bushMatForest);
                const sc = 0.65 + rng() * 0.75;
                bush.scale.set(sc * 1.2, sc * 0.75, sc * 1.2);
                bush.position.set(px, py + 0.18, pz);
                group.add(bush);
              } else {
                const rock = new THREE.Mesh(this.rockGeo, this.rockMatForest);
                const s = 0.65 + rng() * 1.3;
                rock.scale.set(s * 1.1, s * 0.65, s);
                rock.position.set(px, py + s * 0.2, pz);
                rock.rotation.set(rng() * 3, rng() * 3, rng() * 3);
                rock.castShadow = true;
                group.add(rock);
              }
            } else {
              if (roll < 0.34 && slope < 0.20) {
                const c = this._createCactus(0.8 + rng() * 0.6);
                c.position.set(px, py - 0.08, pz);
                c.rotation.y = rng() * Math.PI * 2;
                group.add(c);
              } else if (roll < 0.64) {
                const bush = new THREE.Mesh(this.bushGeo, this.bushMatDesert);
                const sc = 0.55 + rng() * 0.65;
                bush.scale.set(sc * 1.15, sc * 0.7, sc * 1.15);
                bush.position.set(px, py + 0.15, pz);
                group.add(bush);
              } else {
                const rock = new THREE.Mesh(this.rockGeo, this.rockMatDesert);
                const s = 0.65 + rng() * 1.45;
                rock.scale.set(s * (0.9 + rng() * 0.4), s * (0.6 + rng() * 0.5), s);
                rock.position.set(px, py + s * 0.22, pz);
                rock.rotation.set(rng() * 3, rng() * 3, rng() * 3);
                rock.castShadow = true; rock.receiveShadow = true;
                group.add(rock);
              }
            }
          }

          const kickers = [];
          if (cx === 0 && cz === 0) {
            const wx = 0, wz = 22;
            const wy = this.getHeight(wx, wz);
            const welcomeRamp = new THREE.Mesh(this.kickerGeo, this.kickerMats.desert);
            welcomeRamp.position.set(wx, wy - 0.18, wz);
            welcomeRamp.rotation.y = 0;
            welcomeRamp.receiveShadow = true;
            group.add(welcomeRamp);
            kickers.push({ x: wx, y: wy - 0.18, z: wz, yaw: 0 });
          }

          if (rng() < 0.68 && Math.hypot(worldX, worldZ) > 25) {
            const kx = worldX + (0.22 + rng() * 0.56) * size;
            const kz = worldZ + (0.22 + rng() * 0.56) * size;
            this.getNormal(kx, kz, nVec);
            if (1.0 - nVec.y < 0.22) {
              const ky = this.getHeight(kx, kz);
              const yaw = rng() * Math.PI * 2;
              const kBiome = this.getDominantBiome(kx, kz);
              const ramp = new THREE.Mesh(this.kickerGeo, this.kickerMats[kBiome] || this.kickerMats.desert);
              ramp.position.set(kx, ky - 0.18, kz);
              ramp.rotation.y = yaw;
              ramp.receiveShadow = true;
              group.add(ramp);
              kickers.push({ x: kx, y: ky - 0.18, z: kz, yaw: yaw });
            }
          }

          this.scene.add(group);
          return { group: group, terrainGeo: geo, kickers: kickers };
        }

        _disposeChunk(chunk) {
          this.scene.remove(chunk.group);
          if (chunk.terrainGeo) chunk.terrainGeo.dispose();
        }

        getSurfaceHeight(x, z) {
          let h = this.getHeight(x, z);
          const size = WORLD_CONFIG.CHUNK_SIZE;
          const key = Math.floor(x / size) + ',' + Math.floor(z / size);
          const chunk = this.chunks.get(key);
          if (chunk && chunk.kickers.length) {
            for (let i = 0; i < chunk.kickers.length; i++) {
              const k = chunk.kickers[i];
              const dx = x - k.x;
              const dz = z - k.z;
              const cos = Math.cos(-k.yaw);
              const sin = Math.sin(-k.yaw);
              const lx = dx * cos - dz * sin;
              const lz = dx * sin + dz * cos;
              if (Math.abs(lx) <= 3.15 && lz >= -5.25 && lz <= 5.25) {
                const t = (lz + 5.25) / 10.5;
                const rampH = k.y + Math.pow(t, 1.85) * 3.8;
                if (rampH > h) h = rampH;
              }
            }
          }
          return h;
        }

        isOnKicker(x, z) {
          const size = WORLD_CONFIG.CHUNK_SIZE;
          const key = Math.floor(x / size) + ',' + Math.floor(z / size);
          const chunk = this.chunks.get(key);
          if (!chunk || !chunk.kickers.length) return false;
          for (let i = 0; i < chunk.kickers.length; i++) {
            const k = chunk.kickers[i];
            const dx = x - k.x;
            const dz = z - k.z;
            const cos = Math.cos(-k.yaw);
            const sin = Math.sin(-k.yaw);
            const lx = dx * cos - dz * sin;
            const lz = dx * sin + dz * cos;
            if (Math.abs(lx) <= 3.15 && lz >= -5.25 && lz <= 5.25) return true;
          }
          return false;
        }

        getSurfaceNormal(x, z, target) {
          const out = target || new THREE.Vector3();
          const eps = 0.45;
          const hL = this.getSurfaceHeight(x - eps, z);
          const hR = this.getSurfaceHeight(x + eps, z);
          const hD = this.getSurfaceHeight(x, z - eps);
          const hU = this.getSurfaceHeight(x, z + eps);
          return out.set(hL - hR, 2 * eps, hD - hU).normalize();
        }

        _updateStartRings(px, pz, time) {
          const nearby = this.getNearbyStartRings(px, pz, 1);
          const activeIds = new Set();

          for (let i = 0; i < nearby.length; i++) {
            const r = nearby[i];
            activeIds.add(r.id);
            let entry = this.startRingMeshes.get(r.id);
            if (!entry) {
              const group = new THREE.Group();
              const torus = new THREE.Mesh(this.startRingGeo, this.startRingMat);
              torus.rotation.x = Math.PI / 2;
              torus.position.y = 0.55;
              const upperRing = new THREE.Mesh(this.startRingGeo, this.startRingMat);
              upperRing.scale.setScalar(0.55);
              upperRing.position.y = 7.5;
              const beacon = new THREE.Mesh(this.beaconGeo, this.beaconMat);
              beacon.position.y = 26;
              group.add(torus, upperRing, beacon);
              group.position.set(r.x, r.y, r.z);
              this.scene.add(group);
              entry = { group: group, upperRing: upperRing, data: r };
              this.startRingMeshes.set(r.id, entry);
            }
            entry.upperRing.rotation.y = time * 0.9;
            entry.upperRing.position.y = 7.5 + Math.sin(time * 2.2) * 0.65;
          }

          for (const [id, entry] of this.startRingMeshes.entries()) {
            if (!activeIds.has(id)) {
              this.scene.remove(entry.group);
              this.startRingMeshes.delete(id);
            }
          }
        }

        _initSkidMarks() {
          this.skidPool = [];
          this.skidIdx = 0;
          const geo = new THREE.PlaneGeometry(0.28, 0.85);
          geo.rotateX(-Math.PI / 2);
          for (let i = 0; i < 120; i++) {
            const mat = new THREE.MeshBasicMaterial({ color: 0x3b2c20, transparent: true, opacity: 0, depthWrite: false });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.visible = false;
            this.scene.add(mesh);
            this.skidPool.push({ mesh: mesh, life: 0 });
          }
        }

        addSkidMark(x, y, z, yaw, normal, intensity, colorHex) {
          const slot = this.skidPool[this.skidIdx];
          this.skidIdx = (this.skidIdx + 1) % this.skidPool.length;
          slot.mesh.position.set(x, y + 0.04, z);
          slot.mesh.quaternion.setFromUnitVectors(this.tempUp, normal);
          slot.mesh.rotateY(yaw);
          slot.mesh.material.color.setHex(colorHex || 0x4b3826);
          slot.mesh.material.opacity = Math.min(0.62, intensity || 0.55);
          slot.mesh.visible = true;
          slot.life = 5.5;
        }

        _initDustPool() {
          this.dustPool = [];
          this.dustIdx = 0;
          const geo = new THREE.DodecahedronGeometry(0.28, 0);
          for (let i = 0; i < 96; i++) {
            const mat = new THREE.MeshBasicMaterial({ color: 0xcbb08c, transparent: true, opacity: 0, depthWrite: false });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.visible = false;
            this.scene.add(mesh);
            this.dustPool.push({ mesh: mesh, vel: new THREE.Vector3(), life: 0, maxLife: 1 });
          }
        }

        spawnDust(x, y, z, vx, vy, vz, scale, colorHex) {
          const sc = scale || 1.0;
          const p = this.dustPool[this.dustIdx];
          this.dustIdx = (this.dustIdx + 1) % this.dustPool.length;
          p.mesh.position.set(x + (Math.random() - 0.5) * 0.35, y + 0.15, z + (Math.random() - 0.5) * 0.35);
          p.vel.set(vx + (Math.random() - 0.5) * 1.8, vy + 1.0 + Math.random() * 1.4, vz + (Math.random() - 0.5) * 1.8);
          p.mesh.scale.setScalar(sc * (0.7 + Math.random() * 0.5));
          p.mesh.material.color.setHex(colorHex || 0xcbb08c);
          p.maxLife = 0.55 + Math.random() * 0.4;
          p.life = p.maxLife;
          p.mesh.visible = true;
          p.mesh.material.opacity = 0.55;
        }

        _initAmbientParticles() {
          this.ambientPool = [];
          const geo = new THREE.PlaneGeometry(0.22, 0.22);
          for (let i = 0; i < 60; i++) {
            const mat = new THREE.MeshBasicMaterial({
              color: 0xffffff,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.78,
              depthWrite: false
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.visible = false;
            this.scene.add(mesh);
            this.ambientPool.push({
              mesh: mesh,
              ox: (Math.random() - 0.5) * 34,
              oy: Math.random() * 16,
              oz: (Math.random() - 0.5) * 34,
              speed: 1.4 + Math.random() * 1.8,
              phase: Math.random() * Math.PI * 2
            });
          }
        }

        _updateAmbientParticles(px, py, pz, dt) {
          const w = this.getBiomeWeights(px, pz, this.tempWeights);
          const showSnow = w.snow > 0.22;
          const showSakura = w.sakura > 0.22;

          for (let i = 0; i < this.ambientPool.length; i++) {
            const p = this.ambientPool[i];
            if (!showSnow && !showSakura) {
              p.mesh.visible = false;
              continue;
            }
            const isSnow = showSnow && (!showSakura || i % 2 === 0);
            p.mesh.visible = true;
            p.mesh.material.color.setHex(isSnow ? 0xffffff : 0xff9ec7);
            p.phase += dt * (isSnow ? 1.4 : 2.1);
            p.oy -= p.speed * dt * (isSnow ? 1.15 : 0.75);
            if (p.oy < -2) {
              p.oy = 15;
              p.ox = (Math.random() - 0.5) * 34;
              p.oz = (Math.random() - 0.5) * 34;
            }
            p.mesh.position.set(
              px + p.ox + Math.sin(p.phase) * (isSnow ? 0.6 : 1.4),
              py + p.oy,
              pz + p.oz + Math.cos(p.phase * 0.8) * (isSnow ? 0.6 : 1.2)
            );
            p.mesh.rotation.set(p.phase, p.phase * 1.2, 0);
          }
        }

        resetEffects() {
          for (let i = 0; i < this.skidPool.length; i++) {
            this.skidPool[i].life = 0;
            this.skidPool[i].mesh.visible = false;
          }
          for (let i = 0; i < this.dustPool.length; i++) {
            this.dustPool[i].life = 0;
            this.dustPool[i].mesh.visible = false;
          }
        }

        _updateEffects(dt) {
          for (let i = 0; i < this.skidPool.length; i++) {
            const s = this.skidPool[i];
            if (s.life > 0) {
              s.life -= dt;
              if (s.life <= 0) s.mesh.visible = false;
              else if (s.life < 1.5) s.mesh.material.opacity = (s.life / 1.5) * 0.4;
            }
          }
          for (let i = 0; i < this.dustPool.length; i++) {
            const p = this.dustPool[i];
            if (p.life > 0) {
              p.life -= dt;
              if (p.life <= 0) p.mesh.visible = false;
              else {
                p.mesh.position.addScaledVector(p.vel, dt);
                p.vel.multiplyScalar(0.95);
                p.mesh.scale.addScalar(dt * 1.15);
                p.mesh.material.opacity = (p.life / p.maxLife) * 0.45;
              }
            }
          }
        }
      }

      // ======================================================================
      // 4. MODELO BMX + CICLISTA ARTICULADO CON IK + FÍSICAS
      // ======================================================================
      function solveTwoBoneIK(root, target, l1, l2, bendDir, outMid) {
        const toTarget = target.clone().sub(root);
        const dist = Math.max(0.05, Math.min(l1 + l2 - 0.01, toTarget.length()));
        const dir = toTarget.normalize();
        const cosAngle = Math.max(-1, Math.min(1, (l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist)));
        const angle = Math.acos(cosAngle);
        const side = bendDir.clone().sub(dir.clone().multiplyScalar(bendDir.dot(dir)));
        if (side.lengthSq() < 0.0001) side.set(0, 1, 0);
        side.normalize();
        outMid.copy(root).addScaledVector(dir, Math.cos(angle) * l1).addScaledVector(side, Math.sin(angle) * l1);
      }

      function orientLimb(mesh, start, end) {
        const dir = end.clone().sub(start);
        const len = dir.length();
        mesh.position.copy(start).addScaledVector(dir, 0.5);
        mesh.scale.set(1, Math.max(0.05, len), 1);
        if (len > 0.001) mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      }

      function createBMXVisual(tierIndex, riderColorHex) {
        const idx = tierIndex || 0;
        const spec = BIKE_CATALOG[idx] || BIKE_CATALOG[0];
        const root = new THREE.Group();
        const bikePivot = new THREE.Group();
        root.add(bikePivot);

        const frameGroup = new THREE.Group();
        bikePivot.add(frameGroup);

        const frameMat = new THREE.MeshStandardMaterial({
          color: spec.frameColor,
          metalness: idx >= 3 ? 0.65 : 0.35,
          roughness: idx >= 3 ? 0.28 : 0.45
        });
        const accentMat = new THREE.MeshStandardMaterial({ color: spec.accentColor, roughness: 0.4, metalness: 0.4 });
        const tireMat = new THREE.MeshStandardMaterial({ color: 0x1d1f22, roughness: 0.92 });
        const rimMat = new THREE.MeshStandardMaterial({ color: spec.rimColor, metalness: 0.6, roughness: 0.3 });

        const makeTube = function (p1, p2, r, mat) {
          const radius = r || 0.026;
          const v1 = new THREE.Vector3(p1[0], p1[1], p1[2]);
          const v2 = new THREE.Vector3(p2[0], p2[1], p2[2]);
          const len = v1.distanceTo(v2);
          const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 7), mat || frameMat);
          m.position.copy(v1).add(v2).multiplyScalar(0.5);
          m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v2.clone().sub(v1).normalize());
          m.castShadow = true;
          return m;
        };

        frameGroup.add(
          makeTube([0, 0.36, -0.56], [0, 0.38, -0.06], 0.022),
          makeTube([0, 0.36, -0.56], [0, 0.72, -0.18], 0.020),
          makeTube([0, 0.38, -0.06], [0, 0.78, -0.20], 0.026),
          makeTube([0, 0.72, -0.18], [0, 0.80,  0.34], 0.027),
          makeTube([0, 0.38, -0.06], [0, 0.70,  0.37], 0.029),
          makeTube([0, 0.66,  0.39], [0, 0.85,  0.32], 0.032, accentMat)
        );

        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.24), tireMat);
        seat.position.set(0, 0.82, -0.22);
        frameGroup.add(seat);

        const crankPivot = new THREE.Group();
        crankPivot.position.set(0, 0.38, -0.06);
        const sprocket = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 10), accentMat);
        sprocket.rotation.z = Math.PI / 2;
        crankPivot.add(sprocket);

        const pedalL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.09), accentMat);
        pedalL.position.set(-0.15, -0.14, 0);
        const pedalR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.09), accentMat);
        pedalR.position.set(0.15, 0.14, 0);
        crankPivot.add(pedalL, pedalR);
        frameGroup.add(crankPivot);

        const steerPivot = new THREE.Group();
        steerPivot.position.set(0, 0.78, 0.35);
        bikePivot.add(steerPivot);

        steerPivot.add(
          makeTube([-0.06, -0.44, 0.21], [-0.04, 0.0, 0.0], 0.022, accentMat),
          makeTube([ 0.06, -0.44, 0.21], [ 0.04, 0.0, 0.0], 0.022, accentMat),
          makeTube([0, 0.02, 0], [0, 0.24, -0.04], 0.022, accentMat),
          makeTube([-0.34, 0.26, -0.07], [0.34, 0.26, -0.07], 0.021, tireMat)
        );

        const gripL = new THREE.Object3D(); gripL.position.set(-0.30, 0.26, -0.07);
        const gripR = new THREE.Object3D(); gripR.position.set( 0.30, 0.26, -0.07);
        steerPivot.add(gripL, gripR);

        const makeWheel = function () {
          const w = new THREE.Group();
          const tire = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.055, 8, 18), tireMat);
          tire.rotation.y = Math.PI / 2;
          tire.castShadow = true;
          const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 6, 14), rimMat);
          rim.rotation.y = Math.PI / 2;
          const spoke1 = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.48, 0.02), rimMat);
          const spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.48), rimMat);
          w.add(tire, rim, spoke1, spoke2);
          return w;
        };

        const rearWheel = makeWheel();
        rearWheel.position.set(0, 0.36, -0.56);
        frameGroup.add(rearWheel);

        const frontWheel = makeWheel();
        frontWheel.position.set(0, -0.42, 0.21);
        steerPivot.add(frontWheel);

        let turboFlame = null;
        if (spec.hasTurbo) {
          const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.24, 8), accentMat);
          nozzle.rotation.x = Math.PI / 2;
          nozzle.position.set(0, 0.66, -0.42);
          frameGroup.add(nozzle);

          const flameMat = new THREE.MeshBasicMaterial({ color: 0x31d0ff, transparent: true, opacity: 0.85 });
          turboFlame = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.7, 7), flameMat);
          turboFlame.rotation.x = -Math.PI / 2;
          turboFlame.position.set(0, 0.66, -0.82);
          turboFlame.visible = false;
          frameGroup.add(turboFlame);
        }

        const riderGroup = new THREE.Group();
        root.add(riderGroup);

        const jerseyColor = riderColorHex || (idx === 4 ? 0xf5b942 : 0x31a8ff);
        const jerseyMat = new THREE.MeshStandardMaterial({ color: jerseyColor, roughness: 0.75 });
        const pantsMat = new THREE.MeshStandardMaterial({ color: 0x262c36, roughness: 0.85 });
        const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6b595, roughness: 0.7 });
        const helmetMat = new THREE.MeshStandardMaterial({ color: spec.accentColor, roughness: 0.35, metalness: 0.3 });

        const pelvis = new THREE.Group();
        const torso = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.19), jerseyMat);
        torso.position.set(0, 0.25, 0.04);
        torso.rotation.x = 0.32;
        torso.castShadow = true;
        pelvis.add(torso);

        const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), skinMat);
        head.position.set(0, 0.56, 0.13);
        const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.65), helmetMat);
        helmet.position.set(0, 0.58, 0.12);
        pelvis.add(head, helmet);
        riderGroup.add(pelvis);

        const limbGeo = new THREE.CylinderGeometry(0.045, 0.04, 1.0, 6);
        const makeLimb = function (mat) {
          const m = new THREE.Mesh(limbGeo, mat);
          m.castShadow = true;
          riderGroup.add(m);
          return m;
        };

        const limbs = {
          uArmL: makeLimb(jerseyMat), lArmL: makeLimb(skinMat),
          uArmR: makeLimb(jerseyMat), lArmR: makeLimb(skinMat),
          uLegL: makeLimb(pantsMat),  lLegL: makeLimb(pantsMat),
          uLegR: makeLimb(pantsMat),  lLegR: makeLimb(pantsMat)
        };

        const anim = {
          crankAngle: 0,
          update: function (dt, state) {
            const st = state || {};
            const speed = st.speed || 0;
            const steer = st.steer || 0;
            const weightZ = st.weightZ || 0;
            const crouch = st.crouch || 0;
            const grounded = st.grounded !== undefined ? st.grounded : true;
            const trick = st.trick || null;
            const trickT = st.trickT || 0;
            const turboActive = !!st.turboActive;
            const crashed = !!st.crashed;
            const crashTimer = st.crashTimer || 0;

            const wheelSpin = (speed / PHYSICS_CONFIG.WHEEL_RADIUS) * dt;
            rearWheel.rotation.x += wheelSpin;
            frontWheel.rotation.x += wheelSpin;
            if (grounded && speed > 0.5) anim.crankAngle += wheelSpin * 0.45;
            crankPivot.rotation.x = anim.crankAngle;

            if (turboFlame) {
              turboFlame.visible = turboActive;
              if (turboActive) turboFlame.scale.set(1, 0.8 + Math.random() * 0.55, 1);
            }

            bikePivot.rotation.set(0, 0, 0);
            frameGroup.rotation.set(0, 0, 0);
            steerPivot.rotation.set(0, steer * 0.55, 0);

            let handsFree = false;
            let feetFree = false;
            let supermanBlend = 0;

            if (trick && !crashed) {
              const s = Math.sin(trickT * Math.PI);
              if (trick === 'barspin') { steerPivot.rotation.y += trickT * Math.PI * 2; handsFree = s > 0.2; }
              else if (trick === 'tailwhip') { frameGroup.rotation.y = trickT * Math.PI * 2; feetFree = true; }
              else if (trick === 'tabletop') { bikePivot.rotation.z = s * 1.15; }
              else if (trick === 'nohander') { handsFree = true; }
              else if (trick === 'superman') { feetFree = true; supermanBlend = s; }
            }

            if (crashed) {
              const t = 1.0 - Math.min(1, crashTimer / PHYSICS_CONFIG.CRASH_DURATION);
              bikePivot.rotation.set(0.3, t * 2.2, 1.35);
              pelvis.position.set(0.55 * t, 0.42 + Math.abs(Math.sin(t * Math.PI * 2)) * 0.35, 0.9 * t);
              pelvis.rotation.set(t * 5.0, t * 2.0, t * 4.0);
              handsFree = true;
              feetFree = true;
            } else {
              const pelY = 1.04 - crouch * 0.24 + supermanBlend * 0.22;
              const pelZ = -0.22 + weightZ * 0.19 - supermanBlend * 0.55;
              pelvis.position.set(0, pelY, pelZ);
              pelvis.rotation.set(0.25 + crouch * 0.35 + supermanBlend * 0.95, 0, -steer * 0.22);
            }

            root.updateMatrixWorld(true);
            const invRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
            const toLocal = function (obj) {
              return new THREE.Vector3().setFromMatrixPosition(obj.matrixWorld).applyMatrix4(invRoot);
            };

            const gL = handsFree ? new THREE.Vector3(-0.55, pelvis.position.y + 0.35, pelvis.position.z + 0.1) : toLocal(gripL);
            const gR = handsFree ? new THREE.Vector3( 0.55, pelvis.position.y + 0.35, pelvis.position.z + 0.1) : toLocal(gripR);
            const pL = feetFree ? new THREE.Vector3(-0.18, pelvis.position.y - 0.15 - (1 - supermanBlend) * 0.38, pelvis.position.z - 0.55 * supermanBlend) : toLocal(pedalL);
            const pR = feetFree ? new THREE.Vector3( 0.18, pelvis.position.y - 0.15 - (1 - supermanBlend) * 0.38, pelvis.position.z - 0.55 * supermanBlend) : toLocal(pedalR);

            const shL = new THREE.Vector3(-0.18, 0.42, 0.08).applyMatrix4(pelvis.matrix);
            const shR = new THREE.Vector3( 0.18, 0.42, 0.08).applyMatrix4(pelvis.matrix);
            const hipL = new THREE.Vector3(-0.11, 0.0, 0.0).applyMatrix4(pelvis.matrix);
            const hipR = new THREE.Vector3( 0.11, 0.0, 0.0).applyMatrix4(pelvis.matrix);

            const elbowL = new THREE.Vector3(), elbowR = new THREE.Vector3();
            const kneeL = new THREE.Vector3(), kneeR = new THREE.Vector3();

            solveTwoBoneIK(shL, gL, 0.30, 0.29, new THREE.Vector3(-0.6, -0.4, -0.6), elbowL);
            solveTwoBoneIK(shR, gR, 0.30, 0.29, new THREE.Vector3( 0.6, -0.4, -0.6), elbowR);
            solveTwoBoneIK(hipL, pL, 0.38, 0.38, new THREE.Vector3(-0.1, 0.2, 1.0), kneeL);
            solveTwoBoneIK(hipR, pR, 0.38, 0.38, new THREE.Vector3( 0.1, 0.2, 1.0), kneeR);

            orientLimb(limbs.uArmL, shL, elbowL); orientLimb(limbs.lArmL, elbowL, gL);
            orientLimb(limbs.uArmR, shR, elbowR); orientLimb(limbs.lArmR, elbowR, gR);
            orientLimb(limbs.uLegL, hipL, kneeL); orientLimb(limbs.lLegL, kneeL, pL);
            orientLimb(limbs.uLegR, hipR, kneeR); orientLimb(limbs.lLegR, kneeR, pR);
          }
        };

        return { root: root, anim: anim };
      }

      class BikeController {
        constructor(scene, world, audio, trickSystem) {
          this.scene = scene;
          this.world = world;
          this.audio = audio;
          this.tricks = trickSystem;

          this.tierIndex = 0;
          this.spec = BIKE_CATALOG[0];
          this.pos = new THREE.Vector3(0, 2, 0);
          this.vel = new THREE.Vector3();
          this.yaw = 0; this.pitch = 0; this.roll = 0;
          this.angVelPitch = 0; this.angVelRoll = 0; this.angVelYaw = 0;

          this.grounded = true;
          this.wasOnKicker = false;
          this.steerAngle = 0;
          this.weightZ = 0;
          this.hopCharge = 0;
          this.wasHopPressed = false;
          this.manualTime = 0;
          this.skidIntensity = 0;
          this.roughnessShake = 0;

          this.turboEnergy = 100;
          this.turboActive = false;

          this.crashed = false;
          this.crashTimer = 0;
          this.autopilot = null;

          this.tempFwd = new THREE.Vector3();
          this.tempRight = new THREE.Vector3();
          this.tempNormal = new THREE.Vector3();

          this.visual = null;
          this.setBikeTier(0);
          this.resetAt(0, 0, 0);
        }

        setBikeTier(tierIndex) {
          this.tierIndex = tierIndex;
          this.spec = BIKE_CATALOG[tierIndex] || BIKE_CATALOG[0];
          if (this.visual) this.scene.remove(this.visual.root);
          this.visual = createBMXVisual(tierIndex);
          this.scene.add(this.visual.root);
        }

        resetAt(x, z, yaw) {
          const h = this.world.getSurfaceHeight(x, z);
          this.pos.set(x, h + 0.15, z);
          this.vel.set(0, 0, 0);
          this.yaw = yaw || 0; this.pitch = 0; this.roll = 0;
          this.angVelPitch = this.angVelRoll = this.angVelYaw = 0;
          this.grounded = true;
          this.wasOnKicker = false;
          this.crashed = false;
          this.crashTimer = 0;
          this.hopCharge = 0;
          this.tricks.cancel();
        }

        addTurbo(amount) {
          if (!this.spec.hasTurbo) return;
          this.turboEnergy = Math.min(100, this.turboEnergy + amount);
        }

        triggerCrash() {
          if (this.crashed) return;
          this.crashed = true;
          this.crashTimer = PHYSICS_CONFIG.CRASH_DURATION;
          this.vel.multiplyScalar(0.35);
          this.audio.playCrash();
          this.tricks.onLanding('crash', 0);
        }

        update(dt, input) {
          const localGravity = this.world.getGravityAt(this.pos.x, this.pos.z);
          const biomeGripMult = this.world.getGripMultiplierAt(this.pos.x, this.pos.z);
          const domBiome = this.world.getDominantBiome(this.pos.x, this.pos.z);
          const bMeta = BIOME_META[domBiome] || BIOME_META.desert;

          if (this.autopilot) {
            const a = this.autopilot;
            a.t = Math.min(1, a.t + dt / a.duration);
            const ease = 1 - Math.pow(1 - a.t, 3);
            this.pos.lerpVectors(a.startPos, a.targetPos, ease);
            this.pos.y = this.world.getSurfaceHeight(this.pos.x, this.pos.z) + 0.05;
            let dYaw = a.targetYaw - a.startYaw;
            while (dYaw > Math.PI) dYaw -= Math.PI * 2;
            while (dYaw < -Math.PI) dYaw += Math.PI * 2;
            this.yaw = a.startYaw + dYaw * ease;
            this.pitch *= 0.85;
            this.roll *= 0.85;
            this.vel.set(0, 0, 0);
            this.grounded = true;
            this.crashed = false;
            this._syncVisual(dt);
            return;
          }

          if (this.crashed) {
            this.crashTimer -= dt;
            this.vel.y -= localGravity * dt;
            this.pos.addScaledVector(this.vel, dt);
            const gh = this.world.getSurfaceHeight(this.pos.x, this.pos.z);
            if (this.pos.y < gh) {
              this.pos.y = gh;
              this.vel.y = 0;
              this.vel.multiplyScalar(0.88);
            }
            if (this.crashTimer <= 0) {
              this.crashed = false;
              this.pitch = 0; this.roll = 0;
              this.angVelPitch = this.angVelRoll = this.angVelYaw = 0;
              this.pos.y = this.world.getSurfaceHeight(this.pos.x, this.pos.z) + 0.1;
            }
            this.audio.updateContinuous(0, false, 0, false);
            this._syncVisual(dt);
            return;
          }

          const fwd = this.tempFwd.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
          const right = this.tempRight.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

          const targetWeight = (input.leanForward ? 1 : 0) - (input.leanBack ? 1 : 0);
          this.weightZ += (targetWeight - this.weightZ) * Math.min(1, dt * 8);

          const halfWB = PHYSICS_CONFIG.WHEELBASE * 0.5;
          const fX = this.pos.x + fwd.x * halfWB, fZ = this.pos.z + fwd.z * halfWB;
          const rX = this.pos.x - fwd.x * halfWB, rZ = this.pos.z - fwd.z * halfWB;

          const hCenter = this.world.getSurfaceHeight(this.pos.x, this.pos.z);
          const hFront = this.world.getSurfaceHeight(fX, fZ);
          const hRear = this.world.getSurfaceHeight(rX, rZ);
          const groundNormal = this.world.getSurfaceNormal(this.pos.x, this.pos.z, this.tempNormal);
          const slopePitch = Math.atan2(hFront - hRear, PHYSICS_CONFIG.WHEELBASE);

          const prevGrounded = this.grounded;
          const heightAboveGround = this.pos.y - hCenter;
          this.grounded = heightAboveGround <= PHYSICS_CONFIG.SUSPENSION_REST && this.vel.y <= 2.2;

          if (this.grounded && !prevGrounded) {
            this._evaluateLanding(groundNormal, slopePitch, bMeta.dustColor);
          }

          this.turboActive = this.spec.hasTurbo && input.turbo && this.turboEnergy > 2 && !this.crashed;
          if (this.turboActive) this.turboEnergy = Math.max(0, this.turboEnergy - dt * 34);

          this.skidIntensity = 0;
          if (this.grounded) {
            const horizSpeed = Math.hypot(this.vel.x, this.vel.z);
            const fwdSpeed = this.vel.x * fwd.x + this.vel.z * fwd.z;
            const latSpeed = this.vel.x * right.x + this.vel.z * right.z;

            const steerTarget = (input.left ? 1 : 0) - (input.right ? 1 : 0);
            this.steerAngle += (steerTarget - this.steerAngle) * Math.min(1, dt * 11);
            const steerFactor = Math.min(1, horizSpeed / 4.5) * (1 / (1 + horizSpeed * 0.028));
            this.yaw += this.steerAngle * (2.6 + this.spec.grip * 0.08) * steerFactor * dt;

            const maxSpd = this.turboActive ? this.spec.turboTopSpeed : this.spec.topSpeed;
            let accelForce = 0;
            if (input.throttle > 0 && fwdSpeed < maxSpd) accelForce += this.spec.accel * input.throttle;
            if (this.turboActive) accelForce += this.spec.turboBoost;
            if (this.weightZ > 0.3 && slopePitch < -0.05) accelForce += Math.abs(slopePitch) * 20 * this.weightZ;

            let gripMult = 1.0;
            if (input.rearBrake > 0) {
              if (fwdSpeed > 0.4) {
                accelForce -= 15.0 * input.rearBrake;
                gripMult = 0.38;
                this.skidIntensity = Math.min(1, horizSpeed / 12);
              } else {
                accelForce -= 6.0 * input.rearBrake;
              }
            }
            if (input.frontBrake > 0) {
              accelForce -= 24.0 * input.frontBrake * Math.sign(fwdSpeed || 1);
              this.weightZ = Math.min(1, this.weightZ + dt * 5);
              this.skidIntensity = Math.max(this.skidIntensity, Math.min(1, horizSpeed / 18));
            }

            accelForce += -localGravity * Math.sin(slopePitch);

            const slipAngle = Math.atan2(Math.abs(latSpeed), Math.abs(fwdSpeed) + 1.0);
            const driftReduction = slipAngle > 0.36 ? 0.55 : 1.0;
            const latDamp = this.spec.grip * gripMult * driftReduction * biomeGripMult;
            if (slipAngle > 0.28 && horizSpeed > 6.5) {
              this.skidIntensity = Math.max(this.skidIntensity, Math.min(1, slipAngle * (domBiome === 'forest' ? 1.45 : 1.1)));
            }

            const newFwd = fwdSpeed + accelForce * dt - fwdSpeed * PHYSICS_CONFIG.ROLL_RESIST * dt;
            const newLat = latSpeed * Math.max(0, 1 - latDamp * dt);

            this.vel.x = fwd.x * newFwd + right.x * newLat;
            this.vel.z = fwd.z * newFwd + right.z * newLat;

            const desiredVelY = Math.tan(slopePitch) * newFwd;
            const onKickerNow = this.world.isOnKicker(this.pos.x, this.pos.z);

            if (heightAboveGround > 0.08 && desiredVelY < this.vel.y - 3.5) {
              this.grounded = false;
              if (this.wasOnKicker && horizSpeed > 10) {
                this.vel.y += Math.min(4.5, horizSpeed * 0.17);
              }
            } else {
              this.pos.y = hCenter + 0.02;
              this.vel.y = Math.max(this.vel.y * 0.4 + desiredVelY * 0.6, desiredVelY);
            }
            this.wasOnKicker = onKickerNow;

            const isManual = this.weightZ < -0.45 && horizSpeed > 5.5 && !input.frontBrake;
            if (isManual) {
              this.manualTime += dt;
              this.pitch += (slopePitch + 0.44 - this.pitch) * Math.min(1, dt * 8);
              if (this.manualTime > 1.2) this.tricks.registerManual(dt);
            } else {
              if (this.manualTime > 1.2) this.tricks.finishManual();
              this.manualTime = 0;
              const endo = input.frontBrake > 0 && horizSpeed > 5 ? -0.18 : 0;
              this.pitch += (slopePitch + endo - this.pitch) * Math.min(1, dt * 12);
            }

            const targetRoll = -this.steerAngle * Math.min(0.45, horizSpeed * 0.022);
            this.roll += (targetRoll - this.roll) * Math.min(1, dt * 10);
            this.angVelPitch = this.angVelRoll = this.angVelYaw = 0;

            if (input.hop) {
              this.hopCharge = Math.min(1, this.hopCharge + dt * 2.8);
              this.wasHopPressed = true;
            } else if (this.wasHopPressed) {
              const pop = this.spec.hopForce * (0.68 + 0.32 * this.hopCharge) * (1 + Math.max(0, -this.weightZ) * 0.16);
              this.vel.y = Math.max(this.vel.y, 0) + pop;
              this.pos.y += 0.28;
              this.grounded = false;
              this.pitch += 0.18;
              this.hopCharge = 0;
              this.wasHopPressed = false;
              this.audio.playHop();
            }

            const rough = this.world.getRoughness(this.pos.x, this.pos.z);
            this.roughnessShake = rough * Math.min(1, horizSpeed / 22);

            if (horizSpeed > 4 && Math.random() < (0.18 + this.skidIntensity * 0.65)) {
              this.world.spawnDust(rX, hRear, rZ, -this.vel.x * 0.15, 0.4 + this.skidIntensity * 1.2, -this.vel.z * 0.15, 0.65 + this.skidIntensity * 0.85, bMeta.dustColor);
            }
            if (this.skidIntensity > 0.24 || (horizSpeed > 14 && Math.random() < 0.25)) {
              this.world.addSkidMark(rX, hRear, rZ, this.yaw, groundNormal, 0.24 + this.skidIntensity * 0.45, bMeta.skidColor);
            }
          } else {
            this.hopCharge = 0;
            this.wasHopPressed = false;
            this.wasOnKicker = false;
            this.roughnessShake = 0;
            if (this.manualTime > 0) { this.tricks.finishManual(); this.manualTime = 0; }

            this.vel.y -= localGravity * dt;
            if (this.turboActive) {
              this.vel.x += fwd.x * this.spec.turboBoost * 0.45 * dt;
              this.vel.z += fwd.z * this.spec.turboBoost * 0.45 * dt;
            }
            this.vel.multiplyScalar(1 - PHYSICS_CONFIG.AIR_DRAG * dt);

            const ac = this.spec.airControl;
            const pitchCmd = (input.pitchUp ? 1 : 0) - (input.pitchDown ? 1 : 0);
            this.angVelPitch += pitchCmd * 6.8 * ac * dt;
            this.angVelPitch *= Math.pow(0.28, dt);

            const yawCmd = (input.left ? 1 : 0) - (input.right ? 1 : 0);
            this.angVelYaw += yawCmd * 7.2 * ac * dt;
            this.angVelYaw *= Math.pow(0.25, dt);

            this.angVelRoll += (-this.roll * 3.5) * dt;
            this.angVelRoll *= Math.pow(0.2, dt);

            const dPitch = this.angVelPitch * dt;
            const dYaw = this.angVelYaw * dt;
            this.pitch += dPitch;
            this.yaw += dYaw;
            this.roll += this.angVelRoll * dt;

            this.tricks.updateAir(dt, heightAboveGround, dPitch, dYaw, input.trickKey);
          }

          this.pos.addScaledVector(this.vel, dt);

          const postGround = this.world.getSurfaceHeight(this.pos.x, this.pos.z);
          if (this.pos.y < postGround) {
            this.pos.y = postGround;
            if (!this.grounded && this.vel.y < -1.5) {
              const postNormal = this.world.getSurfaceNormal(this.pos.x, this.pos.z, this.tempNormal);
              const postSlope = Math.atan2(
                this.world.getSurfaceHeight(this.pos.x + fwd.x * halfWB, this.pos.z + fwd.z * halfWB) -
                this.world.getSurfaceHeight(this.pos.x - fwd.x * halfWB, this.pos.z - fwd.z * halfWB),
                PHYSICS_CONFIG.WHEELBASE
              );
              this.grounded = true;
              this._evaluateLanding(postNormal, postSlope, bMeta.dustColor);
            }
            if (this.vel.y < 0) this.vel.y = 0;
          }

          this.audio.updateContinuous(Math.hypot(this.vel.x, this.vel.z), this.grounded, this.skidIntensity, this.turboActive);
          this._syncVisual(dt);
        }

        _evaluateLanding(groundNormal, slopePitch, dustColor) {
          let pDiff = this.pitch - slopePitch;
          while (pDiff > Math.PI) pDiff -= Math.PI * 2;
          while (pDiff < -Math.PI) pDiff += Math.PI * 2;

          const alignment = Math.cos(pDiff) * Math.cos(this.roll);
          const horizSpd = Math.hypot(this.vel.x, this.vel.z);
          let yawDiff = 0;
          if (horizSpd > 5.0) {
            const velYaw = Math.atan2(this.vel.x, this.vel.z);
            yawDiff = Math.abs(Math.atan2(Math.sin(this.yaw - velYaw), Math.cos(this.yaw - velYaw)));
          }

          const impact = Math.min(1, Math.abs(this.vel.y) / 18);
          for (let i = 0; i < 6; i++) {
            this.world.spawnDust(this.pos.x, this.pos.y, this.pos.z, 0, 1.4, 0, 1.0 + impact, dustColor);
          }

          if (alignment < PHYSICS_CONFIG.SKETCHY_LAND_DOT || (yawDiff > PHYSICS_CONFIG.SKETCHY_YAW_DIFF && impact > 0.35)) {
            this.triggerCrash();
            return;
          }

          this.audio.playLanding(impact);
          this.pitch = slopePitch;
          this.roll *= 0.25;

          if (alignment < PHYSICS_CONFIG.CLEAN_LAND_DOT || yawDiff > PHYSICS_CONFIG.CLEAN_YAW_DIFF) {
            this.vel.multiplyScalar(0.68);
            const earned = this.tricks.onLanding('sketchy', 0.5);
            if (earned > 0) this.addTurbo(8);
          } else {
            if (impact > 0.25) { this.vel.x *= 1.04; this.vel.z *= 1.04; }
            const earned = this.tricks.onLanding('clean', 1.0);
            if (earned > 0) this.addTurbo(24);
          }
        }

        _syncVisual(dt) {
          this.visual.root.position.copy(this.pos);
          this.visual.root.rotation.order = 'YXZ';
          this.visual.root.rotation.set(-this.pitch, this.yaw, this.roll);
          this.visual.anim.update(dt, {
            speed: Math.hypot(this.vel.x, this.vel.z),
            steer: this.steerAngle,
            weightZ: this.weightZ,
            crouch: this.hopCharge,
            grounded: this.grounded,
            trick: this.tricks.activeTrick,
            trickT: this.tricks.activeTrickT,
            turboActive: this.turboActive,
            crashed: this.crashed,
            crashTimer: this.crashTimer
          });
        }

        getSpeedKmh() {
          return Math.round(Math.hypot(this.vel.x, this.vel.z) * 3.6);
        }

        getNetworkState() {
          return {
            x: +this.pos.x.toFixed(2),
            y: +this.pos.y.toFixed(2),
            z: +this.pos.z.toFixed(2),
            yaw: +this.yaw.toFixed(3),
            pitch: +this.pitch.toFixed(3),
            roll: +this.roll.toFixed(3),
            spd: +Math.hypot(this.vel.x, this.vel.z).toFixed(1),
            str: +this.steerAngle.toFixed(2),
            gnd: this.grounded ? 1 : 0,
            trk: this.tricks.activeTrick || '',
            trkT: +this.tricks.activeTrickT.toFixed(2),
            trb: this.turboActive ? 1 : 0,
            crs: this.crashed ? 1 : 0
          };
        }
      }

      // ======================================================================
      // 5. SISTEMA DE TRUCOS Y ECONOMÍA (50–350 MONEDAS)
      // ======================================================================
      class TrickSystem {
        constructor(audio, onEarnCoins) {
          this.audio = audio;
          this.onEarnCoins = onEarnCoins;
          this.activeTrick = null;
          this.activeTrickT = 0;
          this.activeDuration = 0.5;
          this.comboTricks = [];
          this.uniqueTricks = new Set();
          this.maxHeight = 0;
          this.accumPitch = 0;
          this.accumYaw = 0;
          this.manualCoins = 0;

          this.elLive = document.getElementById('trick-live');
          this.elName = document.getElementById('trick-name');
          this.elMult = document.getElementById('trick-mult');
          this.elPreview = document.getElementById('trick-preview');
          this.elResult = document.getElementById('trick-result');
          this.resultTimer = null;
        }

        cancel() {
          this.activeTrick = null;
          this.activeTrickT = 0;
          this.comboTricks = [];
          this.uniqueTricks.clear();
          this.maxHeight = 0;
          this.accumPitch = 0;
          this.accumYaw = 0;
          this.elLive.classList.add('hidden');
        }

        updateAir(dt, height, dPitch, dYaw, trickKey) {
          if (height > this.maxHeight) this.maxHeight = height;

          if (this.activeTrick) {
            this.activeTrickT += dt / this.activeDuration;
            if (this.activeTrickT >= 1) {
              this.activeTrick = null;
              this.activeTrickT = 0;
            }
          } else if (trickKey && height > TRICK_CONFIG.MIN_AIR_HEIGHT) {
            const def = TRICK_CONFIG.LIST[trickKey];
            if (def) {
              this.activeTrick = trickKey;
              this.activeTrickT = 0;
              this.activeDuration = def.duration;
              this._addTrick(def.label, def.base);
            }
          }

          this.accumPitch += dPitch;
          if (Math.abs(this.accumPitch) >= 5.1) {
            const label = this.accumPitch > 0 ? 'BACKFLIP' : 'FRONTFLIP';
            this.accumPitch = 0;
            this._addTrick(label, 85);
          }

          this.accumYaw += dYaw;
          if (Math.abs(this.accumYaw) >= 5.1) {
            this.accumYaw = 0;
            this._addTrick('360 SPIN', 72);
          }
        }

        _addTrick(label, baseScore) {
          this.comboTricks.push({ label: label, baseScore: baseScore });
          this.uniqueTricks.add(label);
          this.audio.playTrick(this.comboTricks.length);
          const preview = this._computeCoins(1.0);
          this.elName.textContent = label;
          this.elMult.textContent = 'x' + this.comboTricks.length;
          this.elPreview.textContent = '+' + preview;
          this.elLive.classList.remove('hidden');
        }

        _computeCoins(cleanFactor) {
          if (this.comboTricks.length === 0) return 0;
          let raw = 0;
          for (let i = 0; i < this.comboTricks.length; i++) raw += this.comboTricks[i].baseScore;
          const varietyMult = 1 + (this.uniqueTricks.size - 1) * 0.24;
          const heightBonus = Math.min(1.45, 0.88 + this.maxHeight * 0.065);
          let coins = Math.round(raw * varietyMult * heightBonus * cleanFactor);
          if (cleanFactor >= 0.99) {
            coins = Math.max(TRICK_CONFIG.MIN_COINS, Math.min(TRICK_CONFIG.MAX_COINS, coins));
          } else {
            coins = Math.max(25, Math.min(Math.round(TRICK_CONFIG.MAX_COINS * 0.5), coins));
          }
          return coins;
        }

        onLanding(quality, cleanFactor) {
          if (this.comboTricks.length === 0) { this.cancel(); return 0; }
          let earned = 0;
          if (quality === 'crash') {
            this._showResult('CAÍDA — COMBO PERDIDO', 'fail');
          } else {
            earned = this._computeCoins(cleanFactor);
            this.onEarnCoins(earned);
            this.audio.playCoins();
            const tag = quality === 'clean' ? 'ATERRIZAJE LIMPIO' : 'RECEPCIÓN SUCIA';
            this._showResult(tag + ' +' + earned + ' monedas', quality);
          }
          this.cancel();
          return earned;
        }

        registerManual(dt) {
          this.manualCoins += dt * 18;
          const val = Math.min(90, Math.round(this.manualCoins));
          if (val >= 20) {
            this.elName.textContent = 'MANUAL';
            this.elMult.textContent = 'EQUILIBRIO';
            this.elPreview.textContent = '+' + val;
            this.elLive.classList.remove('hidden');
          }
        }

        finishManual() {
          const val = Math.min(90, Math.round(this.manualCoins));
          this.manualCoins = 0;
          if (val >= 25) {
            this.onEarnCoins(val);
            this.audio.playCoins();
            this._showResult('MANUAL LIMPIO +' + val + ' monedas', 'clean');
          }
          if (this.comboTricks.length === 0) this.elLive.classList.add('hidden');
        }

        _showResult(text, cls) {
          this.elResult.textContent = text;
          this.elResult.className = cls;
          this.elResult.classList.remove('hidden');
          clearTimeout(this.resultTimer);
          this.resultTimer = setTimeout(() => this.elResult.classList.add('hidden'), 2200);
        }
      }

      // ======================================================================
      // 6. SISTEMA DE CARRERAS CONTRA 5 IA
      // ======================================================================
      const AI_PROFILES = [
        { name: 'Vega',  tier: 2, color: 0xff4d6d, baseSpeed: 26.8, weaveAmp: 2.2, weaveFreq: 0.7, errorRate: 0.14 },
        { name: 'Kiro',  tier: 3, color: 0x3ddc84, baseSpeed: 28.4, weaveAmp: 1.7, weaveFreq: 0.9, errorRate: 0.10 },
        { name: 'Nora',  tier: 1, color: 0xffb703, baseSpeed: 25.4, weaveAmp: 2.8, weaveFreq: 0.6, errorRate: 0.18 },
        { name: 'Dante', tier: 3, color: 0x9b5de5, baseSpeed: 27.6, weaveAmp: 1.9, weaveFreq: 1.1, errorRate: 0.12 },
        { name: 'Sora',  tier: 2, color: 0x00bbf9, baseSpeed: 26.1, weaveAmp: 2.5, weaveFreq: 0.8, errorRate: 0.15 }
      ];

      class RaceManager {
        constructor(scene, world, bike, audio, onFinishReward) {
          this.scene = scene;
          this.world = world;
          this.bike = bike;
          this.audio = audio;
          this.onFinishReward = onFinishReward;

          this.state = 'idle';
          this.chargeTime = 0;
          this.activeRing = null;
          this.countdown = 0;
          this.lastBeep = 4;
          this.raceTime = 0;

          this.checkpoints = [];
          this.cpMeshes = [];
          this.playerCp = 0;
          this.aiRacers = [];

          this.hoopGeo = new THREE.TorusGeometry(RACE_CONFIG.CHECKPOINT_RADIUS * 0.75, 0.35, 10, 28);
          this.matNext = new THREE.MeshBasicMaterial({ color: 0xf5b942 });
          this.matFuture = new THREE.MeshBasicMaterial({ color: 0x31d0ff, transparent: true, opacity: 0.35 });
          this.matFinish = new THREE.MeshBasicMaterial({ color: 0x3ddc84 });

          this.elChargeUI = document.getElementById('ring-charge-ui');
          this.elRingProg = document.getElementById('ring-progress');
          this.elRingSec = document.getElementById('ring-seconds');
          this.elRaceHud = document.getElementById('race-hud');
          this.elPos = document.getElementById('race-pos-val');
          this.elCp = document.getElementById('race-cp-val');
          this.elCpTotal = document.getElementById('race-cp-total');
          this.elTime = document.getElementById('race-time-val');
          this.elBanner = document.getElementById('race-banner');

          this.elModalRes = document.getElementById('modal-race-result');
          this.elResTitle = document.getElementById('res-title');
          this.elResSub = document.getElementById('res-subtitle');
          this.elResTable = document.getElementById('res-table');

          document.getElementById('btn-abort-race').addEventListener('click', () => this.abort());
          document.getElementById('btn-close-result').addEventListener('click', () => this.elModalRes.classList.add('hidden'));
        }

        isActive() { return this.state !== 'idle'; }

        abort() {
          this.state = 'idle';
          this.chargeTime = 0;
          this.bike.autopilot = null;
          this._clearCircuit();
          this.elChargeUI.classList.add('hidden');
          this.elRaceHud.classList.add('hidden');
          this.elBanner.classList.add('hidden');
        }

        _clearCircuit() {
          for (let i = 0; i < this.cpMeshes.length; i++) this.scene.remove(this.cpMeshes[i]);
          this.cpMeshes = [];
          this.checkpoints = [];
          for (let i = 0; i < this.aiRacers.length; i++) this.scene.remove(this.aiRacers[i].visual.root);
          this.aiRacers = [];
        }

        update(dt) {
          if (this.state === 'idle') {
            this._checkStartRings(dt);
            return;
          }
          if (this.state === 'countdown') {
            this.countdown -= dt;
            const ceil = Math.ceil(this.countdown);
            if (ceil < this.lastBeep && ceil > 0) {
              this.lastBeep = ceil;
              this.audio.playCountdown(false);
              this.elBanner.textContent = String(ceil);
            }
            for (let i = 0; i < this.aiRacers.length; i++) {
              this.aiRacers[i].visual.anim.update(dt, { speed: 0, grounded: true });
            }
            if (this.countdown <= 0) {
              this.state = 'racing';
              this.bike.autopilot = null;
              this.audio.playCountdown(true);
              this.elBanner.textContent = '¡YA!';
              setTimeout(() => this.elBanner.classList.add('hidden'), 850);
            }
            return;
          }
          if (this.state === 'racing') {
            this.raceTime += dt;
            this._updatePlayerProgress();
            this._updateAI(dt);
            this._updateRaceHUD();
          }
        }

        _checkStartRings(dt) {
          const rings = this.world.getNearbyStartRings(this.bike.pos.x, this.bike.pos.z, 1);
          let insideRing = null;
          for (let i = 0; i < rings.length; i++) {
            const r = rings[i];
            if (Math.hypot(this.bike.pos.x - r.x, this.bike.pos.z - r.z) <= WORLD_CONFIG.START_RING_RADIUS) {
              insideRing = r;
              break;
            }
          }

          if (insideRing) {
            if (!this.activeRing || this.activeRing.id !== insideRing.id) {
              this.activeRing = insideRing;
              this.chargeTime = 0;
            }
            this.chargeTime += dt;
            const pct = Math.min(1, this.chargeTime / WORLD_CONFIG.START_RING_HOLD_TIME);
            const rem = Math.max(0, WORLD_CONFIG.START_RING_HOLD_TIME - this.chargeTime);
            this.elChargeUI.classList.remove('hidden');
            this.elRingProg.style.strokeDashoffset = String(314.16 * (1 - pct));
            this.elRingSec.textContent = rem.toFixed(1) + 's';

            if (this.chargeTime >= WORLD_CONFIG.START_RING_HOLD_TIME) {
              this.elChargeUI.classList.add('hidden');
              this._startRaceFromRing(insideRing);
            }
          } else if (this.chargeTime > 0) {
            this.chargeTime = 0;
            this.activeRing = null;
            this.elChargeUI.classList.add('hidden');
          }
        }

        _startRaceFromRing(ring) {
          this._clearCircuit();
          this.state = 'countdown';
          this.countdown = RACE_CONFIG.COUNTDOWN_SECONDS;
          this.lastBeep = 4;
          this.raceTime = 0;
          this.playerCp = 0;

          let heading = this.bike.yaw;
          let cx = ring.x, cz = ring.z;

          for (let i = 0; i < RACE_CONFIG.CHECKPOINTS; i++) {
            heading += Math.sin(i * 0.85 + ring.heading) * 0.36;
            cx += Math.sin(heading) * RACE_CONFIG.CHECKPOINT_SPACING;
            cz += Math.cos(heading) * RACE_CONFIG.CHECKPOINT_SPACING;
            const cy = this.world.getSurfaceHeight(cx, cz);

            this.checkpoints.push({ x: cx, y: cy, z: cz, heading: heading });
            const isFinish = i === RACE_CONFIG.CHECKPOINTS - 1;
            const hoop = new THREE.Mesh(this.hoopGeo, i === 0 ? this.matNext : (isFinish ? this.matFinish : this.matFuture));
            hoop.position.set(cx, cy + 4.4, cz);
            hoop.rotation.y = heading;
            hoop.visible = i <= 2;
            this.scene.add(hoop);
            this.cpMeshes.push(hoop);
          }

          const startYaw = Math.atan2(this.checkpoints[0].x - ring.x, this.checkpoints[0].z - ring.z);
          const rightX = Math.cos(startYaw), rightZ = -Math.sin(startYaw);

          this.bike.autopilot = {
            startPos: this.bike.pos.clone(),
            targetPos: new THREE.Vector3(ring.x, this.world.getSurfaceHeight(ring.x, ring.z), ring.z),
            startYaw: this.bike.yaw,
            targetYaw: startYaw,
            t: 0,
            duration: 1.1
          };

          const gridOffsets = [
            { lat: -3.2, back: -0.5 }, { lat: 3.2, back: -0.5 },
            { lat: -2.0, back: -3.8 }, { lat: 2.0, back: -3.8 },
            { lat:  0.0, back: -5.2 }
          ];
          const playerBonus = Math.min(8.5, this.bike.tierIndex * 2.1);

          AI_PROFILES.forEach((prof, idx) => {
            const off = gridOffsets[idx];
            const ax = ring.x + rightX * off.lat + Math.sin(startYaw) * off.back;
            const az = ring.z + rightZ * off.lat + Math.cos(startYaw) * off.back;
            const ay = this.world.getSurfaceHeight(ax, az);

            const visual = createBMXVisual(prof.tier, prof.color);
            visual.root.position.set(ax, ay, az);
            visual.root.rotation.order = 'YXZ';
            visual.root.rotation.y = startYaw;
            this.scene.add(visual.root);

            this.aiRacers.push({
              profile: prof, visual: visual,
              pos: new THREE.Vector3(ax, ay, az),
              velY: 0, speed: 0,
              maxSpeed: prof.baseSpeed + playerBonus + (Math.random() - 0.5) * 2.4,
              yaw: startYaw, pitch: 0, roll: 0,
              cpIndex: 0, finished: false, finishTime: 0,
              phase: Math.random() * Math.PI * 2,
              errorTimer: 1.5 + Math.random() * 3.0, errorBias: 0
            });
          });

          this.elCpTotal.textContent = String(RACE_CONFIG.CHECKPOINTS);
          this.elRaceHud.classList.remove('hidden');
          this.elBanner.textContent = '3';
          this.elBanner.classList.remove('hidden');
        }

        _updatePlayerProgress() {
          const cp = this.checkpoints[this.playerCp];
          if (!cp) return;
          if (Math.hypot(this.bike.pos.x - cp.x, this.bike.pos.z - cp.z) <= RACE_CONFIG.CHECKPOINT_RADIUS) {
            this.cpMeshes[this.playerCp].visible = false;
            this.playerCp++;
            this.audio.playCheckpoint();
            this.bike.addTurbo(28);

            if (this.playerCp >= this.checkpoints.length) { this._finishRace(); return; }
            this.cpMeshes[this.playerCp].material = this.playerCp === this.checkpoints.length - 1 ? this.matFinish : this.matNext;
            this.cpMeshes[this.playerCp].visible = true;
            if (this.cpMeshes[this.playerCp + 1]) this.cpMeshes[this.playerCp + 1].visible = true;
          }
        }

        _updateAI(dt) {
          for (let i = 0; i < this.aiRacers.length; i++) {
            const ai = this.aiRacers[i];
            if (ai.finished) {
              ai.speed *= Math.pow(0.2, dt);
            } else {
              const cp = this.checkpoints[ai.cpIndex];
              ai.phase += dt * ai.profile.weaveFreq;
              ai.errorTimer -= dt;
              if (ai.errorTimer <= 0) {
                ai.errorTimer = 1.8 + Math.random() * 2.5;
                ai.errorBias = (Math.random() - 0.5) * 6.5 * ai.profile.errorRate * 4;
              }
              const lat = Math.sin(ai.phase) * ai.profile.weaveAmp + ai.errorBias;
              const tx = cp.x + Math.cos(cp.heading) * lat;
              const tz = cp.z - Math.sin(cp.heading) * lat;

              const desiredYaw = Math.atan2(tx - ai.pos.x, tz - ai.pos.z);
              let dYaw = desiredYaw - ai.yaw;
              while (dYaw > Math.PI) dYaw -= Math.PI * 2;
              while (dYaw < -Math.PI) dYaw += Math.PI * 2;

              const turnSteer = Math.max(-1, Math.min(1, dYaw * 2.2));
              ai.yaw += turnSteer * 3.1 * dt;
              ai.roll += (-turnSteer * 0.35 - ai.roll) * Math.min(1, dt * 8);

              const cornerSlow = 1.0 - Math.min(0.32, Math.abs(dYaw) * 0.35);
              ai.speed += (ai.maxSpeed * cornerSlow - ai.speed) * Math.min(1, dt * 1.9);

              if (Math.hypot(ai.pos.x - cp.x, ai.pos.z - cp.z) <= RACE_CONFIG.CHECKPOINT_RADIUS * 1.05) {
                ai.cpIndex++;
                if (ai.cpIndex >= this.checkpoints.length) {
                  ai.finished = true;
                  ai.finishTime = this.raceTime;
                }
              }
            }

            ai.pos.x += Math.sin(ai.yaw) * ai.speed * dt;
            ai.pos.z += Math.cos(ai.yaw) * ai.speed * dt;
            const gh = this.world.getSurfaceHeight(ai.pos.x, ai.pos.z);
            const aheadH = this.world.getSurfaceHeight(ai.pos.x + Math.sin(ai.yaw) * 1.2, ai.pos.z + Math.cos(ai.yaw) * 1.2);
            const slope = Math.atan2(aheadH - gh, 1.2);
            const aiGravity = this.world.getGravityAt(ai.pos.x, ai.pos.z);

            let grounded = true;
            if (ai.pos.y > gh + 0.25) {
              ai.velY -= aiGravity * dt;
              ai.pos.y += ai.velY * dt;
              grounded = false;
            }
            if (ai.pos.y <= gh + 0.25) {
              const slopeVelY = Math.tan(slope) * ai.speed;
              if (slopeVelY < ai.velY - 4.0 && ai.speed > 16) {
                ai.pos.y += ai.velY * dt;
                grounded = false;
              } else {
                ai.pos.y = gh;
                ai.velY = slopeVelY;
                grounded = true;
              }
            }

            ai.pitch += (slope - ai.pitch) * Math.min(1, dt * 10);
            ai.visual.root.position.copy(ai.pos);
            ai.visual.root.rotation.set(-ai.pitch, ai.yaw, ai.roll);
            ai.visual.anim.update(dt, { speed: ai.speed, grounded: grounded, steer: -ai.roll });
          }
        }

        _getStandings() {
          const scoreOf = (cpIdx, x, z, finished, finishTime) => {
            if (finished) return 100000 - finishTime * 100;
            const cp = this.checkpoints[cpIdx];
            return cpIdx * 1000 - (cp ? Math.hypot(x - cp.x, z - cp.z) : 0);
          };
          const entries = [{
            name: 'TÚ', isPlayer: true,
            score: scoreOf(this.playerCp, this.bike.pos.x, this.bike.pos.z, this.playerCp >= this.checkpoints.length, this.raceTime),
            time: this.raceTime
          }];
          for (let i = 0; i < this.aiRacers.length; i++) {
            const ai = this.aiRacers[i];
            entries.push({
              name: ai.profile.name, isPlayer: false,
              score: scoreOf(ai.cpIndex, ai.pos.x, ai.pos.z, ai.finished, ai.finishTime),
              time: ai.finished ? ai.finishTime : null
            });
          }
          entries.sort((a, b) => b.score - a.score);
          return entries;
        }

        _updateRaceHUD() {
          const standings = this._getStandings();
          this.elPos.textContent = String(standings.findIndex((e) => e.isPlayer) + 1);
          this.elCp.textContent = String(this.playerCp);
          const m = Math.floor(this.raceTime / 60);
          const s = (this.raceTime % 60).toFixed(1).padStart(4, '0');
          this.elTime.textContent = String(m).padStart(2, '0') + ':' + s;
        }

        _finishRace() {
          const standings = this._getStandings();
          const rank = standings.findIndex((e) => e.isPlayer) + 1;
          let reward = 0;
          if (rank === 1) reward = RACE_CONFIG.REWARD_1ST;
          else if (rank === 2) reward = RACE_CONFIG.REWARD_2ND;
          else if (rank === 3) reward = RACE_CONFIG.REWARD_3RD;

          if (reward > 0) this.onFinishReward(reward);
          if (rank === 1) this.audio.playVictory();
          else this.audio.playCoins();

          this.elResTitle.textContent = rank === 1 ? '¡VICTORIA! 1º PUESTO' : ('PUESTO #' + rank + ' DE 6');
          this.elResSub.textContent = reward > 0
            ? ('Has ganado +' + reward + ' monedas · Tiempo: ' + this.raceTime.toFixed(1) + 's')
            : ('Sin premio esta vez · Tiempo: ' + this.raceTime.toFixed(1) + 's');

          this.elResTable.innerHTML = standings.map((e, i) =>
            '<div class="res-row ' + (e.isPlayer ? 'is-player' : '') + '">' +
              '<span>#' + (i + 1) + ' ' + e.name + '</span>' +
              '<span>' + (e.time ? e.time.toFixed(1) + 's' : 'En pista') + '</span>' +
            '</div>'
          ).join('');

          this.elModalRes.classList.remove('hidden');
          this.abort();
        }

        getNextCheckpoint() {
          return this.state === 'idle' ? null : (this.checkpoints[this.playerCp] || null);
        }
      }

      // ======================================================================
      // 7. MULTIJUGADOR POR SALAS (WebSocket + fallback local)
      // ======================================================================
      function createNameTagSprite(name, color) {
        const canvas = document.createElement('canvas');
        canvas.width = 256; canvas.height = 64;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'rgba(12, 16, 22, 0.78)';
        ctx.fillRect(16, 12, 224, 40);
        ctx.strokeStyle = color || '#31d0ff';
        ctx.lineWidth = 3;
        ctx.strokeRect(16, 12, 224, 40);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 24px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(name, 128, 32);

        const tex = new THREE.CanvasTexture(canvas);
        const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
        const sprite = new THREE.Sprite(mat);
        sprite.scale.set(2.4, 0.6, 1);
        sprite.position.set(0, 2.35, 0);
        return { sprite: sprite, tex: tex, mat: mat };
      }

      function generateRoomCode() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let out = '';
        for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
        return out;
      }

      function seedFromRoomCode(code) {
        let hash = 0;
        for (let i = 0; i < code.length; i++) {
          hash = ((hash << 5) - hash + code.charCodeAt(i)) | 0;
        }
        return (Math.abs(hash) % 8999999) + 100000;
      }

      class NetworkManager {
        constructor(scene, onRoomSeedChange) {
          this.scene = scene;
          this.onRoomSeedChange = onRoomSeedChange;

          this.localId = 'r_' + Math.random().toString(36).slice(2, 10);
          this.roomCode = null;
          this.roomSeed = null;
          this.sendAccum = 0;
          this.playerName = 'Rider_' + Math.floor(100 + Math.random() * 899);
          this.playerColor = 'hsl(' + Math.floor(Math.random() * 360) + ', 82%, 58%)';
          this.remotes = new Map();

          this.ws = null;
          this.wsConnected = false;

          this.elCreate = document.getElementById('btn-create-room');
          this.elJoin = document.getElementById('btn-join-room');
          this.elInput = document.getElementById('input-room-code');
          this.elActiveBar = document.getElementById('mp-active-bar');
          this.elCodeLabel = document.getElementById('mp-code-label');
          this.elCountLabel = document.getElementById('mp-count-label');
          this.elStatus = document.getElementById('mp-status');
          this.elCopy = document.getElementById('btn-copy-code');
          this.elLeave = document.getElementById('btn-leave-room');

          this._bindUI();
          this._tryWebSocket();
        }

        _tryWebSocket() {
          try {
            if (!location.host || (location.protocol !== 'http:' && location.protocol !== 'https:')) return;
            const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
            const ws = new WebSocket(proto + '//' + location.host);
            ws.onopen = () => {
              this.ws = ws;
              this.wsConnected = true;
              if (!this.roomCode) this._setStatus('Conectado · listo para salas');
            };
            ws.onmessage = (ev) => {
              try {
                const msg = JSON.parse(ev.data);
                if (msg.type === 'room_joined') {
                  this._enterRoomUI(msg.code, msg.seed);
                  if (Array.isArray(msg.players)) {
                    for (let i = 0; i < msg.players.length; i++) {
                      const p = msg.players[i];
                      this._upsertRemote(p.id, p.name, p.color, p.bikeTier, p.state);
                    }
                  }
                  this._updateCount();
                } else if (msg.type === 'room_error') {
                  this._setStatus(msg.message || 'No se pudo entrar en la sala');
                } else if (msg.type === 'player_joined' && msg.player) {
                  this._upsertRemote(msg.player.id, msg.player.name, msg.player.color, msg.player.bikeTier, msg.player.state);
                  this._updateCount();
                } else if (msg.type === 'player_left') {
                  this._removeRemote(msg.id);
                  this._updateCount();
                } else if (msg.type === 'player_state') {
                  this._upsertRemote(msg.id, msg.name, msg.color, msg.bikeTier, msg.state);
                }
              } catch (e) {}
            };
            ws.onerror = () => { this.wsConnected = false; };
            ws.onclose = () => { this.wsConnected = false; };
          } catch (e) {
            this.wsConnected = false;
          }
        }

        _bindUI() {
          this.elCreate.addEventListener('click', () => this.createRoom());
          this.elJoin.addEventListener('click', () => {
            const code = this.elInput.value.trim().toUpperCase();
            if (code.length < 3) return this._setStatus('Introduce un código válido.');
            this.joinRoom(code);
          });
          this.elCopy.addEventListener('click', () => {
            if (!this.roomCode) return;
            const ta = document.createElement('textarea');
            ta.value = this.roomCode;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (e) {}
            document.body.removeChild(ta);
            this._setStatus('Código ' + this.roomCode + ' copiado.');
          });
          this.elLeave.addEventListener('click', () => this.leaveRoom());
          window.addEventListener('beforeunload', () => this.leaveRoom());
        }

        _setStatus(msg) { this.elStatus.textContent = msg; }

        createRoom() {
          this.leaveRoom();
          if (this.wsConnected && this.ws && this.ws.readyState === 1) {
            try {
              this.ws.send(JSON.stringify({
                type: 'create_room',
                name: this.playerName,
                color: this.playerColor,
                bikeTier: this.currentTier || 0
              }));
              return;
            } catch (e) {}
          }
          const code = generateRoomCode();
          this._enterRoomUI(code, seedFromRoomCode(code));
          this._setStatus('Sala local ' + code + ' (sin servidor WS)');
        }

        joinRoom(code) {
          this.leaveRoom();
          if (this.wsConnected && this.ws && this.ws.readyState === 1) {
            try {
              this.ws.send(JSON.stringify({
                type: 'join_room',
                code: code,
                name: this.playerName,
                color: this.playerColor,
                bikeTier: this.currentTier || 0
              }));
              return;
            } catch (e) {}
          }
          this._enterRoomUI(code, seedFromRoomCode(code));
          this._setStatus('Modo solitario con semilla de ' + code);
        }

        _enterRoomUI(code, seed) {
          this.roomCode = code;
          this.roomSeed = seed;
          this.elCodeLabel.textContent = code;
          this.elActiveBar.classList.remove('hidden');
          this._updateCount();
          this._setStatus('En sala ' + code + ' · Semilla #' + seed);
          this.onRoomSeedChange(seed);
        }

        leaveRoom() {
          this.roomCode = null;
          if (this.wsConnected && this.ws && this.ws.readyState === 1) {
            try { this.ws.send(JSON.stringify({ type: 'leave_room' })); } catch (e) {}
          }
          this._clearRemotes();
          this.elActiveBar.classList.add('hidden');
          this._setStatus('Modo solitario');
        }

        _updateCount() {
          const total = 1 + this.remotes.size;
          this.elCountLabel.textContent = total + ' rider' + (total === 1 ? '' : 's');
        }

        _clearRemotes() {
          for (const id of Array.from(this.remotes.keys())) this._removeRemote(id);
        }

        _removeRemote(id) {
          const r = this.remotes.get(id);
          if (!r) return;
          this.scene.remove(r.visual.root);
          r.tag.tex.dispose();
          r.tag.mat.dispose();
          this.remotes.delete(id);
        }

        _upsertRemote(id, name, color, tier, state) {
          let r = this.remotes.get(id);
          const tIdx = tier || 0;
          if (!r || r.tier !== tIdx) {
            if (r) this._removeRemote(id);
            const visual = createBMXVisual(tIdx, color);
            const tag = createNameTagSprite(name || 'Rider', color);
            visual.root.add(tag.sprite);
            this.scene.add(visual.root);

            const startPos = state ? new THREE.Vector3(state.x, state.y, state.z) : new THREE.Vector3(0, 2, 0);
            r = {
              id: id, name: name || 'Rider', color: color, tier: tIdx, visual: visual, tag: tag,
              curPos: startPos.clone(),
              curYaw: state ? state.yaw : 0,
              curPitch: state ? state.pitch : 0,
              curRoll: state ? state.roll : 0,
              target: state,
              lastSeen: Date.now()
            };
            this.remotes.set(id, r);
          } else {
            r.target = state;
            r.lastSeen = Date.now();
          }
        }

        setPlayerName(name) {
          const clean = String(name || '').trim().slice(0, 16);
          if (clean) this.playerName = clean;
        }

        update(dt, bike) {
          this.currentTier = bike.tierIndex;
          if (this.roomCode && this.wsConnected && this.ws && this.ws.readyState === 1) {
            this.sendAccum += dt;
            if (this.sendAccum >= NET_CONFIG.SEND_INTERVAL) {
              this.sendAccum = 0;
              try {
                this.ws.send(JSON.stringify({
                  type: 'state',
                  name: this.playerName,
                  bikeTier: bike.tierIndex,
                  state: bike.getNetworkState()
                }));
              } catch (e) {}
            }
          }

          const now = Date.now();
          const alpha = Math.min(1, dt * NET_CONFIG.INTERP_SPEED);
          for (const [id, r] of this.remotes.entries()) {
            if (now - r.lastSeen > NET_CONFIG.STALE_MS) {
              this._removeRemote(id);
              this._updateCount();
              continue;
            }
            const t = r.target;
            if (!t) continue;
            r.curPos.x += (t.x - r.curPos.x) * alpha;
            r.curPos.y += (t.y - r.curPos.y) * alpha;
            r.curPos.z += (t.z - r.curPos.z) * alpha;

            let dy = t.yaw - r.curYaw;
            while (dy > Math.PI) dy -= Math.PI * 2;
            while (dy < -Math.PI) dy += Math.PI * 2;
            r.curYaw += dy * alpha;
            r.curPitch += (t.pitch - r.curPitch) * alpha;
            r.curRoll += (t.roll - r.curRoll) * alpha;

            r.visual.root.position.copy(r.curPos);
            r.visual.root.rotation.order = 'YXZ';
            r.visual.root.rotation.set(-r.curPitch, r.curYaw, r.curRoll);
            r.visual.anim.update(dt, {
              speed: t.spd || 0, steer: t.str || 0, grounded: !!t.gnd,
              trick: t.trk || null, trickT: t.trkT || 0,
              turboActive: !!t.trb, crashed: !!t.crs, crashTimer: 0.7
            });
          }
        }
      }

      // ======================================================================
      // 8. PERSISTENCIA, ESCENA, ATMÓSFERA, MINIMAPA Y BUCLE PRINCIPAL
      // ======================================================================
      const SAVE_KEY = 'bmx_infinite_ridge_save_v2';
      const progress = {
        coins: 0,
        owned: [0],
        equipped: 0,
        name: 'Rider_' + Math.floor(100 + Math.random() * 899)
      };

      function loadProgress() {
        try {
          const raw = localStorage.getItem(SAVE_KEY);
          if (!raw) return;
          const data = JSON.parse(raw);
          if (typeof data.coins === 'number') progress.coins = Math.max(0, Math.floor(data.coins));
          if (Array.isArray(data.owned) && data.owned.length) progress.owned = data.owned;
          if (typeof data.equipped === 'number' && progress.owned.includes(data.equipped)) progress.equipped = data.equipped;
          if (typeof data.name === 'string' && data.name.trim()) progress.name = data.name.trim();
        } catch (e) {}
      }

      function saveProgress() {
        try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch (e) {}
      }

      loadProgress();

      const container = document.getElementById('game-container');
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(BIOME_META.desert.sky);
      scene.fog = new THREE.FogExp2(BIOME_META.desert.sky, BIOME_META.desert.fogDensity);

      const camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.15, 720);
      const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.appendChild(renderer.domElement);

      const hemiLight = new THREE.HemisphereLight(BIOME_META.desert.hemiSky, BIOME_META.desert.hemiGround, 0.82);
      scene.add(hemiLight);

      const sunLight = new THREE.DirectionalLight(0xfff1d6, 1.15);
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(1024, 1024);
      sunLight.shadow.camera.near = 5;
      sunLight.shadow.camera.far = 180;
      sunLight.shadow.camera.left = -48;
      sunLight.shadow.camera.right = 48;
      sunLight.shadow.camera.top = 48;
      sunLight.shadow.camera.bottom = -48;
      scene.add(sunLight);
      scene.add(sunLight.target);

      const audio = new AudioEngine();
      const world = new World(scene, Math.floor(Math.random() * 900000) + 100000);

      function earnCoins(amount) {
        progress.coins += amount;
        saveProgress();
        updateCoinUI();
      }

      const tricks = new TrickSystem(audio, earnCoins);
      const bike = new BikeController(scene, world, audio, tricks);
      bike.setBikeTier(progress.equipped);

      const race = new RaceManager(scene, world, bike, audio, earnCoins);
      const network = new NetworkManager(scene, (sharedSeed) => {
        race.abort();
        world.setSeed(sharedSeed);
        world.update(0, 0, 2, 0.016, 0);
        bike.resetAt(0, 0, 0);
      });
      network.setPlayerName(progress.name);

      const targetSky = new THREE.Color();
      const targetHemiSky = new THREE.Color();
      const targetHemiGround = new THREE.Color();
      const atmoWeights = { desert: 1, forest: 0, sakura: 0, snow: 0 };
      const elBiomeDot = document.getElementById('biome-dot');
      const elBiomeText = document.getElementById('biome-text');

      function updateAtmosphere(dt) {
        const w = world.getBiomeWeights(bike.pos.x, bike.pos.z, atmoWeights);
        let rS = 0, gS = 0, bS = 0, rHS = 0, gHS = 0, bHS = 0, rHG = 0, gHG = 0, bHG = 0, fogD = 0;
        const cTmp = new THREE.Color();

        for (let i = 0; i < BIOME_KEYS.length; i++) {
          const k = BIOME_KEYS[i];
          const weight = w[k];
          if (weight <= 0.001) continue;
          const m = BIOME_META[k];
          cTmp.setHex(m.sky);
          rS += cTmp.r * weight; gS += cTmp.g * weight; bS += cTmp.b * weight;
          cTmp.setHex(m.hemiSky);
          rHS += cTmp.r * weight; gHS += cTmp.g * weight; bHS += cTmp.b * weight;
          cTmp.setHex(m.hemiGround);
          rHG += cTmp.r * weight; gHG += cTmp.g * weight; bHG += cTmp.b * weight;
          fogD += m.fogDensity * weight;
        }

        const lerpRate = Math.min(1, dt * 2.2);
        targetSky.setRGB(rS, gS, bS);
        targetHemiSky.setRGB(rHS, gHS, bHS);
        targetHemiGround.setRGB(rHG, gHG, bHG);

        scene.background.lerp(targetSky, lerpRate);
        scene.fog.color.lerp(targetSky, lerpRate);
        scene.fog.density += (fogD - scene.fog.density) * lerpRate;
        hemiLight.color.lerp(targetHemiSky, lerpRate);
        hemiLight.groundColor.lerp(targetHemiGround, lerpRate);

        const dom = world.getDominantBiome(bike.pos.x, bike.pos.z);
        const dm = BIOME_META[dom];
        elBiomeDot.style.background = dm.colorHex;
        elBiomeText.textContent = dm.name + ' · ' + dm.effect;
      }

      const keys = new Set();
      let pendingTrickKey = null;
      let paused = false;

      window.addEventListener('keydown', (e) => {
        const inInput = document.activeElement && document.activeElement.tagName === 'INPUT';
        if (!inInput && (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
          e.preventDefault();
        }
        if (inInput) return;

        audio.unlock();
        keys.add(e.code);

        if (e.code === 'Escape') { togglePause(); return; }
        if (e.code === 'KeyT') { toggleShop(); return; }
        if (e.code === 'KeyR' && !paused) { bike.resetAt(bike.pos.x, bike.pos.z, bike.yaw); return; }

        const trickEntries = Object.entries(TRICK_CONFIG.LIST);
        for (let i = 0; i < trickEntries.length; i++) {
          if (e.code === trickEntries[i][1].key) pendingTrickKey = trickEntries[i][0];
        }
        if (e.code === 'Digit1') pendingTrickKey = 'barspin';
        if (e.code === 'Digit2') pendingTrickKey = 'tailwhip';
        if (e.code === 'Digit3') pendingTrickKey = 'superman';
        if (e.code === 'Digit4') pendingTrickKey = 'nohander';
        if (e.code === 'Digit5') pendingTrickKey = 'tabletop';
      });

      window.addEventListener('keyup', (e) => keys.delete(e.code));
      window.addEventListener('pointerdown', () => audio.unlock());

      function readInput() {
        const inp = {
          throttle: (keys.has('KeyW') || keys.has('ArrowUp')) ? 1 : 0,
          rearBrake: (keys.has('KeyS') || keys.has('ArrowDown')) ? 1 : 0,
          frontBrake: (keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('KeyB')) ? 1 : 0,
          left: keys.has('KeyA') || keys.has('ArrowLeft'),
          right: keys.has('KeyD') || keys.has('ArrowRight'),
          hop: keys.has('Space'),
          leanBack: keys.has('KeyQ'),
          leanForward: keys.has('KeyE'),
          pitchUp: keys.has('KeyS') || keys.has('ArrowDown'),
          pitchDown: keys.has('KeyW') || keys.has('ArrowUp'),
          turbo: keys.has('KeyF') || keys.has('KeyE'),
          trickKey: pendingTrickKey
        };
        pendingTrickKey = null;

        try {
          const pads = navigator.getGamepads ? navigator.getGamepads() : [];
          const gp = pads && pads[0];
          if (gp) {
            const axX = gp.axes[0] || 0;
            const axY = gp.axes[1] || 0;
            if (gp.buttons[7] && gp.buttons[7].value > 0.1) inp.throttle = Math.max(inp.throttle, gp.buttons[7].value);
            if (gp.buttons[6] && gp.buttons[6].value > 0.1) inp.rearBrake = Math.max(inp.rearBrake, gp.buttons[6].value);
            if (gp.buttons[4] && gp.buttons[4].pressed) inp.frontBrake = 1;
            if (gp.buttons[5] && gp.buttons[5].pressed) inp.turbo = true;
            if (gp.buttons[0] && gp.buttons[0].pressed) inp.hop = true;
            if (axX < -0.25) inp.left = true;
            if (axX > 0.25) inp.right = true;
            if (axY > 0.35) { inp.leanBack = true; inp.pitchUp = true; }
            if (axY < -0.35) { inp.leanForward = true; inp.pitchDown = true; }
            if (gp.buttons[2] && gp.buttons[2].pressed) inp.trickKey = 'barspin';
            if (gp.buttons[3] && gp.buttons[3].pressed) inp.trickKey = 'tailwhip';
            if (gp.buttons[1] && gp.buttons[1].pressed) inp.trickKey = 'superman';
          }
        } catch (e) {}

        return inp;
      }

      const elCoins = document.getElementById('hud-coins');
      const elSpeed = document.getElementById('hud-speed');
      const elBikeName = document.getElementById('hud-bike-name');
      const elStateBadge = document.getElementById('hud-state-badge');
      const elHopBar = document.getElementById('hop-bar');
      const elTurboGroup = document.getElementById('turbo-group');
      const elTurboBar = document.getElementById('turbo-bar');
      const elTurboPct = document.getElementById('hud-turbo-pct');
      const elCompass = document.getElementById('compass-hint');

      const modalShop = document.getElementById('modal-shop');
      const shopCoins = document.getElementById('shop-coins');
      const shopList = document.getElementById('shop-list');

      const modalPause = document.getElementById('modal-pause');
      const inputName = document.getElementById('input-player-name');
      const btnMute = document.getElementById('btn-mute');
      inputName.value = progress.name;

      function updateCoinUI() {
        elCoins.textContent = progress.coins.toLocaleString('es-ES');
        shopCoins.textContent = progress.coins.toLocaleString('es-ES');
        elBikeName.textContent = bike.spec.name;
        if (bike.spec.hasTurbo) elTurboGroup.classList.remove('hidden');
        else elTurboGroup.classList.add('hidden');
      }

      function renderShop() {
        updateCoinUI();
        shopList.innerHTML = '';
        for (let i = 0; i < BIKE_CATALOG.length; i++) {
          const item = BIKE_CATALOG[i];
          const owned = progress.owned.includes(item.id);
          const equipped = progress.equipped === item.id;
          const canAfford = progress.coins >= item.price;

          const card = document.createElement('div');
          card.className = 'bike-card ' + (equipped ? 'equipped ' : '') + (item.hasTurbo ? 'ultimate' : '');
          const hex = '#' + item.frameColor.toString(16).padStart(6, '0');
          const statBar = function (label, val, max) {
            const pct = Math.min(100, Math.round((val / max) * 100));
            return '<div class="stat-row"><span>' + label + '</span><div class="stat-bar"><i style="width:' + pct + '%"></i></div></div>';
          };

          const btnClass = equipped ? '' : (owned ? 'btn-accent' : (canAfford ? 'btn-gold' : ''));
          const btnText = equipped ? 'Equipada' : (owned ? 'Equipar' : 'Comprar');
          const priceLabel = item.price === 0 ? 'GRATIS' : (item.price.toLocaleString('es-ES') + ' ●');

          card.innerHTML =
            '<div class="bike-card-head">' +
              '<div class="bike-title">' + item.name + '</div>' +
              '<div class="bike-swatch" style="background:' + hex + '"></div>' +
            '</div>' +
            '<div class="bike-desc">' + item.desc + '</div>' +
            statBar('Aceleración', item.accel, 32) +
            statBar('Vel. Punta', item.topSpeed, 40) +
            statBar('Agarre', item.grip, 13) +
            statBar('Salto / Aire', item.hopForce, 19) +
            '<div class="bike-price-row">' +
              '<span class="price-tag">' + priceLabel + '</span>' +
              '<button class="btn ' + btnClass + '" ' + ((!owned && !canAfford) ? 'disabled' : '') + '>' + btnText + '</button>' +
            '</div>';

          card.querySelector('button').addEventListener('click', () => {
            if (equipped) return;
            if (owned) {
              progress.equipped = item.id;
            } else if (progress.coins >= item.price) {
              progress.coins -= item.price;
              progress.owned.push(item.id);
              progress.equipped = item.id;
              audio.playVictory();
            } else {
              return;
            }
            bike.setBikeTier(progress.equipped);
            saveProgress();
            renderShop();
          });
          shopList.appendChild(card);
        }
      }

      function toggleShop(forceClose) {
        const isOpen = !modalShop.classList.contains('hidden');
        if (isOpen || forceClose) {
          modalShop.classList.add('hidden');
          paused = !modalPause.classList.contains('hidden');
        } else {
          modalPause.classList.add('hidden');
          renderShop();
          modalShop.classList.remove('hidden');
          paused = true;
        }
      }

      function togglePause(forceClose) {
        const isOpen = !modalPause.classList.contains('hidden');
        if (isOpen || forceClose) {
          modalPause.classList.add('hidden');
          paused = !modalShop.classList.contains('hidden');
        } else {
          modalShop.classList.add('hidden');
          modalPause.classList.remove('hidden');
          paused = true;
        }
      }

      document.getElementById('btn-shop').addEventListener('click', () => toggleShop());
      document.getElementById('btn-close-shop').addEventListener('click', () => toggleShop(true));
      document.getElementById('btn-pause').addEventListener('click', () => togglePause());
      document.getElementById('btn-resume').addEventListener('click', () => togglePause(true));
      document.getElementById('btn-reset-pos').addEventListener('click', () => {
        bike.resetAt(bike.pos.x, bike.pos.z, bike.yaw);
        togglePause(true);
      });
      btnMute.addEventListener('click', () => {
        btnMute.textContent = audio.toggleMute() ? 'Sonido: OFF' : 'Sonido: ON';
      });
      inputName.addEventListener('change', () => {
        progress.name = inputName.value.trim().slice(0, 16) || progress.name;
        network.setPlayerName(progress.name);
        saveProgress();
      });

      // Minimapa circular 168x168 px
      const mmCanvas = document.getElementById('minimap');
      const mmCtx = mmCanvas.getContext('2d');
      const mmBiomeWeights = { desert: 1, forest: 0, sakura: 0, snow: 0 };
      const mmOffCanvas = document.createElement('canvas');
      mmOffCanvas.width = 40;
      mmOffCanvas.height = 40;
      const mmOffCtx = mmOffCanvas.getContext('2d');
      const mmImgData = mmOffCtx.createImageData(40, 40);
      let mmFrameSkip = 0;

      function drawMinimap() {
        const w = mmCanvas.width;
        const h = mmCanvas.height;
        const cx = w / 2;
        const cy = h / 2;
        const radiusMeters = 300;
        const scale = (w * 0.5 - 6) / radiusMeters;
        const cos = Math.cos(bike.yaw);
        const sin = Math.sin(bike.yaw);

        if (mmFrameSkip === 0) {
          const data = mmImgData.data;
          const mSize = 40;
          const invHalf = 1 / (mSize * 0.5);
          for (let py = 0; py < mSize; py++) {
            const ny = (py + 0.5) * invHalf - 1;
            const localY = ny * radiusMeters;
            for (let px = 0; px < mSize; px++) {
              const nx = (px + 0.5) * invHalf - 1;
              const idx = (py * mSize + px) * 4;
              if (nx * nx + ny * ny > 1.0) { data[idx + 3] = 0; continue; }
              const localX = nx * radiusMeters;
              const wx = bike.pos.x + (-localX * cos - localY * sin);
              const wz = bike.pos.z + (localX * sin - localY * cos);
              const bw = world.getBiomeWeights(wx, wz, mmBiomeWeights);

              data[idx]     = Math.round(bw.desert * 201 + bw.forest * 58  + bw.sakura * 242 + bw.snow * 220);
              data[idx + 1] = Math.round(bw.desert * 155 + bw.forest * 125 + bw.sakura * 148 + bw.snow * 237);
              data[idx + 2] = Math.round(bw.desert * 94  + bw.forest * 74  + bw.sakura * 189 + bw.snow * 255);
              data[idx + 3] = 235;
            }
          }
          mmOffCtx.putImageData(mmImgData, 0, 0);
        }
        mmFrameSkip = (mmFrameSkip + 1) % 2;

        mmCtx.clearRect(0, 0, w, h);
        mmCtx.save();
        mmCtx.beginPath();
        mmCtx.arc(cx, cy, w * 0.5 - 2, 0, Math.PI * 2);
        mmCtx.clip();
        mmCtx.drawImage(mmOffCanvas, 0, 0, w, h);
        mmCtx.restore();

        mmCtx.strokeStyle = 'rgba(0,0,0,0.22)';
        mmCtx.lineWidth = 1;
        mmCtx.beginPath(); mmCtx.arc(cx, cy, w * 0.25, 0, Math.PI * 2); mmCtx.stroke();
        mmCtx.beginPath(); mmCtx.arc(cx, cy, w * 0.45, 0, Math.PI * 2); mmCtx.stroke();

        const project = function (wx, wz) {
          const dx = wx - bike.pos.x;
          const dz = wz - bike.pos.z;
          const rx = -(dx * cos - dz * sin) * scale;
          const ry = -(dx * sin + dz * cos) * scale;
          const dist = Math.hypot(rx, ry);
          const maxR = w * 0.5 - 10;
          return dist > maxR
            ? { x: cx + (rx / dist) * maxR, y: cy + (ry / dist) * maxR, clamped: true }
            : { x: cx + rx, y: cy + ry, clamped: false };
        };

        const rings = world.getNearbyStartRings(bike.pos.x, bike.pos.z, 1);
        let nearestDist = Infinity;
        for (let i = 0; i < rings.length; i++) {
          const r = rings[i];
          const d = Math.hypot(r.x - bike.pos.x, r.z - bike.pos.z);
          if (d < nearestDist) nearestDist = d;
          if (!race.isActive()) {
            const p = project(r.x, r.z);
            mmCtx.strokeStyle = '#0e2833';
            mmCtx.lineWidth = 3.5;
            mmCtx.beginPath(); mmCtx.arc(p.x, p.y, p.clamped ? 4.5 : 6, 0, Math.PI * 2); mmCtx.stroke();
            mmCtx.strokeStyle = '#31d0ff';
            mmCtx.lineWidth = 2;
            mmCtx.beginPath(); mmCtx.arc(p.x, p.y, p.clamped ? 4.5 : 6, 0, Math.PI * 2); mmCtx.stroke();
          }
        }

        const nextCp = race.getNextCheckpoint();
        if (nextCp) {
          elCompass.textContent = 'Siguiente aro: ' + Math.round(Math.hypot(nextCp.x - bike.pos.x, nextCp.z - bike.pos.z)) + ' m';
          const p = project(nextCp.x, nextCp.z);
          mmCtx.fillStyle = '#f5b942';
          mmCtx.beginPath(); mmCtx.arc(p.x, p.y, 6, 0, Math.PI * 2); mmCtx.fill();
          mmCtx.strokeStyle = '#1a1200';
          mmCtx.lineWidth = 1.5;
          mmCtx.stroke();
          for (let i = 0; i < race.aiRacers.length; i++) {
            const ap = project(race.aiRacers[i].pos.x, race.aiRacers[i].pos.z);
            mmCtx.fillStyle = '#ff4d6d';
            mmCtx.beginPath(); mmCtx.arc(ap.x, ap.y, 3.5, 0, Math.PI * 2); mmCtx.fill();
          }
        } else {
          elCompass.textContent = 'Aro carrera: ' + Math.round(nearestDist) + ' m';
        }

        for (const rem of network.remotes.values()) {
          const rp = project(rem.curPos.x, rem.curPos.z);
          mmCtx.fillStyle = '#3ddc84';
          mmCtx.beginPath(); mmCtx.arc(rp.x, rp.y, 4.5, 0, Math.PI * 2); mmCtx.fill();
        }

        mmCtx.fillStyle = '#ffffff';
        mmCtx.strokeStyle = '#10151c';
        mmCtx.lineWidth = 1.8;
        mmCtx.beginPath();
        mmCtx.moveTo(cx, cy - 8); mmCtx.lineTo(cx - 5.5, cy + 5.5); mmCtx.lineTo(cx + 5.5, cy + 5.5);
        mmCtx.closePath();
        mmCtx.fill();
        mmCtx.stroke();
      }

      const camPos = new THREE.Vector3(0, 6, -10);
      const camLook = new THREE.Vector3(0, 2, 0);
      const camFwd = new THREE.Vector3();
      const camDesired = new THREE.Vector3();
      const camTargetLook = new THREE.Vector3();

      function updateCamera(dt) {
        camFwd.set(Math.sin(bike.yaw), 0, Math.cos(bike.yaw));
        const speed = Math.hypot(bike.vel.x, bike.vel.z);
        const distBack = 6.2 + Math.min(2.4, speed * 0.055);
        const heightUp = 2.85 + (bike.grounded ? 0 : 0.7);
        camDesired.set(bike.pos.x - camFwd.x * distBack, bike.pos.y + heightUp, bike.pos.z - camFwd.z * distBack);

        const camGround = world.getSurfaceHeight(camDesired.x, camDesired.z) + 1.15;
        if (camDesired.y < camGround) camDesired.y = camGround;
        camPos.lerp(camDesired, Math.min(1, dt * 7.5));

        const shake = bike.roughnessShake * 0.055 + (bike.turboActive ? 0.045 : 0);
        camera.position.set(
          camPos.x + (Math.random() - 0.5) * shake,
          camPos.y + (Math.random() - 0.5) * shake,
          camPos.z + (Math.random() - 0.5) * shake
        );

        camTargetLook.set(bike.pos.x + camFwd.x * 5.0, bike.pos.y + 1.35, bike.pos.z + camFwd.z * 5.0);
        camLook.lerp(camTargetLook, Math.min(1, dt * 11.0));
        camera.lookAt(camLook);

        const targetFov = 68 + Math.min(14, speed * 0.32) + (bike.turboActive ? 8 : 0);
        if (Math.abs(camera.fov - targetFov) > 0.1) {
          camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 6);
          camera.updateProjectionMatrix();
        }

        sunLight.position.set(bike.pos.x + 28, bike.pos.y + 46, bike.pos.z + 22);
        sunLight.target.position.copy(bike.pos);
      }

      let lastTime = 0;
      let accum = 0;

      function animate(now) {
        requestAnimationFrame(animate);
        const rawDt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (!paused) {
          accum += rawDt;
          while (accum >= PHYSICS_CONFIG.FIXED_DT) {
            const input = readInput();
            bike.update(PHYSICS_CONFIG.FIXED_DT, input);
            race.update(PHYSICS_CONFIG.FIXED_DT);
            accum -= PHYSICS_CONFIG.FIXED_DT;
          }

          world.update(bike.pos.x, bike.pos.z, bike.pos.y, rawDt, now * 0.001);
          updateAtmosphere(rawDt);
          network.update(rawDt, bike);
          updateCamera(rawDt);

          elSpeed.textContent = String(bike.getSpeedKmh());
          elHopBar.style.width = Math.round(bike.hopCharge * 100) + '%';
          elStateBadge.textContent = bike.crashed ? 'CAÍDA' : (bike.grounded ? (bike.manualTime > 0.6 ? 'MANUAL' : 'TIERRA') : 'AIRE');
          if (bike.spec.hasTurbo) {
            elTurboBar.style.width = Math.round(bike.turboEnergy) + '%';
            elTurboPct.textContent = Math.round(bike.turboEnergy) + '%';
          }
          drawMinimap();
        }
        renderer.render(scene, camera);
      }

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      window.onload = function () {
        updateCoinUI();
        world.update(0, 0, 2, 0.016, 0);
        bike.resetAt(0, 0, 0);
        updateAtmosphere(1);
        updateCamera(0.1);
        drawMinimap();
        lastTime = performance.now();
        requestAnimationFrame(animate);
      };
    })();
  </script>
</body>
</html>

