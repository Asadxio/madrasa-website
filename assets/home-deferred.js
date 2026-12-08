/* ============================================================
   LAZY THREE.JS LOADER (Zero Initial Main-Thread Blocking)
   ============================================================ */
window.__ensureThreeJS = function(callback) {
  if (typeof window.THREE !== 'undefined') { callback(); return; }
  window.__threeCallbacks = window.__threeCallbacks || [];
  window.__threeCallbacks.push(callback);
  if (window.__threeLoading) return;
  window.__threeLoading = true;
  var script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  script.async = true;
  script.onload = function() {
    window.__threeLoading = false;
    var cbs = window.__threeCallbacks.splice(0);
    cbs.forEach(function(cb) { try { cb(); } catch (e) {} });
  };
  document.head.appendChild(script);
};

/* ============================================================
   FEATURE #2 / #10: MAP-TO-GLOBE ZOOM TRANSITION (Lazy Three.js)
   ============================================================ */
(function() {
  var gContainer = document.getElementById('globe-3d-wrap');
  if (!gContainer) return;

  var studentLocations = [
    { name: 'Karnataka & India', lat: 15.3647, lon: 75.1240, x: 71, y: 49 },
    { name: 'Hyderabad', lat: 17.3850, lon: 78.4867, x: 73, y: 47 },
    { name: 'Maharashtra', lat: 19.0760, lon: 72.8777, x: 70, y: 45 },
    { name: 'Saudi Arabia', lat: 24.7136, lon: 46.6753, x: 61, y: 42 },
    { name: 'UAE & Qatar', lat: 25.2048, lon: 55.2708, x: 64, y: 41 },
    { name: 'United Kingdom', lat: 51.5074, lon: -0.1278, x: 47, y: 24 },
    { name: 'United States', lat: 40.7128, lon: -74.0060, x: 25, y: 31 }
  ];

  var reducedMotion = function() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  var mode = 'map'; // 'map' | 'globe'
  var mapScale = 1.0;
  var initialized = false;
  var isInView = false;
  var animFrameId = null;
  var cameraRef = null;
  var globeGroupRef = null;
  var mapLayer = null;
  var webglLayer = null;
  var modeBtn = null;
  var svgMapEl = null;

  function renderStageMarkup() {
    if (gContainer.querySelector('.mslb-globe-stage')) return;
    var pinsSvg = studentLocations.map(function(loc) {
      return '<g transform="translate(' + loc.x + ',' + loc.y + ')">' +
        '<circle r="2.2" fill="#E2C77F" opacity="0.35"></circle>' +
        '<circle r="1.05" fill="#FFD700"></circle>' +
        '</g>';
    }).join('');

    gContainer.innerHTML =
      '<div class="mslb-globe-stage">' +
        '<div class="mslb-flat-map-layer" id="mslbFlatMapLayer">' +
          '<svg id="mslbFlatSvg" viewBox="0 0 100 62" style="width:100%;height:100%;max-height:245px;transition:transform 220ms ease;" role="img" aria-label="Student reach hubs across India, Gulf, UK, and North America">' +
            '<rect x="1" y="1" width="98" height="60" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(201,162,75,0.28)" stroke-width="0.4"/>' +
            '<g stroke="rgba(201,162,75,0.16)" stroke-width="0.25">' +
              '<line x1="1" y1="21" x2="99" y2="21"/><line x1="1" y1="41" x2="99" y2="41"/>' +
              '<line x1="25" y1="1" x2="25" y2="61"/><line x1="50" y1="1" x2="50" y2="61"/><line x1="75" y1="1" x2="75" y2="61"/>' +
            '</g>' +
            '<g fill="rgba(20,92,68,0.68)" stroke="rgba(201,162,75,0.45)" stroke-width="0.35">' +
              '<path d="M12,15 L32,14 L34,26 L26,34 L18,32 L11,22 Z"/>' +
              '<path d="M25,36 L34,37 L35,51 L28,56 L24,45 Z"/>' +
              '<path d="M44,16 L55,15 L56,26 L45,27 Z"/>' +
              '<path d="M46,29 L58,29 L60,46 L52,54 L45,42 Z"/>' +
              '<path d="M56,24 L78,20 L86,33 L76,47 L67,48 L58,36 Z"/>' +
              '<path d="M77,46 L88,46 L89,55 L78,55 Z"/>' +
            '</g>' +
            '<g fill="none" stroke="rgba(226,199,127,0.45)" stroke-width="0.35" stroke-dasharray="1.2 1">' +
              '<path d="M71,49 Q65,39 61,42"/><path d="M71,49 Q55,29 47,24"/><path d="M71,49 Q45,20 25,31"/>' +
            '</g>' +
            pinsSvg +
          '</svg>' +
          '<small style="color:#E2C77F;font-size:0.75rem;margin-top:4px;">Pinch or click + to zoom into 3D Student Reach Globe</small>' +
        '</div>' +
        '<div class="mslb-globe-webgl" id="mslbGlobeWebgl"></div>' +
        '<div class="mslb-globe-hud">' +
          '<div class="mslb-globe-hud-group">' +
            '<button type="button" class="mslb-globe-btn" id="mslbGlobeModeBtn" aria-label="Toggle 2D Map and 3D Globe">3D Globe</button>' +
          '</div>' +
          '<div class="mslb-globe-hud-group">' +
            '<button type="button" class="mslb-globe-btn" id="mslbGlobeZoomOutBtn" aria-label="Zoom out map or globe">−</button>' +
            '<button type="button" class="mslb-globe-btn" id="mslbGlobeZoomInBtn" aria-label="Zoom in map or globe">+</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    mapLayer = document.getElementById('mslbFlatMapLayer');
    webglLayer = document.getElementById('mslbGlobeWebgl');
    modeBtn = document.getElementById('mslbGlobeModeBtn');
    svgMapEl = document.getElementById('mslbFlatSvg');

    document.getElementById('mslbGlobeZoomInBtn').addEventListener('click', function() { applyZoom(0.25); });
    document.getElementById('mslbGlobeZoomOutBtn').addEventListener('click', function() { applyZoom(-0.25); });
    modeBtn.addEventListener('click', function() {
      if (mode === 'map') switchToGlobe();
      else switchToMap();
    });
  }

  function switchToMap() {
    mode = 'map';
    mapScale = 1.0;
    if (svgMapEl) svgMapEl.style.transform = 'scale(1)';
    if (mapLayer) mapLayer.classList.remove('is-hidden');
    if (webglLayer) webglLayer.classList.remove('is-visible');
    if (modeBtn) modeBtn.textContent = '3D Globe';
  }

  function switchToGlobe() {
    mode = 'globe';
    if (mapLayer) mapLayer.classList.add('is-hidden');
    if (webglLayer) webglLayer.classList.add('is-visible');
    if (modeBtn) modeBtn.textContent = '2D Map';
    isInView = true;
    bootGlobe();
  }

  function applyZoom(delta) {
    if (mode === 'map') {
      mapScale = Math.max(1.0, Math.min(1.6, mapScale + delta));
      if (svgMapEl) svgMapEl.style.transform = 'scale(' + mapScale.toFixed(2) + ')';
      if (mapScale >= 1.25) switchToGlobe();
      return;
    }
    if (cameraRef) {
      cameraRef.position.z = Math.max(2.9, Math.min(6.2, cameraRef.position.z - delta * 2.2));
      if (cameraRef.position.z >= 6.0 && delta < 0) switchToMap();
    }
  }

  function bootGlobe() {
    renderStageMarkup();
    if (initialized) return;
    initialized = true;
    window.__ensureThreeJS(function() {
      if (typeof THREE === 'undefined') {
        switchToMap();
        return;
      }
      if (!webglLayer) return;
      webglLayer.innerHTML = '';

      var scene = new THREE.Scene();
      var w0 = webglLayer.clientWidth || gContainer.clientWidth || 320;
      var h0 = webglLayer.clientHeight || gContainer.clientHeight || 280;
      var camera = new THREE.PerspectiveCamera(45, w0 / h0, 0.1, 1000);
      camera.position.z = 4.6;
      cameraRef = camera;

      var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(w0, h0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      webglLayer.appendChild(renderer.domElement);

      var globeGroup = new THREE.Group();
      globeGroupRef = globeGroup;
      var globeMesh = new THREE.Mesh(
        new THREE.SphereGeometry(1.8, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0x072A1F, roughness: 0.6, metalness: 0.4 })
      );
      globeGroup.add(globeMesh);

      var gridMesh = new THREE.Mesh(
        new THREE.SphereGeometry(1.81, 18, 18),
        new THREE.MeshBasicMaterial({ color: 0xC9A24B, wireframe: true, transparent: true, opacity: 0.18 })
      );
      globeGroup.add(gridMesh);

      function latLonToVector3(lat, lon, radius) {
        var phi = (90 - lat) * (Math.PI / 180);
        var theta = (lon + 180) * (Math.PI / 180);
        return new THREE.Vector3(
          -(radius * Math.sin(phi) * Math.cos(theta)),
          radius * Math.cos(phi),
          radius * Math.sin(phi) * Math.sin(theta)
        );
      }

      var markerGeo = new THREE.SphereGeometry(0.045, 12, 12);
      var markerMat = new THREE.MeshBasicMaterial({ color: 0xFFD700 });
      var pulseRings = [];

      studentLocations.forEach(function(loc) {
        var pos = latLonToVector3(loc.lat, loc.lon, 1.815);
        var marker = new THREE.Mesh(markerGeo, markerMat);
        marker.position.copy(pos);
        globeGroup.add(marker);

        var ringMesh = new THREE.Mesh(
          new THREE.RingGeometry(0.03, 0.08, 18),
          new THREE.MeshBasicMaterial({ color: 0xE2C77F, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
        );
        ringMesh.position.copy(pos);
        ringMesh.lookAt(new THREE.Vector3(0, 0, 0));
        globeGroup.add(ringMesh);
        pulseRings.push(ringMesh);
      });

      scene.add(globeGroup);
      scene.add(new THREE.AmbientLight(0xFFF8EE, 1.2));
      var dirLight = new THREE.DirectionalLight(0xC9A24B, 2.5);
      dirLight.position.set(5, 5, 7);
      scene.add(dirLight);
      var backLight = new THREE.DirectionalLight(0x145C44, 1.0);
      backLight.position.set(-5, -5, -5);
      scene.add(backLight);

      var isDragging = false;
      var previousMousePosition = { x: 0, y: 0 };
      webglLayer.addEventListener('mousedown', function(e) { isDragging = true; previousMousePosition = { x: e.clientX, y: e.clientY }; });
      document.addEventListener('mousemove', function(e) {
        if (!isDragging || mode !== 'globe') return;
        globeGroup.rotation.y += (e.clientX - previousMousePosition.x) * 0.008;
        globeGroup.rotation.x += (e.clientY - previousMousePosition.y) * 0.008;
        previousMousePosition = { x: e.clientX, y: e.clientY };
      });
      document.addEventListener('mouseup', function() { isDragging = false; });

      webglLayer.addEventListener('touchstart', function(e) {
        if (e.touches.length === 1) { isDragging = true; previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }
      }, { passive: true });
      webglLayer.addEventListener('touchmove', function(e) {
        if (!isDragging || e.touches.length !== 1 || mode !== 'globe') return;
        globeGroup.rotation.y += (e.touches[0].clientX - previousMousePosition.x) * 0.008;
        globeGroup.rotation.x += (e.touches[0].clientY - previousMousePosition.y) * 0.008;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }, { passive: true });
      webglLayer.addEventListener('touchend', function() { isDragging = false; });

      window.addEventListener('resize', function() {
        if (!webglLayer) return;
        var w = webglLayer.clientWidth || gContainer.clientWidth;
        var h = webglLayer.clientHeight || gContainer.clientHeight;
        if (!w || !h) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });

      var clock = new THREE.Clock();
      function animateGlobe() {
        if (!isInView || document.hidden || mode !== 'globe') {
          if (mode === 'globe' && isInView) renderer.render(scene, camera);
          animFrameId = null;
          return;
        }
        animFrameId = requestAnimationFrame(animateGlobe);
        var elapsed = clock.getElapsedTime();
        if (!isDragging && !reducedMotion()) globeGroup.rotation.y += 0.003;
        pulseRings.forEach(function(ring, idx) {
          var s = reducedMotion() ? 1 : (1 + Math.sin(elapsed * 3 + idx) * 0.3);
          ring.scale.set(s, s, s);
        });
        renderer.render(scene, camera);
      }

      if ('IntersectionObserver' in window) {
        var pauseIo = new IntersectionObserver(function(entries) {
          isInView = entries[0].isIntersecting;
          if (isInView && mode === 'globe' && !animFrameId) animateGlobe();
        }, { threshold: 0.05 });
        pauseIo.observe(gContainer);
      } else {
        isInView = true;
        animateGlobe();
      }
      if (mode === 'globe' && !animFrameId) animateGlobe();
    });
  }

  // Pinch-to-zoom between 2D Flat Map and 3D Globe
  var pinchDist0 = null;
  gContainer.addEventListener('touchstart', function(e) {
    if (e.touches.length === 2) {
      var dx = e.touches[0].clientX - e.touches[1].clientX;
      var dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchDist0 = Math.sqrt(dx * dx + dy * dy);
    }
  }, { passive: true });
  gContainer.addEventListener('touchmove', function(e) {
    if (e.touches.length === 2 && pinchDist0) {
      var dx = e.touches[0].clientX - e.touches[1].clientX;
      var dy = e.touches[0].clientY - e.touches[1].clientY;
      var d = Math.sqrt(dx * dx + dy * dy);
      var diff = (d - pinchDist0) / 140;
      if (Math.abs(diff) > 0.06) {
        pinchDist0 = d;
        applyZoom(diff);
      }
    }
  }, { passive: true });
  gContainer.addEventListener('touchend', function() { pinchDist0 = null; });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries) {
      if (entries[0].isIntersecting) {
        isInView = true;
        renderStageMarkup();
        io.disconnect();
      }
    }, { rootMargin: '250px' });
    io.observe(gContainer);
  } else {
    renderStageMarkup();
  }
})();

