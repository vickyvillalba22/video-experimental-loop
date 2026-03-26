setTimeout(() => {
  const hydra = new Hydra({ detectAudio: false })

  s0.init({ src: document.querySelectorAll('canvas')[0] })

  // pulso de fondo
  osc(10, 0.2, 0)
    .color(0.25, 0.25, 0.25)
    .add(src(s0))
    .out(o0)
}, 800)