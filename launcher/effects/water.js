/* A01 — small horizontal displacement, composited through an image-space mask.
   Canvas buffers are allocated only on resize, not every frame. */
(() => {
  const root = window.BTPLauncher;
  root.effects.water = function createWater(config) {
    const layer = document.createElement('canvas'), mask = document.createElement('canvas');
    const lc = layer.getContext('2d'), mc = mask.getContext('2d');
    let width = 0, height = 0;
    function resize(w,h) {
      width = w; height = h; layer.width = mask.width = w; layer.height = mask.height = h;
      const feather = config.featherPx * w / root.config.scene.width;
      mc.filter = `blur(${feather}px)`; mc.fillStyle = '#fff';
      for (const poly of config.polygons) {
        mc.beginPath(); poly.forEach(([x,y],i) => i ? mc.lineTo(x*w,y*h) : mc.moveTo(x*w,y*h)); mc.closePath(); mc.fill();
      }
      mc.filter = 'none';
      // Intersect the soft mask with the original polygons. No blur spills outside safe water.
      mc.globalCompositeOperation = 'destination-in'; mc.beginPath();
      for (const poly of config.polygons) { poly.forEach(([x,y],i) => i ? mc.lineTo(x*w,y*h) : mc.moveTo(x*w,y*h)); mc.closePath(); }
      mc.fill(); mc.globalCompositeOperation = 'source-over';
    }
    function draw(ctx,t,image) {
      const sx = image.naturalWidth, sy = image.naturalHeight;
      const strip = Math.max(2,Math.round(config.stripPx * width / sx));
      const amp = config.displacementPx * width / sx, phase = t * Math.PI * 2 / config.period;
      lc.clearRect(0,0,width,height); lc.globalCompositeOperation = 'source-over';
      const start = Math.floor(height * .46);
      for (let y = start; y < height; y += strip) {
        const sh = Math.min(strip,height-y), v = y/height;
        const shift = amp * (.62*Math.sin(v*95 + phase) + .38*Math.sin(v*171 - phase*.7));
        lc.drawImage(image, 0, y/height*sy, sx, sh/height*sy, shift, y, width, sh);
        // Fill the tiny exposed edge with static pixels, instead of wrapping opposite edges.
        if (shift > 0) lc.drawImage(image,0,y/height*sy,shift/width*sx,sh/height*sy,0,y,shift,sh);
        if (shift < 0) lc.drawImage(image,sx+shift/width*sx,y/height*sy,-shift/width*sx,sh/height*sy,width+shift,y,-shift,sh);
      }
      lc.globalCompositeOperation = 'destination-in'; lc.drawImage(mask,0,0);
      lc.globalCompositeOperation = 'source-over';
      ctx.save(); ctx.globalAlpha = config.opacity; ctx.drawImage(layer,0,0); ctx.restore();
    }
    return { resize, draw };
  };
})();
