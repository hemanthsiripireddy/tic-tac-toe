const Input = (() => {
  const keys = {};
  const mouse = { x: 450, y: 300, down: false, clicked: false };

  function init(canvas) {
    window.addEventListener('keydown', e => {
      keys[e.code] = true;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', e => { keys[e.code] = false; });

    canvas.addEventListener('mousemove', e => {
      const r = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) * (canvas.width  / r.width);
      mouse.y = (e.clientY - r.top)  * (canvas.height / r.height);
    });

    window.addEventListener('mousedown', e => {
      if (e.button !== 0) return;
      mouse.down = true;
      mouse.clicked = true;
    });

    window.addEventListener('mouseup', e => {
      if (e.button !== 0) return;
      mouse.down = false;
    });

    canvas.addEventListener('contextmenu', e => e.preventDefault());
  }

  function consumeClick() {
    const c = mouse.clicked;
    mouse.clicked = false;
    return c;
  }

  function isDown(code) { return !!keys[code]; }

  return { init, consumeClick, isDown, mouse };
})();
