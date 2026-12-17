/* Single owner of release checking / play link. Same manifest, validation,
   fetch cache policy, URLs and messages as R01. No game storage access. */
(() => {
  'use strict';
  const root = window.BTPLauncher;
  function validateRelease(data, pageLocation) {
    if (!data || typeof data.version !== 'string' || !/^\d+\.\d+\.\d+(?:\.\d+)?(?:[a-z]\d*)?$/i.test(data.version) || data.file !== `game-${data.version}.html`) throw Error('Invalid release manifest');
    const url = new URL(data.file, pageLocation.href);
    if (url.origin !== pageLocation.origin) throw Error('Invalid release URL');
    return url.href + '?v=' + encodeURIComponent(data.version);
  }
  function initRelease({ doc = document, pageLocation = window.location, fetchRelease = window.fetch.bind(window) } = {}) {
    const version = doc.getElementById('version'), status = doc.getElementById('status'), play = doc.getElementById('play'), notes = doc.getElementById('notes'), check = doc.getElementById('check'), heading = doc.getElementById('notesHeading'), indicator = doc.getElementById('releaseIndicator');
    let current = null, checking = false;
    let history=null;
    try { if(root.initHistory)history=root.initHistory(doc); } catch(e) { console.warn('Patch history could not initialize.',e); }
    if(!history){
      const label=doc.getElementById('historyOpenLabel');
      if(label)label.textContent='Patch history unavailable — reload page';
    }
    function updateHistory(data){
      if(!history)return;
      try{history.update(data);}catch(e){console.warn('Patch history could not render.',e);history.unavailable();}
    }
    function disablePlay() { play.removeAttribute('href'); play.setAttribute('aria-disabled','true'); play.tabIndex = -1; }
    async function checkRelease() {
      if (checking) return;
      checking = true; check.disabled = true; disablePlay(); indicator.dataset.state = 'checking';
      status.textContent = 'Checking for updates…';
      try {
        const response = await fetchRelease('./version.json?t=' + Date.now(), { cache: 'no-store' });
        if (!response.ok) throw Error('Release unavailable');
        const data = await response.json();
        const href = validateRelease(data, pageLocation);
        version.textContent = 'v' + data.version;
        notes.textContent = data.notes || '';
        heading.hidden = !data.notes;
        status.textContent = current && current !== data.version ? 'New version found! Ready to play.' : 'You are ready to play the latest published build.';
        current = data.version;
        play.href = href; play.setAttribute('aria-disabled','false'); play.tabIndex = 0;
        indicator.dataset.state = 'ready';
        updateHistory(data);
      } catch (e) {
        status.textContent = pageLocation.protocol === 'file:' ? 'Upload this launcher and its game files to a web host first.' : 'Could not check the release. Please retry.';
        version.textContent = 'Release unavailable'; notes.textContent = ''; heading.hidden = true;
        indicator.dataset.state = 'error';
        if (history) history.unavailable('The release could not be loaded. Check your connection and try again.');
      } finally { checking = false; check.disabled = false; }
    }
    check.addEventListener('click', checkRelease);
    play.addEventListener('click', e => { if (play.getAttribute('aria-disabled') === 'true') e.preventDefault(); });
    checkRelease();
    return { checkRelease };
  }
  root.validateRelease = validateRelease;
  root.initRelease = initRelease;
})();