/* ============================================================
   FEATURE #3: 3D CARD PARALLAX TILT & DYNAMIC GOLD GLARE
   ============================================================ */
window.addEventListener('load', function() { setTimeout(function() {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  var cards = document.querySelectorAll('.course-card, .ustadha-card, .board-card, .why-card, .achieve-card, .timing-card, .fees-card');
  
  cards.forEach(function(card) {
    if (!card.querySelector('.card-glare-overlay')) {
      var glare = document.createElement('div');
      glare.className = 'card-glare-overlay';
      card.appendChild(glare);
    }

    var glareOverlay = card.querySelector('.card-glare-overlay');

    card.addEventListener('mousemove', function(e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;

      var centerX = rect.width / 2;
      var centerY = rect.height / 2;

      var rotateX = ((y - centerY) / centerY) * -9;
      var rotateY = ((x - centerX) / centerX) * 9;

      card.style.transform = 'perspective(1000px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) scale3d(1.02, 1.02, 1.02)';
      card.style.boxShadow = '0 20px 40px rgba(11,61,46,0.18)';

      if (glareOverlay) {
        var pctX = ((x / rect.width) * 100).toFixed(1);
        var pctY = ((y / rect.height) * 100).toFixed(1);
        glareOverlay.style.background = 'radial-gradient(circle at ' + pctX + '% ' + pctY + '%, rgba(201,162,75,0.32) 0%, rgba(201,162,75,0.08) 50%, transparent 80%)';
        glareOverlay.style.opacity = '1';
      }
    });

    card.addEventListener('mouseleave', function() {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.boxShadow = '';
      if (glareOverlay) {
        glareOverlay.style.opacity = '0';
      }
    });
  });
}, 4500);
});



