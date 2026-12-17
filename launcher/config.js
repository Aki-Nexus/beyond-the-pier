/* UI-001 tuning only. Positions are normalized [0..1] against the full image,
   not viewport coordinates. Durations in seconds, sizes in normalized image units
   except explicit *Px values (reference-image pixels at 2048px width). */
window.BTPLauncher = {
  config: {
    scene: { width: 2048, height: 1152, maxRenderWidth: 1536, maxDpr: 1.5, fps: 30 },
    menu: { introMs: 650, revealMs: 480, staggerMs: 65 },
    water: {
      enabled: true, opacity: .68, displacementPx: 3.2, stripPx: 12, featherPx: 11, period: 9,
      // Conservative water-only islands. Deliberately omit bobber, fishing line,
      // rocks, pier/boat and foreground reeds; untouched pixels use the original art.
      polygons: [
        [[.004,.473],[.135,.478],[.235,.473],[.261,.488],[.261,.516],[.232,.557],[.225,.614],[.004,.620]],
        [[.004,.644],[.183,.638],[.194,.671],[.210,.702],[.282,.708],[.315,.679],[.357,.637],[.391,.644],[.385,.708],[.342,.774],[.311,.834],[.325,.892],[.290,.934],[.004,.966]],
        [[.428,.706],[.455,.713],[.471,.749],[.503,.756],[.537,.786],[.526,.824],[.478,.856],[.442,.855],[.418,.817]],
        [[.553,.812],[.611,.807],[.665,.815],[.690,.824],[.699,.833],[.665,.839],[.613,.837],[.553,.831]]
      ]
    },
    reflections: { enabled: true, count: 15, seed: 872, opacity: .15, area: [.035,.505,.188,.19], period: 12, minLength: .009, maxLength: .039 },
    mist: { enabled: true, opacity: .085, period: 38, banks: [ [.085,.435,.145,.024], [.207,.438,.135,.020], [.318,.443,.095,.013] ] },
    ambientLight: { enabled: true, center: [.135,.162], radius: [.32,.34], opacity: .045 },
    lanterns: { enabled: true, period: 7, lights: [ [.605,.405,.009,.017,.19], [.648,.416,.009,.014,.14], [.430,.411,.006,.010,.10] ] },
    smoke: { enabled: true, origin: [.716,.283], count: 6, lifetime: 11, drift: -.035, rise: .105, opacity: .15, radius: .011 },
    particles: { enabled: true, count: 5, seed: 142, opacity: .27, area: [.72,.37,.22,.38], period: 28 },
    // Reserved for a future user-initiated audio toggle; no audio is loaded in V01.
    audio: { enabled: false }
  },
  effects: {}
};
