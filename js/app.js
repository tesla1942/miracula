// ============================================================
// MIRACULA — Application Logic (iOS/Safari hardened)
// ============================================================

(function () {
  'use strict';

  let currentMiracleId = null;
  let map = null;
  const mapMarkers = {};
  // Storage seguro: Safari/iOS puede bloquear el acceso en ciertos contextos.
  function readStorageJSON(key) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (error) {
      console.warn('[Miracula] No se pudo leer localStorage:', key, error);
      return {};
    }
  }

  function safeStorageGet(storage, key) {
    try { return storage.getItem(key); } catch (error) { return null; }
  }

  function safeStorageSet(storage, key, value) {
    try { storage.setItem(key, value); return true; } catch (error) {
      console.warn('[Miracula] No se pudo guardar en storage:', key, error);
      return false;
    }
  }

  const userLikes = readStorageJSON('miracula_likes');
  const userCommentLikes = readStorageJSON('miracula_comment_likes');
  const userComments = readStorageJSON('miracula_comments');
  const remoteLikes = {};
  const remoteComments = {};
  let unsubscribeComments = null;
  let quoteIndex = 0;

  function safeInit(name, callback) {
    try {
      if (typeof callback === 'function') callback();
    } catch (error) {
      console.error('[Miracula] Error al iniciar ' + name + ':', error);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Cada módulo se ejecuta de forma aislada: un fallo no bloquea el resto.
    var initializers = [
      ['Selector de idioma', initLanguageSwitcher], ['Loader', initLoader], ['AOS', initAOS],
      ['Navbar', initNavbar], ['Partículas', initHeroParticles], ['Frases del inicio', initHeroQuotes],
      ['Contadores', initStatsCounters], ['Mapa', initMap], ['Tour guiado', initGuidedTour],
      ['Timeline', renderTimeline], ['Tarjetas de milagros', renderMiracleCards], ['Filtros', initFilters],
      ['Buscador', initSearch], ['Menú móvil', initMobileMenu], ['Modal', initModal],
      ['Sincronización Firebase', initFirestoreSync], ['Versículo diario', initDailyVerse],
      ['Eventos del Vaticano', renderVaticanEvents], ['Carrusel de santos', initSaintsCarousel],
      ['Retos juveniles', initYouthChallenges], ['Modal de santos', initSaintModal], ['Velas', initCandles],
      ['Quiz de santos', initSaintQuiz], ['Modal de paz', initPeaceModal], ['Audio ambiental', initAmbientAudio],
      ['Camino de Jesús', initJesusJourney], ['Testimonios', initTestimonials], ['Navegación de carruseles', initCarouselNavs],
      ['Secuencia Espíritu Santo', initHolySpiritSequence], ['Fondos', initSacredBackgroundCarousel],
      ['Estrellas', initCelestialStars], ['Rosario', initRosary], ['Consejo celestial', initHeavenCounsel],
      ['Misa de hoy', initMisaHoy], ['Contador de visitas', initVisitorCounter], ['Calendario mariano', initMarianToday]
    ];
    initializers.forEach(function (item) { safeInit(item[0], item[1]); });
  });

  // ---- PAGE LOADER ----
  function initLoader() {
    var loader = document.getElementById('pageLoader');
    if (!loader) return;
    function hideLoader() {
      loader.classList.add('hidden');
      setTimeout(function () {
        loader.style.display = 'none';
      }, 500);
    }
    // Normal entrance
    setTimeout(hideLoader, 800);
    // Hard fallback: never get stuck
    setTimeout(hideLoader, 2500);
    window.addEventListener('load', function() { setTimeout(hideLoader, 400); });
  }

  // ---- AOS ----
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 80 });
    }
  }

  // ---- NAVBAR ----
  function initNavbar() {
    var navbar = document.getElementById('navbar');
    var links = document.querySelectorAll('.navbar__links a');

    window.addEventListener('scroll', function () {
      if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
      // Update active link
      var sections = document.querySelectorAll('section[id]');
      var scrollPos = window.scrollY + 200;
      sections.forEach(function (section) {
        var top = section.offsetTop;
        var height = section.offsetHeight;
        var id = section.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
          links.forEach(function (l) { l.classList.remove('active'); });
          var active = document.querySelector('.navbar__links a[href="#' + id + '"]');
          if (active) active.classList.add('active');
        }
      });
    });

    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // ---- HERO PARTICLES ----
  function initHeroParticles() {
    var container = document.getElementById('heroParticles');
    if (!container) return;
    if (window.innerWidth <= 768) return;
    var pCount = 30;
    for (var i = 0; i < pCount; i++) {
      var p = document.createElement('div');
      p.className = 'hero__particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 8 + 's';
      p.style.animationDuration = (6 + Math.random() * 6) + 's';
      var size = (2 + Math.random() * 3) + 'px';
      p.style.width = size;
      p.style.height = size;
      container.appendChild(p);
    }
  }

  // ---- HERO QUOTES ----
  function initHeroQuotes() {
    var el = document.getElementById('heroQuote');
    if (!el || !HERO_QUOTES || HERO_QUOTES.length === 0) return;

    function renderQuote(direction) {
      el.style.opacity = '0';
      el.style.transform = direction === 'next' ? 'translateY(8px)' : 'translateY(-8px)';
      setTimeout(function () {
        var q = HERO_QUOTES[quoteIndex];
        el.innerHTML = '<em>“' + q.text + '”</em><span class="quote-author">— ' + q.author + '</span>';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 300);
    }

    var timer = setInterval(function () {
      quoteIndex = (quoteIndex + 1) % HERO_QUOTES.length;
      renderQuote('next');
    }, 6000);

    var prevBtn = document.getElementById('prevHeroQuote');
    var nextBtn = document.getElementById('nextHeroQuote');

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        clearInterval(timer);
        quoteIndex = (quoteIndex - 1 + HERO_QUOTES.length) % HERO_QUOTES.length;
        renderQuote('prev');
        timer = setInterval(function () {
          quoteIndex = (quoteIndex + 1) % HERO_QUOTES.length;
          renderQuote('next');
        }, 8000);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        clearInterval(timer);
        quoteIndex = (quoteIndex + 1) % HERO_QUOTES.length;
        renderQuote('next');
        timer = setInterval(function () {
          quoteIndex = (quoteIndex + 1) % HERO_QUOTES.length;
          renderQuote('next');
        }, 8000);
      });
    }
  }

  // ---- STATS COUNTERS ----
  function initStatsCounters() {
    var counters = document.querySelectorAll('.stat-card__number[data-count]');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCounter(entry.target); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { observer.observe(c); });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var duration = 2000;
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + '+';
    }
    requestAnimationFrame(step);
  }

  // ---- MAP (Leaflet) ----
  function initMap() {
    var mapEl = document.getElementById('map');
    if (!mapEl || typeof L === 'undefined') return;

    map = L.map('map', {
      center: [30, 10], zoom: 3, minZoom: 2, maxZoom: 12,
      zoomControl: true, scrollWheelZoom: true, attributionControl: false
    });

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 16,
      attribution: 'Tiles &copy; Esri'
    }).addTo(map);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 16
    }).addTo(map);

    MIRACLES_DATA.forEach(function (m) {
      var icon = L.divIcon({
        className: 'custom-marker',
        html: '<div class="marker-pin"><i class="fas ' + m.icon + '"></i></div>',
        iconSize: [36, 36], iconAnchor: [18, 18]
      });

      var marker = L.marker([m.lat, m.lng], { icon: icon }).addTo(map);
      mapMarkers[m.id] = marker;

      marker.bindPopup(
        '<div class="map-popup">' +
        '<h3>' + m.countryFlag + ' ' + m.name + '</h3>' +
        '<p>' + m.location + ', ' + m.country + ' \u2014 ' + m.year + ' d.C.</p>' +
        '<button class="popup-btn" onclick="window.openMiracle(' + m.id + ')">' +
        '<i class="fas fa-eye"></i> Ver detalle</button></div>',
        { maxWidth: 280 }
      );
    });
  }

  // ---- GUIDED PILGRIMAGE TOUR ----
  function initGuidedTour() {
    var startBtn = document.getElementById('startTourBtn');
    var hud = document.getElementById('tourHud');
    if (!startBtn || !hud || !map) return;

    var sorted = MIRACLES_DATA.slice().sort(function (a, b) { return a.year - b.year; });
    var idx = 0;
    var playing = false;
    var timer = null;

    var stepEl = document.getElementById('tourStep');
    var titleEl = document.getElementById('tourTitle');
    var metaEl = document.getElementById('tourMeta');
    var playBtn = document.getElementById('tourPlayBtn');

    function goToStop(i) {
      idx = (i + sorted.length) % sorted.length;
      var m = sorted[idx];
      stepEl.textContent = (idx + 1) + ' / ' + sorted.length;
      titleEl.textContent = m.countryFlag + ' ' + m.name;
      metaEl.textContent = m.location + ', ' + m.country + ' \u2014 ' + m.year + ' d.C.';
      map.flyTo([m.lat, m.lng], 6, { duration: 1.5 });
      setTimeout(function () {
        if (mapMarkers[m.id]) mapMarkers[m.id].openPopup();
      }, 900);
    }

    function startAutoPlay() {
      playing = true;
      playBtn.innerHTML = '<i class="fas fa-pause"></i>';
      clearInterval(timer);
      timer = setInterval(function () {
        goToStop(idx + 1);
      }, 5000);
    }

    function stopAutoPlay() {
      playing = false;
      playBtn.innerHTML = '<i class="fas fa-play"></i>';
      clearInterval(timer);
    }

    startBtn.addEventListener('click', function () {
      hud.classList.add('active');
      goToStop(0);
      startAutoPlay();
    });

    playBtn.addEventListener('click', function () {
      if (playing) stopAutoPlay();
      else startAutoPlay();
    });

    document.getElementById('tourPrevBtn').addEventListener('click', function () {
      goToStop(idx - 1);
      if (playing) startAutoPlay();
    });

    document.getElementById('tourNextBtn').addEventListener('click', function () {
      goToStop(idx + 1);
      if (playing) startAutoPlay();
    });

    document.getElementById('tourDetailBtn').addEventListener('click', function () {
      stopAutoPlay();
      openMiracle(sorted[idx].id);
    });

    document.getElementById('tourCloseBtn').addEventListener('click', function () {
      stopAutoPlay();
      hud.classList.remove('active');
      map.closePopup();
      map.flyTo([30, 10], 3, { duration: 1.2 });
    });
  }

  // ---- TIMELINE ----
  function renderTimeline() {
    var container = document.getElementById('timelineScroll');
    if (!container) return;
    var sorted = MIRACLES_DATA.slice().sort(function (a, b) { return a.year - b.year; });
    sorted.forEach(function (m) {
      var item = document.createElement('div');
      item.className = 'timeline-item';
      item.innerHTML =
        '<div class="timeline-item__dot"></div>' +
        '<div class="timeline-item__year">' + m.year + '</div>' +
        '<div class="timeline-item__card">' +
        '<div class="timeline-item__name">' + m.countryFlag + ' ' + m.name + '</div>' +
        '<div class="timeline-item__location">' + m.location + ', ' + m.country + '</div></div>';
      item.addEventListener('click', function () { openMiracle(m.id); });
      container.appendChild(item);
    });
  }

  // ---- MIRACLE CARDS ----
  function renderMiracleCards(filter) {
    var grid = document.getElementById('miraclesGrid');
    if (!grid) return;
    grid.innerHTML = '';

    var data = MIRACLES_DATA.slice();
    if (filter === 'popular') data.sort(function (a, b) { return getMiracleLikes(b) - getMiracleLikes(a); });
    else if (filter === 'modern') data = data.filter(function (m) { return m.year >= 1900; });
    else if (filter === 'medieval') data = data.filter(function (m) { return m.year < 1900; });
    else if (filter === 'science') data = data.filter(function (m) {
      return m.tags.some(function (t) {
        var tl = t.toLowerCase();
        return tl.indexOf('científi') !== -1 || tl.indexOf('peer') !== -1 ||
          tl.indexOf('forense') !== -1 || tl.indexOf('reconocido') !== -1;
      });
    });

    data.forEach(function (m, idx) {
      var totalLikes = getMiracleLikes(m);
      var totalComments = getMiracleComments(m).length;
      var isLiked = userLikes[m.id] || false;
      var imgHtml = m.image
        ? '<img loading="lazy" decoding="async" src="' + m.image + '" alt="' + escapeHtml(m.name) + '" class="miracle-card__image-bg">'
        : '<div class="miracle-card__image-gradient" style="background:' + m.gradient + '"></div>';

      var card = document.createElement('div');
      card.className = 'miracle-card';
      card.setAttribute('data-aos', 'fade-up');
      card.setAttribute('data-aos-delay', (idx * 100).toString());

      card.innerHTML =
        '<div class="miracle-card__image">' +
          imgHtml +
          '<span class="miracle-card__flag"><i class="fas fa-location-dot" style="color:var(--gold);"></i> ' + m.country + '</span>' +
          '<span class="miracle-card__century">Siglo ' + m.century + '</span>' +
          '<div class="miracle-card__play-badge" title="Ver documental"><i class="fas fa-play"></i></div>' +
          '<div class="miracle-card__image-overlay"></div>' +
        '</div>' +
        '<div class="miracle-card__body">' +
          '<div class="miracle-card__location">' + m.location + ', ' + m.country + '</div>' +
          '<h3 class="miracle-card__title">' + m.name + '</h3>' +
          '<p class="miracle-card__desc">' + m.shortDesc + '</p>' +
          '<div class="miracle-card__tags">' +
            m.tags.map(function (t) { return '<span class="miracle-card__tag">' + t + '</span>'; }).join('') +
          '</div>' +
          '<div class="miracle-card__footer">' +
            '<div class="miracle-card__stats">' +
              '<button class="like-btn' + (isLiked ? ' liked' : '') + '" data-miracle-id="' + m.id + '">' +
                '<i class="' + (isLiked ? 'fas' : 'far') + ' fa-heart"></i>' +
                '<span class="like-count">' + totalLikes + '</span>' +
                '<span class="heart-particles"></span>' +
              '</button>' +
              '<span class="miracle-card__stat"><i class="far fa-comment"></i> ' + totalComments + '</span>' +
            '</div>' +
            '<span class="miracle-card__read-more">Leer más <i class="fas fa-arrow-right"></i></span>' +
          '</div>' +
        '</div>';

      card.querySelector('.like-btn').addEventListener('click', function (e) {
        e.stopPropagation();
        toggleLike(m.id, this);
      });

      card.addEventListener('click', function () { openMiracle(m.id); });
      grid.appendChild(card);
    });

    if (typeof AOS !== 'undefined') AOS.refresh();
  }

  // ---- FILTERS ----
  function initFilters() {
    var btns = document.querySelectorAll('.filter-btn');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        renderMiracleCards(this.getAttribute('data-filter'));
      });
    });
  }

  // ---- SEARCH ----
  function initSearch() {
    var overlay = document.getElementById('searchOverlay');
    var input = document.getElementById('searchInput');
    var results = document.getElementById('searchResults');

    document.getElementById('searchBtn').addEventListener('click', function () {
      overlay.classList.add('active');
      setTimeout(function () { input.focus(); }, 100);
    });

    document.getElementById('searchClose').addEventListener('click', close);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        overlay.classList.add('active');
        setTimeout(function () { input.focus(); }, 100);
      }
    });

    input.addEventListener('input', debounce(function () {
      var q = input.value.trim().toLowerCase();
      results.innerHTML = '';
      if (q.length < 2) return;

      var matches = MIRACLES_DATA.filter(function (m) {
        return m.name.toLowerCase().indexOf(q) !== -1 ||
          m.location.toLowerCase().indexOf(q) !== -1 ||
          m.country.toLowerCase().indexOf(q) !== -1 ||
          m.shortDesc.toLowerCase().indexOf(q) !== -1 ||
          m.year.toString().indexOf(q) !== -1 ||
          m.tags.some(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
      });

      if (matches.length === 0) {
        results.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:24px;">No se encontraron resultados para "' + q + '"</p>';
        return;
      }

      matches.forEach(function (m) {
        var item = document.createElement('div');
        item.className = 'search-result-item';
        item.innerHTML =
          '<div class="search-result-item__icon"><i class="fas ' + m.icon + '"></i></div>' +
          '<div class="search-result-item__info">' +
          '<h4>' + m.countryFlag + ' ' + m.name + '</h4>' +
          '<p>' + m.location + ', ' + m.country + ' \u2014 ' + m.year + '</p></div>';
        item.addEventListener('click', function () { close(); openMiracle(m.id); });
        results.appendChild(item);
      });
    }, 200));

    function close() {
      overlay.classList.remove('active');
      input.value = '';
      results.innerHTML = '';
    }
  }

  // ---- MOBILE MENU ----
  function initMobileMenu() {
    document.getElementById('menuBtn').addEventListener('click', function () {
      document.getElementById('mobileMenu').classList.add('active');
    });
    document.getElementById('mobileMenuClose').addEventListener('click', function () {
      document.getElementById('mobileMenu').classList.remove('active');
    });
  }
  window.closeMobileMenu = function () {
    document.getElementById('mobileMenu').classList.remove('active');
  };

  // ---- MODAL ----
  function initModal() {
    var overlay = document.getElementById('modalOverlay');

    document.getElementById('modalClose').addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

    // Modal like
    document.getElementById('modalLikeBtn').addEventListener('click', function () {
      if (currentMiracleId !== null) toggleLike(currentMiracleId, this);
    });

    // Modal share
    document.getElementById('modalShareBtn').addEventListener('click', function () {
      var m = MIRACLES_DATA.find(function (x) { return x.id === currentMiracleId; });
      if (m && navigator.share) {
        navigator.share({ title: m.name + ' \u2014 Miracula', text: m.shortDesc, url: window.location.href });
      } else if (m) {
        navigator.clipboard.writeText(m.name + ': ' + m.shortDesc).then(function () {
          showToast('Enlace copiado al portapapeles', 'success');
        });
      }
    });

    // Comment form
    var cInput = document.getElementById('commentInput');
    var cName = document.getElementById('commentName');
    var cSubmit = document.getElementById('commentSubmit');

    function checkSubmit() { cSubmit.disabled = !(cInput.value.trim() && cName.value.trim()); }
    function checkBlockInput(el) {
      if (containsBlockedContent(el.value)) {
        el.style.borderColor = '#ff4444';
        el.style.boxShadow = '0 0 10px rgba(255,68,68,0.3)';
      } else {
        el.style.borderColor = '';
        el.style.boxShadow = '';
      }
    }
    cInput.addEventListener('input', function() { checkSubmit(); checkBlockInput(cInput); });
    cName.addEventListener('input', function() { checkSubmit(); checkBlockInput(cName); });

    cSubmit.addEventListener('click', function () {
      if (currentMiracleId === null) return;
      var name = cName.value.trim();
      var text = cInput.value.trim();
      if (!name || !text) return;

      if (containsBlockedContent(name) || containsBlockedContent(text)) {
        showSacredWarning();
        return;
      }

      var targetId = currentMiracleId;
      var newComment = {
        user: name,
        avatar: name.split(' ').map(function (w) { return w[0]; }).join('').toUpperCase().substring(0, 2),
        text: text,
        date: new Date().toISOString().split('T')[0],
        likes: 0
      };

      cInput.value = '';
      cName.value = '';
      cSubmit.disabled = true;

      var db = window.MiraculaDB && window.MiraculaDB.enabled ? window.MiraculaDB.db : null;
      if (db) {
        cSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        db.collection('miracles').doc(String(targetId)).collection('comments').add({
          user: newComment.user,
          avatar: newComment.avatar,
          text: newComment.text,
          date: newComment.date,
          likes: 0,
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        }).then(function () {
          cSubmit.innerHTML = '<i class="fas fa-paper-plane"></i> Publicar';
          showToast('\u00A1Comentario publicado en Firebase!', 'success');
        }).catch(function (err) {
          console.warn('Error guardando en Firestore, guardando local:', err);
          cSubmit.innerHTML = '<i class="fas fa-paper-plane"></i> Publicar';
          saveLocalComment(targetId, newComment);
        });
      } else {
        saveLocalComment(targetId, newComment);
      }
    });
  }

  function saveLocalComment(miracleId, commentObj) {
    commentObj.id = Date.now();
    if (!userComments[miracleId]) userComments[miracleId] = [];
    userComments[miracleId].push(commentObj);
    localStorage.setItem('miracula_comments', JSON.stringify(userComments));
    if (currentMiracleId === miracleId) renderComments(miracleId);
    showToast('\u00A1Comentario publicado!', 'success');
    renderMiracleCards(getActiveFilter());
  }

  // Open miracle detail
  window.openMiracle = function (id) {
    var m = MIRACLES_DATA.find(function (x) { return x.id === id; });
    if (!m) return;
    currentMiracleId = id;

    var heroImg = document.getElementById('modalHeroImage');
    if (m.image) {
      heroImg.style.backgroundImage = 'url(' + m.image + ')';
      heroImg.style.backgroundSize = 'cover';
      heroImg.style.backgroundPosition = 'center';
    } else {
      heroImg.style.background = m.gradient;
    }
    document.getElementById('modalTitle').textContent = m.name;
    document.getElementById('modalYear').textContent = m.year + ' d.C.';
    document.getElementById('modalLocation').textContent = m.location;
    document.getElementById('modalCountry').textContent = m.countryFlag + ' ' + m.country;
    document.getElementById('modalFullDesc').textContent = m.fullDesc;
    document.getElementById('modalEvidence').textContent = m.scientificEvidence;
    document.getElementById('modalSource').textContent = m.source;

    // Video Section
    var videoContainer = document.getElementById('modalVideoContainer');
    if (videoContainer) {
      var query = encodeURIComponent(m.name + ' documental milagro eucaristico');
      var fallbackUrl = m.videoSearch || ('https://www.youtube.com/results?search_query=' + query);
      
      videoContainer.innerHTML = 
        '<div class="modal__video-fallback">' +
          '<i class="fab fa-youtube" style="font-size: 2.8rem; color: #ff0033;"></i>' +
          '<div>' +
            '<h4 style="color: var(--text-primary); margin-bottom: 4px;">Ver documental en video sobre ' + escapeHtml(m.name) + '</h4>' +
            '<p>Accede directamente a investigaciones, conferencias médicas y reportajes en video sobre este milagro.</p>' +
          '</div>' +
          '<a href="' + fallbackUrl + '" target="_blank" rel="noopener noreferrer" class="modal__video-btn">' +
            '<i class="fas fa-play"></i> Reproducir en YouTube' +
          '</a>' +
        '</div>';
    }

    var likeBtn = document.getElementById('modalLikeBtn');
    var isLiked = userLikes[id] || false;
    likeBtn.classList.toggle('liked', isLiked);
    likeBtn.querySelector('i').className = isLiked ? 'fas fa-heart' : 'far fa-heart';
    document.getElementById('modalLikeCount').textContent = getMiracleLikes(m);

    renderComments(id);
    subscribeMiracleComments(id);

    document.getElementById('modalOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
    document.getElementById('modal').scrollTop = 0;
  };

  function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.body.style.overflow = '';
    currentMiracleId = null;
    if (unsubscribeComments) {
      unsubscribeComments();
      unsubscribeComments = null;
    }
  }

  // ---- COMMENTS ----
  function renderComments(miracleId) {
    var m = MIRACLES_DATA.find(function (x) { return x.id === miracleId; });
    var list = document.getElementById('commentList');
    var countEl = document.getElementById('commentCount');
    list.innerHTML = '';

    var all = getMiracleComments(m);
    countEl.textContent = all.length;

    all.forEach(function (c) {
      var isLiked = userCommentLikes[c.id] || false;
      var el = document.createElement('div');
      el.className = 'comment';
      el.innerHTML =
        '<div class="comment__avatar">' + c.avatar + '</div>' +
        '<div class="comment__content">' +
          '<div class="comment__header">' +
            '<span class="comment__user">' + escapeHtml(c.user) + '</span>' +
            '<span class="comment__date">' + formatDate(c.date) + '</span>' +
          '</div>' +
          '<p class="comment__text">' + escapeHtml(c.text) + '</p>' +
          '<div class="comment__actions">' +
            '<button class="comment__like-btn' + (isLiked ? ' liked' : '') + '">' +
              '<i class="' + (isLiked ? 'fas' : 'far') + ' fa-heart"></i> ' +
              '<span>' + (c.likes + (isLiked ? 1 : 0)) + '</span>' +
            '</button>' +
          '</div>' +
        '</div>';

      el.querySelector('.comment__like-btn').addEventListener('click', function () {
        var wasLiked = userCommentLikes[c.id] || false;
        userCommentLikes[c.id] = !wasLiked;
        localStorage.setItem('miracula_comment_likes', JSON.stringify(userCommentLikes));

        if (c.isRemote && window.MiraculaDB && window.MiraculaDB.enabled) {
          var delta = wasLiked ? -1 : 1;
          window.MiraculaDB.db.collection('miracles').doc(String(miracleId))
            .collection('comments').doc(String(c.id))
            .update({ likes: firebase.firestore.FieldValue.increment(delta) })
            .catch(function (err) { console.warn('Error actualizando like en comentario:', err); });
        }
        renderComments(miracleId);
      });
      list.appendChild(el);
    });
  }

  // ---- LIKE SYSTEM ----
  function toggleLike(miracleId, btnElement) {
    var isLiked = userLikes[miracleId] || false;
    var delta = isLiked ? -1 : 1;
    userLikes[miracleId] = !isLiked;
    localStorage.setItem('miracula_likes', JSON.stringify(userLikes));

    if (window.MiraculaDB && window.MiraculaDB.enabled) {
      remoteLikes[miracleId] = Math.max(0, (remoteLikes[miracleId] || 0) + delta);
      window.MiraculaDB.db.collection('miracles').doc(String(miracleId)).set({
        likes: firebase.firestore.FieldValue.increment(delta)
      }, { merge: true }).catch(function (err) {
        console.warn('Error guardando like en Firestore:', err);
      });
    }

    var m = MIRACLES_DATA.find(function (x) { return x.id === miracleId; });
    var newCount = getMiracleLikes(m);

    // Update card like buttons
    document.querySelectorAll('.like-btn[data-miracle-id="' + miracleId + '"]').forEach(function (btn) {
      btn.classList.toggle('liked', !isLiked);
      btn.querySelector('i').className = !isLiked ? 'fas fa-heart' : 'far fa-heart';
      var cs = btn.querySelector('.like-count');
      if (cs) cs.textContent = newCount;
    });

    // Update modal like button
    var mb = document.getElementById('modalLikeBtn');
    if (mb && currentMiracleId === miracleId) {
      mb.classList.toggle('liked', !isLiked);
      mb.querySelector('i').className = !isLiked ? 'fas fa-heart' : 'far fa-heart';
      document.getElementById('modalLikeCount').textContent = newCount;
    }

    if (!isLiked && btnElement) createHeartParticles(btnElement);
    if (!isLiked) showToast('\u00A1Te gusta este milagro! \u2764\uFE0F', 'heart');
  }

  function createHeartParticles(btn) {
    var c = btn.querySelector('.heart-particles');
    if (!c) return;
    for (var i = 0; i < 6; i++) {
      var p = document.createElement('div');
      p.className = 'heart-particle';
      var angle = (Math.PI * 2 * i) / 6;
      var dist = 15 + Math.random() * 15;
      p.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
      p.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
      c.appendChild(p);
      setTimeout(function (el) { el.remove(); }, 600, p);
    }
  }

  // ---- TOAST ----
  function showToast(msg, type) {
    var container = document.getElementById('toastContainer');
    var toast = document.createElement('div');
    toast.className = 'toast toast--' + (type || 'success');
    var icon = type === 'heart' ? 'fa-heart' : 'fa-check-circle';
    toast.innerHTML = '<i class="fas ' + icon + '"></i> ' + msg;
    container.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 3000);
  }

  // ---- FIRESTORE REAL-TIME SYNC ----
  function initFirestoreSync() {
    if (!window.MiraculaDB || !window.MiraculaDB.enabled) return;
    var db = window.MiraculaDB.db;

    db.collection('miracles').onSnapshot(function (snapshot) {
      snapshot.forEach(function (doc) {
        var data = doc.data();
        var id = parseInt(doc.id, 10);
        if (!isNaN(id) && typeof data.likes === 'number') {
          remoteLikes[id] = Math.max(0, data.likes);
        }
      });
      // Refresh visible like counts
      MIRACLES_DATA.forEach(function (m) {
        var count = getMiracleLikes(m);
        document.querySelectorAll('.like-btn[data-miracle-id="' + m.id + '"] .like-count').forEach(function (el) {
          el.textContent = count;
        });
        if (currentMiracleId === m.id) {
          document.getElementById('modalLikeCount').textContent = count;
        }
      });
    }, function (err) {
      console.warn('Firestore snapshot error (revisa las Reglas de Firestore):', err);
    });
  }

  function subscribeMiracleComments(miracleId) {
    if (unsubscribeComments) {
      unsubscribeComments();
      unsubscribeComments = null;
    }
    if (!window.MiraculaDB || !window.MiraculaDB.enabled) return;

    var db = window.MiraculaDB.db;
    unsubscribeComments = db.collection('miracles').doc(String(miracleId))
      .collection('comments')
      .orderBy('createdAt', 'desc')
      .onSnapshot(function (snapshot) {
        var list = [];
        snapshot.forEach(function (doc) {
          var d = doc.data();
          list.push({
            id: doc.id,
            user: d.user || 'Peregrino',
            avatar: d.avatar || 'PE',
            text: d.text || '',
            date: d.date || new Date().toISOString().split('T')[0],
            likes: typeof d.likes === 'number' ? d.likes : 0,
            isRemote: true
          });
        });
        remoteComments[miracleId] = list;
        if (currentMiracleId === miracleId) {
          renderComments(miracleId);
        }
      }, function (err) {
        console.warn('Error escuchando comentarios de Firestore:', err);
      });
  }

  // ---- HELPERS ----
  function getMiracleLikes(m) {
    if (window.MiraculaDB && window.MiraculaDB.enabled) {
      return (m.likes || 0) + (remoteLikes[m.id] || 0);
    }
    return (m.likes || 0) + (userLikes[m.id] ? 1 : 0);
  }
  function getMiracleComments(m) {
    var base = m.comments || [];
    var remote = remoteComments[m.id] || [];
    var local = userComments[m.id] || [];
    return remote.concat(local).concat(base);
  }
  function getActiveFilter() { var a = document.querySelector('.filter-btn.active'); return a ? a.getAttribute('data-filter') : 'all'; }
  function escapeHtml(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  function formatDate(ds) {
    var d = new Date(ds);
    var mo = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
    return d.getDate() + ' ' + mo[d.getMonth()] + ' ' + d.getFullYear();
  }
  function debounce(fn, delay) {
    var t;
    return function () { var ctx = this, args = arguments; clearTimeout(t); t = setTimeout(function () { fn.apply(ctx, args); }, delay); };
  }

  // ---- DAILY BIBLE VERSE ----
  function initDailyVerse() {
    var verseEl = document.getElementById('dailyVerse');
    var refEl = document.getElementById('dailyVerseRef');
    if (!verseEl) return;

    // Offline fallback verses in Spanish
    var fallbackVerses = [
      { text: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.", ref: "Juan 3:16" },
      { text: "Todo lo puedo en Cristo que me fortalece.", ref: "Filipenses 4:13" },
      { text: "Vengan a mí todos ustedes que están cansados y agobiados, y yo les daré descanso.", ref: "Mateo 11:28" },
      { text: "Jehová es mi pastor; nada me faltará.", ref: "Salmo 23:1" },
      { text: "Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí.", ref: "Juan 14:6" },
      { text: "Confía en el Señor de todo corazón, y no en tu propia inteligencia.", ref: "Proverbios 3:5" },
      { text: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios.", ref: "Isaías 41:10" },
      { text: "El Señor es mi luz y mi salvación; ¿de quién temeré?", ref: "Salmo 27:1" },
      { text: "Dame a conocer tus caminos, oh Señor; enséñame tus sendas.", ref: "Salmo 25:4" },
      { text: "Sean fuertes y valientes. No teman ni se asusten, porque el Señor su Dios los acompañará.", ref: "Josué 1:9" },
      { text: "Pues yo sé los planes que tengo para ustedes, planes de bienestar y no de calamidad, para darles un futuro y una esperanza.", ref: "Jeremías 29:11" },
      { text: "El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente.", ref: "Salmo 91:1" }
    ];

    // Pick verse based on day of year for consistency
    var now = new Date();
    var dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    var verse = fallbackVerses[dayOfYear % fallbackVerses.length];
    verseEl.textContent = '"' + verse.text + '"';
    if (refEl) refEl.textContent = '— ' + verse.ref;
  }

  // ---- RENDER VATICAN EVENTS ----
  function renderVaticanEvents() {
    var grid = document.getElementById('vaticanGrid');
    if (!grid || typeof VATICAN_EVENTS_DATA === 'undefined') return;
    grid.innerHTML = '';
    VATICAN_EVENTS_DATA.forEach(function (ev, idx) {
      var card = document.createElement('div');
      card.className = 'challenge-card';
      card.setAttribute('data-aos', 'fade-up');
      card.setAttribute('data-aos-delay', (idx * 100).toString());
      card.innerHTML =
        '<div class="challenge-card__badge">' + ev.badge + '</div>' +
        '<div class="challenge-card__icon"><i class="fas ' + ev.icon + '"></i></div>' +
        '<h3 class="challenge-card__title">' + ev.title + '</h3>' +
        '<p class="challenge-card__desc">' + ev.desc + '</p>' +
        '<p style="font-size:0.8rem;color:var(--gold);margin-bottom:4px;"><i class="fas fa-calendar-alt"></i> ' + ev.date + '</p>' +
        '<p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:12px;"><i class="fas fa-map-marker-alt"></i> ' + ev.location + '</p>' +
        '<a href="' + ev.linkUrl + '" target="_blank" class="btn btn--outline" style="font-size:0.85rem;padding:10px 20px;">' +
          '<i class="fas fa-external-link-alt"></i> ' + ev.linkText +
        '</a>';
      grid.appendChild(card);
    });
    if (typeof AOS !== 'undefined') AOS.refresh();
  }

  // ---- SAINTS CAROUSEL ----
  function initSaintsCarousel() {
    var track = document.getElementById('saintsCarousel');
    var prevBtn = document.getElementById('saintsPrevBtn');
    var nextBtn = document.getElementById('saintsNextBtn');
    var countAll = document.getElementById('saintCountAll');
    var filterBtns = document.querySelectorAll('[data-saint-filter]');
    if (!track || typeof SAINTS_DATA === 'undefined') return;

    if (countAll) countAll.textContent = SAINTS_DATA.length;

    function renderSaints(filter) {
      track.innerHTML = '';
      var list = SAINTS_DATA.filter(function (s) {
        if (filter === 'canonized') return s.status === 'canonized';
        if (filter === 'pending') return s.status === 'pending';
        if (filter === 'youth') return s.youth === true;
        return true;
      });

      list.forEach(function (s) {
        var card = document.createElement('div');
        card.className = 'saint-card';
        var statusClass = s.status === 'canonized' ? 'saint-card__status--canonized' : 'saint-card__status--pending';
        var mediaHtml = s.image
          ? '<img loading="lazy" decoding="async" src="' + s.image + '" alt="' + escapeHtml(s.name) + '"><div class="saint-card__overlay"></div>'
          : '<div class="saint-card__emblem"><i class="fas ' + s.icon + '"></i><span>' + (s.status === 'canonized' ? 'Santo' : 'En Proceso') + '</span></div>';

        card.innerHTML =
          '<div class="saint-card__image">' +
            '<span class="saint-card__status ' + statusClass + '">' + s.statusLabel + '</span>' +
            mediaHtml +
          '</div>' +
          '<div class="saint-card__info">' +
            '<h4>' + escapeHtml(s.name) + '</h4>' +
            '<p class="saint-card__dates">' + escapeHtml(s.dates) + '</p>' +
            '<p class="saint-card__desc">' + escapeHtml(s.desc) + '</p>' +
            '<span class="saint-card__tag"><i class="fas ' + s.icon + '"></i> ' + escapeHtml(s.tag) + '</span>' +
          '</div>';

        card.style.cursor = 'pointer';
        card.setAttribute('title', 'Haz clic para ver la historia completa de ' + s.name);
        card.addEventListener('click', function () {
          openSaintModal(s);
        });

        track.appendChild(card);
      });
      track.scrollLeft = 0;
    }

    renderSaints('all');

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        renderSaints(this.getAttribute('data-saint-filter'));
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        track.scrollBy({ left: -340, behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        track.scrollBy({ left: 340, behavior: 'smooth' });
      });
    }

    // Gentle auto-scroll that pauses on hover
    var autoPaused = false;
    track.addEventListener('mouseenter', function () { autoPaused = true; });
    track.addEventListener('mouseleave', function () { autoPaused = false; });
    setInterval(function () {
      if (autoPaused) return;
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: 324, behavior: 'smooth' });
      }
    }, 4000);
  }

  // ---- YOUTH CHALLENGES & INTERACTION ----
  function initYouthChallenges() {
    var randomBtn = document.getElementById('randomMiracleBtn');
    var shareBtn = document.getElementById('shareVibeBtn');
    var quizBtn = document.getElementById('openQuizBtn');

    if (randomBtn) {
      randomBtn.addEventListener('click', function () {
        if (!MIRACLES_DATA || MIRACLES_DATA.length === 0) return;
        var randomIndex = Math.floor(Math.random() * MIRACLES_DATA.length);
        var randomMiracle = MIRACLES_DATA[randomIndex];
        showToast('✨ Milagro elegido: ' + randomMiracle.name, 'success');
        openMiracle(randomMiracle.id);
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var textToShare = '«Las estrellas también lloran, pero nunca pierden su luz» ✨\nExplora milagros eucarísticos y santos que cambiaron el mundo en Miracula:\n' + window.location.href;
        if (navigator.share) {
          navigator.share({
            title: 'Miracula — Las estrellas también lloran',
            text: textToShare,
            url: window.location.href
          }).catch(function () {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(textToShare).then(function () {
            showToast('¡Frase e invitación copiada al portapapeles!', 'heart');
          });
        }
      });
    }

    if (quizBtn) {
      quizBtn.addEventListener('click', function () {
        if (typeof QUIZ_QUESTIONS === 'undefined' || QUIZ_QUESTIONS.length === 0) return;
        var q = QUIZ_QUESTIONS[Math.floor(Math.random() * QUIZ_QUESTIONS.length)];
        var optionsText = q.options.map(function (opt, i) { return (i + 1) + '. ' + opt; }).join('\n');
        var answer = prompt(q.question + '\n\n' + optionsText + '\n\nEscribe el número de tu respuesta (1-' + q.options.length + '):');
        if (answer !== null) {
          var chosenIdx = parseInt(answer.trim(), 10) - 1;
          if (chosenIdx === q.correct) {
            alert('🎉 ¡EXCELENTE! ¡Respuesta correcta!\n\n' + q.explanation);
          } else {
            alert('💡 No te preocupes. ' + q.explanation);
          }
        }
      });
    }
  }

  // ---- SAINT PROFILE MODAL ----
  var currentSelectedSaint = null;
  function openSaintModal(s) {
    currentSelectedSaint = s;
    var overlay = document.getElementById('saintModalOverlay');
    if (!overlay) return;

    var imgEl = document.getElementById('saintModalImage');
    if (imgEl) imgEl.src = s.image || 'img/carlo-acutis.webp';

    var statusEl = document.getElementById('saintModalStatus');
    if (statusEl) statusEl.textContent = s.statusLabel;

    var nameEl = document.getElementById('saintModalName');
    if (nameEl) nameEl.textContent = s.name;

    var datesEl = document.getElementById('saintModalDates');
    if (datesEl) datesEl.textContent = s.dates;

    var tagEl = document.getElementById('saintModalTag');
    if (tagEl) tagEl.textContent = s.tag || 'Modelo de Juventud';

    var hobbyEl = document.getElementById('saintModalHobby');
    if (hobbyEl) hobbyEl.textContent = s.hobby || 'Pasión y servicio a Dios';

    var quoteEl = document.getElementById('saintModalQuote');
    if (quoteEl) quoteEl.textContent = s.quote || '«No yo, sino Dios»';

    var bioEl = document.getElementById('saintModalBio');
    if (bioEl) bioEl.textContent = s.bio || s.desc;

    var lifeMiracleEl = document.getElementById('saintModalLifeMiracle');
    if (lifeMiracleEl) lifeMiracleEl.textContent = s.lifeMiracle || 'Manifestación de la gracia y caridad de Dios en su vida cotidiana.';

    var canonizationMiracleEl = document.getElementById('saintModalCanonizationMiracle');
    if (canonizationMiracleEl) canonizationMiracleEl.textContent = s.canonizationMiracle || 'Curaciones milagrosas y gracias documentadas ante la Santa Sede.';

    var prayerEl = document.getElementById('saintModalPrayer');
    if (prayerEl) prayerEl.textContent = s.prayer || ('Que por intercesión de ' + s.name + ', encontremos fortaleza y luz en nuestro camino diario. Amén.');

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function initSaintModal() {
    var overlay = document.getElementById('saintModalOverlay');
    var closeBtn = document.getElementById('saintModalClose');
    var shareBtn = document.getElementById('saintModalShareBtn');
    if (!overlay) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });

    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        if (!currentSelectedSaint) return;
        var text = 'Conoce a ' + currentSelectedSaint.name + ': ' + (currentSelectedSaint.quote || currentSelectedSaint.desc) + ' ✨\nDescúbrelo en Miracula: ' + window.location.href;
        if (navigator.share) {
          navigator.share({ title: currentSelectedSaint.name, text: text, url: window.location.href }).catch(function () {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(function () {
            showToast('¡Perfil de ' + currentSelectedSaint.name + ' copiado!', 'heart');
          });
        }
      });
    }
  }

  // ---- CANDLES & PRAYER WALL ----

  // ============================================================
  // SACRED CONTENT FILTER — Block blasphemy, profanity, satanism
  // Multilingual: ES, EN, PT, FR, IT, DE, LA + symbols
  // ============================================================
  var BLOCKED_PATTERNS = [
    // === SATANISM / ANTI-GOD (all languages) ===
    'satan', 'satanas', 'satanás', 'satán', 'satanismo', 'satanist',
    'lucifer', 'diablo', 'demonio', 'demon', 'démon', 'demônio',
    'viva satan', 'hail satan', 'viva el diablo', 'ave satanas',
    'glory to satan', 'gloria a satan', 'gloire à satan',
    'anticristo', 'antichrist', 'antichristo', 'anticristo',
    '666', 'pentagrama', 'pentagram', 'ocultismo', 'occultism',
    'brujeria', 'brujería', 'witchcraft', 'sorcellerie',
    'pacto con el diablo', 'pacto diablo', 'sell soul', 'vender alma',
    'invoco a satan', 'invoco satan', 'invoke satan',
    'adorar a satan', 'worship satan', 'adorar diablo',

    // === BLASPHEMY / AGAINST GOD ===
    'dios no existe', 'god is dead', 'dieu est mort', 'dio non esiste',
    'odio a dios', 'hate god', 'i hate god', 'je hais dieu',
    'maldito dios', 'maldito jesus', 'maldito cristo',
    'damn god', 'damn jesus', 'damn christ', 'goddamn',
    'dios es mentira', 'god is fake', 'god is a lie',
    'muerte a dios', 'death to god', 'mort à dieu',
    'blasfemia', 'blasphemy', 'blasfemo',
    'sacrilegio', 'sacrilege', 'sacrilège',
    'profanar', 'profane', 'profaner',

    // === VULGAR INSULTS (ES) ===
    'puta', 'puto', 'mierda', 'coño', 'culo', 'carajo', 'chingar',
    'chingada', 'verga', 'pendejo', 'pendeja', 'cabron', 'cabrón',
    'marica', 'maricón', 'maricon', 'malparido', 'malparida',
    'hijueputa', 'hijodeputa', 'hijo de puta', 'hija de puta',
    'gonorrea', 'hp', 'hdp', 'ctm', 'ptm', 'csm', 'stm',
    'joder', 'jodido', 'jodida', 'coger', 'follar',
    'idiota', 'estupido', 'estúpido', 'imbecil', 'imbécil',

    // === VULGAR INSULTS (EN) ===
    'fuck', 'shit', 'bitch', 'asshole', 'bastard', 'cunt', 'dick',
    'motherfucker', 'wtf', 'stfu', 'lmao', 'pussy', 'cock',
    'nigger', 'nigga', 'faggot', 'retard', 'whore', 'slut',
    'moron', 'dumbass',

    // === VULGAR INSULTS (PT) ===
    'porra', 'caralho', 'foda', 'foda-se', 'fodase', 'merda',
    'buceta', 'viado', 'cuzão',

    // === VULGAR INSULTS (FR) ===
    'merde', 'putain', 'connard', 'connasse', 'bordel', 'enculer',
    'salaud', 'salope', 'batard', 'bâtard', 'nique',

    // === VULGAR INSULTS (IT) ===
    'cazzo', 'merda', 'stronzo', 'stronza', 'vaffanculo', 'minchia',
    'puttana', 'coglione',

    // === VULGAR INSULTS (DE) ===
    'scheiße', 'scheisse', 'arschloch', 'ficken', 'hurensohn',
    'fotze', 'wichser',

    // === HATE / VIOLENCE ===
    'matar', 'kill', 'muerte', 'asesinar', 'murder', 'suicidio',
    'suicide', 'terrorismo', 'terrorism', 'bomba', 'bomb',
    'odio', 'hate', 'nazi', 'fascista', 'fascist',
    'racismo', 'racism', 'racista', 'racist',

    // === SEXUAL CONTENT ===
    'porno', 'porn', 'xxx', 'sexo', 'sex', 'orgasmo', 'orgasm',
    'masturb', 'erotic', 'erótic', 'desnudo', 'naked', 'nude',

    // === LEET SPEAK / EVASION ===
    's4tan', 's@tan', 'sat4n', 'd1ablo', 'di4blo', 'fvck', 'sh1t',
    'b1tch', 'a$$', 'f*ck', 'sh*t', 'p*ta', 'm1erda',
  ];

  function containsBlockedContent(text) {
    if (!text) return false;
    // Normalize: lowercase, remove accents, normalize spaces
    var normalized = text.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[_\-\.\*@!#\$%&]/g, '')
      .replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e')
      .replace(/4/g, 'a').replace(/5/g, 's').replace(/7/g, 't')
      .replace(/\s+/g, ' ').trim();

    for (var i = 0; i < BLOCKED_PATTERNS.length; i++) {
      var pattern = BLOCKED_PATTERNS[i].toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (normalized.indexOf(pattern) !== -1) {
        return true;
      }
    }
    return false;
  }

  function showSacredWarning() {
    // Show a respectful warning
    showToast('🙏 Este es un espacio sagrado. Por favor, escribe con respeto y reverencia.', 'warning');
  }


  // ============================================================
  // SACRED BACKGROUND CAROUSEL (Virgen María & Ángeles)
  // Rotates every 12 seconds with gentle crossfade & zoom
  // ============================================================
  
  // ============================================================
  // CELESTIAL TWINKLING MOVING STARS GENERATOR
  // Creates glowing moving stars around the halo & night sky
  // ============================================================
  function initCelestialStars() {
    var container = document.getElementById('celestialStarsContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'celestialStarsContainer';
      document.body.appendChild(container);
    }
    container.innerHTML = '';

    // Generar estrellas tanto en escritorio como en orientación vertical.
    // En móvil usamos menos partículas para mantener fluidez sin perder el efecto.
    var isMobileViewport = window.matchMedia('(max-width: 768px)').matches;
    var sCount = isMobileViewport ? 18 : 28;
    for (var i = 0; i < sCount; i++) {
      var star = document.createElement('div');
      star.className = 'celestial-star';

      // Posicionamiento radial alrededor de la corona (centro ~50%, superior ~16%)
      var isCrownStar = i < 12;
      var left, top, size;

            // Posicionar estrellas en movimiento alrededor de las aureolas y cielo
      var isAureolaStar = i < 14;
      var left, top, size;

      if (isAureolaStar) {
        // En móvil, distribuir las estrellas alrededor de la imagen visible,
        // ya que el recorte vertical cambia la composición del fondo.
        var angle = (i / 14) * Math.PI * 2;
        var radiusX = isMobileViewport ? 32 + Math.random() * 9 : 14 + Math.random() * 5;
        var radiusY = isMobileViewport ? 24 + Math.random() * 8 : 10 + Math.random() * 4;
        left = (50 + Math.cos(angle) * radiusX);
        top = (isMobileViewport ? 28 : 17) + Math.sin(angle) * radiusY;
        size = isMobileViewport ? 4 + Math.random() * 4 : 6 + Math.random() * 5;
      } else {
        // Estrellas en el cielo y alrededor de los ángeles
        left = Math.random() * 100;
        top = Math.random() * (isMobileViewport ? 82 : 60);
        size = isMobileViewport ? 3 + Math.random() * 3 : 4 + Math.random() * 5;
      }

      star.style.left = left + '%';
      star.style.top = top + '%';
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.setProperty('--duration', (3 + Math.random() * 3.5) + 's');
      star.style.setProperty('--driftX', ((Math.random() - 0.5) * 20) + 'px');
      star.style.setProperty('--driftY', ((Math.random() - 0.5) * 20) + 'px');
      star.style.animationDelay = (Math.random() * 4) + 's';

      container.appendChild(star);
    }
  }

  function initSacredBackgroundCarousel() {
    var images = [
      'img/virgen-fondo-1.webp',
      'img/virgen-maria.webp',
      'img/virgen-angeles.webp',
      'img/virgen-lirios.webp',
      'img/jesus.webp',
      'img/jesus-gethsemane.webp',
      'img/jesus-resurrection.webp',
      'img/jesus-good-shepherd.webp',
      'img/jesus-transfiguration.webp',
      'img/angels-bouguereau.webp'
    ];

    var container = document.getElementById('sacredBgContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'sacredBgContainer';
      var overlay = document.createElement('div');
      overlay.className = 'sacred-bg-overlay';
      container.appendChild(overlay);
      document.body.insertBefore(container, document.body.firstChild);
    }

    // Use ONLY 2 layers instead of 10+ simultaneous GPU layers (fixes iOS Safari crash & Android lag)
    var layerA = document.createElement('div');
    layerA.className = 'sacred-bg-layer active';
    layerA.style.backgroundImage = "url('" + images[0] + "')";
    container.insertBefore(layerA, container.firstChild);

    // On mobile, keep 1 static background layer for instant 60fps & zero iOS memory crash
    if (window.innerWidth <= 768) return;

    var layerB = document.createElement('div');
    layerB.className = 'sacred-bg-layer';
    container.insertBefore(layerB, container.firstChild);

    var currentIdx = 0;
    var showingA = true;
    setInterval(function () {
      currentIdx = (currentIdx + 1) % images.length;
      var nextLayer = showingA ? layerB : layerA;
      var prevLayer = showingA ? layerA : layerB;
      nextLayer.style.backgroundImage = "url('" + images[currentIdx] + "')";
      nextLayer.classList.add('active');
      prevLayer.classList.remove('active');
      showingA = !showingA;
    }, 12000);
  }

  function initCandles() {
    var grid = document.getElementById('candlesGrid');
    var form = document.getElementById('candleForm');
    var totalCountEl = document.getElementById('totalCandlesCount');
    if (!grid || !form) return;

    var db = (window.MiraculaDB && window.MiraculaDB.enabled) ? window.MiraculaDB.db : null;
    var candles = [];
    var userPrayedCandles = {};
    var viewedCandleIds = {};

    try {
      candles = JSON.parse(localStorage.getItem('miracula_candles') || '[]') || [];
      userPrayedCandles = JSON.parse(localStorage.getItem('miracula_prayed_candles') || '{}') || {};
      viewedCandleIds = JSON.parse(localStorage.getItem('miracula_viewed_candles') || '{}') || {};
    } catch (storageError) {
      console.warn('No se pudo leer el almacenamiento local de las ofrendas:', storageError);
    }

    var initialCandles = (typeof INITIAL_CANDLES !== 'undefined' && Array.isArray(INITIAL_CANDLES))
      ? INITIAL_CANDLES.slice()
      : [];

    function persistLocal() {
      try {
        localStorage.setItem('miracula_candles', JSON.stringify(candles));
        localStorage.setItem('miracula_prayed_candles', JSON.stringify(userPrayedCandles));
        localStorage.setItem('miracula_viewed_candles', JSON.stringify(viewedCandleIds));
      } catch (storageError) {
        console.warn('No se pudieron guardar las ofrendas localmente:', storageError);
        showToast('No se pudo guardar en este dispositivo. Revisa el espacio disponible.', 'error');
      }
    }

    function renderCandles() {
      grid.innerHTML = '';
      if (totalCountEl) {
        totalCountEl.textContent = (1482 + candles.length).toLocaleString();
      }

      candles.forEach(function (c) {
        var isPrayed = !!userPrayedCandles[c.id];
        var card = document.createElement('div');
        card.className = 'candle-card';

        card.innerHTML =
          (c.type === 'rosary'
            ? '<div class="rosary-hand-wrapper" title="Ofrenda de Rosario">' +
                '<div class="rosary-hand-icon"><i class="fas fa-hands-praying"></i><div class="rosary-glow-aura"></div></div>' +
                '<div class="rosary-beads-chain"><span class="rosary-bead-dot"></span><span class="rosary-bead-dot"></span><span class="rosary-bead-dot"></span><i class="fas fa-cross rosary-cross-mini"></i></div>' +
              '</div>'
            : '<div class="candle-flame-wrapper" title="Vela Encendida">' +
                '<div class="candle-flame"></div><div class="candle-body-stick"></div>' +
              '</div>') +
          '<div class="candle-card__content">' +
            '<div class="candle-card__header">' +
              '<span class="candle-card__author">' + escapeHtml(c.author || 'Anónimo') + '</span>' +
              '<span class="candle-card__date">' + escapeHtml(c.date || 'Hoy') + '</span>' +
            '</div>' +
            '<div class="candle-view-status" aria-live="polite">' +
              ((Number(c.views) || 0) > 0 ? '<i class="fas fa-eye"></i> Visto · ' + (Number(c.views) || 0) : '<i class="far fa-eye"></i> Aún sin vistas') +
            '</div>' +
            '<p class="candle-card__prayer">' + escapeHtml(c.prayer || '') + '</p>' +
            '<button type="button" class="candle-amen-btn' + (isPrayed ? ' prayed' : '') + '">' +
              '<i class="' + (isPrayed ? 'fas' : 'far') + ' fa-heart"></i> ' +
              '<span>' + (isPrayed ? '¡Orando contigo!' : 'Me uno en oración') + ' (' + (Number(c.prayers) || 1) + ')</span>' +
            '</button>' +
          '</div>';

        card.querySelector('.candle-amen-btn').addEventListener('click', function () {
          if (userPrayedCandles[c.id]) return;
          userPrayedCandles[c.id] = true;
          c.prayers = (Number(c.prayers) || 0) + 1;
          persistLocal();

          if (db && typeof c.id === 'string') {
            db.collection('candles').doc(c.id).update({
              prayers: firebase.firestore.FieldValue.increment(1)
            }).catch(function (err) {
              console.warn('No se pudo actualizar el contador de oración:', err);
            });
          }
          showToast('¡Te has unido en oración por ' + (c.author || 'esta intención') + '! 🙏', 'heart');
          renderCandles();
        });

        grid.appendChild(card);

        // Marcar automáticamente como visto cuando al menos el 55% de la tarjeta
        // entra en pantalla. Solo cuenta una vez por navegador/dispositivo.
        if (c.id && !viewedCandleIds[c.id]) {
          var viewObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting || entry.intersectionRatio < 0.55) return;
              observer.unobserve(entry.target);
              if (viewedCandleIds[c.id]) return;

              viewedCandleIds[c.id] = true;
              c.views = (Number(c.views) || 0) + 1;
              persistLocal();

              var status = entry.target.querySelector('.candle-view-status');
              if (status) status.innerHTML = '<i class="fas fa-eye"></i> Visto · ' + c.views;

              if (db && typeof c.id === 'string' && c.id.indexOf('local-') !== 0) {
                db.collection('candles').doc(c.id).update({
                  views: firebase.firestore.FieldValue.increment(1),
                  lastViewedAt: firebase.firestore.FieldValue.serverTimestamp()
                }).catch(function (err) {
                  console.warn('No se pudo sincronizar la visualización:', err);
                });
              }
            });
          }, { threshold: [0.55] });
          viewObserver.observe(card);
        }
      });
    }

    // Selector de tipo de ofrenda (Vela o Rosario).
    var offeringChoices = document.querySelectorAll('.offering-choice');
    var candleBtnText = document.getElementById('candleBtnText');
    var candleSubmitBtn = document.getElementById('candleSubmitBtn');

    offeringChoices.forEach(function (choice) {
      choice.addEventListener('click', function () {
        offeringChoices.forEach(function (item) { item.classList.remove('active'); });
        choice.classList.add('active');

        var type = choice.getAttribute('data-type');
        var radio = choice.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;

        if (candleBtnText) {
          candleBtnText.textContent = type === 'rosary' ? 'Entregar Rosario' : 'Encender Vela';
        }
        if (candleSubmitBtn) {
          var icon = candleSubmitBtn.querySelector('i');
          if (icon) icon.className = type === 'rosary'
            ? 'fas fa-hands-praying'
            : 'fas fa-fire-flame-curved';
        }
      });
    });

    // Validación en tiempo real del contenido.
    form.querySelectorAll('input, textarea').forEach(function (input) {
      input.addEventListener('input', function () {
        var invalid = containsBlockedContent(input.value);
        input.style.borderColor = invalid ? '#ff4444' : '';
        input.style.boxShadow = invalid ? '0 0 10px rgba(255,68,68,0.3)' : '';
      });
    });

    // Guardar intención: primero Firestore si está disponible; si falla, guardar localmente.
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var authorInput = document.getElementById('candleAuthor');
      var prayerInput = document.getElementById('candlePrayer');
      if (!authorInput || !prayerInput) {
        console.error('Faltan los campos candleAuthor o candlePrayer en el formulario.');
        showToast('No se pudo procesar la ofrenda. Recarga la página.', 'error');
        return;
      }

      var author = authorInput.value.trim() || 'Anónimo';
      var prayer = prayerInput.value.trim();

      if (!prayer) {
        prayerInput.focus();
        showToast('Escribe tu intención antes de guardar.', 'warning');
        return;
      }

      if (containsBlockedContent(author) || containsBlockedContent(prayer)) {
        showSacredWarning();
        return;
      }

      var selectedTypeEl = form.querySelector('input[name="offeringType"]:checked');
      var offeringType = selectedTypeEl ? selectedTypeEl.value : 'candle';
      var newCandle = {
        id: 'local-' + Date.now(),
        type: offeringType,
        author: author,
        prayer: prayer,
        date: 'Hoy',
        prayers: 1
      };

      var submitButton = document.getElementById('candleSubmitBtn');
      if (submitButton) submitButton.disabled = true;

      function finishSuccess(message) {
        authorInput.value = '';
        prayerInput.value = '';
        if (submitButton) submitButton.disabled = false;
        showToast(message, 'success');
      }

      function finishError(err) {
        console.warn('Error guardando la ofrenda en Firestore; se guardará localmente:', err);
        candles.unshift(newCandle);
        persistLocal();
        renderCandles();
        finishSuccess(offeringType === 'rosary'
          ? '📿 Tu rosario quedó guardado en este dispositivo.'
          : '🕯️ Tu vela quedó guardada en este dispositivo.');
      }

      if (db) {
        var payload = {
          type: newCandle.type,
          author: newCandle.author,
          prayer: newCandle.prayer,
          date: 'Hoy',
          prayers: 1,
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        };

        db.collection('candles').add(payload).then(function (docRef) {
          newCandle.id = docRef.id;
          candles.unshift(newCandle);
          renderCandles();
          finishSuccess(offeringType === 'rosary'
            ? '📿 ¡Tu rosario ha sido colocado en oración!'
            : '🕯️ ¡Tu vela ha sido encendida en el altar!');
        }).catch(finishError);
      } else {
        candles.unshift(newCandle);
        persistLocal();
        renderCandles();
        finishSuccess(offeringType === 'rosary'
          ? '📿 ¡Tu rosario ha sido guardado!'
          : '🕯️ ¡Tu vela ha sido encendida en el altar!');
      }
    });

    renderCandles();

    // Sincronización en tiempo real con Firestore.
    if (db) {
      db.collection('candles').orderBy('createdAt', 'desc').limit(30).onSnapshot(function (snapshot) {
        var remoteCandles = [];
        snapshot.forEach(function (doc) {
          var d = doc.data() || {};
          remoteCandles.push({
            id: doc.id,
            type: d.type || 'candle',
            author: d.author || 'Anónimo',
            prayer: d.prayer || '',
            date: d.date || 'Hoy',
            prayers: d.prayers || 1,
            views: d.views || 0
          });
        });
        candles = remoteCandles.concat(initialCandles);
        renderCandles();
      }, function (err) {
        console.warn('Error sincronizando las ofrendas:', err);
      });
    } else if (!candles.length) {
      candles = initialCandles.slice();
      renderCandles();
    }
  }

  // ---- SAINT PERSONALITY QUIZ ----
  function initSaintQuiz() {
    var openBtn = document.getElementById('openSaintQuizBtn');
    var overlay = document.getElementById('saintQuizModalOverlay');
    var closeBtn = document.getElementById('saintQuizModalClose');
    var contentEl = document.getElementById('saintQuizContent');
    var stepEl = document.getElementById('quizStepText');
    if (!openBtn || !overlay || !contentEl) return;

    var currentStep = 0;
    var userPicks = [];

    function showQuestion(index) {
      if (typeof SAINT_QUIZ_DATA === 'undefined') return;
      if (index >= SAINT_QUIZ_DATA.length) {
        showResult();
        return;
      }
      currentStep = index;
      if (stepEl) stepEl.textContent = 'Pregunta ' + (index + 1) + ' de ' + SAINT_QUIZ_DATA.length;
      var q = SAINT_QUIZ_DATA[index];
      var html = '<h3 class="quiz-question-title">' + escapeHtml(q.question) + '</h3>';
      html += '<div class="quiz-options-list">';
      q.options.forEach(function (opt) {
        html += '<button class="quiz-option-btn" data-saint="' + escapeHtml(opt.saint) + '">';
        html += '<i class="fas fa-chevron-right" style="color:var(--gold);margin-right:12px;"></i>' + escapeHtml(opt.text);
        html += '</button>';
      });
      html += '</div>';
      contentEl.innerHTML = html;

      contentEl.querySelectorAll('.quiz-option-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var saintName = this.getAttribute('data-saint');
          userPicks.push(saintName);
          showQuestion(currentStep + 1);
        });
      });
    }

    function showResult() {
      if (stepEl) stepEl.textContent = '¡Resultado!';
      var matchName = userPicks[0] || 'San Carlo Acutis';
      var saintObj = SAINTS_DATA.find(function (s) { return s.name.indexOf(matchName) !== -1 || matchName.indexOf(s.name) !== -1; }) || SAINTS_DATA[0];

      var html =
        '<div class="quiz-result-card">' +
          '<img loading="lazy" decoding="async" src="' + saintObj.image + '" alt="' + escapeHtml(saintObj.name) + '" class="quiz-result-img">' +
          '<h3 class="quiz-result-name">' + escapeHtml(saintObj.name) + '</h3>' +
          '<p class="quiz-result-desc">¡Tu personalidad resuena con ' + escapeHtml(saintObj.name) + '! ' + escapeHtml(saintObj.desc) + '</p>' +
          '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">' +
            '<button class="btn btn--primary" id="quizSeeProfileBtn"><i class="fas fa-eye"></i> Ver Ficha Completa</button>' +
            '<button class="btn btn--outline" id="quizRestartBtn"><i class="fas fa-rotate-right"></i> Repetir Test</button>' +
          '</div>' +
        '</div>';
      contentEl.innerHTML = html;

      document.getElementById('quizSeeProfileBtn').addEventListener('click', function () {
        overlay.classList.remove('active');
        openSaintModal(saintObj);
      });
      document.getElementById('quizRestartBtn').addEventListener('click', function () {
        userPicks = [];
        showQuestion(0);
      });
    }

    openBtn.addEventListener('click', function () {
      userPicks = [];
      showQuestion(0);
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // ---- 1 MINUTE PEACE MODAL ----
  function initPeaceModal() {
    var openBtn = document.getElementById('openPeaceBtn');
    var overlay = document.getElementById('peaceModalOverlay');
    var closeBtn = document.getElementById('peaceModalClose');
    var doneBtn = document.getElementById('peaceCloseBtn');
    var breathText = document.getElementById('breathText');
    if (!openBtn || !overlay) return;

    var breathTimer = null;
    function startBreathing() {
      var state = 0;
      if (breathText) breathText.textContent = 'Inhala paz...';
      clearInterval(breathTimer);
      breathTimer = setInterval(function () {
        state = (state + 1) % 2;
        if (breathText) {
          breathText.textContent = state === 0 ? 'Inhala paz...' : 'Exhala preocupación...';
        }
      }, 4000);
    }

    function stopBreathing() {
      clearInterval(breathTimer);
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', function () {
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      startBreathing();
    });

    if (closeBtn) closeBtn.addEventListener('click', stopBreathing);
    if (doneBtn) doneBtn.addEventListener('click', stopBreathing);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) stopBreathing();
    });
  }

  // ---- AMBIENT CELESTIAL AUDIO (Web Audio API) ----
  function initAmbientAudio() {
    var btn = document.getElementById('ambientToggleBtn');
    var icon = document.getElementById('ambientIcon');
    var label = document.getElementById('ambientLabel');
    if (!btn) return;

    var mp3Player = new Audio();
    mp3Player.loop = true;
    mp3Player.volume = 0.7;
    var isPlaying = false;
    var currentMode = 'gregorian';

    var TRACKS = {
      gregorian: { name: 'Ave María (Gregoriano)', src: 'audio/ave_maria_gregoriano.mp3?v=86' },
      choir:     { name: 'Ave María (Coro)',       src: 'audio/ave_maria_coro.mp3?v=86' },
      virgen_es: { name: 'Madre Eres Ternura',     src: 'audio/canto_virgen_es.mp3?v=86' },
      virgen_it: { name: 'La Voce di Maria',       src: 'audio/canto_virgen_it.mp3?v=86' },
      santo:     { name: 'Santo por Siempre (Coro)', src: 'audio/santo_por_siempre.mp3?v=86' }
    };

    var oldMenu = document.getElementById('ambientModeMenu');
    if (oldMenu) oldMenu.remove();

    var menu = document.createElement('div');
    menu.id = 'ambientModeMenu';
    menu.className = 'ambient-mode-menu';
    menu.innerHTML =
      '<button type="button" class="ambient-mode-opt active" data-mode="gregorian">⛪ Ave María (Gregoriano)</button>' +
      '<button type="button" class="ambient-mode-opt" data-mode="choir">🎶 Ave María (Coro)</button>' +
      '<button type="button" class="ambient-mode-opt" data-mode="virgen_es">🌹 Madre Eres Ternura</button>' +
      '<button type="button" class="ambient-mode-opt" data-mode="virgen_it">💙 La Voce di Maria</button>' +
      '<button type="button" class="ambient-mode-opt" data-mode="santo">✨ Santo por Siempre (Coro)</button>' +
      '<button type="button" class="ambient-mode-opt" data-mode="stop" style="color:#ff9999;border-top:1px solid rgba(255,255,255,0.1);margin-top:4px;padding-top:8px;">⏸ Pausar Música</button>';
    document.body.appendChild(menu);

    menu.querySelectorAll('.ambient-mode-opt').forEach(function (opt) {
      opt.addEventListener('click', function (e) {
        e.stopPropagation();
        var mode = opt.getAttribute('data-mode');
        if (mode === 'stop') {
          stopAudio();
          menu.classList.remove('open');
          return;
        }
        menu.querySelectorAll('.ambient-mode-opt').forEach(function (o) { o.classList.remove('active'); });
        opt.classList.add('active');
        currentMode = mode;
        startAudio();
        menu.classList.remove('open');
      });
    });

    function stopAudio() {
      isPlaying = false;
      mp3Player.pause();
      btn.classList.remove('playing');
      if (icon) icon.className = 'fas fa-music';
      if (label) label.textContent = 'Música de Paz';
    }

    function startAudio() {
      var track = TRACKS[currentMode] || TRACKS.gregorian;
      if (mp3Player) {
        mp3Player.pause();
        mp3Player.currentTime = 0;
      }
      mp3Player = new Audio(track.src);
      mp3Player.loop = true;
      mp3Player.volume = 0.7;
      isPlaying = true;
      btn.classList.add('playing');
      if (icon) icon.className = 'fas fa-pause';
      if (label) label.textContent = track.name;
      var playPromise = mp3Player.play();
      if (playPromise !== undefined) {
        playPromise.catch(function (err) {
          console.warn('Error reproduciendo audio:', err);
          if (typeof showToast === 'function') showToast('Toca de nuevo para activar el audio', 'info');
        });
      }
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      menu.classList.toggle('open');
      if (!isPlaying) startAudio();
    });

    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && !btn.contains(e.target)) {
        menu.classList.remove('open');
      }
    });
  }

  // ---- EL CAMINO DE JESUCRISTO ----
  function initJesusJourney() {
    var tabsContainer = document.getElementById('journeyTabs');
    var backdrop = document.getElementById('journeyBackdrop');
    var stepBadge = document.getElementById('journeyStepBadge');
    var titleEl = document.getElementById('journeyTitle');
    var subtitleEl = document.getElementById('journeySubtitle');
    var verseEl = document.getElementById('journeyVerse');
    var descEl = document.getElementById('journeyDesc');
    var legacyEl = document.getElementById('journeyLegacy');
    var dotsContainer = document.getElementById('journeyDots');
    var prevBtn = document.getElementById('journeyPrevBtn');
    var nextBtn = document.getElementById('journeyNextBtn');

    if (!tabsContainer || typeof JESUS_JOURNEY_DATA === 'undefined') return;

    var currentIndex = 0;
    var isHovered = false;

    // Render tabs
    tabsContainer.innerHTML = '';
    JESUS_JOURNEY_DATA.forEach(function (stage, i) {
      var tab = document.createElement('button');
      tab.className = 'journey-tab-btn' + (i === 0 ? ' active' : '');
      tab.innerHTML = '<i class="fas ' + stage.icon + '"></i> ' + stage.tabLabel;
      tab.addEventListener('click', function () {
        goToStage(i);
      });
      tabsContainer.appendChild(tab);
    });

    // Render dots
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      JESUS_JOURNEY_DATA.forEach(function (_, i) {
        var dot = document.createElement('div');
        dot.className = 'journey-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', function () { goToStage(i); });
        dotsContainer.appendChild(dot);
      });
    }

    function goToStage(idx) {
      currentIndex = (idx + JESUS_JOURNEY_DATA.length) % JESUS_JOURNEY_DATA.length;
      var stage = JESUS_JOURNEY_DATA[currentIndex];

      // Update tabs
      document.querySelectorAll('.journey-tab-btn').forEach(function (b, i) {
        b.classList.toggle('active', i === currentIndex);
      });
      // Update dots
      if (dotsContainer) {
        document.querySelectorAll('.journey-dot').forEach(function (d, i) {
          d.classList.toggle('active', i === currentIndex);
        });
      }

      // Smooth backdrop transition
      var artImg = document.getElementById('journeyArtImg');
      if (artImg) {
        artImg.style.opacity = '0';
        artImg.style.transform = 'scale(0.97)';
        setTimeout(function () {
          artImg.src = stage.image;
          artImg.style.opacity = '1';
          artImg.style.transform = 'scale(1)';
        }, 220);
      }

      if (stepBadge) stepBadge.textContent = stage.step;
      if (titleEl) titleEl.textContent = stage.title;
      if (subtitleEl) subtitleEl.textContent = stage.subtitle;
      if (verseEl) verseEl.textContent = stage.verse;
      if (descEl) descEl.textContent = stage.description;
      if (legacyEl) legacyEl.textContent = stage.legacy;
    }

    goToStage(0);

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToStage(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToStage(currentIndex + 1);
      });
    }

    var viewerEl = document.getElementById('journeyViewer');
    if (viewerEl) {
      viewerEl.addEventListener('mouseenter', function () { isHovered = true; });
      viewerEl.addEventListener('mouseleave', function () { isHovered = false; });
    }

    // Auto rotate every 8 seconds
    setInterval(function () {
      if (!isHovered) {
        goToStage(currentIndex + 1);
      }
    }, 8000);
  }


  // ============================================================
  // SANTO ROSARIO INTERACTIVO GUIADO
  // ============================================================
  
  // ---- SISTEMA DE VOZ MULTILINGÜE INTELIGENTE (STUDIO HD + SÍNTESIS GLOBAL) ----
  var activeVoiceAudio = null;
  var activeSpeechButton = null;
  var speechRequestId = 0;

  function getCurrentLanguage() {
    // 1. Google Translate dropdown combo
    var combo = document.querySelector('.goog-te-combo');
    if (combo && combo.value) {
      return combo.value.toLowerCase().split('-')[0];
    }
    // 2. Cookie googtrans (/es/en, /auto/it, etc.)
    var m = document.cookie.match(new RegExp('googtrans=/[^/]+/([a-zA-Z-]+)'));
    if (m && m[1]) {
      return m[1].toLowerCase().split('-')[0];
    }
    // 3. Navbar currentLangLabel
    var lbl = document.getElementById('currentLangLabel');
    if (lbl && lbl.textContent.trim()) {
      var l = lbl.textContent.trim().toLowerCase();
      if (l && l !== 'es') return l;
    }
    // 4. HTML lang attribute
    if (document.documentElement.lang && document.documentElement.lang !== 'es') {
      return document.documentElement.lang.toLowerCase().split('-')[0];
    }
    return 'es';
  }

  function stopVoiceAudio() {
    // Invalidar también cualquier carga pendiente de voces del sistema.
    speechRequestId++;

    if (activeVoiceAudio) {
      activeVoiceAudio.pause();
      try { activeVoiceAudio.currentTime = 0; } catch (e) {}
      activeVoiceAudio = null;
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      // Algunos navegadores móviles mantienen la cola brevemente tras cancel().
      window.speechSynthesis.cancel();
    }

    var buttons = document.querySelectorAll('.rosary-voice-pill, .btn-share-counsel, #counselVoiceBtn, #rosaryVoiceBtn');
    buttons.forEach(function (button) {
      button.classList.remove('speaking');
      button.disabled = false;
      if (button.id === 'rosaryVoiceBtn' || button.id === 'counselVoiceBtn') {
        button.innerHTML = '<i class="fas fa-volume-high"></i> <span>Escuchar Voz</span>';
      }
    });

    if (activeSpeechButton && !Array.prototype.includes.call(buttons, activeSpeechButton)) {
      activeSpeechButton.classList.remove('speaking');
      activeSpeechButton.disabled = false;
      activeSpeechButton.innerHTML = '<i class="fas fa-volume-high"></i> <span>Escuchar Voz</span>';
    }
    activeSpeechButton = null;
  }

  function playVoiceAudio(src, btnElement, onEnd) {
    if (activeVoiceAudio && !activeVoiceAudio.paused) {
      var isSameSrc = activeVoiceAudio.src.indexOf(src) !== -1;
      stopVoiceAudio();
      if (isSameSrc) return;
    }

    stopVoiceAudio();

    var audio = new Audio(src);
    activeVoiceAudio = audio;

    if (btnElement) {
      btnElement.classList.add('speaking');
      btnElement.innerHTML = '<i class="fas fa-stop"></i> <span>Detener Voz</span>';
    }

    audio.onended = function () {
      if (btnElement) {
        btnElement.classList.remove('speaking');
        btnElement.innerHTML = '<i class="fas fa-volume-high"></i> <span>Escuchar Voz</span>';
      }
      activeVoiceAudio = null;
      if (onEnd) onEnd();
    };

    audio.onerror = function (e) {
      console.warn('Error loading voice audio:', src, e);
      stopVoiceAudio();
    };

    audio.play().catch(function(err) {
      console.warn('Autoplay prevented:', err);
      stopVoiceAudio();
    });
  }

  function speakDynamicText(text, langCode, btnElement, onEnd) {
    if (!('speechSynthesis' in window)) {
      showToast('Este navegador no dispone de lectura de voz.', 'warning');
      return;
    }

    // Si este mismo botón está hablando, el segundo clic siempre detiene.
    if (btnElement && btnElement.classList.contains('speaking')) {
      stopVoiceAudio();
      return;
    }

    stopVoiceAudio();
    var thisRequest = speechRequestId;
    var language = String(langCode || 'es').toLowerCase().split('-')[0];
    var langMap = {
      en: 'en-US', es: 'es-ES', it: 'it-IT', pt: 'pt-PT', fr: 'fr-FR',
      de: 'de-DE', pl: 'pl-PL', la: 'it-IT', ru: 'ru-RU', tl: 'fil-PH',
      ar: 'ar-SA', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR', vi: 'vi-VN',
      hr: 'hr-HR', nl: 'nl-NL', el: 'el-GR', he: 'he-IL', uk: 'uk-UA'
    };
    var targetLang = langMap[language] || language;
    var cleanText = String(text || '').replace(/\s+/g, ' ').replace(/\s([,.;:!?])/g, '$1').trim();
    if (!cleanText) return;

    var utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = targetLang;
    utterance.rate = language === 'es' ? 0.90 : 0.92;
    utterance.pitch = 0.96;
    utterance.volume = 1;

    function chooseVoice() {
      var voices = window.speechSynthesis.getVoices() || [];
      var candidates = voices.filter(function (voice) {
        return voice.lang && voice.lang.toLowerCase().indexOf(language) === 0;
      });
      return candidates.find(function (voice) {
        return /natural|neural|premium|enhanced|google|microsoft/i.test(voice.name);
      }) || candidates[0] || null;
    }

    function resetButton() {
      if (btnElement) {
        btnElement.classList.remove('speaking');
        btnElement.disabled = false;
        btnElement.innerHTML = '<i class="fas fa-volume-high"></i> <span>Escuchar Voz</span>';
      }
      if (activeSpeechButton === btnElement) activeSpeechButton = null;
    }

    function startSpeaking() {
      if (thisRequest !== speechRequestId) return; // se pulsó detener mientras cargaba la voz
      var voice = chooseVoice();
      if (voice) utterance.voice = voice;

      if (btnElement) {
        activeSpeechButton = btnElement;
        btnElement.classList.add('speaking');
        btnElement.disabled = false; // debe seguir habilitado para poder detener
        btnElement.innerHTML = '<i class="fas fa-stop"></i> <span>Detener Voz</span>';
      }

      utterance.onend = function () {
        if (thisRequest !== speechRequestId) return;
        resetButton();
        if (onEnd) onEnd();
      };
      utterance.onerror = function (event) {
        if (thisRequest !== speechRequestId || (event && event.error === 'canceled')) return;
        console.warn('[Miracula Voice] Error de síntesis:', event && event.error);
        resetButton();
      };

      window.speechSynthesis.speak(utterance);
    }

    if (btnElement) {
      activeSpeechButton = btnElement;
      btnElement.classList.add('speaking');
      btnElement.innerHTML = '<i class="fas fa-stop"></i> <span>Detener Voz</span>';
    }

    if (window.speechSynthesis.getVoices().length) {
      startSpeaking();
    } else {
      var handled = false;
      var onVoices = function () {
        if (handled) return;
        handled = true;
        window.speechSynthesis.removeEventListener('voiceschanged', onVoices);
        startSpeaking();
      };
      window.speechSynthesis.addEventListener('voiceschanged', onVoices);
      window.setTimeout(function () {
        if (handled) return;
        handled = true;
        window.speechSynthesis.removeEventListener('voiceschanged', onVoices);
        startSpeaking();
      }, 800);
    }
  }

  function initRosary() {
    var todayBtn = document.getElementById('rosaryTodayBtn');
    var todayDaySpan = document.getElementById('rosaryTodayDay');
    var tabBtns = document.querySelectorAll('.rosary-tab-btn');
    var badgeEl = document.getElementById('rosaryActiveCategory');
    var counterEl = document.getElementById('rosaryBeadCounter');
    var titleEl = document.getElementById('rosaryMysteryTitle');
    var fruitEl = document.getElementById('rosaryMysteryFruit');
    var quoteEl = document.getElementById('rosaryMysteryQuote');
    var beadsChain = document.getElementById('rosaryBeadsChain');
    var prayerName = document.getElementById('rosaryPrayerName');
    var prayerText = document.getElementById('rosaryPrayerText');
    var prevBtn = document.getElementById('rosaryPrevBeadBtn');
    var nextBtn = document.getElementById('rosaryNextBeadBtn');
    var resetBtn = document.getElementById('rosaryResetBtn');

    if (!titleEl || typeof ROSARY_MYSTERIES === 'undefined') return;

    var daysMap = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    var todayIndex = new Date().getDay();
    var currentDayName = daysMap[todayIndex];
    if (todayDaySpan) todayDaySpan.textContent = currentDayName;

    function getMysteryKeyForDay(dayIdx) {
      switch (dayIdx) {
        case 1: case 6: return 'gozosos';
        case 2: case 5: return 'dolorosos';
        case 4: return 'luminosos';
        case 0: case 3: return 'gloriosos';
        default: return 'gloriosos';
      }
    }

    var activeKey = getMysteryKeyForDay(todayIndex);
    var currentMysteryIdx = 0;
    var currentBeadIdx = 0;

    var PRAYERS = {
      padreNuestro: {
        name: "Padre Nuestro",
        text: "Padre nuestro que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu Reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén."
      },
      aveMaria: {
        name: "Ave María",
        text: "Dios te salve María, llena eres de gracia, el Señor es contigo; bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén."
      },
      gloria: {
        name: "Gloria al Padre",
        text: "Gloria al Padre y al Hijo y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén."
      }
    };

    function renderRosaryView() {
      stopVoiceAudio();
      var rBtn = document.getElementById("rosaryVoiceBtn");
      if (rBtn) { rBtn.classList.remove("speaking"); rBtn.innerHTML = '<i class="fas fa-volume-high"></i> <span>Escuchar Voz</span>'; }
      var data = ROSARY_MYSTERIES[activeKey];
      if (!data) return;
      var mystery = data.mysteries[currentMysteryIdx];

      if (badgeEl) badgeEl.textContent = data.name + ' (' + data.days + ')';
      if (titleEl) titleEl.textContent = (currentMysteryIdx + 1) + '° Misterio: ' + mystery.title;
      if (fruitEl) fruitEl.innerHTML = '<i class="fas fa-seedling"></i> Fruto espiritual: ' + mystery.fruit;
      if (quoteEl) quoteEl.textContent = mystery.quote;

      if (currentBeadIdx === 0) {
        if (counterEl) counterEl.textContent = 'Misterio ' + (currentMysteryIdx + 1) + ' de 5 • Padre Nuestro';
        if (prayerName) prayerName.textContent = PRAYERS.padreNuestro.name;
        if (prayerText) prayerText.textContent = PRAYERS.padreNuestro.text;
      } else {
        if (counterEl) counterEl.textContent = 'Misterio ' + (currentMysteryIdx + 1) + ' de 5 • Ave María (' + currentBeadIdx + ' de 10)';
        if (prayerName) prayerName.textContent = PRAYERS.aveMaria.name + ' (Cuenta ' + currentBeadIdx + ' de 10)';
        if (prayerText) prayerText.textContent = PRAYERS.aveMaria.text;
      }

      if (beadsChain) {
        beadsChain.innerHTML = '';
        var pnNode = document.createElement('div');
        pnNode.className = 'rosary-bead bead-pn' + (currentBeadIdx === 0 ? ' active' : (currentBeadIdx > 0 ? ' completed' : ''));
        pnNode.title = 'Padre Nuestro';
        pnNode.innerHTML = '<span>P</span>';
        pnNode.addEventListener('click', function () { currentBeadIdx = 0; renderRosaryView(); });
        beadsChain.appendChild(pnNode);

        for (var i = 1; i <= 10; i++) {
          (function(num) {
            var aveNode = document.createElement('div');
            aveNode.className = 'rosary-bead' + (currentBeadIdx === num ? ' active' : (currentBeadIdx > num ? ' completed' : ''));
            aveNode.title = 'Ave María ' + num;
            aveNode.innerHTML = '<span>' + num + '</span>';
            aveNode.addEventListener('click', function () { currentBeadIdx = num; renderRosaryView(); });
            beadsChain.appendChild(aveNode);
          })(i);
        }
      }
    }

    if (tabBtns) {
      tabBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          tabBtns.forEach(function(b) { b.classList.remove('active'); });
          this.classList.add('active');
          var m = this.getAttribute('data-mystery');
          activeKey = (m === 'today') ? getMysteryKeyForDay(todayIndex) : m;
          currentMysteryIdx = 0;
          currentBeadIdx = 0;
          renderRosaryView();
        });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (currentBeadIdx < 10) {
          currentBeadIdx++;
        } else {
          if (currentMysteryIdx < 4) {
            currentMysteryIdx++;
            currentBeadIdx = 0;
          } else {
            alert('¡Has completado el Santo Rosario de hoy! Que la Virgen María y el Señor derramen su paz y bendición sobre ti.');
            currentMysteryIdx = 0;
            currentBeadIdx = 0;
          }
        }
        renderRosaryView();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (currentBeadIdx > 0) {
          currentBeadIdx--;
        } else if (currentMysteryIdx > 0) {
          currentMysteryIdx--;
          currentBeadIdx = 10;
        }
        renderRosaryView();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        currentMysteryIdx = 0;
        currentBeadIdx = 0;
        renderRosaryView();
      });
    }

    var rosaryVoiceBtn = document.getElementById('rosaryVoiceBtn');
    if (rosaryVoiceBtn) {
      rosaryVoiceBtn.addEventListener('click', function () {
        var lang = getCurrentLanguage();
        var supportedMp3Langs = ['es', 'en', 'it', 'pt', 'fr', 'la'];
        if (supportedMp3Langs.indexOf(lang) !== -1) {
          var suffix = (lang === 'es') ? '' : ('_' + lang);
          var baseName = (currentBeadIdx === 0) ? 'padre_nuestro' : 'ave_maria';
          var audioSrc = 'audio/' + baseName + suffix + '.mp3';
          playVoiceAudio(audioSrc, rosaryVoiceBtn);
        } else {
          // Lectura dinámica en cualquier otro idioma traducido
          var pName = document.getElementById('rosaryPrayerName') ? document.getElementById('rosaryPrayerName').innerText : '';
          var pText = document.getElementById('rosaryPrayerText') ? document.getElementById('rosaryPrayerText').innerText : '';
          speakDynamicText(pName + '. ' + pText, lang, rosaryVoiceBtn);
        }
      });
    }

    renderRosaryView();
  }

  // ============================================================
  // CARTA DEL CIELO / CONSEJO DEL SANTO
  // ============================================================
  function initHeavenCounsel() {
    var spinBtn = document.getElementById('counselSpinBtn');
    var card = document.getElementById('counselCard');
    var avatar = document.getElementById('counselAvatar');
    var badge = document.getElementById('counselBadge');
    var saint = document.getElementById('counselSaint');
    var topic = document.getElementById('counselTopic');
    var text = document.getElementById('counselText');
    var verse = document.getElementById('counselVerse');
    var waBtn = document.getElementById('counselWhatsAppBtn');
    var copyBtn = document.getElementById('counselCopyBtn');

    if (!spinBtn || typeof HEAVEN_LETTERS_DATA === 'undefined' || HEAVEN_LETTERS_DATA.length === 0) return;

    var currentIndex = 0;

    function displayCounsel(idx) {
      var item = HEAVEN_LETTERS_DATA[idx];
      if (!item) return;
      if (avatar) avatar.src = item.avatar;
      if (badge) badge.textContent = item.badge;
      if (saint) saint.textContent = item.saint;
      if (topic) topic.textContent = item.topic;
      if (text) text.textContent = item.counsel;
      if (verse) verse.innerHTML = '<i class="fas fa-bible"></i> ' + item.verse;

      if (waBtn) {
        waBtn.onclick = function() {
          var shareText = '✨ *Consejo de ' + item.saint + '* (' + item.badge + ')\n\n' + item.counsel + '\n\n📖 ' + item.verse + '\n\nDescubre más en: ' + window.location.origin;
          window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(shareText), '_blank');
        };
      }

      if (copyBtn) {
        copyBtn.onclick = function() {
          var copyText = item.saint + ' (' + item.badge + '): ' + item.counsel + ' [' + item.verse + ']';
          navigator.clipboard.writeText(copyText).then(function() {
            var orig = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i> ¡Copiado!';
            setTimeout(function() { copyBtn.innerHTML = orig; }, 2000);
          });
        };
      }

      var counselVoiceBtn = document.getElementById('counselVoiceBtn');
      if (counselVoiceBtn) {
        counselVoiceBtn.onclick = function() {
          // Leer siempre el contenido que realmente está visible en la tarjeta.
          // No usar MP3 por índice: esos audios pueden no corresponder al consejo actual.
          var lang = getCurrentLanguage();
          var sName = document.getElementById('counselSaint');
          var cText = document.getElementById('counselText');
          var cVerse = document.getElementById('counselVerse');

          var visibleText = [
            sName ? sName.innerText.trim() : '',
            cText ? cText.innerText.trim() : '',
            cVerse ? cVerse.innerText.trim() : ''
          ].filter(Boolean).join('. ');

          if (!visibleText) {
            showToast('No hay texto disponible para leer.', 'warning');
            return;
          }

          speakDynamicText(visibleText, lang || 'es', counselVoiceBtn);
        };
      }
    }

    spinBtn.addEventListener('click', function() {
      stopVoiceAudio();
      card.style.opacity = '0';
      card.style.transform = 'translateY(10px) scale(0.98)';
      setTimeout(function() {
        currentIndex = (currentIndex + 1) % HEAVEN_LETTERS_DATA.length;
        displayCounsel(currentIndex);
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
      }, 250);
    });

    displayCounsel(0);
  }

  // ============================================================
  // MISA DE HOY — Floating Button + Smart Modal
  // ============================================================

  // ============================================================
  // REAL-TIME VISITOR COUNTER (Firebase Firestore)
  // ============================================================

  // ============================================================
  // EFEMÉRIDE MARIANA AUTOMÁTICA POR FECHA
  // ============================================================
  function initMarianToday() {
    var dateEl = document.getElementById('marianTodayDate');
    var titleEl = document.getElementById('marianTodayTitle');
    var placeEl = document.getElementById('marianTodayPlace');
    var descEl = document.getElementById('marianTodayDesc');
    if (!titleEl) return;

    var now = new Date();
    var m = now.getMonth() + 1;
    var d = now.getDate();
    var key = m + '-' + d;

    if (dateEl) {
      dateEl.textContent = now.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
    }

    var EXACT_DATES = {
      '1-1':  { title: 'Santa María, Madre de Dios', place: 'Iglesia Universal', desc: 'Iniciamos el año bajo el manto maternal de la Virgen María, Reina de la Paz.' },
      '2-11': { title: 'Aparición de Nuestra Señora de Lourdes', place: 'Lourdes, Francia (1858)', desc: 'La Virgen se apareció a Santa Bernadette Soubirous en la gruta de Massabielle llamando a la oración y penitencia.' },
      '5-13': { title: 'Primera Aparición de Nuestra Señora de Fátima', place: 'Fátima, Portugal (1917)', desc: 'La Virgen María se apareció a los tres pastorcitos Lucía, Francisco y Jacinta pidiendo el rezo diario del Santo Rosario.' },
      '5-31': { title: 'Visitación de la Virgen María', place: 'Ain Karim, Tierra Santa', desc: 'María visita a su prima Isabel y proclama el Magnificat.' },
      '7-16': { title: 'Nuestra Señora del Carmen', place: 'Monte Carmelo, Israel', desc: 'Fiesta de la Virgen del Carmen, protectora y guía espiritual.' },
      '8-15': { title: 'Asunción de la Virgen María', place: 'Iglesia Universal', desc: 'Celebramos que la Virgen María fue elevada en cuerpo y alma al Cielo.' },
      '9-8':  { title: 'Natividad de la Virgen María', place: 'Nazaret / Jerusalén', desc: 'Celebramos el nacimiento de la Madre de nuestro Salvador.' },
      '9-19': { title: 'Aparición de Nuestra Señora de La Salette', place: 'La Salette, Francia (1846)', desc: 'La Virgen lloró pidiendo reconciliación y vuelta a Dios.' },
      '10-7': { title: 'Nuestra Señora del Rosario', place: 'Iglesia Universal', desc: 'Fiesta instituida para agradecer la intercesión de María mediante el Santo Rosario.' },
      '11-27':{ title: 'Nuestra Señora de la Medalla Milagrosa', place: 'París, Francia (1830)', desc: 'Aparición a Santa Catalina Labouré en la Rue du Bac.' },
      '12-8': { title: 'Inmaculada Concepción de María', place: 'Iglesia Universal', desc: 'Celebramos que María fue preservada sin pecado original desde su concepción.' },
      '12-12':{ title: 'Aparición de Nuestra Señora de Guadalupe', place: 'Tepeyac, México (1531)', desc: 'La Virgen se apareció a San Juan Diego dejando su imagen milagrosa impresa en la tilma.' }
    };

    var MONTHLY_THEMES = {
      1:  { title: 'Virgen María, Madre de la Esperanza', place: 'Devoción Mariana • Enero', desc: 'Encomendamos cada día de este mes al Corazón Inmaculado de María y a la presencia real de Jesús en la Eucaristía.' },
      2:  { title: 'Nuestra Señora de Lourdes', place: 'Lourdes, Francia (1858)', desc: 'Mes de la salud y consuelo para los enfermos bajo el amparo de la Inmaculada Concepción.' },
      3:  { title: 'Anunciación del Señor a María', place: 'Nazaret, Tierra Santa', desc: 'Recordamos el "Sí" generoso de María que trajo al Salvador al mundo.' },
      4:  { title: 'Reina del Cielo (Regina Caeli)', place: 'Tiempo Pascual', desc: 'Nos alegramos con la Virgen María por la gloriosa Resurrección de su Hijo Jesucristo.' },
      5:  { title: 'Mes de María y de Fátima', place: 'Fátima, Portugal (1917)', desc: 'Mayo es el mes dedicado a la Virgen María; un tiempo especial para rezar el Rosario por la paz del mundo.' },
      6:  { title: 'Inmaculado Corazón de María', place: 'Devoción Universal', desc: 'Meditamos en el corazón lleno de amor y pureza de nuestra Madre del Cielo.' },
      7:  { title: 'Nuestra Señora del Carmen', place: 'Monte Carmelo', desc: 'Mes del Santo Escapulario y de la protección maternal de María en nuestro caminar.' },
      8:  { title: 'María, Reina y Asunta al Cielo', place: 'Iglesia Universal', desc: 'Contemplamos la gloria de María junto a su Hijo en la eternidad.' },
      9:  { title: 'Nuestra Señora de los Dolores y La Salette', place: 'La Salette, Francia', desc: 'Acompañamos a María al pie de la Cruz y escuchamos su llamado a la conversión.' },
      10: { title: 'Mes del Santo Rosario', place: 'Iglesia Universal', desc: 'Octubre nos invita a tomar el Rosario cada día como arma espiritual de paz.' },
      11: { title: 'María, Consuelo de los Afligidos', place: 'París, Francia (1830)', desc: 'Mes de oración por nuestros seres queridos que ya partieron y por la esperanza eterna.' },
      12: { title: 'Camino a Belén con la Virgen de Guadalupe', place: 'Tepeyac, México (1531)', desc: 'En diciembre preparamos nuestro corazón junto a María para recibir a Jesús en Navidad.' }
    };

    var item = EXACT_DATES[key] || MONTHLY_THEMES[m];
    titleEl.textContent = item.title;
    if (placeEl) placeEl.textContent = item.place;
    if (descEl) descEl.textContent = item.desc;
  }

  function initVisitorCounter() {
    var numEl = document.getElementById('visitorCountNum');
    if (!numEl) return;

    var db = (window.MiraculaDB && window.MiraculaDB.enabled) ? window.MiraculaDB.db : null;
    if (!db) {
      var localVisits = parseInt(safeStorageGet(window.localStorage, 'miracula_local_visits') || '1', 10);
      if (!Number.isFinite(localVisits) || localVisits < 1) localVisits = 1;
      if (!safeStorageGet(window.sessionStorage, 'miracula_visited')) {
        localVisits++;
        safeStorageSet(window.localStorage, 'miracula_local_visits', String(localVisits));
        safeStorageSet(window.sessionStorage, 'miracula_visited', '1');
      }
      numEl.textContent = localVisits.toLocaleString();
      return;
    }

    var docRef = db.collection('stats').doc('visitors');
    if (!safeStorageGet(window.sessionStorage, 'miracula_visited')) {
      safeStorageSet(window.sessionStorage, 'miracula_visited', '1');
      docRef.set({ count: firebase.firestore.FieldValue.increment(1) }, { merge: true }).catch(function () {});
    }

    docRef.onSnapshot(function (doc) {
      if (doc.exists && typeof doc.data().count === 'number') {
        numEl.textContent = doc.data().count.toLocaleString();
      } else {
        numEl.textContent = '1';
      }
    }, function () {
      numEl.textContent = '1';
    });
  }

  function initMisaHoy() {
    var fab      = document.getElementById('misaHoyBtn');
    var overlay  = document.getElementById('misaHoyOverlay');
    var closeBtn = document.getElementById('misaHoyClose');
    var dateSpan = document.getElementById('misaHoyDate');
    var sourceBtns = document.querySelectorAll('.misa-source-btn');

    if (!fab || !overlay) {
      console.warn('[Misa de Hoy] Elementos no encontrados');
      return;
    }

    // Build date
    var today = new Date();
    var dateStr = today.toLocaleDateString('es-ES', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    var yy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var dd = String(today.getDate()).padStart(2, '0');
    var dateQuery = yy + '+' + mm + '+' + dd;

    if (dateSpan) dateSpan.textContent = ' — ' + dateStr;

    // Direct channel live URLs — always updated, no API key needed
    var SOURCES = {
      vatican: {
        label: 'Vatican News',
        url: 'https://www.youtube.com/@VaticanNewsES/live',
        icon: '🏛️',
        desc: 'Transmisión oficial del Vaticano en español'
      },
      ewtn: {
        label: 'EWTN Español',
        url: 'https://www.youtube.com/@EWTNespanol/live',
        icon: '📡',
        desc: 'Canal católico en vivo 24 horas'
      },
      search: {
        label: 'Buscar Misa de Hoy',
        url: 'https://www.youtube.com/results?search_query=santa+misa+de+hoy+' + dateQuery,
        icon: '🔍',
        desc: 'Resultados de hoy en YouTube'
      },
      rome: {
        label: 'Misa en Roma',
        url: 'https://www.youtube.com/results?search_query=misa+vaticano+roma+hoy+' + dateQuery,
        icon: '✝️',
        desc: 'Santa Misa desde Roma'
      }
    };

    function openMisa() {
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeMisa() {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    fab.addEventListener('click', openMisa);
    closeBtn.addEventListener('click', closeMisa);

    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) closeMisa();
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeMisa();
    });

    // Wire up source buttons to open their URL in new tab
    sourceBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var key = btn.getAttribute('data-source');
        var src = SOURCES[key];
        if (src) {
          window.open(src.url, '_blank', 'noopener,noreferrer');
        }
      });
    });
  }


})();

  
  // ---- TESTIMONIAL MODAL LOGIC ----
  function openTestimonialModal(t) {
    var overlay = document.getElementById('testimonialModalOverlay');
    var img = document.getElementById('testimonialModalImg');
    var badge = document.getElementById('testimonialModalBadge');
    var name = document.getElementById('testimonialModalName');
    var meta = document.getElementById('testimonialModalMeta');
    var saint = document.getElementById('testimonialModalSaint');
    var title = document.getElementById('testimonialModalTitle');
    var quote = document.getElementById('testimonialModalQuote');
    var summary = document.getElementById('testimonialModalSummary');
    var validation = document.getElementById('testimonialModalValidation');
    var candleBtn = document.getElementById('testimonialModalCandleBtn');

    if (!overlay) return;

    if (img) img.src = t.image || 'img/angels-bg.webp';
    if (badge) badge.innerHTML = '<i class="fas fa-award"></i> ' + t.badge;
    if (name) name.textContent = t.person;
    if (meta) meta.innerHTML = t.flag + ' ' + t.country + ' &bull; ' + (t.age || '') + ' &bull; ' + (t.date || '');
    if (saint) saint.innerHTML = '<i class="fas fa-cross"></i> ' + t.saint;
    if (title) title.textContent = t.title;
    if (quote) quote.textContent = t.quote;
    if (summary) summary.textContent = t.summary;
    if (validation) validation.textContent = t.doctorValidation;

    if (candleBtn) {
      candleBtn.onclick = function () {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      };
    }

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function initTestimonialModal() {
    var overlay = document.getElementById('testimonialModalOverlay');
    var closeBtn = document.getElementById('testimonialModalClose');
    if (!overlay) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('active')) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // ---- TESTIMONIALS RENDER ----
  function initTestimonials() {
    var container = document.getElementById('testimonialsGrid');
    if (!container || typeof TESTIMONIALS_DATA === 'undefined') return;

    initTestimonialModal();

    container.innerHTML = '';
    TESTIMONIALS_DATA.forEach(function (t) {
      var card = document.createElement('div');
      card.className = 'testimonial-card';
      card.innerHTML =
        '<div class="testimonial-card__media">' +
          '<img src="' + (t.image || 'img/angels-bg.webp') + '" alt="' + t.person + '" class="testimonial-card__img" loading="lazy">' +
          '<div class="testimonial-card__media-overlay"></div>' +
          '<span class="testimonial-card__badge-floating"><i class="fas fa-award"></i> ' + t.badge + '</span>' +
        '</div>' +
        '<div class="testimonial-card__body">' +
          '<div class="testimonial-card__header">' +
            '<div class="testimonial-card__person">' + t.person + '</div>' +
            '<span class="testimonial-card__country">' + t.flag + ' ' + t.country + '</span>' +
          '</div>' +
          '<div class="testimonial-card__saint"><i class="fas fa-cross"></i> ' + t.saint + '</div>' +
          '<div class="testimonial-card__title">' + t.title + '</div>' +
          '<p class="testimonial-card__summary">' + t.summary + '</p>' +
          '<div class="testimonial-card__quote">' + t.quote + '</div>' +
          '<div class="testimonial-card__doctor"><i class="fas fa-check-circle"></i> ' + t.doctorValidation + '</div>' +
          '<div class="testimonial-card__view-btn"><i class="fas fa-expand"></i> Ver Testimonio Completo</div>' +
        '</div>';

      card.addEventListener('click', function () {
        openTestimonialModal(t);
      });

      container.appendChild(card);
    });
  }

  // ---- CAROUSEL CONTROLS FOR MIRACLES & TESTIMONIALS ----
  function initCarouselNavs() {
    function setup(prevId, nextId, trackId) {
      var prev = document.getElementById(prevId);
      var next = document.getElementById(nextId);
      var track = document.getElementById(trackId);
      if (!track) return;
      var scrollAmount = 400;
      if (prev) {
        prev.addEventListener('click', function () {
          track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
      }
      if (next) {
        next.addEventListener('click', function () {
          track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
      }
    }
    setup('miraclesPrevBtn', 'miraclesNextBtn', 'miraclesGrid');
    setup('testimonialsPrevBtn', 'testimonialsNextBtn', 'testimonialsGrid');
  }

  // ---- CELESTIAL FALLING FEATHERS GENERATOR ----
  function initFallingFeathers() {
    var container = document.getElementById('feathersContainer');
    if (!container) return;

    var TOTAL_FEATHERS = 26; // Abundantes plumas esponjosas de varios tamaños

    for (var i = 0; i < TOTAL_FEATHERS; i++) {
      createFeather(i, TOTAL_FEATHERS);
    }

    function createFeather(index, total) {
      var feather = document.createElement('div');
      feather.className = 'feather-particle';
      
      var img = document.createElement('img');
      img.src = 'img/feather-plume.png';
      img.alt = 'Pluma de ángel';
      feather.appendChild(img);

      // Variedad de tamaños: Plumas gigantes (80-110px), medianas (45-65px), y pequeñas (24-38px)
      var sizeRand = Math.random();
      var width, opacity, blur;

      if (sizeRand > 0.70) {
        // Pluma grande en primer plano
        width = 80 + Math.random() * 35; // 80px - 115px
        opacity = 0.90 + Math.random() * 0.10;
        blur = 0;
      } else if (sizeRand > 0.30) {
        // Pluma mediana
        width = 46 + Math.random() * 26; // 46px - 72px
        opacity = 0.72 + Math.random() * 0.20;
        blur = 0;
      } else {
        // Pluma pequeña etérea en segundo plano
        width = 24 + Math.random() * 16; // 24px - 40px
        opacity = 0.45 + Math.random() * 0.25;
        blur = 1.0;
      }

      var height = width * 1.55;

      feather.style.width = width + 'px';
      feather.style.height = height + 'px';
      feather.style.left = (Math.random() * 96) + 'vw';
      feather.style.setProperty('--target-opacity', opacity);
      if (blur > 0) feather.style.filter = 'blur(' + blur + 'px)';

      var fallDuration = 10 + Math.random() * 12; // 10s - 22s
      var swayDuration = 3 + Math.random() * 3.5; // 3s - 6.5s
      var delay = (index / total) * fallDuration * -1; // Comienzan cayendo inmediatamente por toda la pantalla

      feather.style.animationDuration = fallDuration + 's, ' + swayDuration + 's';
      feather.style.animationDelay = delay + 's, ' + (Math.random() * -3) + 's';

      container.appendChild(feather);
    }
  }

  // ---- HOLY SPIRIT FEATHER & DAILY BIBLE VERSE ORCHESTRATION ----
  function initHolySpiritSequence() {
    var feather = document.getElementById('holyFeather');
    var dove = document.getElementById('holyDoveBurst');
    var verseCard = document.getElementById('dailyVerseCard');
    var verseDate = document.getElementById('dailyVerseDate');
    var verseTheme = document.getElementById('dailyVerseTheme');
    var verseQuote = document.getElementById('dailyVerseQuote');
    var verseRef = document.getElementById('dailyVerseSequenceRef');
    var closeBtn = document.getElementById('dailyVerseClose');

    if (!feather || !dove || !verseCard) return;

    // Pick verse based on current calendar day (1 to 31)
    var today = new Date();
    var dayOfMonth = today.getDate(); // 1 - 31
    var months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    var dateString = dayOfMonth + ' de ' + months[today.getMonth()] + ' de ' + today.getFullYear();

    var currentVerse = (typeof DAILY_VERSES !== 'undefined' && DAILY_VERSES.length > 0)
      ? DAILY_VERSES[(dayOfMonth - 1) % DAILY_VERSES.length]
      : { quote: "«Todo lo puedo en Cristo que me fortalece.»", reference: "Filipenses 4:13", theme: "Esperanza" };

    if (verseDate) verseDate.textContent = dateString;
    if (verseTheme) verseTheme.textContent = currentVerse.theme;
    if (verseQuote) verseQuote.textContent = currentVerse.quote;
    if (verseRef) verseRef.textContent = currentVerse.reference;

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        verseCard.classList.remove('show-verse');
      });
    }

    function runFullMiracleSequence() {
      // 1. Reset
      feather.classList.remove('animate-fall');
      dove.classList.remove('animate-burst-and-rise');
      verseCard.classList.remove('show-verse');
      void feather.offsetWidth;
      void dove.offsetWidth;

      // 2. Step 1: Pluma acostada comienza a descender suavemente
      feather.classList.add('animate-fall');

      // 3. Step 2: Al llegar al centro (8.8s), se transforma en el Espíritu Santo
      setTimeout(function () {
        dove.classList.add('animate-burst-and-rise');
      }, 8800);

      // 4. Step 3: Tras 5.2s de bendición, la paloma asciende al cielo y desaparece,
      // DEPOSITANDO EL VERSÍCULO BÍBLICO DEL DÍA
      setTimeout(function () {
        verseCard.classList.add('show-verse');
      }, 14200);
    }

    // Comienza 2.5s después de cargar la web
    setTimeout(runFullMiracleSequence, 2500);
  }


  // ---- GLOBAL LANGUAGE SWITCHER ----
  
  // Aplica directamente textos sagrados cuando se elige Latín o Arameo
  function applySacredLanguagePrayer(lang) {
    if (typeof SACRED_TRANSLATIONS === 'undefined' || !SACRED_TRANSLATIONS[lang]) return;
    var data = SACRED_TRANSLATIONS[lang];
    var prayerHeader = document.querySelector('.rosary-prayer-header h4');
    var prayerBody = document.querySelector('.rosary-prayer-body');
    if (prayerHeader && prayerBody) {
      prayerHeader.textContent = data.padre_nuestro.title;
      prayerBody.innerHTML = '<p>' + data.padre_nuestro.text.replace(/\n/g, '<br>') + '</p>';
    }
    showToast('✨ Idioma sagrado aplicado: ' + data.name, 'success');
  }

  function initLanguageSwitcher() {
    var wrapper = document.getElementById('langSelectorWrapper');
    var btn = document.getElementById('langSelectorBtn');
    var label = document.getElementById('currentLangLabel');
    var options = document.querySelectorAll('.lang-opt');

    if (!wrapper || !btn) return;

    btn.setAttribute('aria-haspopup', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'langDropdown');

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var isOpen = wrapper.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', function (e) {
      if (!wrapper.contains(e.target)) {
        wrapper.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        wrapper.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    function setLanguage(langCode) {
      var gTranslateCode = langCode === 'arc' ? 'ar' : langCode;

      if (langCode === 'es') {
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        localStorage.removeItem('miracula_selected_lang');
      } else {
        document.cookie = 'googtrans=/es/' + gTranslateCode + '; path=/;';
        localStorage.setItem('miracula_selected_lang', langCode);
      }

      if (label) {
        label.textContent = langCode === 'arc' ? 'ARC' : (langCode === 'la' ? 'LAT' : langCode.toUpperCase());
      }
      wrapper.classList.remove('open');
      options.forEach(function (opt) {
        opt.classList.toggle('active', opt.getAttribute('data-lang') === langCode);
      });

      if (typeof applySacredLanguagePrayer === 'function') {
        applySacredLanguagePrayer(langCode);
      }

      var select = document.querySelector('.goog-te-combo');
      if (select) {
        select.value = gTranslateCode;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      } else {
        window.location.reload();
      }
    }

    options.forEach(function (opt) {
      opt.addEventListener('click', function () {
        var lang = this.getAttribute('data-lang');
        setLanguage(lang);
      });
    });
  }