/* ============================================================
   FEATURE #4: 3D PAGE FLIP PROSPECTUS SCRIPT
   ============================================================ */
window.addEventListener('DOMContentLoaded', function() {
  var openBtn = document.getElementById('openProspectusBtn');
  var closeBtn = document.getElementById('closeProspectusBtn');
  var modal = document.getElementById('syllabus3dModal');
  var prevBtn = document.getElementById('prevPageBtn');
  var nextBtn = document.getElementById('nextPageBtn');
  var pageIndicator = document.getElementById('pageIndicator');

  if (!modal) return;

  var totalPages = 4;
  var currPage = 1;

  function updatePageUI() {
    for (var i = 1; i <= totalPages; i++) {
      var p = modal.querySelector('.p' + i);
      if (!p) continue;
      if (i < currPage) {
        p.classList.add('active', 'flipped');
      } else if (i === currPage) {
        p.classList.add('active');
        p.classList.remove('flipped');
      } else {
        p.classList.remove('active', 'flipped');
      }
    }
    if (pageIndicator) pageIndicator.textContent = 'Page ' + currPage + ' of ' + totalPages;
    if (prevBtn) prevBtn.style.opacity = (currPage === 1) ? '0.4' : '1';
    if (nextBtn) nextBtn.style.opacity = (currPage === totalPages) ? '0.4' : '1';
  }

  if (openBtn) {
    openBtn.addEventListener('click', function() {
      currPage = 1;
      updatePageUI();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    });
  }

  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      if (currPage < totalPages) {
        currPage++;
        updatePageUI();
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      if (currPage > 1) {
        currPage--;
        updatePageUI();
      }
    });
  }

  document.addEventListener('keydown', function(e) {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    } else if (e.key === 'ArrowRight' && currPage < totalPages) {
      currPage++;
      updatePageUI();
    } else if (e.key === 'ArrowLeft' && currPage > 1) {
      currPage--;
      updatePageUI();
    }
  });
});

