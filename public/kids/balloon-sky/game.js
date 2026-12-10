// Balloon Sky: balloons float up past a little plane, and she pops the ones
// she's asked for. Every round is just tapping, no dragging.

const COLORS = [
  { name: "red", hex: "#e5484d" },
  { name: "yellow", hex: "#f7d038" },
  { name: "green", hex: "#4caf50" },
  { name: "blue", hex: "#3f7fd9" },
  { name: "orange", hex: "#f28c28" },
  { name: "purple", hex: "#8e5bd0" },
  { name: "pink", hex: "#f472b6" },
]

// Numbers that go on the balloons. Add 6 to 9 when she's ready.
const NUMBERS = [1, 2, 3, 4, 5]
const NUMBER_WORDS = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
]

// Letters, with a word she knows for each. Swap in the letters of her name.
const LETTERS = {
  A: { word: "apple", emoji: "🍎" },
  B: { word: "ball", emoji: "⚽" },
  C: { word: "cat", emoji: "🐱" },
  D: { word: "dog", emoji: "🐶" },
  E: { word: "elephant", emoji: "🐘" },
  F: { word: "fish", emoji: "🐟" },
  M: { word: "moon", emoji: "🌙" },
  S: { word: "sun", emoji: "☀️" },
}

// Each round picks one of these. Repeat an entry to see it more, remove it to
// switch that kind off.
const ROUND_MIX = ["color", "color", "number", "letter", "count"]
// How many right pops finish a round.
const POPS_PER_ROUND = 3
// Counting rounds ask for between 2 and this many.
const MAX_COUNT = 4
const STARS_TO_WIN = 5

const MAX_BALLOONS = 5
const SPAWN_MS = 1300
// Seconds a balloon takes to float up the whole screen.
const RISE_SECONDS = [10, 14]
// How often a new balloon is one she's looking for.
const TARGET_CHANCE = 0.4
const IDLE_REMINDER_MS = 12000
const MAX_REMINDERS = 3
const PARTY_MS = 9000
const CHEERS = ["Hooray!", "Well done!", "Yay!", "You did it!"]

const sky = document.getElementById("sky")
const layer = document.getElementById("balloons")
const bubble = document.getElementById("bubble")
const starsEl = document.getElementById("stars")
const plane = document.getElementById("plane")

let kind = "color"
let target = null // a colour name, a number or a letter
let question = ""
let need = 0
let got = 0
let misses = 0
let stars = 0
let busy = false
let partying = false
let balloons = []
let spawnTimer
let idleTimer
let reminders = 0
let lastTime = 0

function pick(list) {
  return list[Math.floor(Math.random() * list.length)]
}

// ---- voice and sound ----

// Prefer a voice that lives on the device, online ones go silent on a plane.
let voice = null

function chooseVoice() {
  const english = speechSynthesis
    .getVoices()
    .filter((v) => /^en([-_]|$)/i.test(v.lang))
  const local = english.filter((v) => v.localService)
  const pool = local.length ? local : english
  const nice = ["Samantha", "Karen", "Moira", "Tessa", "Serena", "Daniel"]
  voice =
    pool.find((v) => nice.some((name) => v.name.includes(name))) ||
    pool.find((v) => v.default) ||
    pool[0] ||
    null
}

if ("speechSynthesis" in window) {
  chooseVoice()
  speechSynthesis.addEventListener?.("voiceschanged", chooseVoice)
}

function say(text) {
  if (!("speechSynthesis" in window)) return
  speechSynthesis.cancel()
  const line = new SpeechSynthesisUtterance(text)
  if (voice) line.voice = voice
  line.lang = voice ? voice.lang : "en-US"
  line.rate = 0.85
  line.pitch = 1.3
  speechSynthesis.speak(line)
}

let audio

// iPads only allow sound once it's been started from a tap.
function unlockAudio() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return
  audio = audio || new AudioCtx()
  if (audio.state === "suspended") audio.resume()
}

function beep(freq, delay = 0, length = 0.12, type = "sine") {
  if (!audio) return
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  const t = audio.currentTime + delay
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.18, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + length)
  osc.connect(gain).connect(audio.destination)
  osc.start(t)
  osc.stop(t + length)
}

