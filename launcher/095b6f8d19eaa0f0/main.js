/* Boot release first; an optional atmosphere failure must never block Play. */
(() => {
  const root=window.BTPLauncher;
  root.initRelease();
  const {introMs,revealMs,staggerMs}=root.config.menu;
  document.documentElement.style.setProperty('--intro-duration',`${introMs}ms`);
  document.documentElement.style.setProperty('--reveal-duration',`${revealMs}ms`);
  document.documentElement.style.setProperty('--reveal-stagger',`${staggerMs}ms`);
  try { root.initScene(); } catch (e) { console.warn('Static launcher background used.',e); }
})();