/* ============================================================
   FEATURE #5: 3D GOLD PARTICLE FIELD & LIGHT RIPPLE SCRIPT
   ============================================================ */
window.addEventListener('load', function() { setTimeout(function() {
  var darkSections = document.querySelectorAll('.section--emerald, .donate-section, .achieve-section, .app-section');
  
  darkSections.forEach(function(sec) {
    var canvas = document.createElement('canvas');
    canvas.className = 'ambient-particle-canvas';


    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var width, height;
    var particles = [];
    var particleCount = 50;
    var mouse = { x: -1000, y: -1000 };

    function resize() {
      width = canvas.width = sec.clientWidth;
      height = canvas.height = sec.clientHeight;
    }
    width = 320; height = 240;
    window.addEventListener('resize', resize);

    sec.addEventListener('mousemove', function(e) {
      var rect = sec.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    sec.addEventListener('mouseleave', function() {
      mouse.x = -1000;
      mouse.y = -1000;
    });

    for (var i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.5 - 0.2,
        size: Math.random() * 2.2 + 0.8,
        alpha: Math.random() * 0.6 + 0.25,
        baseAlpha: Math.random() * 0.6 + 0.25
      });
    }

    function renderParticles() {
      ctx.clearRect(0, 0, width, height);

      for (var p = 0; p < particles.length; p++) {
        var pt = particles[p];

        // Float upward
        pt.x += pt.vx;
        pt.y += pt.vy;

        if (pt.y < 0) pt.y = height;
        if (pt.x < 0) pt.x = width;
        if (pt.x > width) pt.x = 0;

        // Interactive mouse light ripple push
        var dx = mouse.x - pt.x;
        var dy = mouse.y - pt.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var maxDist = 120;

        if (dist < maxDist) {
          var force = (maxDist - dist) / maxDist;
          pt.x -= (dx / dist) * force * 3;
          pt.y -= (dy / dist) * force * 3;
          pt.alpha = Math.min(1, pt.baseAlpha + force * 0.5);
        } else {
          pt.alpha += (pt.baseAlpha - pt.alpha) * 0.05;
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(226, 199, 127, ' + pt.alpha.toFixed(2) + ')';
        ctx.fill();
      }

      if (_vis) requestAnimationFrame(renderParticles);
    }
    var _vis = false, _ins = false; if ('IntersectionObserver' in window) { new IntersectionObserver(function(e) { _vis = e[0].isIntersecting; if (_vis) { if (!_ins) { _ins = true; sec.insertBefore(canvas, sec.firstChild); } resize(); renderParticles(); } }).observe(sec); }
  });
}, 4500);
});



/* ============================================================
   FEATURE #6: 3D HOLOGRAPHIC SANAD GENERATOR (Three.js)
   ============================================================ */
(function() {
  var openBtn = document.getElementById('openSanadBtn');
  var closeBtn = document.getElementById('closeSanadBtn');
  var modal = document.getElementById('sanadModal');
  var genBtn = document.getElementById('generateSanadBtn');
  var canvasWrap = document.getElementById('sanadCanvasWrap');

  if (!modal) return;

  if (openBtn) openBtn.addEventListener('click', function() {
    if (window.__ensureThreeJS) window.__ensureThreeJS(function(){});
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  });
  if (closeBtn) closeBtn.addEventListener('click', function() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  });
  modal.addEventListener('click', function(e) {
    if (e.target === modal) { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); }
  });

  var sanadScene, sanadCamera, sanadRenderer, sanadCert, sanadAnimId;
  var isDraggingCert = false, prevMouse = {x:0,y:0};

  if (genBtn) genBtn.addEventListener('click', function() {
    var name = (document.getElementById('sanadName').value.trim()) || 'Binte Abdullah';
    var course = document.getElementById('sanadCourse').value;
    canvasWrap.style.display = 'block';
    if (window.__ensureThreeJS) { window.__ensureThreeJS(function() { buildSanad(name, course); }); } else { buildSanad(name, course); }
  });

  function buildSanad(studentName, courseName) {
    if (sanadAnimId) cancelAnimationFrame(sanadAnimId);
    var canvas = document.getElementById('sanadThreeCanvas');
    var w = canvasWrap.clientWidth, h = canvasWrap.clientHeight;

    if (!sanadRenderer) {
      sanadRenderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
      sanadRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      sanadRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    }
    sanadRenderer.setSize(w, h);

    sanadScene = new THREE.Scene();
    sanadCamera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    sanadCamera.position.set(0, 0, 3.5);

    // Lighting
    var amb = new THREE.AmbientLight(0xFFF8EE, 1.2);
    sanadScene.add(amb);
    var dir1 = new THREE.DirectionalLight(0xC9A24B, 2.5);
    dir1.position.set(3, 3, 3);
    sanadScene.add(dir1);
    var dir2 = new THREE.DirectionalLight(0x145C44, 1.0);
    dir2.position.set(-3, -3, -3);
    sanadScene.add(dir2);

    // Build dynamic certificate texture
    var texCanvas = document.createElement('canvas');
    texCanvas.width = 1024; texCanvas.height = 682;
    var tc = texCanvas.getContext('2d');

    // Background gradient
    var bg = tc.createLinearGradient(0, 0, 1024, 682);
    bg.addColorStop(0, '#082b20');
    bg.addColorStop(0.5, '#0b3d2e');
    bg.addColorStop(1, '#082b20');
    tc.fillStyle = bg;
    tc.fillRect(0, 0, 1024, 682);

    // Gold border double frame
    tc.strokeStyle = '#C9A24B'; tc.lineWidth = 14;
    tc.strokeRect(18, 18, 988, 646);
    tc.strokeStyle = '#8B6914'; tc.lineWidth = 4;
    tc.strokeRect(32, 32, 960, 618);

    // Corner ornaments
    function corner(cx, cy, flip) {
      tc.save(); tc.translate(cx, cy);
      if (flip === 1) tc.scale(-1, 1);
      if (flip === 2) tc.scale(1, -1);
      if (flip === 3) tc.scale(-1, -1);
      tc.fillStyle = '#C9A24B';
      tc.beginPath(); tc.arc(0, 0, 22, 0, Math.PI/2); tc.fill();
      tc.fillStyle = '#082b20';
      tc.beginPath(); tc.arc(0, 0, 14, 0, Math.PI/2); tc.fill();
      tc.restore();
    }
    corner(32, 32, 0); corner(992, 32, 1); corner(32, 650, 2); corner(992, 650, 3);

    // Bismillah
    tc.textAlign = 'center';
    tc.fillStyle = '#C9A24B';
    tc.font = 'bold 38px Amiri, serif';
    tc.fillText('بِسْمِ اللّهِ الرَّحْمَٰنِ الرَّحِيمِ', 512, 100);

    // Title
    tc.fillStyle = '#E2C77F';
    tc.font = 'bold 36px Playfair Display, serif';
    tc.fillText('MADARSA TUS SALIKAT LIL BANAT', 512, 160);

    // Sanad text
    tc.fillStyle = 'rgba(226,199,127,0.7)';
    tc.font = '22px Georgia, serif';
    tc.fillText('This is to certify that', 512, 230);

    // Student name
    tc.fillStyle = '#FFFFFF';
    tc.font = 'bold 46px Playfair Display, serif';
    tc.fillText(studentName, 512, 300);

    // Gold line separator
    tc.strokeStyle = '#C9A24B'; tc.lineWidth = 2;
    tc.beginPath(); tc.moveTo(200, 320); tc.lineTo(824, 320); tc.stroke();

    // Course
    tc.fillStyle = 'rgba(226,199,127,0.75)';
    tc.font = '22px Georgia, serif';
    tc.fillText('has successfully enrolled in the course of', 512, 360);
    tc.fillStyle = '#C9A24B';
    tc.font = 'bold 34px Playfair Display, serif';
    tc.fillText(courseName, 512, 410);

    // Seal circle
    tc.beginPath();
    tc.arc(512, 530, 68, 0, Math.PI * 2);
    tc.strokeStyle = '#C9A24B'; tc.lineWidth = 4; tc.stroke();
    tc.beginPath();
    tc.arc(512, 530, 56, 0, Math.PI * 2);
    tc.strokeStyle = '#8B6914'; tc.lineWidth = 2; tc.stroke();
    tc.fillStyle = '#C9A24B';
    tc.font = 'bold 52px Amiri, serif';
    tc.fillText('س', 512, 550);

    // Holographic shimmer overlay
    var shimmer = tc.createLinearGradient(0, 0, 1024, 682);
    shimmer.addColorStop(0, 'rgba(255,200,50,0)');
    shimmer.addColorStop(0.3, 'rgba(255,200,50,0.07)');
    shimmer.addColorStop(0.5, 'rgba(200,255,200,0.05)');
    shimmer.addColorStop(0.7, 'rgba(100,200,255,0.07)');
    shimmer.addColorStop(1, 'rgba(255,200,50,0)');
    tc.fillStyle = shimmer;
    tc.fillRect(0, 0, 1024, 682);

    var certTex = new THREE.CanvasTexture(texCanvas);

    // Create 3D certificate mesh
    var geom = new THREE.BoxGeometry(3.2, 2.15, 0.06);
    var mats = [
      new THREE.MeshStandardMaterial({ color: 0x0b3d2e, roughness: 0.4, metalness: 0.6 }),
      new THREE.MeshStandardMaterial({ color: 0x0b3d2e, roughness: 0.4, metalness: 0.6 }),
      new THREE.MeshStandardMaterial({ color: 0x0b3d2e, roughness: 0.4, metalness: 0.6 }),
      new THREE.MeshStandardMaterial({ color: 0x0b3d2e, roughness: 0.4, metalness: 0.6 }),
      new THREE.MeshStandardMaterial({ map: certTex, roughness: 0.1, metalness: 0.3, envMapIntensity: 1.2 }),
      new THREE.MeshStandardMaterial({ color: 0x082b20, roughness: 0.6 })
    ];
    sanadCert = new THREE.Mesh(geom, mats);
    sanadCert.rotation.x = 0.12;
    sanadScene.add(sanadCert);

    // Edge gold border lines
    var edgeGeom = new THREE.EdgesGeometry(geom);
    var edgeMat = new THREE.LineBasicMaterial({ color: 0xC9A24B });
    var edges = new THREE.LineSegments(edgeGeom, edgeMat);
    sanadCert.add(edges);

    // Drag controls
    canvas.addEventListener('mousedown', function(e) { isDraggingCert = true; prevMouse = {x: e.clientX, y: e.clientY}; });
    window.addEventListener('mousemove', function(e) {
      if (!isDraggingCert) return;
      var dx = e.clientX - prevMouse.x, dy = e.clientY - prevMouse.y;
      sanadCert.rotation.y += dx * 0.012;
      sanadCert.rotation.x += dy * 0.012;
      prevMouse = {x: e.clientX, y: e.clientY};
    });
    window.addEventListener('mouseup', function() { isDraggingCert = false; });

    // Animate
    var shimmerAngle = 0;
    function animateSanad() {
      sanadAnimId = requestAnimationFrame(animateSanad);
      if (!isDraggingCert) {
        sanadCert.rotation.y += 0.004;
      }
      shimmerAngle += 0.02;
      sanadRenderer.render(sanadScene, sanadCamera);
    }
    animateSanad();
  }
})();



