/* A02 — low contrast horizontal highlights restricted to the existing sun path. */
(() => {
  const root = window.BTPLauncher;
  root.effects.reflections = function createReflections(config, helpers) {
    const rng = helpers.random(config.seed), [x,y,w,h] = config.area;
    const streaks = Array.from({length: config.count}, () => ({ x: x+rng()*w, y:y+rng()*h, length:config.minLength+rng()*(config.maxLength-config.minLength), phase:rng()*Math.PI*2 }));
    return { draw(ctx,t) {
      const W=ctx.canvas.width,H=ctx.canvas.height;
      ctx.save(); helpers.clipWater(ctx);
      for(const s of streaks) {
        const a = config.opacity * (.18+.82*(.5+.5*Math.sin(t*Math.PI*2/config.period+s.phase))**2);
        const xx=(s.x+.003*Math.sin(t*.3+s.phase))*W, yy=s.y*H, len=s.length*W;
        const g=ctx.createLinearGradient(xx-len/2,yy,xx+len/2,yy); g.addColorStop(0,'rgba(255,230,182,0)'); g.addColorStop(.5,`rgba(255,235,195,${a})`); g.addColorStop(1,'rgba(255,230,182,0)');
        ctx.fillStyle=g;ctx.fillRect(xx-len/2,yy,len,Math.max(1,H*.0015));
      }
      ctx.restore();
    }};
  };
})();
