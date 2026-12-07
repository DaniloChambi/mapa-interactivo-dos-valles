(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const { width: MAP_W, height: MAP_H } = window.MAP_CONFIG;

  // DOM References
  const stage = document.getElementById('map-stage');
  const world = document.getElementById('map-world');
  const imgData = document.getElementById('img-data');
  const svg = document.getElementById('map-svg');

  const layerZones = document.getElementById('layer-zones');
  const layerRoads = document.getElementById('layer-roads');
  const layerMobility = document.getElementById('layer-mobility');
  const layerConflicts = document.getElementById('layer-conflicts');
  const layerMarkers = document.getElementById('layer-markers');

  const drawer = document.getElementById('layers-drawer');
  const btnToggleDrawer = document.getElementById('btn-toggle-drawer');
  const btnCloseDrawer = document.getElementById('btn-close-drawer');
  const zoneTogglesEl = document.getElementById('zone-toggles');
  const quickJumpEl = document.getElementById('quick-jump-list');

  const chkRoads = document.getElementById('chk-roads');
  const chkMobility = document.getElementById('chk-mobility');
  const chkConflicts = document.getElementById('chk-conflicts');
  const chkMarkers = document.getElementById('chk-markers');
  const chkLabels = document.getElementById('chk-labels');
  const rngZoneOpacity = document.getElementById('rng-zone-opacity');
  const lblZoneOpacity = document.getElementById('lbl-zone-opacity');
  const rngDataOpacity = document.getElementById('rng-data-opacity');
  const lblDataOpacity = document.getElementById('lbl-data-opacity');

  const detailCard = document.getElementById('detail-card');
  const btnCloseDetail = document.getElementById('btn-close-detail');
  const detailZonePill = document.getElementById('detail-zone-pill');
  const detailTrafficDot = document.getElementById('detail-traffic-dot');
  const detailTrafficText = document.getElementById('detail-traffic-text');
  const detailTitle = document.getElementById('detail-title');
  const detailSubtitle = document.getElementById('detail-subtitle');
  const detailTags = document.getElementById('detail-tags');
  const detailBody = document.getElementById('detail-body');
  const detailTabBtns = document.querySelectorAll('.detail-tabs .tab-btn');
  const btnDetailZoom = document.getElementById('btn-detail-zoom');
  const btnDetailNext = document.getElementById('btn-detail-next');

  const mapControls = document.getElementById('map-controls');
  const btnZoomIn = document.getElementById('btn-zoom-in');
  const btnZoomOut = document.getElementById('btn-zoom-out');
  const btnZoomReset = document.getElementById('btn-zoom-reset');
  const zoomReadout = document.getElementById('zoom-readout');
  const scaleLabel = document.getElementById('scale-label');

  const floatingTip = document.getElementById('floating-tip');
  const btnDismissTip = document.getElementById('btn-dismiss-tip');

  // Tour Elements
  const btnStartTour = document.getElementById('btn-start-tour');
  const tourDock = document.getElementById('tour-dock');
  const tourPhase = document.getElementById('tour-phase');
  const tourStepCount = document.getElementById('tour-step-count');
  const tourTitle = document.getElementById('tour-title');
  const tourBody = document.getElementById('tour-body');
  const tourDots = document.getElementById('tour-dots');
  const btnTourPrev = document.getElementById('btn-tour-prev');
  const btnTourNext = document.getElementById('btn-tour-next');
  const btnExitTour = document.getElementById('btn-exit-tour');

  // Dialog Elements
  const dialogCapacity = document.getElementById('dialog-capacity');
  const dialogCrisis = document.getElementById('dialog-crisis');
  const btnOpenCapacity = document.getElementById('btn-open-capacity');
  const btnOpenCrisis = document.getElementById('btn-open-crisis');
  const capacitySimGrid = document.getElementById('capacity-sim-grid');
  const crisisModalBody = document.getElementById('crisis-modal-body');
  const crisisTabBtns = document.querySelectorAll('.modal-tab-btn');

  // Application State
  const state = {
    scale: 1,
    fitScale: 0.5,
    minScale: 0.35,
    maxScale: 3.2,
    tx: 0,
    ty: 0,
    selectedHotspotId: null,
    activeDetailTab: 'justification',
    drawerOpen: window.innerWidth > 980,
    tourActive: false,
    tourIndex: 0,
    zoneVisibility: { zpe: true, zrp: true, zui: true, zue: true },
    zoneOpacity: 0.85,
    crisisTab: 'buggies'
  };

  // Helper: Create SVG element
  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function getZoneById(id) {
    return window.ZONES.find((z) => z.id === id);
  }

  function getHotspotById(id) {
    return window.HOTSPOTS.find((h) => h.id === id);
  }

  // ================= MODERN WEB GUIDANCE: TOP-LAYER DIALOG FALLBACKS =================
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
  }

  async function closeTopLayer(dialog) {
    if (!dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 800))
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  function wireDialogEnhancements(dialog) {
    // Reset stale returnValue on close
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });

    // Smooth exit animation fallback for cancel (Esc)
    dialog.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeTopLayer(dialog);
      }
    });

    // Fallback for browsers without native <dialog closedby="any">
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e)) {
          closeTopLayer(dialog);
        }
      });
    }
  }

  // ================= PAN & ZOOM CAMERA ENGINE =================
  function getUsableViewport() {
    const rect = stage.getBoundingClientRect();
    const leftPad = state.drawerOpen && window.innerWidth > 900 ? 312 : 0;
    const rightPad = state.selectedHotspotId && window.innerWidth > 900 ? 412 : 0;
    const bottomPad = state.tourActive ? 150 : 0;
    return {
      width: rect.width,
      height: rect.height,
      centerX: leftPad + (rect.width - leftPad - rightPad) / 2,
      centerY: (rect.height - bottomPad) / 2,
      availW: Math.max(260, rect.width - leftPad - rightPad),
      availH: Math.max(220, rect.height - bottomPad)
    };
  }

  function computeFitScale() {
    const rect = stage.getBoundingClientRect();
    const scaleX = (rect.width - 20) / MAP_W;
    const scaleY = (rect.height - 20) / MAP_H;
    state.fitScale = Math.min(scaleX, scaleY);
    state.minScale = Math.max(0.22, state.fitScale * 0.78);
    state.maxScale = Math.max(2.6, state.fitScale * 4.5);
  }

  function clampTransform() {
    const rect = stage.getBoundingClientRect();
    const margin = 120;
    const minTx = rect.width - MAP_W * state.scale - margin;
    const maxTx = margin;
    const minTy = rect.height - MAP_H * state.scale - margin;
    const maxTy = margin;

    if (MAP_W * state.scale < rect.width) {
      state.tx = (rect.width - MAP_W * state.scale) / 2;
    } else {
      state.tx = Math.min(maxTx, Math.max(minTx, state.tx));
    }

    if (MAP_H * state.scale < rect.height) {
      state.ty = (rect.height - MAP_H * state.scale) / 2;
    } else {
      state.ty = Math.min(maxTy, Math.max(minTy, state.ty));
    }
  }

  function applyTransform(animate = false) {
    clampTransform();
    world.classList.toggle('is-animating', animate);
    world.style.transform = `translate3d(${state.tx.toFixed(1)}px, ${state.ty.toFixed(1)}px, 0) scale(${state.scale.toFixed(4)})`;

    // Update zoom indicator & dynamic scale bar
    const relativePct = Math.round((state.scale / state.fitScale) * 100);
    zoomReadout.textContent = `${relativePct}%`;

    // Scale bar: at 100% fitScale, ~68px corresponds roughly to ~500m on the 25km² peninsula
    const meters = Math.round(500 / (state.scale / state.fitScale));
    if (meters >= 1000) {
      scaleLabel.textContent = `${(meters / 1000).toFixed(1)} km`;
    } else {
      scaleLabel.textContent = `${Math.max(50, Math.round(meters / 10) * 10)} m`;
    }

    // Gently inverse-scale markers so they remain crisp and never gigantic when zoomed in
    const inv = Math.min(1.15, Math.max(0.58, 1 / Math.pow(state.scale / state.fitScale, 0.48)));
    svg.style.setProperty('--marker-inv', inv.toFixed(3));
    document.querySelectorAll('.marker-inv-wrap').forEach((g) => {
      g.setAttribute('transform', `scale(${inv.toFixed(3)})`);
    });
  }

  function resetView(animate = true) {
    computeFitScale();
    const vp = getUsableViewport();
    const scaleX = (vp.availW - 24) / MAP_W;
    const scaleY = (vp.availH - 24) / MAP_H;
    state.scale = Math.min(scaleX, scaleY, state.fitScale * 1.04);
    state.tx = vp.centerX - (MAP_W / 2) * state.scale;
    state.ty = vp.centerY - (MAP_H / 2) * state.scale;
    applyTransform(animate);
  }

  function flyTo(mapX, mapY, relativeZoom = 2.2) {
    computeFitScale();
    const vp = getUsableViewport();
    const targetScale = Math.min(state.maxScale, Math.max(state.minScale, state.fitScale * relativeZoom));
    state.scale = targetScale;
    state.tx = vp.centerX - mapX * targetScale;
    state.ty = vp.centerY - mapY * targetScale;
    applyTransform(true);
  }

  function zoomAtScreenPoint(factor, screenX, screenY, animate = false) {
    const newScale = Math.min(state.maxScale, Math.max(state.minScale, state.scale * factor));
    const mapX = (screenX - state.tx) / state.scale;
    const mapY = (screenY - state.ty) / state.scale;
    state.scale = newScale;
    state.tx = screenX - mapX * newScale;
    state.ty = screenY - mapY * newScale;
    applyTransform(animate);
  }

  // ================= POINTER DRAG & WHEEL ZOOM =================
  let isPointerDown = false;
  let hasDragged = false;
  let startX = 0;
  let startY = 0;
  let startTx = 0;
  let startTy = 0;

  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    isPointerDown = true;
    hasDragged = false;
    startX = e.clientX;
    startY = e.clientY;
    startTx = state.tx;
    startTy = state.ty;
    world.classList.remove('is-animating');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!hasDragged && Math.hypot(dx, dy) > 5) {
      hasDragged = true;
      stage.classList.add('is-dragging');
    }
    if (hasDragged) {
      state.tx = startTx + dx;
      state.ty = startTy + dy;
      applyTransform(false);
    }
  });

  window.addEventListener('pointerup', () => {
    if (!isPointerDown) return;
    isPointerDown = false;
    stage.classList.remove('is-dragging');
    setTimeout(() => { hasDragged = false; }, 30);
  });

  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = stage.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    zoomAtScreenPoint(factor, sx, sy, false);
  }, { passive: false });

  stage.addEventListener('dblclick', (e) => {
    if (e.target.closest('.marker-group')) return;
    const rect = stage.getBoundingClientRect();
    zoomAtScreenPoint(1.5, e.clientX - rect.left, e.clientY - rect.top, true);
  });

  // ================= MARKER VECTOR ICONS =================
  function getMarkerIconSvg(iconName) {
    const icons = {
      turtle: '<circle cx="0" cy="-1" r="7" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="0" cy="-11" r="3" fill="#fff"/><line x1="-8" y1="-5" x2="-12" y2="-8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><line x1="8" y1="-5" x2="12" y2="-8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><line x1="-7" y1="5" x2="-10" y2="9" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><line x1="7" y1="5" x2="10" y2="9" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>',
      wetland: '<path d="M-11 6 Q-5 1 0 6 T11 6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M-9 11 Q-4 7 0 11 T9 11" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M-2 3 L-2 -6 Q-2 -11 4 -11" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round"/><circle cx="4" cy="-11" r="2.2" fill="#fff"/>',
      spring: '<path d="M0 -12 C6 -4, 9 1, 9 5 A9 9 0 1 1 -9 5 C-9 1, -6 -4, 0 -12 Z" fill="#fff"/>',
      ruins: '<path d="M-6 -10 L6 -10 L5 -6 C9 -3, 10 3, 7 8 L5 11 L-5 11 L-7 8 C-10 3, -9 -3, -5 -6 Z" fill="none" stroke="#fff" stroke-width="2.3"/><line x1="-6" y1="0" x2="6" y2="0" stroke="#fff" stroke-width="2"/><line x1="-5" y1="5" x2="5" y2="5" stroke="#fff" stroke-width="2"/>',
      town: '<path d="M-11 1 L-4 -6 L3 1 V10 H-11 Z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><path d="M1 -2 L7 -8 L12 -2 V10 H3" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>',
      ecolodge: '<path d="M-10 9 C-10 -4, 2 -11, 11 -11 C11 0, 5 10, -10 9 Z" fill="none" stroke="#fff" stroke-width="2.3"/><line x1="-10" y1="9" x2="4" y2="-4" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>',
      farm: '<path d="M0 11 V-11" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M0 -5 C-6 -7 -8 -3 -5 0 C-2 2 0 -1 0 -5 Z" fill="#fff"/><path d="M0 -1 C6 -3 8 1 5 4 C2 6 0 3 0 -1 Z" fill="#fff"/><path d="M0 -9 C5 -11 7 -7 4 -5 C2 -3 0 -6 0 -9 Z" fill="#fff"/>',
      road: '<path d="M-9 10 C-9 0, -2 -2, 6 -4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><polyline points="3,-9 9,-4 4,2" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
      buggy: '<circle cx="-7" cy="6" r="4" fill="none" stroke="#fff" stroke-width="2.3"/><circle cx="7" cy="6" r="4" fill="none" stroke="#fff" stroke-width="2.3"/><path d="M-7 6 L-2 -4 H5 L7 6 M-2 -4 L2 -9 H7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
      dunes: '<path d="M-12 6 Q-5 -5 2 3 T12 4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><path d="M-10 11 Q0 4 10 10" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
      ranger: '<path d="M0 -11 L9 -7 V1 C9 7, 5 10, 0 12 C-5 10, -9 7, -9 1 V-7 Z" fill="none" stroke="#fff" stroke-width="2.3" stroke-linejoin="round"/><polyline points="-4,1 -1,4 5,-3" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return icons[iconName] || '<circle cx="0" cy="0" r="6" fill="#fff"/>';
  }

  // ================= RENDER SVG MAP LAYERS =================
  function renderMapLayers() {
    // 1. Zones
    layerZones.innerHTML = '';
    window.ZONES.forEach((zone) => {
      const g = svgEl('g', {
        id: `zone-group-${zone.id}`,
        'data-zone-id': zone.id,
        opacity: state.zoneOpacity
      });

      zone.polygons.forEach((poly) => {
        const el = svgEl('polygon', {
          id: poly.id,
          class: 'zone-poly',
          points: poly.points,
          fill: zone.pattern,
          stroke: zone.stroke,
          'stroke-width': 3.5,
          'data-zone-id': zone.id,
          'data-marker-id': poly.markerId
        });
        const titleEl = svgEl('title');
        titleEl.textContent = `${zone.name}: ${poly.label} (clic para ver detalles)`;
        el.appendChild(titleEl);

        el.addEventListener('click', (e) => {
          if (hasDragged) return;
          e.stopPropagation();
          selectHotspot(poly.markerId, true);
        });
        g.appendChild(el);
      });

      layerZones.appendChild(g);
    });

    // 2. Roads & Mobility Routes
    layerRoads.innerHTML = '';
    layerMobility.innerHTML = '';
    window.ROUTES.forEach((route) => {
      const targetLayer = route.group === 'roads' ? layerRoads : layerMobility;

      const casing = svgEl('path', {
        d: route.d,
        class: 'route-casing',
        'stroke-width': route.strokeWidth + 5
      });
      targetLayer.appendChild(casing);

      const path = svgEl('path', {
        id: route.id,
        d: route.d,
        class: `route-path ${route.dasharray ? 'route-animated' : ''}`,
        stroke: route.color,
        'stroke-width': route.strokeWidth,
        'stroke-dasharray': route.dasharray || 'none'
      });
      const titleEl = svgEl('title');
      titleEl.textContent = `${route.label} (clic para inspeccionar)`;
      path.appendChild(titleEl);

      path.addEventListener('click', (e) => {
        if (hasDragged) return;
        e.stopPropagation();
        selectHotspot(route.markerId, true);
      });
      targetLayer.appendChild(path);
    });

    // Small crisp route callout pill for the road conflict
    const roadTagG = svgEl('g', { transform: 'translate(1680, 1295)', style: 'pointer-events:none;' });
    roadTagG.appendChild(svgEl('rect', {
      x: -175, y: -18, width: 350, height: 34, rx: 17,
      fill: 'rgba(15, 30, 44, 0.9)', stroke: '#d9a04a', 'stroke-width': 2
    }));
    const roadTagText = svgEl('text', {
      x: 0, y: 5, 'text-anchor': 'middle', fill: '#fffdf8',
      'font-size': 17, 'font-weight': 700, 'font-family': 'Plus Jakarta Sans, sans-serif'
    });
    roadTagText.textContent = 'Rojo: Rechazada · Verde: Desvío Ecológico';
    roadTagG.appendChild(roadTagText);
    layerRoads.appendChild(roadTagG);

    // 3. Conflict Alerts
    layerConflicts.innerHTML = '';
    window.HOTSPOTS.filter((h) => h.conflictAlert).forEach((h) => {
      const ring = svgEl('circle', {
        cx: h.x,
        cy: h.y,
        r: 44,
        class: 'conflict-ring'
      });
      layerConflicts.appendChild(ring);
    });

    // 4. Interactive Markers
    layerMarkers.innerHTML = '';
    window.HOTSPOTS.forEach((h) => {
      const zone = getZoneById(h.zoneId);
      const pinColor = h.id === 'desvio-vial' ? '#0f766e' : h.id === 'movilidad' ? '#0369a1' : (zone ? zone.color : '#162a3d');

      const g = svgEl('g', {
        class: 'marker-group',
        id: `marker-${h.id}`,
        transform: `translate(${h.x}, ${h.y})`,
        tabindex: '0',
        role: 'button',
        'aria-label': `${h.title} — ${h.zoneLabel}`
      });

      const invWrap = svgEl('g', { class: 'marker-inv-wrap' });
      const scaleWrap = svgEl('g', { class: 'marker-scale' });

      // Drop shadow
      scaleWrap.appendChild(svgEl('ellipse', { cx: 0, cy: 30, rx: 16, ry: 6, class: 'marker-shadow' }));

      // Pin body
      scaleWrap.appendChild(svgEl('path', {
        d: 'M0 28 C-4 20, -24 8, -24 -8 A24 24 0 1 1 24 -8 C24 8, 4 20, 0 28 Z',
        fill: pinColor,
        class: 'marker-badge-bg'
      }));

      // Icon inside pin
      const iconG = svgEl('g', { transform: 'translate(0, -8)' });
      iconG.innerHTML = getMarkerIconSvg(h.icon);
      scaleWrap.appendChild(iconG);

      // Traffic light mini-dot on corner
      const dotColor = h.trafficLight === 'rojo' ? '#ef4444' : h.trafficLight === 'amarillo' ? '#f59e0b' : '#22c55e';
      scaleWrap.appendChild(svgEl('circle', {
        cx: 18, cy: -24, r: 8, fill: dotColor, stroke: '#fff', 'stroke-width': 2.5
      }));

      // Hover / Active Label Pill
      const labelG = svgEl('g', { class: 'marker-label-pill', transform: 'translate(0, -48)' });
      const approxW = Math.min(320, Math.max(150, h.title.length * 9.5 + 24));
      labelG.appendChild(svgEl('rect', {
        x: -approxW / 2, y: -18, width: approxW, height: 32, rx: 16,
        fill: 'rgba(15, 30, 44, 0.94)', stroke: '#d9a04a', 'stroke-width': 2
      }));
      const txt = svgEl('text', {
        x: 0, y: 3, 'text-anchor': 'middle', fill: '#fcfaf5',
        'font-size': 16, 'font-weight': 700, 'font-family': 'Plus Jakarta Sans, sans-serif'
      });
      txt.textContent = h.title;
      labelG.appendChild(txt);
      scaleWrap.appendChild(labelG);

      invWrap.appendChild(scaleWrap);
      g.appendChild(invWrap);

      const activate = (e) => {
        if (hasDragged) return;
        e.stopPropagation();
        selectHotspot(h.id, true);
      };
      g.addEventListener('click', activate);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectHotspot(h.id, true);
        }
      });

      layerMarkers.appendChild(g);
    });
  }

  // ================= DRAWER: ZONE TOGGLES & QUICK JUMP =================
  function renderDrawerControls() {
    zoneTogglesEl.innerHTML = '';
    window.ZONES.forEach((z) => {
      const label = document.createElement('label');
      label.className = 'layer-toggle';
      label.innerHTML = `
        <span class="layer-toggle-left">
          <input type="checkbox" data-zone-toggle="${z.id}" checked>
          <span class="swatch" style="background:${z.color};"></span>
          <span><strong>${z.code}</strong> · ${z.shortName}</span>
        </span>
      `;
      const chk = label.querySelector('input');
      chk.addEventListener('change', () => {
        state.zoneVisibility[z.id] = chk.checked;
        syncLayerVisibility();
      });
      zoneTogglesEl.appendChild(label);
    });

    quickJumpEl.innerHTML = '';
    window.HOTSPOTS.forEach((h) => {
      const zone = getZoneById(h.zoneId);
      const dotColor = h.id === 'desvio-vial' ? '#0f766e' : h.id === 'movilidad' ? '#0369a1' : (zone ? zone.color : '#162a3d');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jump-btn';
      btn.dataset.jumpId = h.id;
      btn.innerHTML = `
        <span class="jump-dot" style="background:${dotColor};"></span>
        <span class="jump-meta">
          <span class="jump-name">${h.title}</span>
          <span class="jump-sub">${h.subtitle}</span>
        </span>
      `;
      btn.addEventListener('click', () => selectHotspot(h.id, true));
      quickJumpEl.appendChild(btn);
    });
  }

  function syncLayerVisibility() {
    window.ZONES.forEach((z) => {
      const g = document.getElementById(`zone-group-${z.id}`);
      if (g) {
        g.style.display = state.zoneVisibility[z.id] ? '' : 'none';
        g.setAttribute('opacity', String(state.zoneOpacity));
      }
      const chk = zoneTogglesEl.querySelector(`input[data-zone-toggle="${z.id}"]`);
      if (chk) chk.checked = state.zoneVisibility[z.id];
    });

    layerRoads.style.display = chkRoads.checked ? '' : 'none';
    layerMobility.style.display = chkMobility.checked ? '' : 'none';
    layerConflicts.style.display = chkConflicts.checked ? '' : 'none';
    layerMarkers.style.display = chkMarkers.checked ? '' : 'none';
    layerMarkers.classList.toggle('show-all-labels', chkLabels.checked);
  }

  // ================= DETAIL INSPECTOR POP-UP =================
  function selectHotspot(hotspotId, shouldZoom = true) {
    const h = getHotspotById(hotspotId);
    if (!h) return;

    state.selectedHotspotId = hotspotId;
    state.activeDetailTab = 'justification';

    // Update SVG active highlights
    document.querySelectorAll('.marker-group').forEach((m) => {
      m.classList.toggle('is-selected', m.id === `marker-${hotspotId}`);
    });
    document.querySelectorAll('.zone-poly').forEach((p) => {
      p.classList.toggle('is-selected', p.dataset.markerId === hotspotId);
    });
    document.querySelectorAll('.jump-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.jumpId === hotspotId);
    });

    // Populate Header
    const zone = getZoneById(h.zoneId);
    detailZonePill.textContent = h.zoneLabel;
    detailZonePill.style.background = h.id === 'desvio-vial' ? '#0f766e' : h.id === 'movilidad' ? '#0369a1' : (zone ? zone.color : '#162a3d');
    detailTrafficDot.className = `traffic-dot traffic-dot--${h.trafficLight}`;
    detailTrafficText.textContent = h.trafficText;
    detailTitle.textContent = h.title;
    detailSubtitle.textContent = h.subtitle;
    detailTags.innerHTML = h.tags.map((t) => `<span class="detail-tag">${t}</span>`).join('');

    // Enable/disable Capacity tab clarity
    const capBtn = document.querySelector('.detail-tabs .tab-btn[data-tab="capacity"]');
    if (capBtn) {
      capBtn.textContent = h.capacity ? 'Capacidad ★' : 'Gestión';
    }

    detailCard.classList.remove('is-hidden');
    mapControls.classList.add('shifted-left');
    renderDetailTab();

    if (shouldZoom) {
      flyTo(h.x, h.y, h.zoom || 2.25);
    }
  }

  function closeDetailCard() {
    state.selectedHotspotId = null;
    detailCard.classList.add('is-hidden');
    mapControls.classList.remove('shifted-left');
    document.querySelectorAll('.marker-group.is-selected, .zone-poly.is-selected, .jump-btn.is-active')
      .forEach((el) => el.classList.remove('is-selected', 'is-active'));
  }

  function renderDetailTab() {
    const h = getHotspotById(state.selectedHotspotId);
    if (!h) return;

    detailTabBtns.forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.tab === state.activeDetailTab));
    });

    if (state.activeDetailTab === 'justification') {
      detailBody.innerHTML = `
        <h3 class="detail-headline">${h.justification.headline}</h3>
        <p style="margin:0 0 10px;">${h.justification.text}</p>
        <strong style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--navy-700);">Decisiones Clave de Ordenamiento</strong>
        <ul class="detail-list">
          ${h.justification.highlights.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      `;
    } else if (state.activeDetailTab === 'conflicts') {
      detailBody.innerHTML = h.conflicts.map((c) => `
        <article class="conflict-item">
          <div class="conflict-actor">Actor / Presión: ${c.actor}</div>
          <p class="conflict-problem"><strong>Conflicto:</strong> ${c.problem}</p>
          <p class="conflict-solution"><strong>Solución del Plan:</strong> ${c.solution}</p>
        </article>
      `).join('');
    } else if (state.activeDetailTab === 'regulations') {
      detailBody.innerHTML = `
        <strong style="display:block;margin-bottom:8px;font-size:0.78rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--navy-700);">Regulaciones y Normativa Obligatoria (Fase III)</strong>
        ${h.regulations.map((r) => `
          <div class="reg-item">
            <span class="reg-bullet">▸</span>
            <span>${r}</span>
          </div>
        `).join('')}
      `;
    } else if (state.activeDetailTab === 'capacity') {
      if (h.capacity) {
        detailBody.innerHTML = `
          <div class="capacity-hero">
            <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.06em;opacity:0.8;">Capacidad de Carga Efectiva (CCE)</div>
            <div class="capacity-big">${h.capacity.limit}</div>
            <div style="font-size:0.78rem;opacity:0.88;">${h.capacity.detail}</div>
          </div>
          <div class="capacity-step"><strong>1. Capacidad Física (CCF)</strong>${h.capacity.ccf}</div>
          <div class="capacity-step"><strong>2. Capacidad Real (CCR)</strong>${h.capacity.ccr}</div>
          <div class="capacity-step"><strong>3. Capacidad Efectiva (CCE)</strong>${h.capacity.cce}</div>
          <div class="capacity-step"><strong>Mecanismos de Control y Monitoreo</strong>${h.capacity.controls}</div>
          <button type="button" id="btn-open-cap-from-card" class="btn-small" style="width:100%;justify-content:center;margin-top:6px;">Abrir Simulador Interactivo de Capacidad</button>
        `;
        const openCapBtn = document.getElementById('btn-open-cap-from-card');
        if (openCapBtn) {
          openCapBtn.addEventListener('click', () => openCapacityModal());
        }
      } else {
        detailBody.innerHTML = `
          <h3 class="detail-headline">Gestión Territorial y Monitoreo</h3>
          <p style="margin:0 0 10px;">Esta área no opera con cupo diario individual como los 4 sitios frágiles (Humedal, Playa Norte, Cerro El Mirador y Parque Arqueológico), sino mediante <strong>control de densidad constructiva, licencias vinculantes del Comité de Gestión y normativa de impacto cero</strong>.</p>
          <div class="capacity-step"><strong>Autoridad Fiscalizadora</strong>Comité de Gestión Turística + Guardaparques Locales + Municipio de San Pedro.</div>
          <div class="capacity-step"><strong>Integración de Capacidad de Carga</strong>El límite conjunto de los sitios protegidos (180 visitas/día sumando los 4 sitios) guía la escala máxima de hospedaje (máx. 20 hab./eco-lodge).</div>
          <button type="button" id="btn-open-cap-from-card" class="btn-small" style="width:100%;justify-content:center;margin-top:6px;">Ver Capacidad de Carga de los 4 Sitios</button>
        `;
        const openCapBtn = document.getElementById('btn-open-cap-from-card');
        if (openCapBtn) {
          openCapBtn.addEventListener('click', () => openCapacityModal());
        }
      }
    }
  }

  // ================= PRESENTATION TOUR MODE =================
  function startTour(index = 0) {
    state.tourActive = true;
    state.tourIndex = index;
    tourDock.classList.add('is-active');
    btnStartTour.classList.add('is-active');
    if (floatingTip) floatingTip.style.display = 'none';

    // Collapse drawer during presentation for maximum visual impact
    setDrawerOpen(false);
    renderTourDots();
    applyTourStep(index);
  }

  function exitTour() {
    state.tourActive = false;
    tourDock.classList.remove('is-active');
    btnStartTour.classList.remove('is-active');
  }

  function renderTourDots() {
    tourDots.innerHTML = '';
    window.TOUR_STEPS.forEach((step, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `tour-dot ${idx === state.tourIndex ? 'is-current' : ''}`;
      dot.setAttribute('aria-label', `Ir al paso ${idx + 1}: ${step.title}`);
      dot.addEventListener('click', () => applyTourStep(idx));
      tourDots.appendChild(dot);
    });
  }

  function applyTourStep(index) {
    const steps = window.TOUR_STEPS;
    state.tourIndex = Math.max(0, Math.min(steps.length - 1, index));
    const step = steps[state.tourIndex];

    // Configure layers for this step
    window.ZONES.forEach((z) => { state.zoneVisibility[z.id] = step.layers.zones; });
    chkRoads.checked = step.layers.roads;
    chkMobility.checked = step.layers.mobility;
    chkConflicts.checked = step.layers.conflicts;
    chkMarkers.checked = step.layers.markers;
    syncLayerVisibility();

    // Update dock UI
    tourPhase.textContent = step.phase;
    tourStepCount.textContent = `${state.tourIndex + 1} / ${steps.length}`;
    tourTitle.textContent = step.title;
    tourBody.textContent = step.body;
    btnTourPrev.disabled = state.tourIndex === 0;
    btnTourNext.textContent = state.tourIndex === steps.length - 1 ? 'Finalizar ✓' : 'Siguiente →';

    tourDots.querySelectorAll('.tour-dot').forEach((d, idx) => {
      d.classList.toggle('is-current', idx === state.tourIndex);
    });

    // Open associated hotspot card (without overriding custom step camera) or close it
    if (step.hotspotId) {
      selectHotspot(step.hotspotId, false);
    } else {
      closeDetailCard();
    }

    // Cinematic fly-to zoom for this presentation slide
    flyTo(step.x, step.y, step.zoom);
  }

  // ================= MODAL 1: CARRYING CAPACITY SIMULATOR =================
  function renderCapacityModal() {
    capacitySimGrid.innerHTML = '';
    window.CARRYING_CAPACITY_SITES.forEach((site) => {
      const card = document.createElement('article');
      card.className = 'sim-card';
      const sliderMax = Math.round(site.maxDaily * 1.6);

      card.innerHTML = `
        <div class="sim-card-top">
          <div>
            <h3>${site.name}</h3>
            <div style="font-size:0.74rem;color:var(--ink-500);">${site.zone} · ${site.turnsPerDay} turnos (${site.recommendedGroup})</div>
          </div>
          <span class="sim-status" data-status></span>
        </div>

        <div class="sim-numbers">
          <div class="sim-num-box"><span>Física (CCF)</span><strong>${site.ccf}</strong></div>
          <div class="sim-num-box"><span>Real (CCR)</span><strong>${site.ccr}</strong></div>
          <div class="sim-num-box" style="background:var(--gold-100);"><span>Efectiva (CCE)</span><strong>${site.cce}/día</strong></div>
        </div>

        <div>
          <div class="slider-head">
            <span>Simular visitantes hoy: <strong data-val>${site.currentDefault}</strong> / ${site.maxDaily} máx.</span>
            <span data-pct></span>
          </div>
          <div class="meter-track"><div class="meter-fill" data-fill></div></div>
          <input type="range" min="0" max="${sliderMax}" value="${site.currentDefault}" style="width:100%;margin-top:8px;accent-color:var(--navy-800);" aria-label="Simular visitantes diarios en ${site.name}">
        </div>

        <div style="font-size:0.75rem;color:var(--ink-700);line-height:1.4;">${site.formulaNote}</div>

        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="btn-small btn-small--ghost" data-locate="${site.hotspotId}">Ubicar en el mapa →</button>
        </div>
      `;

      const slider = card.querySelector('input[type="range"]');
      const valEl = card.querySelector('[data-val]');
      const pctEl = card.querySelector('[data-pct]');
      const statusEl = card.querySelector('[data-status]');
      const fillEl = card.querySelector('[data-fill]');

      const updateSim = () => {
        const v = Number(slider.value);
        const pct = Math.round((v / site.maxDaily) * 100);
        valEl.textContent = v;
        pctEl.textContent = `${pct}%`;
        fillEl.style.width = `${Math.min(100, pct)}%`;

        if (v > site.maxDaily) {
          statusEl.className = 'sim-status sim-status--over';
          statusEl.textContent = `EXCEDIDO (+${v - site.maxDaily}) · CERRAR ACCESO`;
          fillEl.style.backgroundColor = '#dc2626';
        } else if (pct >= 80) {
          statusEl.className = 'sim-status sim-status--warn';
          statusEl.textContent = 'ALERTA · ÚLTIMO TURNO';
          fillEl.style.backgroundColor = '#d97706';
        } else {
          statusEl.className = 'sim-status sim-status--ok';
          statusEl.textContent = 'ÓPTIMO · SOSTENIBLE';
          fillEl.style.backgroundColor = '#15803d';
        }
      };

      slider.addEventListener('input', updateSim);
      updateSim();

      card.querySelector('[data-locate]').addEventListener('click', () => {
        closeTopLayer(dialogCapacity);
        selectHotspot(site.hotspotId, true);
      });

      capacitySimGrid.appendChild(card);
    });
  }

  function openCapacityModal() {
    renderCapacityModal();
    dialogCapacity.showModal();
  }

  // ================= MODAL 2: CRISIS LAB, GOVERNANCE & GUIDING QUESTIONS =================
  function renderCrisisTab(tabKey) {
    state.crisisTab = tabKey;
    crisisTabBtns.forEach((b) => {
      b.setAttribute('aria-selected', String(b.dataset.crisisTab === tabKey));
    });

    const data = window.CRISIS_LAB;
    if (tabKey === 'buggies') {
      const b = data.buggies;
      crisisModalBody.innerHTML = `
        <div class="crisis-banner"><strong>Situación de Crisis:</strong> ${b.situation}</div>
        <div>
          <h3 style="margin:0 0 8px;font-family:var(--font-serif);color:var(--navy-900);">Zonificación por Semáforo Ambiental</h3>
          <div class="semaphore-grid">
            ${b.semaphore.map((s) => `
              <div class="semaphore-card" style="border-top-color:${s.color};">
                <h4 style="color:${s.color};">${s.level}</h4>
                <p style="margin:0;">${s.areas}</p>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="two-col">
          <div class="info-panel">
            <h3>Alternativa para Empresarios Locales</h3>
            <p style="margin:0 0 10px;">${b.alternative}</p>
            <button type="button" id="btn-locate-sur" class="btn-small">Ver Sector Sur en el mapa →</button>
          </div>
          <div class="info-panel">
            <h3>Normativa Exacta del Circuito Regulado</h3>
            <ul class="detail-list" style="margin-top:0;">
              ${b.rules.map((r) => `<li>${r}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
      document.getElementById('btn-locate-sur')?.addEventListener('click', () => {
        closeTopLayer(dialogCrisis);
        selectHotspot('sector-sur', true);
      });
    } else if (tabKey === 'governance') {
      const g = data.governance;
      crisisModalBody.innerHTML = `
        <div class="crisis-banner"><strong>Situación Social:</strong> ${g.situation}</div>
        <div class="two-col">
          <div class="info-panel">
            <h3>${g.committee.name}</h3>
            <ul class="detail-list" style="margin-top:0;margin-bottom:10px;">
              ${g.committee.members.map((m) => `<li>${m}</li>`).join('')}
            </ul>
            <p style="margin:0 0 8px;"><strong>Poder Legal:</strong> ${g.committee.legalPower}</p>
            <p style="margin:0;"><strong>Garantía de Cumplimiento:</strong> ${g.committee.enforcement}</p>
          </div>
          <div class="info-panel">
            <h3>Plan de Talleres de Socialización</h3>
            ${g.workshops.map((w) => `
              <div class="capacity-step" style="margin-bottom:8px;">
                <strong>${w.phase}</strong>
                ${w.desc}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (tabKey === 'authority') {
      const a = data.authority;
      crisisModalBody.innerHTML = `
        <div class="crisis-banner"><strong>Desafío Institucional:</strong> ${a.situation}</div>
        <div class="two-col">
          <div class="info-panel">
            <h3>1. Normativa para Visitantes y Sanciones</h3>
            <ul class="detail-list" style="margin-top:0;">
              ${a.visitorCode.map((c) => `<li>${c}</li>`).join('')}
            </ul>
          </div>
          <div class="info-panel">
            <h3>2. Plan de Señalización Turística</h3>
            ${a.signage.map((s) => `
              <div class="capacity-step">
                <strong>${s.type}</strong>
                ${s.detail}
              </div>
            `).join('')}
          </div>
        </div>
        <div class="info-panel">
          <h3>3. Resolución del Conflicto Municipio vs. Gobierno Central</h3>
          <p style="margin:0 0 8px;"><strong>¿Quién manda en la península?</strong> ${a.coordination.whoLeads}</p>
          <p style="margin:0 0 8px;"><strong>Coordinación sin duplicidad:</strong> ${a.coordination.mechanism}</p>
          <p style="margin:0;"><strong>Acuerdo sobre la Carretera:</strong> ${a.coordination.roadResolution}</p>
        </div>
      `;
    } else if (tabKey === 'guiding') {
      crisisModalBody.innerHTML = `
        <div class="crisis-banner"><strong>Guía de Preguntas del Diagnóstico (Fase I):</strong> Síntesis completa de usos de suelo, conflictos, atractivos motorizadores y áreas excluidas del desarrollo.</div>
        ${data.guidingQuestions.map((grp, idx) => `
          <details class="qa-accordion" ${idx === 0 ? 'open' : ''}>
            <summary><span>${grp.num} · ${grp.category}</span></summary>
            <div class="qa-content">
              ${grp.items.map((it) => `
                <div>
                  <div class="qa-q">${it.q}</div>
                  <div>${it.a}</div>
                </div>
              `).join('')}
            </div>
          </details>
        `).join('')}
      `;
    }
  }

  function openCrisisModal(tab = 'buggies') {
    renderCrisisTab(tab);
    dialogCrisis.showModal();
  }

  // ================= DRAWER STATE =================
  const authorCredit = document.getElementById('author-credit');

  function setDrawerOpen(open) {
    state.drawerOpen = open;
    drawer.classList.toggle('is-collapsed', !open);
    btnToggleDrawer.classList.toggle('is-active', open);
    btnToggleDrawer.setAttribute('aria-pressed', String(open));
    if (authorCredit) {
      authorCredit.classList.toggle('shifted-right', open);
    }
  }

  // ================= EVENT BINDINGS =================
  btnToggleDrawer.addEventListener('click', () => setDrawerOpen(!state.drawerOpen));
  btnCloseDrawer.addEventListener('click', () => setDrawerOpen(false));

  chkRoads.addEventListener('change', syncLayerVisibility);
  chkMobility.addEventListener('change', syncLayerVisibility);
  chkConflicts.addEventListener('change', syncLayerVisibility);
  chkMarkers.addEventListener('change', syncLayerVisibility);
  chkLabels.addEventListener('change', syncLayerVisibility);

  rngZoneOpacity.addEventListener('input', () => {
    state.zoneOpacity = Number(rngZoneOpacity.value) / 100;
    lblZoneOpacity.textContent = `${rngZoneOpacity.value}%`;
    syncLayerVisibility();
  });

  rngDataOpacity.addEventListener('input', () => {
    imgData.style.opacity = String(Number(rngDataOpacity.value) / 100);
    lblDataOpacity.textContent = `${rngDataOpacity.value}%`;
  });

  btnCloseDetail.addEventListener('click', closeDetailCard);
  detailTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeDetailTab = btn.dataset.tab;
      renderDetailTab();
    });
  });

  btnDetailZoom.addEventListener('click', () => {
    const h = getHotspotById(state.selectedHotspotId);
    if (h) flyTo(h.x, h.y, h.zoom || 2.35);
  });

  btnDetailNext.addEventListener('click', () => {
    const idx = window.HOTSPOTS.findIndex((h) => h.id === state.selectedHotspotId);
    const next = window.HOTSPOTS[(idx + 1) % window.HOTSPOTS.length];
    selectHotspot(next.id, true);
  });

  btnZoomIn.addEventListener('click', () => {
    const vp = getUsableViewport();
    zoomAtScreenPoint(1.32, vp.centerX, vp.centerY, true);
  });
  btnZoomOut.addEventListener('click', () => {
    const vp = getUsableViewport();
    zoomAtScreenPoint(0.76, vp.centerX, vp.centerY, true);
  });
  btnZoomReset.addEventListener('click', () => resetView(true));

  btnDismissTip.addEventListener('click', () => {
    floatingTip.style.display = 'none';
  });

  btnStartTour.addEventListener('click', () => {
    if (state.tourActive) {
      exitTour();
    } else {
      startTour(0);
    }
  });
  btnExitTour.addEventListener('click', exitTour);
  btnTourPrev.addEventListener('click', () => applyTourStep(state.tourIndex - 1));
  btnTourNext.addEventListener('click', () => {
    if (state.tourIndex === window.TOUR_STEPS.length - 1) {
      exitTour();
    } else {
      applyTourStep(state.tourIndex + 1);
    }
  });

  btnOpenCapacity.addEventListener('click', openCapacityModal);
  btnOpenCrisis.addEventListener('click', () => openCrisisModal('buggies'));
  crisisTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderCrisisTab(btn.dataset.crisisTab));
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (dialogCapacity.open || dialogCrisis.open) return;
    if (e.target.matches('input, textarea, select')) return;

    if (e.key === '+' || e.key === '=') {
      const vp = getUsableViewport();
      zoomAtScreenPoint(1.25, vp.centerX, vp.centerY, true);
    } else if (e.key === '-') {
      const vp = getUsableViewport();
      zoomAtScreenPoint(0.8, vp.centerX, vp.centerY, true);
    } else if (e.key === '0') {
      resetView(true);
    } else if (e.key === 'Escape') {
      if (state.tourActive) exitTour();
      else if (state.selectedHotspotId) closeDetailCard();
    } else if (state.tourActive && e.key === 'ArrowRight') {
      if (state.tourIndex < window.TOUR_STEPS.length - 1) applyTourStep(state.tourIndex + 1);
    } else if (state.tourActive && e.key === 'ArrowLeft') {
      if (state.tourIndex > 0) applyTourStep(state.tourIndex - 1);
    }
  });

  window.addEventListener('resize', () => {
    computeFitScale();
    applyTransform(false);
  });

  // ================= INIT =================
  wireDialogEnhancements(dialogCapacity);
  wireDialogEnhancements(dialogCrisis);
  renderMapLayers();
  renderDrawerControls();
  setDrawerOpen(state.drawerOpen);
  syncLayerVisibility();
  resetView(false);
})();