if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    setTimeout(function() {
      navigator.serviceWorker.register('/sw.js?v=50').then(function(reg) { reg.update(); }).catch(function() {});
      if ('caches' in window) { caches.keys().then(function(names) { for (var i = 0; i < names.length; i++) { if (names[i] !== 'madrasa-v50-release') caches.delete(names[i]); } }); }
    }, 5500);
  });
}



/* NAV DROPDOWN TOGGLE (A6: Accessible keyboard navigation & focus restoration) */
(function(){
  var btn = document.querySelector('.nav-more-btn');
  var menu = document.getElementById('navMoreMenu');
  if(!btn || !menu) return;
  var items = Array.from(menu.querySelectorAll('a'));

  function closeMenu(restoreFocus){
    if(!menu.classList.contains('is-open')) return;
    menu.classList.remove('is-open');
    btn.setAttribute('aria-expanded','false');
    if(restoreFocus) {
      try { btn.focus(); } catch(e){}
    }
  }

  function openMenu(focusFirst){
    menu.classList.add('is-open');
    btn.setAttribute('aria-expanded','true');
    if(focusFirst && items.length > 0){
      try { items[0].focus(); } catch(e){}
    }
  }

  btn.addEventListener('click', function(e){
    e.stopPropagation();
    var isOpen = menu.classList.contains('is-open');
    if(isOpen){
      closeMenu(false);
    } else {
      openMenu(false);
    }
  });

  btn.addEventListener('keydown', function(e){
    if(e.key === 'ArrowDown' || e.key === 'Down'){
      e.preventDefault();
      openMenu(true);
    } else if(e.key === 'Escape'){
      closeMenu(true);
    }
  });

  menu.addEventListener('keydown', function(e){
    var idx = items.indexOf(document.activeElement);
    if(e.key === 'ArrowDown' || e.key === 'Down'){
      e.preventDefault();
      var next = (idx + 1) % items.length;
      items[next].focus();
    } else if(e.key === 'ArrowUp' || e.key === 'Up'){
      e.preventDefault();
      var prev = (idx - 1 + items.length) % items.length;
      items[prev].focus();
    } else if(e.key === 'Escape'){
      e.preventDefault();
      closeMenu(true);
    } else if(e.key === 'Tab'){
      closeMenu(false);
    }
  });

  document.addEventListener('click', function(e){
    if(!btn.contains(e.target) && !menu.contains(e.target)){
      closeMenu(false);
    }
  });

  document.addEventListener('focusin', function(e){
    if(!btn.contains(e.target) && !menu.contains(e.target)){
      closeMenu(false);
    }
  });

  items.forEach(function(a){
    a.addEventListener('click', function(){
      closeMenu(false);
    });
  });
})();



