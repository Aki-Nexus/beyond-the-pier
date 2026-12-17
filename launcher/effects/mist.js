/* A03 — narrow, feathered banks along the distant lake, not a screen-wide fog. */
(() => {
  const root = window.BTPLauncher;
  root.effects.mist = (config, helpers) => ({ draw(ctx,t) {
    config.banks.forEach(([x,y,rx,ry],i) => {
      const phase=t*Math.PI*2/config.period+i*1.7;
      helpers.glow(ctx,x+.012*Math.sin(phase),y+.002*Math.sin(phase*.6),rx,ry,'220,226,213',config.opacity*(.72+.28*Math.sin(phase+.9)));
    });
  }});
})();