// A short burst of filtered noise sounds a lot like a balloon.
function playPop() {
  if (!audio) return
  const length = Math.floor(audio.sampleRate * 0.12)
  const buffer = audio.createBuffer(1, length, audio.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++)
    data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 4

  const source = audio.createBufferSource()
  const filter = audio.createBiquadFilter()
  const gain = audio.createGain()
  source.buffer = buffer
  filter.type = "bandpass"
  filter.frequency.value = 1000 + Math.random() * 800
  gain.gain.value = 0.9
  source.connect(filter).connect(gain).connect(audio.destination)
  source.start()
}

function playRight(step) {
  beep(523 + step * 90, 0.05)
}

function playBoing() {
  if (!audio) return
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  const t = audio.currentTime
  osc.frequency.setValueAtTime(300, t)
  osc.frequency.exponentialRampToValueAtTime(150, t + 0.25)
  gain.gain.setValueAtTime(0.15, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3)
  osc.connect(gain).connect(audio.destination)
  osc.start(t)
  osc.stop(t + 0.3)
}

function playParty() {
  ;[523, 659, 784, 1047, 784, 1047].forEach((f, i) => beep(f, i * 0.14, 0.2))
}

// ---- balloons ----

function balloonSize() {
  return Math.round(Math.min(innerWidth * 0.2, innerHeight * 0.17, 150))
}

function describe(balloon) {
  if (kind === "number") return NUMBER_WORDS[balloon.label]
  if (kind === "letter") return balloon.label
  return balloon.color.name
}

function isTarget(balloon) {
  if (kind === "count") return true
  if (kind === "color") return balloon.color.name === target
  return balloon.label === target
}

// Pick a left edge that isn't right on top of a balloon that just set off.
function freeX(size) {
  const lanes = Math.max(3, Math.floor(innerWidth / (size * 1.15)))
  const laneWidth = innerWidth / lanes
  const busyLanes = new Set(
    balloons
      .filter((b) => b.y > innerHeight * 0.55)
      .map((b) => Math.floor((b.baseX + size / 2) / laneWidth))
  )
  const open = [...Array(lanes).keys()].filter((lane) => !busyLanes.has(lane))
  const lane = open.length ? pick(open) : Math.floor(Math.random() * lanes)
  return lane * laneWidth + (laneWidth - size) / 2
}

function spawn(wantTarget) {
  if (balloons.length >= (partying ? MAX_BALLOONS * 2 : MAX_BALLOONS)) return
  const size = balloonSize()
  let color = pick(COLORS)
  let label = null

  if (kind === "color" && !partying) {
    const others = COLORS.filter((c) => c.name !== target)
    color = wantTarget ? COLORS.find((c) => c.name === target) : pick(others)
  } else if (kind === "number" && !partying) {
    label = wantTarget ? target : pick(NUMBERS.filter((n) => n !== target))
  } else if (kind === "letter" && !partying) {
    label = wantTarget
      ? target
      : pick(Object.keys(LETTERS).filter((l) => l !== target))
  }

  const el = document.createElement("button")
  el.className = "balloon"
  el.style.setProperty("--size", `${size}px`)
  el.style.setProperty("--color", color.hex)
  el.setAttribute(
    "aria-label",
    label != null ? `${color.name} balloon ${label}` : `${color.name} balloon`
  )
  el.innerHTML = `
    <svg viewBox="0 0 100 170">
      <path class="string" d="M50 112 C40 130 60 145 48 168"/>
      <polygon class="body" points="44,112 56,112 50,103"/>
      <ellipse class="body" cx="50" cy="54" rx="44" ry="52"/>
      <ellipse class="shine" cx="34" cy="32" rx="9" ry="15" transform="rotate(25 34 32)"/>
    </svg>`
  if (label != null) {
    const text = document.createElement("span")
    text.className = "label"
    text.textContent = label
    el.append(text)
  }

  const [slow, fast] = RISE_SECONDS
  const seconds = partying ? slow * 0.6 : slow + Math.random() * (fast - slow)
  const balloon = {
    el,
    color,
    label,
    size,
    baseX: freeX(size),
    y: innerHeight + 10,
    speed: (innerHeight + size * 2) / seconds,
    phase: Math.random() * Math.PI * 2,
  }
  if (!partying && misses >= 2 && isTarget(balloon)) el.classList.add("glow")

  el.addEventListener("pointerdown", (e) => {
    e.preventDefault()
    tap(balloon)
  })
  balloons.push(balloon)
  layer.append(el)
  place(balloon, performance.now())
}

