new p5((p) => {
  let trail = []
  const MAX = 100

  p.setup = () => {
    p5canvas = p.createCanvas(window.innerWidth, window.innerHeight)
    p5canvas.hide()
    p.strokeWeight(5)
    p.stroke(255)
    p.noFill()
  }

  p.windowResized = () => {
    p.resizeCanvas(window.innerWidth, window.innerHeight)
  }

  p.draw = () => {
    p.background(0)

    // agrega la posición actual del mouse al rastro
    let last = trail[trail.length - 1] || { x: p.mouseX, y: p.mouseY }
    trail.push({
      x: p.lerp(last.x, p.mouseX, 0.4),
      y: p.lerp(last.y, p.mouseY, 0.4)
    })

    // limita la longitud del rastro
    if (trail.length > MAX) trail.shift()

    // dibuja el rastro como una curva continua
    p.beginShape()
    for (let i = 0; i < trail.length; i++) {
      p.curveVertex(trail[i].x, trail[i].y)
    }
    p.endShape()
  }
})