(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const queryInput = $('catalogQuery');
  const searchButton = $('catalogSearch');
  const results = $('catalogResults');
  const status = $('catalogStatus');
  const audio = $('audio');
  if (!queryInput || !searchButton || !results || !status || !audio) return;

  let onlineTrack = null;
  let onlineIndex = -1;
  window.musikClearOnline = () => { onlineTrack = null; onlineIndex = -1; };
  const allowedLicense = value => {
    const license = String(value || '').toLowerCase();
    return /creativecommons\.org\/licenses\/by(-sa)?\//.test(license) ||
      /creativecommons\.org\/publicdomain\/(zero|mark)\//.test(license);
  };
  const licenseLabel = value => {
    const license = String(value || '').toLowerCase();
    if (license.includes('/publicdomain/zero/')) return 'CC0 · Dominio público';
    if (license.includes('/publicdomain/mark/')) return 'Marca de dominio público';
    if (license.includes('/licenses/by-sa/')) return 'CC BY-SA · Atribución / Compartir igual';
    return 'CC BY · Atribución';
  };
  const safe = value => String(value || '').replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));
  const creatorText = value => Array.isArray(value) ? value.join(', ') : (value || 'Artista no indicado');
  function playOnline(track, index) {
    onlineTrack = track;
    onlineIndex = Number(index);
    window.musikOnlineTrack = track;
    window.musikLocalCurrent = -1;
    current = -1;
    audio.src = track.url;
    audio.play().then(() => {
      $('song').textContent = track.title;
      $('artist').textContent = track.artist + ' · ' + track.license;
      $('toggle').textContent = 'Ⅱ';
    }).catch(() => {
      $('song').textContent = track.title;
      $('artist').textContent = 'Toca reproducir para iniciar · ' + track.license;
      $('toggle').textContent = '▶';
    });
    $('song').textContent = track.title;
    $('artist').textContent = track.artist + ' · ' + track.license;
  }
  async function getPlayable(item) {
    try {
      const response = await fetch('https://archive.org/metadata/' + encodeURIComponent(item.identifier));
      if (!response.ok) return null;
      const data = await response.json();
      const metadata = data.metadata || {};
      const license = metadata.licenseurl || item.licenseurl || '';
      if (!allowedLicense(license)) return null;
      const files = (data.files || []).filter(file => {
        const name = String(file.name || '').toLowerCase();
        return /\.(mp3|ogg)$/.test(name) && !name.includes('sample') &&
          !name.includes('spectrogram') && !name.includes('thumb');
      });
      if (!files.length) return null;
      files.sort((a,b) => {
        const score = f => (String(f.name).toLowerCase().endsWith('.mp3') ? 10 : 0) +
          (f.source === 'original' ? 2 : 0) + (Number(f.bitrate) || 0) / 100000;
        return score(b)-score(a);
      });
      const file = files[0];
      const title = Array.isArray(metadata.title) ? metadata.title[0] : (metadata.title || item.title || 'Grabación sin título');
      const artist = creatorText(metadata.creator || item.creator);
      return {
        identifier:item.identifier,
        title:String(title),
        artist:String(artist),
        license:licenseLabel(license),
        licenseUrl:String(license),
        url:'https://archive.org/download/' + encodeURIComponent(item.identifier) + '/' + encodeURIComponent(file.name),
        page:'https://archive.org/details/' + encodeURIComponent(item.identifier)
      };
    } catch (_) { return null; }
  }
  async function searchCatalog() {
    const term = queryInput.value.trim().replace(/["\\]/g, ' ').slice(0,80);
    const clauses = [
      'mediatype:audio',
      '(licenseurl:http*creativecommons.org/licenses/by/* OR licenseurl:http*creativecommons.org/licenses/by-sa/* OR licenseurl:http*creativecommons.org/publicdomain/zero/* OR licenseurl:http*creativecommons.org/publicdomain/mark/*)'
    ];
    if (term) {
      const quoted = '"' + term + '"';
      clauses.push('(title:' + quoted + ' OR creator:' + quoted + ' OR subject:' + quoted + ')');
    }
    const url = 'https://archive.org/advancedsearch.php?q=' + encodeURIComponent(clauses.join(' AND ')) +
      '&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=licenseurl&rows=24&page=1&output=json';
    searchButton.disabled = true;
    results.innerHTML = '';
    status.textContent = 'Buscando grabaciones con licencia abierta…';
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('No se pudo consultar el catálogo.');
      const data = await response.json();
      const items = data.response?.docs || [];
      if (!items.length) {
        status.textContent = 'No encontramos coincidencias. Prueba otro género o artista.';
        return;
      }
      status.textContent = 'Revisando licencias y archivos reproducibles…';
      const playable = [];
      for (let i=0; i<items.length; i+=4) {
        const batch = await Promise.all(items.slice(i,i+4).map(getPlayable));
        playable.push(...batch.filter(Boolean));
      }
      if (!playable.length) {
        status.textContent = 'No encontramos archivos reproducibles que pasen el filtro de licencias. Prueba otra búsqueda.';
        return;
      }
      status.textContent = playable.length + ' grabaciones encontradas. Selecciona ▶ para escuchar.';
      results.innerHTML = playable.map((track,index) =>
        '<div class="track">' +
          '<div class="art">♫</div><div class="info"><strong>' + safe(track.title) +
          '</strong><small>' + safe(track.artist) + ' · ' + safe(track.license) + '</small>' +
          '<small><a href="' + safe(track.page) + '" target="_blank" rel="noopener noreferrer" style="color:#c8f35a">Ver fuente y licencia</a></small></div>' +
          '<button class="play" type="button" data-online-play="' + index + '" aria-label="Reproducir">▶</button></div>'
      ).join('');
      window.musikCatalogResults = playable;
    } catch (error) {
      status.textContent = 'No fue posible conectar con el catálogo ahora. Revisa tu conexión e inténtalo de nuevo.';
      console.warn('MUSI K catálogo abierto:', error);
    } finally {
      searchButton.disabled = false;
    }
  }
  searchButton.addEventListener('click', searchCatalog);
  const onlineSearchButton = $('onlineSearch');
  const onlineQueryInput = $('onlineQuery');
  if (onlineSearchButton && onlineQueryInput) {
    onlineSearchButton.addEventListener('click', () => {
      queryInput.value = onlineQueryInput.value;
      if (typeof openView === 'function') openView('explore');
      searchCatalog();
    });
    onlineQueryInput.addEventListener('keydown', event => {
      if (event.key === 'Enter') onlineSearchButton.click();
    });
  }
  queryInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') searchCatalog();
  });
  results.addEventListener('click', event => {
    const button = event.target.closest('[data-online-play]');
    if (!button) return;
    const track = (window.musikCatalogResults || [])[Number(button.dataset.onlinePlay)];
    if (track) playOnline(track, Number(button.dataset.onlinePlay));
  });
  const toggle = $('toggle');
  if (toggle) toggle.onclick = () => {
    if (onlineTrack && current < 0) {
      if (audio.paused) audio.play().then(() => { toggle.textContent='Ⅱ'; }).catch(() => {});
      else { audio.pause(); toggle.textContent='▶'; }
      return;
    }
    if (current < 0) { if (songs.length) play(0); return; }
    if (audio.paused) { audio.play(); toggle.textContent='Ⅱ'; }
    else { audio.pause(); toggle.textContent='▶'; }
  };
  const prev = $('prev');
  if (prev) prev.onclick = () => {
    if (onlineTrack && current < 0) {
      const list = window.musikCatalogResults || [];
      if (onlineIndex > 0) playOnline(list[onlineIndex - 1], onlineIndex - 1);
      else { audio.currentTime = 0; if (audio.paused) audio.play().catch(() => {}); }
    } else if (current >= 0) play(current - 1);
  };
  const next = $('next');
  if (next) next.onclick = () => {
    if (onlineTrack && current < 0) {
      const list = window.musikCatalogResults || [];
      if (onlineIndex < list.length - 1) playOnline(list[onlineIndex + 1], onlineIndex + 1);
      else { audio.currentTime = 0; audio.play().catch(() => {}); }
    } else if (current >= 0 && current < songs.length - 1) {
      play(current + 1);
    }
  };
  audio.addEventListener('ended', () => {
    if (onlineTrack && current < 0) {
      const list = window.musikCatalogResults || [];
      if (onlineIndex < list.length - 1) playOnline(list[onlineIndex + 1], onlineIndex + 1);
      else $('toggle').textContent = '▶';
    }
  });
  audio.addEventListener('error', () => {
    if (onlineTrack && current < 0) {
      $('artist').textContent = 'No se pudo cargar esta grabación. Prueba otra canción.';
      $('toggle').textContent = '▶';
    }
  });
})();