let init = () => {
  let gameLoopAnimationFrame = null

  const gameLoop = () => {
    const gamepads = navigator.getGamepads().filter(gamepads => !!gamepads)
    const gamepad = gamepads[0]

    gamepad.buttons.forEach((button, buttonIndex) => {
      if (button.pressed) {
        console.log(`Button pressed at index ${buttonIndex}:`, button)
      }
    })

    gameLoopAnimationFrame = requestAnimationFrame(gameLoop)
  }

  window.addEventListener('gamepadconnected', event => {
    const {
      index,
      id,
      buttons,
      axes
    } = event.gamepad

    console.log(`Gamepad connected at index ${index}: ${id}. ${buttons.length} buttons, ${axes.length} axes.`)
    console.log('Buttons:', buttons)
    console.log('Axes:', axes)

    if (gameLoopAnimationFrame === null)
      gameLoopAnimationFrame = requestAnimationFrame(gameLoop)
  })

  window.addEventListener('gamepaddisconnected', event => {
      const {
        index,
        id
      } = event.gamepad

      console.log(`Gamepad disconnected at index ${index}: ${id}.`)

      if (gameLoopAnimationFrame !== null)
        cancelAnimationFrame(gameLoopAnimationFrame)
  })
}

init()
