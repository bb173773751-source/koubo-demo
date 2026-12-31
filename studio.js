let loadingFilm;function loadPreviewFilm(v){if(v.src)return Promise.resolve();if(!loadingFilm)loadingFilm=import('./exhibit-36-6bfba1abdd.js').then(m=>{v.src=URL.createObjectURL(m.preview())}).finally(()=>loadingFilm=null);return loadingFilm}
// This static site has no account, API calls, job runner, editor or file picker.
const find = (sel) => document.querySelector(sel)
const all = (sel) => [...document.querySelectorAll(sel)]
const video = find("#film")
video.addEventListener('contextmenu',e=>e.preventDefault())
const screens = new Map(all("[data-page]").map((el) => [el.dataset.page, el]))
const menu = find("#mainNav")
const menuButton = find(".mobileMenu")
const main = find("main")
find('#galleryTile').onclick=()=>location.assign('./cases.html')
let tipTimer
function notice(message) {
  find("#notice").textContent = message
  clearTimeout(tipTimer)
  tipTimer = setTimeout(() => (find("#notice").textContent = ""), 2400)
}
function pauseOthers(keep = null) {
  for (const media of all("audio,video")) if (media !== keep) media.pause()
}
function expand(on) {
  menuButton.setAttribute("aria-expanded", String(on))
  menu.classList.toggle("expanded", on)
}
function show() {
  const key = location.hash.slice(1)
  const page = screens.get(key) || screens.get("home")
  pauseOthers()
  expand(false)
  for (const item of screens.values()) item.hidden = item !== page
  for (const b of menu.children) {
    const match = b.dataset.go === page.dataset.section
    b.classList.toggle("selected", match)
    if (match) b.setAttribute("aria-current", "page")
    else b.removeAttribute("aria-current")
  }
  find("#current").textContent = page.dataset.name
  document.title = page.dataset.name + " · AI 爆款视频工厂"
  window.scrollTo(0, 0)
  if(page.dataset.page==='works')loadPreviewFilm(video).catch(()=>notice('样片加载失败，请刷新重试'))
  main.focus({ preventScroll: true })
}
function navigate(id) {
  if (!screens.has(id)) return
  const hash = id === "home" ? "" : "#" + id
  if (location.hash !== hash) history.pushState(null, "", location.pathname + hash)
  show()
}
function selectTab(deck, i, top) {
  pauseOthers()
  for (const b of deck.querySelectorAll(":scope > div > [data-tab]")) {
    const on = Number(b.dataset.tab) === i
    b.classList.toggle("on", on)
    b.setAttribute("aria-pressed", String(on))
  }
  for (const pane of deck.querySelectorAll(":scope > [data-pane]"))
    pane.hidden = Number(pane.dataset.pane) !== i
  if (top) {
    window.scrollTo(0, 0)
    deck.querySelector("[data-tab].on").focus({ preventScroll: true })
  }
}
menuButton.addEventListener("click", () => expand(!menu.classList.contains("expanded")))
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") expand(false)
})
document.addEventListener("click", async (e) => {
  const b = e.target.closest("button")
  if (!b || b.disabled) return
  if (b.hasAttribute("data-go")) {
    navigate(b.dataset.go)
    if (b.dataset.go === "assets")
      selectTab(screens.get("assets").querySelector("[data-deck]"), Number(b.dataset.category || 0), false)
    if (b.closest(".recentSounds"))
      screens
        .get(b.dataset.go)
        .querySelector("audio")
        .play()
        .catch(() => notice("点击播放器试听"))
    if (b.dataset.go === "works" && b.closest(".overview")) {
      try{await loadPreviewFilm(video)}catch{return notice('样片加载失败，请刷新重试')} if(location.hash!=='#works')return;video.currentTime = 0
      video.play().catch(() => notice("请点播放器继续"))
    }
  }
  if (b.hasAttribute("data-tab")) selectTab(b.closest("[data-deck]"), Number(b.dataset.tab), false)
  if (b.hasAttribute("data-change")) selectTab(b.closest("[data-deck]"), Number(b.dataset.change), true)
  if (b.hasAttribute("data-at")) {
    if (location.hash !== "#works") navigate("works")
    try{await loadPreviewFilm(video)}catch{return notice('样片加载失败，请刷新重试')} if(location.hash!=='#works')return;video.currentTime = Number(b.dataset.at)
    video.scrollIntoView({ block: "center" })
    video.play().catch((e) => {
      if (e.name !== "AbortError") notice("请点播放器继续，或从案例库播放")
    })
  }
})
find("#copy").onclick = async () => {
  const address = new URL("./", location.href).href
  try {
    await navigator.clipboard.writeText(address)
    notice("工作台链接已复制")
  } catch {
    window.prompt("长按复制工作台链接", address)
  }
}
for (const media of all("video,audio")) {
  media.addEventListener("play", () => pauseOthers(media))
  media.addEventListener("error", () => notice("加载失败，请检查网络或用系统浏览器打开"))
}
window.addEventListener("hashchange", show)
window.addEventListener("pagehide", () => pauseOthers())
if ("scrollRestoration" in history) history.scrollRestoration = "manual"
show()