/* DONATION AMOUNT CHIP ARIA-PRESSED (Issue #39) */
(function(){
  var chips = document.querySelectorAll('.amount-chip');
  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){
        c.classList.remove('is-active');
        c.setAttribute('aria-pressed','false');
      });
      chip.classList.add('is-active');
      chip.setAttribute('aria-pressed','true');
    });
  });
})();



/* =================================================================
   COMPLETE MODAL ACCESSIBILITY & FOCUS TRAP (WCAG 2.2 AA)
   Handles both Prospectus (#syllabus3dModal) and Sanad (#sanadModal):
     • Traps keyboard Tab navigation inside open modal
     • Moves focus to first interactive element on open
     • Escape key closes active modal
     • Restores focus to trigger button on close
     • Manages aria-hidden and inert states on background
   ================================================================= */
(function(){
  'use strict';

  var FOCUSABLE_SEL = [
    'a[href]', 'button:not([disabled])', 'input:not([disabled])',
    'select:not([disabled])', 'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',');

  function setupModalTrap(modalId, openBtnId, closeBtnSelector) {
    var modal = document.getElementById(modalId);
    var openBtn = document.getElementById(openBtnId);
    if (!modal) return;

    var lastTrigger = null;

    function getFocusable() {
      return Array.prototype.slice.call(modal.querySelectorAll(FOCUSABLE_SEL)).filter(function(el) {
        return el.offsetParent !== null; // visible elements only
      });
    }

    function openModal() {
      lastTrigger = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');

      var header = document.getElementById('site-header');
      var main = document.getElementById('main-content');
      if (header) header.setAttribute('inert', '');
      if (main) main.setAttribute('inert', '');

      setTimeout(function() {
        var focusable = getFocusable();
        if (focusable.length) {
          focusable[0].focus();
        }
      }, 100);
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');

      var header = document.getElementById('site-header');
      var main = document.getElementById('main-content');
      if (header) header.removeAttribute('inert');
      if (main) main.removeAttribute('inert');

      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    if (openBtn) {
      openBtn.addEventListener('click', openModal);
    }

    modal.querySelectorAll(closeBtnSelector).forEach(function(btn) {
      btn.addEventListener('click', closeModal);
    });

    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function(e) {
      if (!modal.classList.contains('is-open')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }

      if (e.key === 'Tab') {
        var focusable = getFocusable();
        if (!focusable.length) {
          e.preventDefault();
          return;
        }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !modal.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !modal.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    });
  }

  // Bind Prospectus Modal
  setupModalTrap('syllabus3dModal', 'openProspectusBtn', '#closeProspectusBtn, .prospectus-close-btn');

  // Bind Sanad Modal
  setupModalTrap('sanadModal', 'openSanadBtn', '#closeSanadBtn, .sanad-close');
})();



/* Mobile nav Escape key (A→keyboard) */
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape'){
    var nav = document.getElementById('mainNav');
    var toggle = document.getElementById('menuToggle');
    if(nav && nav.classList.contains('is-open')){
      nav.classList.remove('is-open');
      if(toggle){
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded','false');
        toggle.focus();
      }
      document.body.style.overflow = '';
      var overlay = document.getElementById('nav-overlay');
      if(overlay) overlay.classList.remove('is-open');
    }
  }
});



