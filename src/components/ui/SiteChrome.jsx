import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import FlowingMenu from './FlowingMenu.jsx'
import { navigation, studio } from '../../data/content.js'
import { runtime, setScrollLocked } from '../../lib/runtime.js'

/**
 * <SiteChrome /> — minimal fixed bar (wordmark + Index trigger), a zero-overhead
 * scroll progress rail driven directly by Lenis, and the <FlowingMenu /> overlay.
 *
 * Performance optimizations:
 * - Removed `backdrop-blur-xl` + `clipPath` animation on the full-screen dialog
 *   (animating clip-path over a full-bleed backdrop blur on top of WebGL forces
 *   per-frame full-viewport blur recomputation). Uses GPU-composited transform + opacity.
 * - Progress rail updates its `scaleY` directly from Lenis without a second
 *   Motion `useScroll` + `useSpring` loop.
 */
export default function SiteChrome({ activeSection, onNavigate })
{
    const [ open, setOpen ] = useState(false)
    const railRef = useRef(null)

    useEffect(() =>
    {
        let raf = 0
        let last = -1
        const tick = () =>
        {
            if(railRef.current && Math.abs(runtime.progress - last) > 0.0005)
            {
                last = runtime.progress
                railRef.current.style.transform = `scaleY(${last.toFixed(4)})`
            }
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [])

    // Esc closes, Lenis + body scroll lock while open
    useEffect(() =>
    {
        if(!open) return
        const onKey = (event) => event.key === 'Escape' && setOpen(false)
        setScrollLocked(true)
        window.addEventListener('keydown', onKey)
        return () =>
        {
            setScrollLocked(false)
            window.removeEventListener('keydown', onKey)
        }
    }, [ open ])

    const go = (id) =>
    {
        setOpen(false)
        requestAnimationFrame(() =>
        {
            setScrollLocked(false)
            onNavigate(id)
        })
    }

    return (
        <>
            <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-5 md:px-10">
                <a
                    href="#"
                    onClick={ (event) =>
                    {
                        event.preventDefault()
                        onNavigate(null)
                    } }
                    className="pointer-events-auto flex items-center gap-3 text-bone-50"
                    aria-label="PolyFlow, back to top"
                >
                    <Mark />
                    <span className="text-[15px] font-semibold tracking-[-0.02em]">{ studio.name }</span>
                </a>

                <div className="label-mono pointer-events-auto hidden items-center gap-2 text-mute-400 md:flex">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" />
                    <Clock />
                </div>

                <button
                    type="button"
                    onClick={ () => setOpen(true) }
                    aria-expanded={ open }
                    aria-controls="site-menu"
                    className="label-mono pointer-events-auto flex items-center gap-3 border border-line bg-ink-900/90 px-4 py-2.5 text-bone-100 transition-colors hover:border-signal/60"
                >
                    Index
                    <span aria-hidden="true" className="flex flex-col gap-[3px]">
                        <span className="block h-px w-4 bg-current" />
                        <span className="block h-px w-4 bg-current" />
                    </span>
                </button>
            </div>

            {/* Progress rail */}
            <div aria-hidden="true" className="fixed right-5 top-1/2 z-40 hidden h-40 w-px -translate-y-1/2 bg-line md:right-10 md:block">
                <div
                    ref={ railRef }
                    className=" (will-change-transform) absolute inset-x-0 top-0 h-full origin-top bg-signal"
                    style={ { transform: 'scaleY(0)' } }
                />
            </div>

            <AnimatePresence>
                { open && (
                    <motion.div
                        id="site-menu"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Site index"
                        className="fixed inset-0 z-50 flex flex-col bg-ink-950 will-change-transform"
                        initial={ { opacity: 0, y: '-3%' } }
                        animate={ { opacity: 1, y: '0%' } }
                        exit={ { opacity: 0, y: '-2%' } }
                        transition={ { duration: 0.32, ease: [ 0.16, 1, 0.3, 1 ] } }
                    >
                        <div className="flex items-center justify-between px-5 py-5 md:px-10">
                            <span className="label-mono text-mute-400">
                                <span className="mr-2 text-signal">●</span>Index, { studio.legalName }
                            </span>
                            <button
                                type="button"
                                autoFocus
                                onClick={ () => setOpen(false) }
                                className="label-mono border border-line px-4 py-2.5 text-bone-100 transition-colors hover:border-signal hover:text-signal"
                            >
                                Close ✕
                            </button>
                        </div>

                        <div className="min-h-0 flex-1 py-4">
                            <FlowingMenu items={ navigation } activeId={ activeSection } onSelect={ go } />
                        </div>

                        <div className="label-mono flex flex-wrap items-center justify-between gap-3 px-5 py-5 text-mute-500 md:px-10">
                            <span>{ studio.registeredOffice }</span>
                            <span>CAEN { studio.caen }</span>
                            <a href={ `mailto:${studio.email}` } className="text-bone-100 hover:text-signal">{ studio.email }</a>
                        </div>
                    </motion.div>
                ) }
            </AnimatePresence>
        </>
    )
}

function Mark()
{
    return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <path d="M11 1.5 20 6.5v9L11 20.5 2 15.5v-9L11 1.5Z" stroke="currentColor" strokeWidth="1.2" />
            <path d="M2 6.5 11 11.5l9-5M11 11.5v9" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="11" cy="11.5" r="1.6" fill="var(--color-signal)" />
        </svg>
    )
}

function Clock()
{
    const format = () => new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Europe/Bucharest',
    }).format(new Date())

    const [ time, setTime ] = useState(format)
    useEffect(() =>
    {
        const id = setInterval(() => setTime(format()), 30000)
        return () => clearInterval(id)
    }, [])

    return <span>Bucharest { time }, local time</span>
}
