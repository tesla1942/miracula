// ============================================================
// MIRACULA — Application Logic
// ============================================================

(function () {
  'use strict';

  let currentMiracleId = null;
  let map = null;
  const mapMarkers = {};
  const userLikes = JSON.parse(localStorage.getItem('miracula_likes') || '{}');
  const userCommentLikes = JSON.parse(localStorage.getItem('miracula_comment_likes') || '{}');
  const userComments = JSON.parse(localStorage.getItem('miracula_comments') || '{}');
  const remoteLikes = {};
  const remoteComments = {};
  let unsubscribeComments = null;
  let quoteIndex = 0;

  document.addEventListener('DOMContentLoaded', function () {
    initLoader();
    initAOS();
    initNavbar();
    initLanguageSwitcher();
    initHeroParticles();
    initHeroQuotes();
    initStatsCounters();
    initMap();
    initGuidedTour();
    renderTimeline();
    renderMiracleCards();
    initFilters();
    initSearch();
    initMobileMenu();
    initModal();
    initFirestoreSync();
    initDailyVerse();
    renderVaticanEvents();
    initSaintsCarousel();
    initYouthChallenges();
    initSaintModal();
    initCandles();
    initSaintQuiz();
    initPeaceModal();
    initAmbientAudio();
    initJesusJourney();
    initTestimonials();
    initCarouselNavs();
    // initFallingFeathers(); -> Disabled so only the single special feather falls
    initHolySpiritSequence();
  });

  // ---- PAGE LOADER ----
  function initLoader() {
    var loader = document.getElementById('pageLoader');
    setTimeout(function () {
      loader.classList.add('hidden');
      setTimeout(function () { loader.style.display = 'none'; }, 600);
    }, 1200);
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
      navbar.classList.toggle('scrolled', window.scrollY > 50);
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
    for (var i = 0; i < 30; i++) {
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
    setInterval(function () {
      quoteIndex = (quoteIndex + 1) % HERO_QUOTES.length;
      el.style.opacity = '0';
      setTimeout(function () {
        var q = HERO_QUOTES[quoteIndex];
        el.innerHTML = '<em>\u201C' + q.text + '\u201D</em><span class="quote-author">\u2014 ' + q.author + '</span>';
        el.style.opacity = '1';
      }, 500);
    }, 5000);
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

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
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
        ? '<img src="' + m.image + '" alt="' + escapeHtml(m.name) + '" class="miracle-card__image-bg">'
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
    cInput.addEventListener('input', checkSubmit);
    cName.addEventListener('input', checkSubmit);

    cSubmit.addEventListener('click', function () {
      if (currentMiracleId === null) return;
      var name = cName.value.trim();
      var text = cInput.value.trim();
      if (!name || !text) return;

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
          ? '<img src="' + s.image + '" alt="' + escapeHtml(s.name) + '"><div class="saint-card__overlay"></div>'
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
    if (imgEl) imgEl.src = s.image || 'img/carlo-acutis.jpg';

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
  function initCandles() {
    var grid = document.getElementById('candlesGrid');
    var form = document.getElementById('candleForm');
    var totalCountEl = document.getElementById('totalCandlesCount');
    if (!grid) return;

    var stored = JSON.parse(localStorage.getItem('miracula_candles') || 'null');
    var candles = stored || (typeof INITIAL_CANDLES !== 'undefined' ? INITIAL_CANDLES.slice() : []);
    var userPrayedCandles = JSON.parse(localStorage.getItem('miracula_prayed_candles') || '{}');

    function renderCandles() {
      grid.innerHTML = '';
      if (totalCountEl) {
        totalCountEl.textContent = (1482 + candles.length).toLocaleString();
      }
      candles.forEach(function (c) {
        var isPrayed = userPrayedCandles[c.id] || false;
        var card = document.createElement('div');
        card.className = 'candle-card';
        card.innerHTML =
          '<div class="candle-flame-wrapper">' +
            '<div class="candle-flame"></div>' +
            '<div class="candle-body-stick"></div>' +
          '</div>' +
          '<div class="candle-card__content">' +
            '<div class="candle-card__header">' +
              '<span class="candle-card__author">' + escapeHtml(c.author) + '</span>' +
              '<span class="candle-card__date">' + escapeHtml(c.date) + '</span>' +
            '</div>' +
            '<p class="candle-card__prayer">' + escapeHtml(c.prayer) + '</p>' +
            '<button class="candle-amen-btn' + (isPrayed ? ' prayed' : '') + '">' +
              '<i class="' + (isPrayed ? 'fas' : 'far') + ' fa-heart"></i> ' +
              '<span>' + (isPrayed ? '¡Orando contigo!' : 'Me uno en oración') + ' (' + c.prayers + ')</span>' +
            '</button>' +
          '</div>';

        card.querySelector('.candle-amen-btn').addEventListener('click', function () {
          if (!userPrayedCandles[c.id]) {
            userPrayedCandles[c.id] = true;
            c.prayers = (c.prayers || 0) + 1;
            localStorage.setItem('miracula_prayed_candles', JSON.stringify(userPrayedCandles));
            localStorage.setItem('miracula_candles', JSON.stringify(candles));
            showToast('¡Te has unido en oración por ' + c.author + '! 🙏', 'heart');
            renderCandles();
          }
        });

        grid.appendChild(card);
      });
    }

    renderCandles();

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var authorInput = document.getElementById('candleAuthor');
        var prayerInput = document.getElementById('candlePrayer');
        var author = authorInput.value.trim() || 'Anónimo';
        var prayer = prayerInput.value.trim();
        if (!prayer) return;

        var newCandle = {
          id: Date.now(),
          author: author,
          prayer: prayer,
          date: 'Hoy',
          prayers: 1
        };

        candles.unshift(newCandle);
        localStorage.setItem('miracula_candles', JSON.stringify(candles));
        authorInput.value = '';
        prayerInput.value = '';
        renderCandles();
        showToast('🕯️ ¡Tu vela ha sido encendida en el altar!', 'success');
      });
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
          '<img src="' + saintObj.image + '" alt="' + escapeHtml(saintObj.name) + '" class="quiz-result-img">' +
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

    var audioCtx = null;
    var masterGain = null;
    var isPlaying = false;
    var intervalId = null;

    var chords = [
      [256.87, 323.63, 384.87, 513.74],
      [216.00, 256.87, 323.63, 432.00],
      [171.44, 216.00, 256.87, 342.88],
      [192.43, 242.43, 288.33, 384.87]
    ];
    var chordIndex = 0;

    function playChord() {
      if (!audioCtx || !isPlaying) return;
      var now = audioCtx.currentTime;
      var notes = chords[chordIndex % chords.length];
      chordIndex++;

      notes.forEach(function (freq) {
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.025, now + 1.8);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.5);

        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 5.8);
      });
    }

    btn.addEventListener('click', function () {
      if (!isPlaying) {
        if (!audioCtx) {
          var AudioContextClass = window.AudioContext || window.webkitAudioContext;
          if (!AudioContextClass) {
            showToast('Tu navegador no soporta Web Audio', 'error');
            return;
          }
          audioCtx = new AudioContextClass();
          masterGain = audioCtx.createGain();
          masterGain.gain.setValueAtTime(0.6, audioCtx.currentTime);
          masterGain.connect(audioCtx.destination);
        }
        if (audioCtx.state === 'suspended') {
          audioCtx.resume();
        }

        isPlaying = true;
        btn.classList.add('playing');
        if (icon) icon.className = 'fas fa-volume-high';
        if (label) label.textContent = 'Pausar Música';
        playChord();
        intervalId = setInterval(playChord, 4500);
        showToast('🎵 Música celestial de paz activada', 'heart');
      } else {
        isPlaying = false;
        clearInterval(intervalId);
        btn.classList.remove('playing');
        if (icon) icon.className = 'fas fa-music';
        if (label) label.textContent = 'Música de Paz';
        if (audioCtx && audioCtx.state === 'running') {
          audioCtx.suspend();
        }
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

    if (img) img.src = t.image || 'img/angels-bg.jpg';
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
          '<img src="' + (t.image || 'img/angels-bg.jpg') + '" alt="' + t.person + '" class="testimonial-card__img" loading="lazy">' +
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
    var verseRef = document.getElementById('dailyVerseRef');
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
  function initLanguageSwitcher() {
    var wrapper = document.getElementById('langSelectorWrapper');
    var btn = document.getElementById('langSelectorBtn');
    var label = document.getElementById('currentLangLabel');
    var options = document.querySelectorAll('.lang-opt');

    if (!wrapper || !btn) return;

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      wrapper.classList.toggle('open');
    });

    document.addEventListener('click', function (e) {
      if (!wrapper.contains(e.target)) {
        wrapper.classList.remove('open');
      }
    });

    function setLanguage(langCode) {
      var select = document.querySelector('.goog-te-combo');
      if (select) {
        select.value = langCode;
        select.dispatchEvent(new Event('change'));
      } else {
        // Fallback using cookie for Google Translate
        document.cookie = 'googtrans=/es/' + langCode + '; path=/; domain=' + window.location.hostname;
        document.cookie = 'googtrans=/es/' + langCode + '; path=/;';
        window.location.reload();
      }
      if (label) label.textContent = langCode.toUpperCase();
      wrapper.classList.remove('open');
      options.forEach(function (opt) {
        opt.classList.toggle('active', opt.getAttribute('data-lang') === langCode);
      });
    }

    options.forEach(function (opt) {
      opt.addEventListener('click', function () {
        var lang = this.getAttribute('data-lang');
        setLanguage(lang);
      });
    });
  }
