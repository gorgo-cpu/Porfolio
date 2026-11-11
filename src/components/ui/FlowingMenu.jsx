import { memo, useRef } from 'react'
import { gsap } from 'gsap'

/**
 * <FlowingMenu /> — React Bits "Flowing Menu" pattern, tuned for 120fps.
 *
 * Performance optimizations:
 * - Each row's marquee CSS animation is `paused` while hidden and only runs
 *   while that specific row is hovered/focused (eliminates 5 concurrent off-screen
 *   infinite marquee animations fighting the GPU during menu open/hover).
 * - Kill/overwrite any in-flight GSAP tweens on rapid pointer entry/exit.
 * - `force3D: true` and `will-change-transform` keep marquee reveals on the compositor thread.
 */
function FlowingMenu({ items = [], activeId = null, onSelect })
{
    return (
        <nav aria-label="Primary" className="h-full w-full">
            <ul className="flex h-full flex-col">
                { items.map((item) => (
                    <FlowingMenuItem
                        key={ item.id }
                        item={ item }
                        active={ item.id === activeId }
                        onSelect={ onSelect }
                    />
                )) }
            </ul>
        </nav>
    )
}

export default memo(FlowingMenu)

const EASE = { duration: 0.42, ease: 'expo.out', overwrite: 'auto', force3D: true }

function closestEdge(x, y, width, height)
{
    const topDist = (x - width * 0.5) ** 2 + y ** 2
    const botDist = (x - width * 0.5) ** 2 + (y - height) ** 2
    return topDist < botDist ? 'top' : 'bottom'
}

function FlowingMenuItem({ item, active, onSelect })
{
    const rowRef = useRef(null)
    const marqueeRef = useRef(null)
    const innerRef = useRef(null)
    const trackRef = useRef(null)

    const reveal = (edge) =>
    {
        const m = marqueeRef.current
        const inner = innerRef.current
        if(!m || !inner) return

        gsap.killTweensOf([ m, inner ])
        if(trackRef.current) trackRef.current.style.animationPlayState = 'running'

        gsap.set(m, { yPercent: edge === 'top' ? -101 : 101, force3D: true })
        gsap.set(inner, { yPercent: edge === 'top' ? 101 : -101, force3D: true })
        gsap.to([ m, inner ], { yPercent: 0, ...EASE })
    }

    const conceal = (edge) =>
    {
        const m = marqueeRef.current
        const inner = innerRef.current
        if(!m || !inner) return

        gsap.killTweensOf([ m, inner ])
        gsap.to(m, {
            yPercent: edge === 'top' ? -101 : 101,
            ...EASE,
            onComplete: () =>
            {
                if(trackRef.current) trackRef.current.style.animationPlayState = 'paused'
            },
        })
        gsap.to(inner, { yPercent: edge === 'top' ? 101 : -101, ...EASE })
    }

    const edgeFromEvent = (event) =>
    {
        const rect = rowRef.current.getBoundingClientRect()
        return closestEdge(event.clientX - rect.left, event.clientY - rect.top, rect.width, rect.height)
    }

    const chunk = (key) => (
        <div key={ key } className="flex shrink-0 items-center">
            { [ 0, 1 ].map((n) => (
                <span key={ n } className="flex items-center">
                    <span className="px-[2vw] font-sans text-[clamp(1.75rem,5.5vh,4rem)] font-medium leading-none tracking-[-0.03em] text-ink-950">
                        { item.label }
                    </span>
                    <span className="label-mono px-[2vw] text-ink-950/75">{ item.marquee }</span>
                    <span aria-hidden="true" className="mx-[1vw] inline-block h-2.5 w-2.5 rotate-45 bg-ink-950" />
                </span>
            )) }
        </div>
    )

    return (
        <li
            ref={ rowRef }
            className="relative flex-1 overflow-hidden border-t border-line last:border-b"
        >
            <a
                href={ `#/${item.id}` }
                onClick={ (event) =>
                {
                    event.preventDefault()
                    onSelect?.(item.id)
                } }
                onMouseEnter={ (event) => reveal(edgeFromEvent(event)) }
                onMouseLeave={ (event) => conceal(edgeFromEvent(event)) }
                onFocus={ () => reveal('top') }
                onBlur={ () => conceal('top') }
                aria-current={ active ? 'location' : undefined }
                className="group flex h-full items-center justify-between gap-6 px-[6vw] text-bone-100 outline-none"
            >
                <span className="label-mono w-10 text-mute-400">{ item.index }</span>
                <span className="flex-1 font-sans text-[clamp(2rem,6.5vh,4.75rem)] font-medium leading-none tracking-[-0.04em] transition-transform duration-200 ease-out-expo group-hover:translate-x-2">
                    { item.label }
                </span>
                <span className="label-mono hidden text-mute-400 md:block">
                    { active ? <span className="text-signal">● Current</span> : 'Select →' }
                </span>
            </a>

            {/* Flowing layer — signal green #69db1d accent bar + bone marquee, GPU-accelerated via yPercent */}
            <div
                ref={ marqueeRef }
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden bg-signal will-change-transform"
                style={ { transform: 'translate3d(0, 101%, 0)' } }
            >
                <div
                    ref={ innerRef }
                    className="flex h-full w-full items-center will-change-transform"
                    style={ { transform: 'translate3d(0, -101%, 0)' } }
                >
                    <div
                        ref={ trackRef }
                        className="flex h-full w-max animate-marquee items-center will-change-transform [--marquee-duration:16s]"
                        style={ { animationPlayState: 'paused' } }
                    >
                        { chunk('a') }
                        { chunk('b') }
                    </div>
                </div>
            </div>
        </li>
    )
}
