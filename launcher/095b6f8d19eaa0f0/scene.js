/* Canvas 2D compositor. All effects use one normalized image-space transform.
   No release code, game state, WebGL, storage, timers or audio dependencies. */
(() => {
  'use strict';
  const root=window.BTPLauncher;
  function random(seed) { let s=seed>>>0; return () => { s=(Math.imul(s,1664525)+1013904223)>>>0; return s/4294967296; }; }
  function glow(ctx,x,y,rx,ry,rgb,alpha) {
    if(alpha<=0) return;
    const W=ctx.canvas.width,H=ctx.canvas.height;
    ctx.save();ctx.translate(x*W,y*H);ctx.scale(rx*W,ry*H);
    const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${rgb},${alpha})`);g.addColorStop(.45,`rgba(${rgb},${alpha*.5})`);g.addColorStop(1,`rgba(${rgb},0)`);
    ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  function clipWater(ctx) {
    const W=ctx.canvas.width,H=ctx.canvas.height;ctx.beginPath();
    for(const poly of root.config.water.polygons){poly.forEach(([x,y],i)=>i?ctx.lineTo(x*W,y*H):ctx.moveTo(x*W,y*H));ctx.closePath();}ctx.clip();
  }
  function initScene() {
    const image=document.getElementById('sceneImage'),canvas=document.getElementById('sceneEffects');
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)'), cfg=root.config.scene;
    let ctx;try{ctx=canvas.getContext('2d');}catch(e){return;} if(!ctx)return;
    let effects=[], frame=0, previous=0, elapsed=0, lastDraw=0, visible=true, loaded=false, failed=false;
    function clear(){ctx.clearRect(0,0,canvas.width,canvas.height);}
    function stop(){if(frame)cancelAnimationFrame(frame);frame=0;previous=0;}
    function canRun(){return loaded&&!failed&&visible&&!motion.matches&&!document.hidden;}
    function start(){if(canRun()&&!frame){previous=0;frame=requestAnimationFrame(tick);} }
    function tick(now){
      frame=0;if(!canRun()){if(motion.matches)clear();return;}
      if(previous)elapsed+=Math.min(.1,(now-previous)/1000);previous=now;
      if(now-lastDraw>=1000/cfg.fps-1){
        lastDraw=now;
        try{clear();for(const effect of effects)effect.draw(ctx,elapsed,image);}
        catch(e){failed=true;clear();console.warn('Launcher atmosphere disabled; static image remains.',e);return;}
      }
      frame=requestAnimationFrame(tick);
    }
    function resize(){
      if(!loaded||motion.matches||failed)return;
      const rect=canvas.getBoundingClientRect();if(!rect.width)return;
      const W=Math.min(cfg.maxRenderWidth,Math.round(rect.width*Math.min(window.devicePixelRatio||1,cfg.maxDpr)));
      const H=Math.round(W*cfg.height/cfg.width);
      if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;for(const e of effects)e.resize?.(W,H);}
    }
    function sync(){stop();if(motion.matches){clear();return;}resize();start();}
    function ready(){
      if(loaded||!image.naturalWidth)return;
      if(image.naturalWidth!==cfg.width||image.naturalHeight!==cfg.height){console.warn('Launcher image dimensions differ from mask calibration; static image used.');return;}
      try{effects=['water','reflections','mist','ambientLight','lanterns','smoke','particles'].filter(n=>root.config[n].enabled).map(n=>root.effects[n](root.config[n],{random,glow,clipWater}));loaded=true;resize();start();}
      catch(e){failed=true;clear();console.warn('Launcher atmosphere unavailable; static image remains.',e);}
    }
    window.addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
    if('IntersectionObserver' in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(canvas);}
    if(image.complete)ready();else image.addEventListener('load',ready,{once:true});
  }
  root.initScene=initScene;
})();
