// Foods without a colour (pineapple, watermelon...) are only asked for by name.
const FOODS = [
  { name: "apple", emoji: "🍎", color: "red" },
  { name: "strawberry", emoji: "🍓", color: "red" },
  { name: "cherries", emoji: "🍒", color: "red" },
  { name: "tomato", emoji: "🍅", color: "red" },
  { name: "banana", emoji: "🍌", color: "yellow" },
  { name: "lemon", emoji: "🍋", color: "yellow" },
  { name: "corn", emoji: "🌽", color: "yellow" },
  { name: "orange", emoji: "🍊", color: "orange" },
  { name: "carrot", emoji: "🥕", color: "orange" },
  { name: "pear", emoji: "🍐", color: "green" },
  { name: "broccoli", emoji: "🥦", color: "green" },
  { name: "cucumber", emoji: "🥒", color: "green" },
  { name: "grapes", emoji: "🍇", color: "purple" },
  { name: "eggplant", emoji: "🍆", color: "purple" },
  { name: "blueberries", emoji: "🫐", color: "blue" },
  { name: "pepper", emoji: "🫑", color: "green" },
  { name: "lettuce", emoji: "🥬", color: "green" },
  { name: "avocado", emoji: "🥑", color: "green" },
  { name: "pumpkin", emoji: "🎃", color: "orange" },
  { name: "potato", emoji: "🥔" },
  { name: "sweet potato", emoji: "🍠" },
  { name: "onion", emoji: "🧅" },
  { name: "garlic", emoji: "🧄" },
  { name: "mushroom", emoji: "🍄" },
  { name: "pineapple", emoji: "🍍" },
  { name: "watermelon", emoji: "🍉" },
  { name: "mango", emoji: "🥭" },
  { name: "peach", emoji: "🍑" },
  { name: "kiwi", emoji: "🥝" },
  { name: "coconut", emoji: "🥥" },
]

// Shape cookies, drawn in a 100x100 box.
const SHAPES = [
  { name: "circle", svg: '<circle cx="50" cy="50" r="43"/>' },
  {
    name: "square",
    svg: '<rect x="10" y="10" width="80" height="80" rx="6"/>',
  },
  { name: "triangle", svg: '<polygon points="50,9 94,90 6,90"/>' },
  { name: "diamond", svg: '<polygon points="50,4 90,50 50,96 10,50"/>' },
  {
    name: "star",
    svg: '<polygon points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38"/>',
  },
  {
    name: "heart",
    svg: '<path d="M50 90 C8 60 4 34 20 19 C32 8 46 14 50 29 C54 14 68 8 80 19 C96 34 92 60 50 90 Z"/>',
  },
]

const SWATCH = {
  red: "#e5484d",
  yellow: "#f7d038",
  green: "#4caf50",
  orange: "#f28c28",
  purple: "#8e5bd0",
  blue: "#3f7fd9",
}

// Animals are the monster's friends, they get a cuddle instead of being eaten.
// Ones with a sound can also be asked for as "Who says moo?".
const ANIMALS = [
  { name: "dog", emoji: "🐶", sound: "woof woof" },
  { name: "cat", emoji: "🐱", sound: "meow" },
  { name: "cow", emoji: "🐮", sound: "moo" },
  { name: "pig", emoji: "🐷", sound: "oink oink" },
  { name: "sheep", emoji: "🐑", sound: "baa" },
  { name: "horse", emoji: "🐴", sound: "neigh" },
  { name: "chicken", emoji: "🐔", sound: "cluck cluck" },
  { name: "duck", emoji: "🦆", sound: "quack quack" },
  { name: "frog", emoji: "🐸", sound: "ribbit" },
  { name: "lion", emoji: "🦁", sound: "roar" },
  { name: "bee", emoji: "🐝", sound: "buzz" },
  { name: "monkey", emoji: "🐵" },
  { name: "elephant", emoji: "🐘" },
  { name: "rabbit", emoji: "🐰" },
  { name: "fish", emoji: "🐟" },
  { name: "turtle", emoji: "🐢" },
  { name: "butterfly", emoji: "🦋" },
]