function place(balloon, now) {
  const sway = Math.sin(now / 1200 + balloon.phase) * 14
  balloon.el.style.transform = `translate3d(${balloon.baseX + sway}px, ${balloon.y}px, 0)`
}

function tick(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05)
  lastTime = now
  for (const balloon of balloons) {
    balloon.y -= balloon.speed * dt
    place(balloon, now)
  }
  // Gone off the top: let it go quietly.
  const gone = balloons.filter((b) => b.y < -b.size * 1.8)
  gone.forEach(remove)
  requestAnimationFrame(tick)
}

function remove(balloon) {
  balloons = balloons.filter((b) => b !== balloon)
  balloon.el.remove()
}

function spawnLoop() {
  clearTimeout(spawnTimer)
  if (partying) {
    spawn(false)
    spawnTimer = setTimeout(spawnLoop, 350)
    return
  }
  if (!busy) {
    // Always keep at least one she's looking for in the sky.
    const hasTarget = balloons.some(isTarget)
    spawn(!hasTarget || Math.random() < TARGET_CHANCE)
  }
  spawnTimer = setTimeout(spawnLoop, SPAWN_MS)
}

function burst(balloon) {
  const box = balloon.el.getBoundingClientRect()
  const cx = box.left + box.width / 2
  const cy = box.top + box.width * 0.55
  for (let i = 0; i < 10; i++) {
    const bit = document.createElement("span")
    bit.className = "bit"
    bit.style.background = balloon.color.hex
    bit.style.left = `${cx}px`
    bit.style.top = `${cy}px`
    sky.append(bit)
    const angle = (i / 10) * Math.PI * 2
    const reach = box.width * (0.6 + Math.random() * 0.5)
    bit
      .animate(
        [
          { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
          {
            transform: `translate(calc(-50% + ${Math.cos(angle) * reach}px), calc(-50% + ${Math.sin(angle) * reach}px)) scale(0.3)`,
            opacity: 0,
          },
        ],
        { duration: 550, easing: "ease-out" }
      )
      .finished.then(() => bit.remove())
  }
  return { x: cx, y: cy }
}

function showWord(text, at) {
  const word = document.createElement("span")
  word.className = "word"
  word.textContent = text
  word.style.left = `${at.x}px`
  word.style.top = `${at.y}px`
  word.addEventListener("animationend", () => word.remove())
  sky.append(word)
}

function pop(balloon) {
  const at = burst(balloon)
  remove(balloon)
  playPop()
  return at
}

function wobble(balloon) {
  balloon.el.animate(
    [
      { rotate: "0deg" },
      { rotate: "-14deg" },
      { rotate: "12deg" },
      { rotate: "-6deg" },
      { rotate: "0deg" },
    ],
    { duration: 500 }
  )
}

// ---- rounds ----

function drawStars() {
  starsEl.replaceChildren()
  for (let i = 0; i < STARS_TO_WIN; i++) {
    const star = document.createElement("span")
    star.textContent = "⭐"
    if (i < stars) star.className = "on"
    starsEl.append(star)
  }
}

function showBubble(parts, rings = 0) {
  bubble.replaceChildren(...parts)
  if (rings) {
    const row = document.createElement("span")
    row.className = "rings"
    for (let i = 0; i < rings; i++) row.append(document.createElement("i"))
    bubble.append(row)
  }
}

function span(className, text) {
  const el = document.createElement("span")
  el.className = className
  el.textContent = text
  return el
}

function newRound() {
  const last = target
  kind = pick(ROUND_MIX)
  got = 0
  misses = 0
  need = POPS_PER_ROUND

  // Let the old balloons float off fast, they belong to the last question.
  for (const balloon of balloons) balloon.speed *= 4

  if (kind === "color") {
    target = pick(COLORS.filter((c) => c.name !== last)).name
    question = `Pop the ${target} balloons!`
    const dot = span("dot", "")
    dot.style.background = COLORS.find((c) => c.name === target).hex
    showBubble([dot, `Pop ${target}!`], need)
  } else if (kind === "number") {
    target = pick(NUMBERS.filter((n) => n !== last))
    question = `Find the number ${NUMBER_WORDS[target]}!`
    showBubble(["Find ", span("big", String(target))], need)
  } else if (kind === "letter") {
    target = pick(Object.keys(LETTERS).filter((l) => l !== last))
    const { word, emoji } = LETTERS[target]
    question = `Find the letter ${target}! ${target} is for ${word}.`
    showBubble(["Find ", span("big", target), ` ${emoji}`], need)
  } else {
    target = null
    need = 2 + Math.floor(Math.random() * (MAX_COUNT - 1))
    question = `Pop ${NUMBER_WORDS[need]} balloons!`
    showBubble([`Pop `, span("big", String(need)), " 🎈"], need)
  }

  busy = false
  reminders = 0
  say(question)
  startIdle()
}

function startIdle() {
  clearTimeout(idleTimer)
  idleTimer = setTimeout(() => {
    if (busy || partying || reminders >= MAX_REMINDERS) return
    reminders++
    say(question)
    if (reminders > 1) glowTargets()
    startIdle()
  }, IDLE_REMINDER_MS)
}

function glowTargets() {
  if (kind === "count") return
  balloons.filter(isTarget).forEach((b) => b.el.classList.add("glow"))
}

function tap(balloon) {
  if (partying) {
    const at = pop(balloon)
    showWord(balloon.color.name, at)
    say(balloon.color.name)
    return
  }
  if (busy) {
    pop(balloon)
    return
  }
  reminders = 0
  startIdle()

  if (!isTarget(balloon)) {
    wobble(balloon)
    playBoing()
    misses++
    if (misses >= 2) glowTargets()
    const want = kind === "number" ? NUMBER_WORDS[target] : target
    say(`That's ${describe(balloon)}. Find ${want}!`)
    return
  }

  got++
  const at = pop(balloon)
  playRight(got)
  const ring = bubble.querySelectorAll(".rings i")[got - 1]
  if (ring) ring.className = "on"

  // Say what she popped, so she hears the word every time.
  const word = kind === "count" ? NUMBER_WORDS[got] : describe(balloon)
  showWord(kind === "count" ? String(got) : word, at)

  if (got < need) {
    say(word)
    return
  }

  busy = true
  stars++
  drawStars()
  say(`${word}! ${pick(CHEERS)}`)
  if (stars >= STARS_TO_WIN) setTimeout(party, 1400)
  else setTimeout(newRound, 2200)
}

function party() {
  partying = true
  clearTimeout(idleTimer)
  showBubble(["🎉 Balloon party! 🎉"])
  say("Balloon party! Pop them all!")
  playParty()
  spawnLoop()

  setTimeout(() => {
    partying = false
    stars = 0
    drawStars()
    newRound()
    spawnLoop()
  }, PARTY_MS)
}

// ---- wiring ----

bubble.addEventListener("click", () => question && !partying && say(question))

plane.addEventListener("pointerdown", () => {
  say("Zoom! Hello airplane!")
  beep(440, 0, 0.3, "triangle")
  beep(660, 0.2, 0.3, "triangle")
  plane.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(-360deg)" }],
    {
      duration: 1200,
      easing: "ease-in-out",
    }
  )
})

document.addEventListener("contextmenu", (e) => e.preventDefault())

// Keep the screen on while she plays.
async function keepAwake() {
  try {
    await navigator.wakeLock?.request("screen")
  } catch {
    // not supported or not allowed, the game still works
  }
}

document.addEventListener("visibilitychange", () => {
  if (
    document.visibilityState === "visible" &&
    !document.getElementById("start")
  )
    keepAwake()
})

document.getElementById("play").addEventListener("click", () => {
  unlockAudio()
  keepAwake()
  document.documentElement.requestFullscreen?.().catch(() => {})
  document.getElementById("start").remove()
  drawStars()
  newRound()
  spawnLoop()
  lastTime = performance.now()
  requestAnimationFrame(tick)
})
