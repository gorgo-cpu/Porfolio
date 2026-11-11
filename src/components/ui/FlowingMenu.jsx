import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

/**
 * <FlowingMenu /> — React Bits "Flowing Menu" component.
 *
 * Each row reveals a scrolling marquee that flows in from whichever edge
 * (top / bottom) the pointer entered from, and leaves through the edge it
 * exits.
 */
export default function FlowingMenu({ items = [], activeId = null, onSelect })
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

const EASE = { duration: 0.55, ease: 'expo.out' }

const distSq = (x, y, x2, y2) => (x - x2) ** 2 + (y - y2) ** 2

function closestEdge(x, y, width, height)
{
    return distSq(x, y, width / 2, 0) < distSq(x, y, width / 2, height) ? 'top' : 'bottom'
}

function FlowingMenuItem({ item, active, onSelect })
{
    const rowRef = useRef(null)
    const marqueeRef = useRef(null)
    const innerRef = useRef(null)

    useEffect(() =>
    {
        if(marqueeRef.current && innerRef.current)
        {
            gsap.set(marqueeRef.current, { y: '101%' })
            gsap.set(innerRef.current, { y: '-101%' })
        }
    }, [])

    const reveal = (edge) =>
    {
        const m = marqueeRef.current
        const inner = innerRef.current
        if(!m || !inner) return

        gsap.killTweensOf([ m, inner ])
        gsap.timeline({ defaults: EASE })
            .set(m, { y: edge === 'top' ? '-101%' : '101%' }, 0)
            .set(inner, { y: edge === 'top' ? '101%' : '-101%' }, 0)
            .to([ m, inner ], { y: '0%' }, 0)
    }

    const conceal = (edge) =>
    {
        const m = marqueeRef.current
        const inner = innerRef.current
        if(!m || !inner) return

        gsap.killTweensOf([ m, inner ])
        gsap.timeline({ defaults: EASE })
            .to(m, { y: edge === 'top' ? '-101%' : '101%' }, 0)
            .to(inner, { y: edge === 'top' ? '101%' : '-101%' }, 0)
    }

    const edgeFromEvent = (event) =>
    {
        const rect = rowRef.current.getBoundingClientRect()
        return closestEdge(event.clientX - rect.left, event.clientY - rect.top, rect.width, rect.height)
    }

    const chunk = (key) => (
        <div key={ key } className="flex shrink-0 items-center">
            { [ 0, 1, 2 ].map((n) => (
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
            onMouseEnter={ (event) => reveal(edgeFromEvent(event)) }
            onMouseLeave={ (event) => conceal(edgeFromEvent(event)) }
            className="relative flex-1 overflow-hidden border-t border-line last:border-b"
        >
            <a
                href={ `#/${item.id}` }
                onClick={ (event) =>
                {
                    event.preventDefault()
                    onSelect?.(item.id)
                } }
                onFocus={ () => reveal('top') }
                onBlur={ () => conceal('top') }
                aria-current={ active ? 'location' : undefined }
                className="group relative z-10 flex h-full w-full items-center justify-between gap-6 px-[6vw] text-bone-100 outline-none"
            >
                <span className="label-mono w-10 text-mute-400">{ item.index }</span>
                <span className="flex-1 font-sans text-[clamp(2rem,6.5vh,4.75rem)] font-medium leading-none tracking-[-0.04em]">
                    { item.label }
                </span>
                <span className="label-mono hidden text-mute-400 md:block">
                    { active ? <span className="text-signal">● Current</span> : 'Select →' }
                </span>
            </a>

            {/* Flowing marquee layer (z-20 above the row text, pointer-events-none so clicks always hit <a>) */}
            <div
                ref={ marqueeRef }
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 overflow-hidden bg-signal will-change-transform"
            >
                <div
                    ref={ innerRef }
                    className="flex h-full w-full items-center will-change-transform"
                >
                    <div className="flex h-full w-max animate-marquee items-center [--marquee-duration:18s]">
                        { chunk('a') }
                        { chunk('b') }
                    </div>
                </div>
            </div>
        </li>
    )
}