// Foods used for counting rounds, with their plural.
const COUNTABLE = {
  apple: "apples",
  banana: "bananas",
  strawberry: "strawberries",
  lemon: "lemons",
  orange: "oranges",
  pear: "pears",
  carrot: "carrots",
  tomato: "tomatoes",
  potato: "potatoes",
  mushroom: "mushrooms",
}

const NUMBER_WORDS = ["", "one", "two", "three", "four", "five"]
// Highest number he asks for. 5 is the most that works, the tray gets crowded.
const MAX_COUNT = 3

const FOODS_PER_ROUND = 3
// Each round picks one of these, so food comes up twice as often.
const ROUND_MIX = ["food", "food", "shape", "animal", "count"]

// A press that moves less than this many pixels is a tap, not a drag.
const TAP_SLOP = 12
const IDLE_REMINDER_MS = 10000
// After this many idle reminders in a row he stops asking and waits.
const MAX_REMINDERS = 3
const STARS_TO_WIN = 5
const CHEERS = ["Yum yum!", "Mmm, yummy!", "Thank you!", "Delicious!"]

// One of these is won at every party and kept on the start screen.
const STICKERS = [
  { emoji: "🦄", name: "unicorn" },
  { emoji: "🐞", name: "ladybug" },
  { emoji: "🌈", name: "rainbow" },
  { emoji: "🚀", name: "rocket" },
  { emoji: "🦖", name: "dinosaur" },
  { emoji: "🐳", name: "whale" },
  { emoji: "🌻", name: "sunflower" },
  { emoji: "🍦", name: "ice cream" },
  { emoji: "🐧", name: "penguin" },
  { emoji: "🎈", name: "balloon" },
  { emoji: "🦒", name: "giraffe" },
  { emoji: "🐙", name: "octopus" },
]
const STICKER_KEY = "feed-the-monster:stickers"
// Shape cookies get a random colour each round, it's prettier than plain biscuit.
const COOKIE_COLORS = [
  "#e0a458",
  "#f28c28",
  "#f7d038",
  "#8e5bd0",
  "#3f7fd9",
  "#e5484d",
  "#4caf50",
]

const monster = document.getElementById("monster")
const bubble = document.getElementById("bubble")
const tray = document.getElementById("tray")
const starsEl = document.getElementById("stars")

let roundKind = "food"
let target = null
let question = ""
let stars = 0
let busy = false
let need = 0 // counting rounds: how many he asked for
let fed = 0 // counting rounds: how many he has had
let misses = 0
let idleTimer
let reminders = 0

function pick(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function shuffle(list) {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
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
  line.pitch = 1.4
  speechSynthesis.speak(line)
}

let audio

// iPads only allow sound once it's been started from a tap, so the Play
// button calls this. Later sounds come from timers and would stay silent.
function unlockAudio() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return
  audio = audio || new AudioCtx()
  if (audio.state === "suspended") audio.resume()
}

function beep(freq, delay = 0, length = 0.12, type = "sine") {
  if (!audio) unlockAudio()
  if (!audio) return

  const osc = audio.createOscillator()
  const gain = audio.createGain()
  const t = audio.currentTime + delay
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.2, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + length)
  osc.connect(gain).connect(audio.destination)
  osc.start(t)
  osc.stop(t + length)
}

function playYum() {
  ;[523, 659, 784].forEach((f, i) => beep(f, i * 0.1))
}

function playYuck() {
  beep(220, 0, 0.2, "sawtooth")
  beep(160, 0.15, 0.25, "sawtooth")
}

function playParty() {
  ;[523, 659, 784, 1047, 784, 1047].forEach((f, i) => beep(f, i * 0.14, 0.2))
}

// ---- monster ----