/* Testimonial carousel — WCAG 2.2.2 (pause/stop/hide) */
(function(){
  var track = document.querySelector('.testimonial-wrap');
  if(!track) return;

  /* Pause auto-advance on hover or keyboard focus inside */
  var _timer = null;

  function pauseSlider(){
    if(window._testiTimerRef) clearInterval(window._testiTimerRef);
  }
  function resumeSlider(){
    /* restart auto-advance if needed — the existing JS already manages this */
  }

  track.addEventListener('mouseenter', pauseSlider);
  track.addEventListener('focusin', pauseSlider);
  track.addEventListener('mouseleave', resumeSlider);
  track.addEventListener('focusout', resumeSlider);

  /* Add aria-live region for screen readers */
  var slideContainer = document.querySelector('.testi-track');
  if(slideContainer){
    slideContainer.setAttribute('aria-live', 'polite');
    slideContainer.setAttribute('aria-atomic', 'false');
  }
})();



/* Synchronize course filter tabs aria-selected state */
(function(){
  var tabs = document.querySelectorAll('.course-filters button.filter-tab');
  tabs.forEach(function(tab){
    tab.addEventListener('click', function(){
      tabs.forEach(function(t){
        t.setAttribute('aria-selected', 'false');
      });
      tab.setAttribute('aria-selected', 'true');
    });
  });
})();



