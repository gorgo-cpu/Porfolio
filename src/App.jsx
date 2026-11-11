import { Component, Suspense, lazy, useCallback, useEffect, useState } from 'react'
import SiteChrome from './components/ui/SiteChrome.jsx'
import CaseFile from './components/ui/CaseFile.jsx'
import Hero from './sections/Hero.jsx'
import Work from './sections/Work.jsx'
import Services from './sections/Services.jsx'
import Founder from './sections/Founder.jsx'
import Process from './sections/Process.jsx'
import Contact from './sections/Contact.jsx'
import { bindRuntime, scrollToTarget } from './lib/runtime.js'
import { useHashRoute } from './lib/useHashRoute.js'
import { caseStudies, navigation } from './data/content.js'

// WebGL stack is code-split: the DOM shell paints before three.js is parsed.
const SpatialCanvas = lazy(() => import('./components/webgl/SpatialCanvas.jsx'))

/**
 * Layer map
 *   z-0    SpatialCanvas  — GridScan background + exploded assembly (single WebGL context)
 *   z-10   Content        — transparent DOM sections over the canvas
 *   z-40   SiteChrome     — wordmark, Index trigger, progress rail
 *   z-50   FlowingMenu    — full-screen routing overlay
 *   z-55   CaseFile       — case study dialog
 *   z-60   Grain          — non-interactive film grain
 */
export default function App()
{
    const [ route, navigate ] = useHashRoute()
    const activeSection = useActiveSection(navigation.map((n) => n.id))
    const webgl = useWebGLSupport()

    useEffect(() => bindRuntime(), [])

    // Deep link on first load: #/work/navyk → scroll + open
    useEffect(() =>
    {
        if(!route.section) return
        const id = setTimeout(() =>
        {
            const el = document.getElementById(route.section)
            if(el) scrollToTarget(el, { immediate: true })
        }, 60)
        return () => clearTimeout(id)
    // Only on mount — later navigation scrolls explicitly
    }, [])

    const study = route.section === 'work' && route.detail
        ? caseStudies.find((s) => s.id === route.detail) ?? null
        : null

    const openCase = useCallback((id) => navigate('work', id, { scroll: false }), [ navigate ])
    const closeCase = useCallback(() => navigate('work', null, { scroll: false }), [ navigate ])

    return (
        <div className="grain relative min-h-svh">
            { webgl
                ? (
                    <CanvasBoundary fallback={ <StaticBackdrop /> }>
                        <Suspense fallback={ <StaticBackdrop /> }>
                            <SpatialCanvas />
                        </Suspense>
                    </CanvasBoundary>
                )
                : <StaticBackdrop /> }

            <SiteChrome activeSection={ activeSection } onNavigate={ (id) => navigate(id) } />

            <main className="relative z-10">
                <Hero onNavigate={ (id) => navigate(id) } />
                <Work onOpen={ openCase } />
                <Services />
                <Founder />
                <Process />
                <Contact />
            </main>

            <CaseFile study={ study } onClose={ closeCase } />
        </div>
    )
}

/** CSS-only stand-in while WebGL loads, or when it's unavailable. */
function StaticBackdrop()
{
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 bg-ink-950"
            style={ {
                backgroundImage:
                    'linear-gradient(var(--color-ink-700) 1px, transparent 1px), linear-gradient(90deg, var(--color-ink-700) 1px, transparent 1px)',
                backgroundSize: '64px 64px',
                maskImage: 'radial-gradient(ellipse at 50% 40%, #000 20%, transparent 75%)',
                WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, #000 20%, transparent 75%)',
            } }
        />
    )
}

class CanvasBoundary extends Component
{
    state = { failed: false }
    static getDerivedStateFromError() { return { failed: true } }
    componentDidCatch(error) { console.error('[SpatialCanvas]', error) }
    render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function useWebGLSupport()
{
    const [ ok ] = useState(() =>
    {
        try
        {
            const canvas = document.createElement('canvas')
            return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
        }
        catch
        {
            return false
        }
    })
    return ok
}

/** Tracks which section is nearest the viewport centre (drives the menu's "Current" marker). */
function useActiveSection(ids)
{
    const [ active, setActive ] = useState(null)

    useEffect(() =>
    {
        const observer = new IntersectionObserver(
            (entries) =>
            {
                const visible = entries.filter((e) => e.isIntersecting)
                if(visible.length) setActive(visible[0].target.id)
            },
            { rootMargin: '-45% 0px -45% 0px' }
        )
        ids.forEach((id) =>
        {
            const el = document.getElementById(id)
            if(el) observer.observe(el)
        })
        return () => observer.disconnect()
    // ids are static navigation data
    }, [])

    return active
}

