/* A07 — five soft motes in the sunlit bank area; no magic-like sparkles. */
(() => {
  const root = window.BTPLauncher;
  root.effects.particles = (config,helpers) => {
    const rng=helpers.random(config.seed), [x,y,w,h]=config.area;
    const motes=Array.from({length:config.count},()=>({x:x+rng()*w,y:y+rng()*h,phase:rng(),r:.0006+rng()*.0006}));
    return { draw(ctx,t) {
      for(const m of motes) {
        const age=(t/config.period+m.phase)%1;
        helpers.glow(ctx,m.x-.022*age,m.y-.025*age+.009*Math.sin(age*6+m.phase*5),m.r*1.7,m.r*2.7,'236,220,170',config.opacity*Math.sin(Math.PI*age));
      }
    }};
  };
})();
