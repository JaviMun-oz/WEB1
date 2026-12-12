import './style.css'

const encounters = [
  { name: 'Pikachu', type: 'Electric type · City parks', number: '025', symbol: '⚡', tone: 'electric', accent: 'text-accent-ink dark:text-pikachu', position: 'left-1/2 top-[42%]' },
  { name: 'Eevee', type: 'Normal type · Neighborhoods', number: '133', symbol: '✳', tone: 'normal', accent: 'text-pokeball', position: 'left-[48%] top-[39%]' },
  { name: 'Bulbasaur', type: 'Grass type · Green spaces', number: '001', symbol: '❋', tone: 'grass', accent: 'text-ar-ink dark:text-ar', position: 'left-[53%] top-[45%]' },
]

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen overflow-x-clip bg-surface text-ink selection:bg-pikachu selection:text-midnight motion-safe:transition-colors motion-safe:duration-300 motion-reduce:transition-none">
    <header class="relative z-20 border-b border-line bg-surface/90 backdrop-blur-xl">
      <nav class="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-8 lg:px-12" aria-label="Main navigation">
        <a class="flex items-center gap-2.5 text-[15px] font-bold tracking-tight" href="#home" aria-label="PokéLens AR home">
          <span class="brand-mark" aria-hidden="true"><span></span></span><span>PokéLens <span class="font-medium text-subtle">AR</span></span>
        </a>
        <div class="flex flex-1 items-center justify-end gap-2 sm:gap-3">
          <button id="theme-toggle" class="theme-toggle inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface-raised text-ink motion-safe:transition-colors hover:border-ar" type="button" aria-label="Dark mode" aria-pressed="false" title="Switch color theme"><span aria-hidden="true">☾</span><span class="sr-only">Dark mode</span></button>
          <button class="menu-toggle inline-flex size-10 items-center justify-center rounded-full border border-line text-ink md:hidden" type="button" aria-expanded="false" aria-controls="site-menu" aria-label="Open navigation menu"><span aria-hidden="true">☰</span></button>
          <div id="site-menu" class="site-menu" data-open="false">
            <a class="motion-safe:transition-colors" href="#experience">Experience</a><a class="motion-safe:transition-colors" href="#features">Features</a><a class="motion-safe:transition-colors" href="#sightings">Pokédex</a><a class="nav-cta motion-safe:transition-colors" href="#discover">Discover the glasses <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </nav>
    </header>

    <main id="main-content" tabindex="-1">
      <section id="home" class="hero-section scroll-mt-20 md:scroll-mt-24 relative isolate mx-auto grid max-w-7xl items-center gap-6 px-5 pb-14 pt-10 sm:gap-8 sm:px-8 sm:pb-20 sm:pt-14 md:min-h-[690px] md:grid-cols-[1fr_1.05fr] md:pt-12 lg:px-12 lg:pb-24">
        <div class="hero-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true"></div>
        <div class="relative z-10 max-w-2xl">
          <p class="mb-6 inline-flex items-center gap-2 rounded-full border border-ar/25 bg-ar/5 px-3.5 py-2 text-[10px] font-semibold tracking-[.17em] text-ar-ink uppercase"><span class="size-1.5 rounded-full bg-ar shadow-[0_0_12px_#38bdf8]"></span> A new way to see the familiar</p>
          <h1 class="max-w-[740px] text-[clamp(2.75rem,8vw,6.6rem)] leading-[.94] font-semibold tracking-[-.075em]">Your world.<br><span class="text-accent-ink">Now with Pokémon.</span></h1>
          <p class="mt-7 max-w-lg text-base leading-7 text-muted sm:text-lg sm:leading-8">Meet PokéLens AR: lightweight smart glasses that bring real-time Pokémon encounters into the places you already love.</p>
          <div class="mt-8 flex flex-wrap items-center gap-4">
            <a class="button-primary motion-safe:transition-all motion-safe:hover:-translate-y-0.5" href="#experience">Step into a new reality <span aria-hidden="true">↘</span></a>
            <a class="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-medium text-ink motion-safe:transition-colors hover:text-accent-ink" href="#features">See what’s possible <span aria-hidden="true">→</span></a>
          </div>
          <p class="mt-7 text-[10px] font-semibold tracking-[.16em] text-subtle uppercase">PokéLens AR <span class="mx-2 text-subtle">·</span> A fictional product concept <span class="mx-2 text-subtle">·</span> €349</p>
        </div>

        <div class="hero-visual relative mx-auto aspect-square w-full max-w-[650px]" role="img" aria-label="Illustration of the PokéLens AR smart glasses surrounded by a holographic field">
          <div class="hero-visual-grid absolute inset-0 rounded-full"></div>
          <div class="hero-ring ring-outer absolute inset-[4%] rounded-full"></div><div class="hero-ring ring-inner absolute inset-[16%] rounded-full"></div>
          <div class="hero-disc absolute inset-[24%] rounded-full"></div>
          <span class="hero-star motion-safe:animate-twinkle motion-reduce:animate-none absolute left-[20%] top-[30%] text-3xl text-pikachu" aria-hidden="true">✦</span><span class="hero-star motion-safe:animate-twinkle motion-reduce:animate-none absolute right-[17%] top-[25%] text-2xl text-ar" aria-hidden="true">✧</span><span class="hero-star motion-safe:animate-twinkle motion-reduce:animate-none absolute bottom-[20%] right-[22%] text-xl text-pokeball" aria-hidden="true">✦</span>
          <div class="glasses-art motion-safe:animate-pokelens-enter motion-reduce:animate-none absolute left-1/2 top-1/2 w-[94%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <svg viewBox="0 0 760 340" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs><linearGradient id="frame" x1="110" y1="70" x2="645" y2="290" gradientUnits="userSpaceOnUse"><stop stop-color="#F8FAFC"/><stop offset=".48" stop-color="#AAB9C9"/><stop offset="1" stop-color="#64748B"/></linearGradient><linearGradient id="lens" x1="170" y1="111" x2="355" y2="257" gradientUnits="userSpaceOnUse"><stop stop-color="#38BDF8" stop-opacity=".37"/><stop offset=".55" stop-color="#101827" stop-opacity=".68"/><stop offset="1" stop-color="#0B1220" stop-opacity=".92"/></linearGradient><linearGradient id="lens2" x1="405" y1="111" x2="590" y2="257" gradientUnits="userSpaceOnUse"><stop stop-color="#38BDF8" stop-opacity=".24"/><stop offset=".52" stop-color="#101827" stop-opacity=".66"/><stop offset="1" stop-color="#0B1220" stop-opacity=".9"/></linearGradient><filter id="blur"><feGaussianBlur stdDeviation="8"/></filter></defs>
              <ellipse cx="380" cy="287" rx="255" ry="17" fill="#38BDF8" fill-opacity=".2" filter="url(#blur)"/>
              <path d="M94 118 69 102c-18-11-40-7-51 9-9 12-10 29-3 43l39 76c8 16 24 26 42 27l38 1" stroke="url(#frame)" stroke-width="15" stroke-linecap="round"/>
              <path d="m666 118 25-16c18-11 40-7 51 9 9 12 10 29 3 43l-39 76c-8 16-24 26-42 27l-38 1" stroke="url(#frame)" stroke-width="15" stroke-linecap="round"/>
              <path d="M112 99c10-20 29-32 52-32h137c42 0 76 31 79 72l4 55c3 42-30 78-72 78H173c-32 0-60-20-70-50l-22-65c-7-20 8-46 31-58Z" fill="url(#lens)" stroke="url(#frame)" stroke-width="13"/>
              <path d="M648 99c-10-20-29-32-52-32H459c-42 0-76 31-79 72l-4 55c-3 42 30 78 72 78h139c32 0 60-20 70-50l22-65c7-20-8-46-31-58Z" fill="url(#lens2)" stroke="url(#frame)" stroke-width="13"/>
              <path d="M376 131c8-17 20-26 39-26h20" stroke="url(#frame)" stroke-width="12" stroke-linecap="round"/>
              <path d="M161 104c29-13 65-10 94-8" stroke="#BAF0FF" stroke-opacity=".8" stroke-width="4" stroke-linecap="round"/>
              <path d="M501 96c26-3 58-1 84 10" stroke="#BAF0FF" stroke-opacity=".58" stroke-width="4" stroke-linecap="round"/>
              <circle cx="340" cy="135" r="5" fill="#38BDF8"/><circle cx="420" cy="135" r="5" fill="#38BDF8"/>
            </svg>
          </div>
          <div class="floating-label absolute left-[5%] top-[58%] hidden rounded-xl border border-line bg-surface-raised/90 px-4 py-3 shadow-xl backdrop-blur md:block"><span class="block text-[9px] font-semibold tracking-[.16em] text-subtle uppercase">Field of view</span><span class="mt-1 block text-sm font-medium">Your world, expanded</span></div>
          <div class="floating-label absolute right-[4%] top-[20%] hidden rounded-xl border border-ar/30 bg-surface-raised/90 px-4 py-3 shadow-xl backdrop-blur md:block"><span class="block text-[9px] font-semibold tracking-[.16em] text-ar-ink uppercase">Live encounter</span><span class="mt-1 flex items-center gap-2 text-sm font-medium"><span class="size-2 rounded-full bg-pikachu"></span> Nearby Pokémon</span></div>
        </div>
        <a href="#experience" class="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] font-semibold tracking-[.17em] text-subtle uppercase md:flex">Scroll to explore <span class="text-base text-ar" aria-hidden="true">↓</span></a>
      </section>

      <section class="border-y border-line bg-surface-raised" aria-label="Product highlights"><div class="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-5 py-6 sm:gap-y-7 sm:px-8 sm:py-8 md:grid-cols-4 lg:px-12">
        <div class="border-line md:border-r md:pl-4"><p class="text-base font-semibold tracking-tight text-ink sm:text-lg">Real-time AR</p><p class="mt-1 text-[11px] leading-5 text-subtle sm:text-xs">Encounters in your surroundings</p></div><div class="border-line md:border-r md:pl-6 lg:pl-8"><p class="text-base font-semibold tracking-tight text-ink sm:text-lg">Gesture catching</p><p class="mt-1 text-[11px] leading-5 text-subtle sm:text-xs">Reach out and make your move</p></div><div class="border-line md:border-r md:pl-6 lg:pl-8"><p class="text-base font-semibold tracking-tight text-ink sm:text-lg">Live Pokédex</p><p class="mt-1 text-[11px] leading-5 text-subtle sm:text-xs">Discover who’s close by</p></div><div class="md:pl-6 lg:pl-8"><p class="text-base font-semibold tracking-tight text-ink sm:text-lg">Companion mode</p><p class="mt-1 text-[11px] leading-5 text-subtle sm:text-xs">Bring a partner along</p></div>
      </div></section>

      <section id="experience" class="scroll-mt-20 md:scroll-mt-24 mx-auto grid max-w-7xl gap-9 px-5 py-16 sm:gap-12 sm:px-8 md:grid-cols-[.8fr_1.2fr] md:items-center md:py-24 lg:px-12 lg:py-32">
        <div><p class="eyebrow">A little more wonder</p><h2 class="section-title">The world is your <span class="text-accent-ink">playground.</span></h2><p class="mt-6 max-w-md text-sm leading-7 text-muted sm:text-base">Put on PokéLens and the ordinary takes on a new kind of magic. Look around, find a Pokémon nearby, and let your next little adventure unfold right where you are.</p><a class="text-link motion-safe:transition-all mt-7 inline-flex items-center gap-3" href="#sightings">See who you might meet <span aria-hidden="true">↗</span></a></div>
        <div class="experience-card relative min-h-[350px] overflow-hidden rounded-3xl border border-line p-6 sm:min-h-[420px] sm:p-9">
          <div class="scene-grid absolute inset-0 opacity-60" aria-hidden="true"></div><div class="scene-sun absolute right-[18%] top-[10%] size-36 rounded-full bg-pikachu/10 blur-3xl" aria-hidden="true"></div>
          <div class="relative z-10 flex items-start justify-between"><span class="rounded-full border border-line bg-surface/75 px-3 py-1.5 text-[9px] font-semibold tracking-[.16em] text-muted uppercase">Companion mode</span><span class="flex items-center gap-2 text-xs text-muted"><i class="size-1.5 rounded-full bg-emerald-400"></i> Connected</span></div>
          <div class="street-scene absolute inset-x-0 bottom-0 h-[55%]" aria-hidden="true"><span class="building building-one"></span><span class="building building-two"></span><span class="building building-three"></span><span class="street-line"></span><span class="scene-pokemon motion-safe:animate-bob motion-reduce:animate-none">⚡</span></div>
          <div class="absolute bottom-6 left-5 right-5 z-10 flex items-end justify-between sm:bottom-8 sm:left-9 sm:right-9"><div><p class="text-[9px] font-semibold tracking-[.17em] text-ar-ink uppercase">A friend is nearby</p><p class="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">Pikachu, let’s go.</p></div><span class="grid size-11 place-items-center rounded-full border border-line bg-surface/65 text-lg text-ink backdrop-blur" aria-hidden="true">↗</span></div>
        </div>
      </section>

      <section id="features" class="scroll-mt-20 md:scroll-mt-24 bg-surface-raised py-16 text-ink sm:py-20 md:py-28">
        <div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"><div class="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p class="eyebrow">Made for the moment</p><h2 class="section-title">A new lens on <span class="text-accent-ink">every day.</span></h2></div><p class="max-w-md text-sm leading-7 text-muted">Thoughtful technology gives you just enough to make each discovery feel effortless, immersive, and unmistakably yours.</p></div>
          <div class="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            <article class="feature-card border border-line bg-surface text-ink"><div class="feature-icon text-ar-ink dark:text-ar" aria-hidden="true">◎</div><p class="mt-10 text-[10px] font-semibold tracking-[.16em] text-ar-ink dark:text-ar uppercase">01 · See</p><h3 class="mt-3 text-2xl font-semibold tracking-tight">Real-time encounters</h3><p class="mt-3 text-sm leading-6 text-muted">Pokémon appear in your surroundings through a clear, comfortable AR display that feels part of the world.</p><div class="feature-visual viewfinder" aria-hidden="true"><span class="viewfinder-corner"></span><span class="viewfinder-center">✦</span><span class="viewfinder-tag">POKÉMON FOUND</span></div></article>
            <article class="feature-card border border-line bg-surface-raised text-ink"><div class="feature-icon text-pokeball-ink" aria-hidden="true">◉</div><p class="mt-10 text-[10px] font-semibold tracking-[.16em] text-pokeball-ink uppercase">02 · Catch</p><h3 class="mt-3 text-2xl font-semibold tracking-tight">Gesture-based catching</h3><p class="mt-3 text-sm leading-6 text-muted">A simple, intuitive gesture lets you try a catch and feel right in the middle of the action.</p><div class="feature-visual catch-visual" aria-hidden="true"><span class="catch-ball"><i></i></span><span class="catch-trail"></span><span class="catch-spark">✦</span></div></article>
            <article class="feature-card border border-line bg-surface-raised text-ink sm:last:col-span-2 lg:last:col-span-1"><div class="feature-icon text-ar-ink dark:text-ar" aria-hidden="true">⌖</div><p class="mt-10 text-[10px] font-semibold tracking-[.16em] text-ar-ink dark:text-ar uppercase">03 · Discover</p><h3 class="mt-3 text-2xl font-semibold tracking-tight">A living Pokédex</h3><p class="mt-3 text-sm leading-6 text-muted">Keep track of the Pokémon you’ve met and discover which new faces may be just around the corner.</p><div class="feature-visual dex-visual" aria-hidden="true"><div class="dex-tile"><span>⚡</span><small>PIKACHU · #025</small></div><div class="dex-lines"><i></i><i></i><i></i></div></div></article>
          </div>
        </div>
      </section>

      <section id="sightings" class="scroll-mt-20 md:scroll-mt-24 relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 md:py-28 lg:px-12">
        <div class="absolute right-0 top-10 -z-10 size-72 rounded-full bg-ar/5 blur-3xl" aria-hidden="true"></div><div class="flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p class="eyebrow">The neighborhood Pokédex</p><h2 class="section-title">Who’s out <span class="text-accent-ink">there?</span></h2></div><p class="max-w-md text-sm leading-7 text-muted">Every place has its own surprises. Here are a few familiar faces you could imagine meeting along the way.</p></div>
        <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${encounters.map((pokemon) => `<article class="encounter-card tone-${pokemon.tone} motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-reduce:transition-none relative min-h-[290px] overflow-hidden rounded-2xl border border-line p-6"><span class="absolute right-5 top-5 text-[10px] font-semibold tracking-[.15em] text-subtle">Nº ${pokemon.number}</span><div class="encounter-orbit absolute -right-8 top-8 size-52 rounded-full border border-line" aria-hidden="true"></div><div class="encounter-orbit absolute -right-2 top-14 size-40 rounded-full border border-line" aria-hidden="true"></div><div class="absolute ${pokemon.position} -translate-x-1/2 -translate-y-1/2 text-7xl drop-shadow-[0_12px_20px_#0008]" aria-hidden="true">${pokemon.symbol}</div><div class="absolute bottom-6 left-6"><h3 class="text-2xl font-semibold tracking-tight text-ink">${pokemon.name}</h3><p class="mt-1 text-xs text-muted">${pokemon.type}</p></div><span class="absolute bottom-7 right-6 ${pokemon.accent} text-lg" aria-hidden="true">↗</span></article>`).join('')}</div>
        <p class="mt-5 text-center text-[10px] leading-5 text-subtle">Pokémon names and characters are shown for an unofficial educational fan project. Encounters shown are illustrative.</p>
      </section>

      <section id="discover" class="scroll-mt-20 md:scroll-mt-24 mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20 md:pb-28 lg:px-12">
        <div class="cta-panel relative overflow-hidden rounded-[2rem] border border-ar/30 px-6 py-12 text-center text-ink sm:px-12 sm:py-16">
          <div class="cta-glow absolute -right-12 -top-32 size-96 rounded-full bg-ar/15 blur-3xl" aria-hidden="true"></div><div class="cta-glow absolute -bottom-48 -left-20 size-96 rounded-full bg-pikachu/10 blur-3xl" aria-hidden="true"></div>
          <div class="relative mx-auto max-w-2xl"><span class="mx-auto mb-6 grid size-12 place-items-center rounded-full border border-pikachu/30 bg-pikachu/10 text-xl text-accent-ink dark:text-pikachu" aria-hidden="true">✦</span><p class="eyebrow">The next adventure starts here</p><h2 class="text-4xl leading-[1.02] font-semibold tracking-[-.065em] sm:text-6xl">Look at the world<br> <span class="text-accent-ink">a little differently.</span></h2><p class="mx-auto mt-5 max-w-lg text-sm leading-7 text-muted">PokéLens AR is a fictional vision of a more playful everyday. Explore the experience and imagine what you might discover.</p><a class="button-primary motion-safe:transition-all motion-safe:hover:-translate-y-0.5 mt-8" href="#home">Back to the beginning <span aria-hidden="true">↑</span></a><p class="mt-5 text-xs text-subtle">Fictional product concept · €349</p></div>
        </div>
      </section>
    </main>

    <footer class="border-t border-line bg-surface-raised">
      <div class="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12"><a class="flex items-center gap-2.5 text-sm font-bold tracking-tight text-ink" href="#home"><span class="brand-mark" aria-hidden="true"><span></span></span><span>PokéLens <span class="font-medium text-subtle">AR</span></span></a><p class="max-w-2xl text-xs leading-6 text-muted">This is an unofficial educational fan project. It is not affiliated with, endorsed by, or connected to Nintendo, Game Freak, Creatures Inc. or The Pokémon Company. Pokémon and all related names and imagery are trademarks of their respective owners.</p><a class="shrink-0 text-xs text-muted motion-safe:transition-colors hover:text-accent-ink" href="#home">Back to top ↑</a></div>
    </footer>
  </div>
