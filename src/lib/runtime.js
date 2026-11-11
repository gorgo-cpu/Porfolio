import Lenis from 'lenis'

/**
 * Frame-shared runtime state + Lenis smooth-scroll singleton.
 *
 * DOM / Lenis events write here; R3F `useFrame` loops read from here.
 * Nothing in this module triggers React renders.
 */

export const runtime = {
    scrollY: 0,
    /** 0 → 1 across the whole document */
    progress: 0,
    /** Current scroll velocity (from Lenis) */
    velocity: 0,
    viewportHeight: typeof window !== 'undefined' ? window.innerHeight : 1,
    /** Normalised pointer, -0.5 → 0.5 on both axes */
    pointer: { x: 0, y: 0 },
    /** Index of the section currently nearest the viewport centre */
    section: 0,
    /** Incremented every time `section` changes */
    sectionTick: 0,
    reducedMotion: false,
    /** Active Lenis instance (if any) */
    lenis: null,
}

let bound = false

/**
 * Programmatic smooth scroll that routes through Lenis when active,
 * with a native fallback.
 */
export function scrollToTarget(target, options = {})
{
    if(typeof window === 'undefined') return
    if(runtime.lenis)
    {
        runtime.lenis.scrollTo(target, {
            offset: options.offset ?? -32,
            duration: options.immediate ? 0 : (options.duration ?? 1.15),
            immediate: Boolean(options.immediate),
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        })
        return
    }
    if(typeof target === 'number')
    {
        window.scrollTo({ top: target, behavior: options.immediate ? 'auto' : 'smooth' })
    }
    else if(typeof target === 'string')
    {
        document.querySelector(target)?.scrollIntoView({ behavior: options.immediate ? 'auto' : 'smooth', block: 'start' })
    }
    else if(target instanceof Element)
    {
        target.scrollIntoView({ behavior: options.immediate ? 'auto' : 'smooth', block: 'start' })
    }
}

export function setScrollLocked(locked)
{
    if(runtime.lenis)
    {
        locked ? runtime.lenis.stop() : runtime.lenis.start()
    }
    if(typeof document !== 'undefined')
    {
        document.body.style.overflow = locked ? 'hidden' : ''
    }
}

export function bindRuntime()
{
    if(bound || typeof window === 'undefined') return () => {}
    bound = true

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    runtime.reducedMotion = motionQuery.matches
    const onMotion = (event) => { runtime.reducedMotion = event.matches }

    const updateFromScroll = (scrollY, limit, velocity = 0) =>
    {
        runtime.scrollY = scrollY
        runtime.velocity = velocity
        runtime. progress = limit > 0 ? Math.min(1, Math.max(0, scrollY / limit)) : 0

        const section = Math.round(scrollY / runtime.viewportHeight)
        if(section !== runtime.section)
        {
            runtime.section = section
            runtime.sectionTick++
        }
    }

    // Initialise Lenis smooth scrolling (autoRaf drives a single clean rAF loop)
    const lenis = new Lenis({
        autoRaf: true,
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        syncTouch: false,
    })
    runtime.lenis = lenis

    lenis.on('scroll', (e) =>
    {
        updateFromScroll(e.scroll, e.limit, e.velocity)
    })

    const onResize = () =>
    {
        runtime.viewportHeight = window.innerHeight
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        updateFromScroll(window.scrollY, max, 0)
    }

    const onPointer = (event) =>
    {
        runtime.pointer.x = event.clientX / window.innerWidth - 0.5
        runtime.pointer.y = event.clientY / window.innerHeight - 0.5
    }

    onResize()
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('pointermove', onPointer, { passive: true })
    motionQuery.addEventListener('change', onMotion)

    return () =>
    {
        bound = false
        lenis.destroy()
        runtime.lenis = null
        window.removeEventListener('resize', onResize)
        window.removeEventListener('pointermove', onPointer)
        motionQuery.removeEventListener('change', onMotion)
    }
}
