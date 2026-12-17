/* A06 — analytic slow puffs, anchored at the top of the visible chimney. */
(() => {
  const root = window.BTPLauncher;
  root.effects.smoke = (config, helpers) => ({ draw(ctx,t) {
    for (let i=0;i<config.count;i++) {
      const age=((t/config.lifetime+i/config.count)%1), spread=.35+age*1.5;
      const x=config.origin[0]+config.drift*age*age+.003*Math.sin(age*7+i)*age;
      const y=config.origin[1]-config.rise*age;
      const alpha=config.opacity*Math.sin(Math.PI*age)**1.4;
      helpers.glow(ctx,x,y,config.radius*spread,config.radius*spread*1.25,'211,211,198',alpha);
    }
  }});
})();