`

const menuButton = document.querySelector('.menu-toggle')
const siteMenu = document.querySelector('#site-menu')
const themeButton = document.querySelector('#theme-toggle')

function updateTheme(theme, persist = false) {
  document.documentElement.dataset.theme = theme
  const isDark = theme === 'dark'
  themeButton.setAttribute('aria-pressed', String(isDark))
  themeButton.title = `Switch to ${isDark ? 'light' : 'dark'} mode`
  themeButton.querySelector('[aria-hidden="true"]').textContent = isDark ? '☾' : '☀'
  document.querySelector('meta[name="theme-color"]').content = isDark ? '#101827' : '#f8fafc'

  if (persist) {
    try {
      localStorage.setItem('pokelens-theme', theme)
    } catch {}
  }
}

updateTheme(document.documentElement.dataset.theme)

themeButton.addEventListener('click', () => {
  updateTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true)
})

window.addEventListener('storage', (event) => {
  if (event.key === 'pokelens-theme' && (event.newValue === 'light' || event.newValue === 'dark')) {
    updateTheme(event.newValue)
  }
})

menuButton.addEventListener('click', () => {
  const isExpanded = menuButton.getAttribute('aria-expanded') === 'true'
  menuButton.setAttribute('aria-expanded', String(!isExpanded))
  menuButton.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu')
  menuButton.querySelector('span').textContent = isExpanded ? '☰' : '×'
  siteMenu.dataset.open = String(!isExpanded)
})

siteMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false')
    menuButton.setAttribute('aria-label', 'Open navigation menu')
    menuButton.querySelector('span').textContent = '☰'
    siteMenu.dataset.open = 'false'
  })
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteMenu.dataset.open === 'true') {
    menuButton.setAttribute('aria-expanded', 'false')
    menuButton.setAttribute('aria-label', 'Open navigation menu')
    menuButton.querySelector('span').textContent = '☰'
    siteMenu.dataset.open = 'false'
    menuButton.focus()
  }
})
