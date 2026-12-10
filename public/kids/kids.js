// Shared by every game on the kids page: offline support and a home button.
;(() => {
  if (location.protocol === "file:") return

  // Caches the games so they still work in airplane mode.
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("/kids/sw.js", { scope: "/kids/" })
      .catch(() => {})
  }

  if (document.body.dataset.home === "none") return

  // Little fingers tap everything, so going home needs a one second hold.
  const HOLD_MS = 1000
  const style = document.createElement("style")
  style.textContent = `
    .kids-home {
      position: fixed; top: 10px; left: 10px; z-index: 20;
      width: 52px; height: 52px; padding: 0; border: 0; border-radius: 50%;
      background: rgba(255, 255, 255, 0.75); font-size: 26px; cursor: pointer;
      touch-action: none; -webkit-tap-highlight-color: transparent;
    }
    .kids-home svg { position: absolute; inset: 0; transform: rotate(-90deg); pointer-events: none; }
    .kids-home circle { fill: none; stroke: #2f3e46; stroke-width: 4; stroke-dasharray: 151; stroke-dashoffset: 151; }
    .kids-home.holding circle { stroke-dashoffset: 0; transition: stroke-dashoffset ${HOLD_MS}ms linear; }
  `
  document.head.append(style)

  const button = document.createElement("button")
  button.className = "kids-home"
  button.setAttribute("aria-label", "Hold to go home")
  button.innerHTML =
    '🏠<svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/></svg>'
  document.body.append(button)

  let timer
  const cancel = () => {
    clearTimeout(timer)
    button.classList.remove("holding")
  }
  button.addEventListener("pointerdown", (e) => {
    e.preventDefault()
    e.stopPropagation()
    button.classList.add("holding")
    timer = setTimeout(() => {
      location.href = "/kids/play/index.html"
    }, HOLD_MS)
  })
  button.addEventListener("pointerup", cancel)
  button.addEventListener("pointerleave", cancel)
  button.addEventListener("pointercancel", cancel)
})()
