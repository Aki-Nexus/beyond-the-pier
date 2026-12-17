/* A04 diffuse morning light (no visible sun disk) and A05 localized lamps. */
(() => {
  const root = window.BTPLauncher;
  root.effects.ambientLight = (config, helpers) => ({ draw(ctx) {
    helpers.glow(ctx,...config.center,...config.radius,'255,226,176',config.opacity);
  }});
  root.effects.lanterns = (config, helpers) => ({ draw(ctx,t) {
    config.lights.forEach(([x,y,rx,ry,alpha],i) => {
      const a=alpha*(.88+.12*Math.sin(t*Math.PI*2/config.period+i*2));
      helpers.glow(ctx,x,y,rx,ry,'255,195,105',a);
    });
  }});
})();