function lookAt(x, y) {
  if (x == null) {
    monster.style.removeProperty("--px")
    monster.style.removeProperty("--py")
    return
  }
  const box = monster.getBoundingClientRect()
  const dx = x - (box.left + box.width / 2)
  const dy = y - (box.top + box.height * 0.3)
  const dist = Math.hypot(dx, dy) || 1
  const reach = Math.min(dist / 80, 1) * 60
  monster.style.setProperty("--px", `${(dx / dist) * reach}%`)
  monster.style.setProperty("--py", `${(dy / dist) * reach}%`)
}

function isOverMonster(x, y) {
  // Little hands aren't precise, so near the monster is good enough.
  const slack = 30
  const box = monster.getBoundingClientRect()
  return (
    x > box.left - slack &&
    x < box.right + slack &&
    y > box.top - slack &&
    y < box.bottom + slack
  )
}

function chomp() {
  monster.animate(
    [
      { transform: "scale(1, 1)" },
      { transform: "scale(1.08, 0.88)" },
      { transform: "scale(0.95, 1.06)" },
      { transform: "scale(1, 1)" },
    ],
    { duration: 350, iterations: 2 }
  )
}

function cuddle() {
  monster.animate(
    [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-6deg)" },
      { transform: "rotate(6deg)" },
      { transform: "rotate(0deg)" },
    ],
    { duration: 450, iterations: 2 }
  )

  const box = monster.getBoundingClientRect()
  const heart = document.createElement("span")
  heart.className = "heart"
  heart.textContent = "❤️"
  heart.style.left = `${box.left + box.width / 2}px`
  heart.style.top = `${box.top}px`
  heart.addEventListener("animationend", () => heart.remove())
  document.body.append(heart)
}