/* Google Analytics 4 (GA4) Smart Event Tracking */
(function(){
  if (typeof gtag !== 'function') return;

  // Track WhatsApp clicks
  document.querySelectorAll('a[href*="wa.me"]').forEach(function(a){
    a.addEventListener('click', function(){
      gtag('event', 'whatsapp_click', {
        event_category: 'engagement',
        event_label: a.href
      });
    });
  });

  // Track Android App (Google Play & APK) Downloads
  document.querySelectorAll('a[href*="play.google.com/store/apps"], a[href$=".apk"], a[download]').forEach(function(a){
    a.addEventListener('click', function(){
      gtag('event', 'app_download', {
        event_category: 'download',
        event_label: a.getAttribute('download') || a.href
      });
    });
  });

  // Track Admission Form Submission
  var admForm = document.getElementById('admissionForm');
  if (admForm) {
    admForm.addEventListener('submit', function(){
      gtag('event', 'generate_lead', {
        event_category: 'conversion',
        event_label: 'Admission Inquiry Form'
      });
    });
  }

  // Track Contact Form Submission
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(){
      gtag('event', 'contact_submit', {
        event_category: 'conversion',
        event_label: 'Contact Message Form'
      });
    });
  }

  // Track Language Switch clicks
  document.querySelectorAll('.lang-switch button').forEach(function(btn){
    btn.addEventListener('click', function(){
      var lang = btn.getAttribute('data-lang');
      if (lang) {
        gtag('event', 'select_content', {
          content_type: 'language',
          item_id: lang
        });
      }
    });
  });
})();