function shudder() {
  monster.animate(
    [
      { transform: "translateX(0)" },
      { transform: "translateX(-12px)" },
      { transform: "translateX(12px)" },
      { transform: "translateX(-8px)" },
      { transform: "translateX(0)" },
    ],
    { duration: 400 }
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

function showBubble(text, color, rings = 0) {
  bubble.replaceChildren()
  if (color) {
    const dot = document.createElement("span")
    dot.className = "dot"
    dot.style.background = SWATCH[color]
    bubble.append(dot)
  }
  bubble.append(text)
  // Counting rounds: one ring per food, filled in as she feeds him.
  if (rings) {
    const row = document.createElement("span")
    row.className = "rings"
    for (let i = 0; i < rings; i++) row.append(document.createElement("i"))
    bubble.append(row)
  }
}

function fillRing(n) {
  const ring = bubble.querySelectorAll(".rings i")[n - 1]
  if (ring) ring.className = "on"
}

// If she hasn't touched anything for a while, ask again, and from the
// second time on show her which one.
function startIdle() {
  clearTimeout(idleTimer)
  idleTimer = setTimeout(() => {
    if (busy || reminders >= MAX_REMINDERS) return
    reminders++
    say(question)
    if (reminders > 1) hint()
    startIdle()
  }, IDLE_REMINDER_MS)
}

// Never two foods of the same colour on the tray, so "something red" has
// exactly one right answer.
function pickFoods() {
  const colors = new Set()
  const foods = []
  for (const food of shuffle(FOODS)) {
    if (food.color && colors.has(food.color)) continue
    colors.add(food.color)
    foods.push(food)
    if (foods.length === FOODS_PER_ROUND) break
  }
  return foods
}

function newRound() {
  roundKind = pick(ROUND_MIX)
  misses = 0
  fed = 0

  let foods
  if (roundKind === "food") {
    foods = pickFoods()
  } else if (roundKind === "count") {
    // A tray of the same food, always with at least one more than he wants.
    const food = pick(FOODS.filter((f) => COUNTABLE[f.name] && f !== target))
    need = 1 + Math.floor(Math.random() * MAX_COUNT)
    foods = Array(MAX_COUNT + 1).fill(food)
  } else {
    foods = shuffle(roundKind === "shape" ? SHAPES : ANIMALS).slice(
      0,
      FOODS_PER_ROUND
    )
  }

  const last = target
  target = pick(foods.filter((food) => food !== last))

  // Half the time ask the harder way (by colour or by sound) if we can.
  const harder = Math.random() < 0.5
  let color = null
  let written = null
  if (roundKind === "count") {
    const what = need === 1 ? target.name : COUNTABLE[target.name]
    question = `Can I have ${NUMBER_WORDS[need]} ${what}?`
    written = `Can I have ${need} ${what}?`
  } else if (roundKind === "animal") {
    question =
      harder && target.sound
        ? `Who says ${target.sound}?`
        : `Where is the ${target.name}?`
  } else if (harder && target.color) {
    color = target.color
    question = `Can I have something ${color}?`
  } else {
    question = `Can I have the ${target.name}?`
  }

  showBubble(written || question, color, roundKind === "count" ? need : 0)
  const cookie = pick(COOKIE_COLORS)
  tray.replaceChildren(...foods.map((food) => makeFood(food, cookie)))
  busy = false
  reminders = 0
  say(question)
  startIdle()
}

// Bounce the right answer so she is never stuck.
function hint() {
  const el = [...tray.children].find(
    (child) =>
      child.getAttribute("aria-label") === target.name &&
      !child.classList.contains("eaten")
  )
  if (!el) return
  el.animate(
    [
      { transform: "translateY(0)" },
      { transform: "translateY(-18px)" },
      { transform: "translateY(0)" },
    ],
    { duration: 450, iterations: 3, delay: 400 }
  )
}

function makeFood(food, cookie) {
  const el = document.createElement("button")
  el.className = "food"
  if (food.svg) {
    el.innerHTML = `<svg viewBox="0 0 100 100" style="fill:${cookie}">${food.svg}</svg>`
  } else {
    el.textContent = food.emoji
  }
  el.setAttribute("aria-label", food.name)

  let dragging = false
  let moved = false
  let startX = 0
  let startY = 0
  let offset = "translate(0px, 0px)"

  el.addEventListener("pointerdown", (e) => {
    if (busy || el.classList.contains("fly")) return
    clearTimeout(idleTimer)
    dragging = true
    moved = false
    startX = e.clientX
    startY = e.clientY
    el.setPointerCapture(e.pointerId)
    el.classList.remove("back")
    el.classList.add("held")
    if (roundKind !== "animal") monster.classList.add("hungry")
  })

  el.addEventListener("pointermove", (e) => {
    if (!dragging) return
    const dx = e.clientX - startX
    const dy = e.clientY - startY
    if (Math.hypot(dx, dy) > TAP_SLOP) moved = true
    offset = `translate(${dx}px, ${dy}px)`
    el.style.transform = `${offset} scale(1.15)`
    lookAt(e.clientX, e.clientY)
  })

  function letGo() {
    dragging = false
    reminders = 0
    startIdle()
    el.classList.remove("held")
    monster.classList.remove("hungry")
    lookAt(null)
  }

  function goBack() {
    el.classList.add("back")
    el.style.transform = ""
  }

  // The food has reached the monster, by drag or by tap.
  function arrive() {
    if (busy) {
      goBack()
      return
    }
    if (food !== target) {
      goBack()
      wrongFood(food)
      return
    }
    if (roundKind === "animal") {
      el.classList.add("friend")
      el.style.transform = offset
    } else {
      el.classList.add("eaten")
      el.style.transform = `${offset} scale(0)`
    }
    rightFood()
  }

  // Dragging is hard at three, so a plain tap sends the food over by itself.
  function flyToMonster() {
    el.style.transform = ""
    const from = el.getBoundingClientRect()
    const to = monster.getBoundingClientRect()
    const dx = to.left + to.width / 2 - (from.left + from.width / 2)
    const dy = to.top + to.height * 0.62 - (from.top + from.height / 2)
    offset = `translate(${dx}px, ${dy}px)`

    el.classList.add("fly")
    el.style.transform = offset
    if (roundKind !== "animal") monster.classList.add("hungry")

    setTimeout(() => {
      el.classList.remove("fly")
      monster.classList.remove("hungry")
      arrive()
    }, 380)
  }

  el.addEventListener("pointerup", (e) => {
    if (!dragging) return
    letGo()

    if (!moved) {
      flyToMonster()
    } else if (isOverMonster(e.clientX, e.clientY)) {
      arrive()
    } else {
      goBack()
    }
  })

  el.addEventListener("pointercancel", () => {
    if (!dragging) return
    letGo()
    goBack()
  })

  return el
}

function rightFood() {
  if (roundKind === "count") {
    fed++
    fillRing(fed)
    if (fed < need) {
      // Not there yet, count this one out loud and wait for the next.
      chomp()
      beep(392 + fed * 60)
      say(NUMBER_WORDS[fed])
      return
    }
  }

  busy = true
  stars++
  drawStars()
  playYum()

  let cheer = pick(CHEERS)
  if (roundKind === "animal") {
    cuddle()
    cheer = target.sound
      ? `${target.sound}! Hello ${target.name}!`
      : `Hello ${target.name}!`
  } else {
    chomp()
    if (roundKind === "count") cheer = `${NUMBER_WORDS[need]}! ${cheer}`
  }

  if (stars >= STARS_TO_WIN) {
    setTimeout(party, 900)
  } else {
    say(cheer)
    setTimeout(newRound, 1900)
  }
}

function wrongFood(food) {
  shudder()
  misses++
  if (misses >= 2) hint()
  if (roundKind === "animal") {
    say(`That is the ${food.name}. ${question}`)
    return
  }
  playYuck()
  say(`Yuck! That is the ${food.name}. ${question}`)
}

function loadStickers() {
  try {
    return JSON.parse(localStorage.getItem(STICKER_KEY)) || []
  } catch {
    return []
  }
}

function earnSticker() {
  const sticker = pick(STICKERS)
  const all = [...loadStickers(), sticker.emoji].slice(-40)
  try {
    localStorage.setItem(STICKER_KEY, JSON.stringify(all))
  } catch {
    // private mode, she still sees it, it just isn't kept
  }

  const big = document.createElement("div")
  big.className = "sticker"
  big.textContent = sticker.emoji
  big.addEventListener("animationend", () => big.remove())
  document.body.append(big)
  return sticker
}

function showStickers() {
  const box = document.getElementById("stickers")
  if (!box) return
  const all = loadStickers()
  box.textContent = all.length ? all.join(" ") : ""
  box.hidden = !all.length
}

function party() {
  clearTimeout(idleTimer)
  tray.replaceChildren()
  const sticker = earnSticker()
  showBubble(`My tummy is full! You got a ${sticker.emoji}`)
  say(`My tummy is full! Thank you! You got a ${sticker.name} sticker!`)
  playParty()

  monster.animate(
    [
      { transform: "translateY(0)" },
      { transform: "translateY(-30px)" },
      { transform: "translateY(0)" },
    ],
    { duration: 500, iterations: 7, easing: "ease-in-out" }
  )

  for (let i = 0; i < 24; i++) {
    const bit = document.createElement("span")
    bit.className = "confetti"
    bit.textContent = pick(["⭐", "🎉", "💛", "🎈"])
    bit.style.left = `${Math.random() * 95}vw`
    bit.style.animationDelay = `${Math.random() * 1.2}s`
    bit.addEventListener("animationend", () => bit.remove())
    document.body.append(bit)
  }

  setTimeout(() => {
    stars = 0
    drawStars()
    newRound()
  }, 5200)
}

// ---- wiring ----

// Tap the monster or the bubble to hear the question again.
monster.addEventListener("click", () => question && !busy && say(question))
bubble.addEventListener("click", () => question && !busy && say(question))

document.addEventListener("contextmenu", (e) => e.preventDefault())

// Keep the screen on while she plays, a dimming iPad mid-flight ends the game.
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

showStickers()

document.getElementById("play").addEventListener("click", () => {
  unlockAudio()
  keepAwake()
  document.documentElement.requestFullscreen?.().catch(() => {})
  document.getElementById("start").remove()
  drawStars()
  newRound()
})
