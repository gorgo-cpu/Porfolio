import { memo, useCallback, useEffect, useId, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

/**
 * <OptionWheel /> — cylindrical 3D selector.
 *
 * Performance optimizations:
 * - Wheel listener binds once (`[]`) using `valueRef` instead of re-binding on every render.
 * - `will-change-transform` on drum items keeps 3D rotations on the GPU compositor.
 */
function OptionWheel({
    items = [],
    value = 0,
    onChange,
    onActivate,
    renderItem,
    getKey = (_, i) => i,
    label = 'Options',
    itemHeight = 64,
    stepDeg = 18,
    className = '',
})
{
    const id = useId()
    const rootRef = useRef(null)
    const dragging = useRef(false)
    const dragStart = useRef(0)
    const lastDragEnd = useRef(0)
    const wheelAcc = useRef(0)
    const wheelLock = useRef(0)

    const max = Math.max(0, items.length - 1)
    const valueRef = useRef(value)
    valueRef.current = value
    const onChangeRef = useRef(onChange)
    onChangeRef.current = onChange

    const clamp = (v, lo = 0, hi = max) => Math.min(hi, Math.max(lo, v))

    const position = useMotionValue(value)
    const spring = useSpring(position, { stiffness: 320, damping: 36, mass: 0.5 })

    // Drum radius so neighbouring rows touch at the chosen angular step
    const radius = itemHeight / (2 * Math.tan((stepDeg * Math.PI) / 360))
    const height = Math.round(radius * 2 * Math.sin((Math.min(80, stepDeg * 4.2) * Math.PI) / 180))

    useEffect(() =>
    {
        if(!dragging.current) position.set(value)
    }, [ value, position ])

    const select = useCallback((index) =>
    {
        const next = Math.min(max, Math.max(0, Math.round(index)))
        position.set(next)
        if(next !== valueRef.current) onChangeRef.current?.(next)
    }, [ max, position ])

    // Bind once — reads current index from `valueRef`
    useEffect(() =>
    {
        const el = rootRef.current
        if(!el) return

        const onWheel = (event) =>
        {
            const cur = valueRef.current
            const dir = Math.sign(event.deltaY)
            const atStart = cur <= 0 && dir < 0
            const atEnd = cur >= max && dir > 0
            if(atStart || atEnd) return // let Lenis scroll the page

            event.preventDefault()
            event.stopPropagation()
            wheelAcc.current += event.deltaY
            const now = performance.now()
            if(Math.abs(wheelAcc.current) > 36 && now - wheelLock.current > 95)
            {
                wheelLock.current = now
                wheelAcc.current = 0
                select(cur + dir)
            }
        }

        el.addEventListener('wheel', onWheel, { passive: false })
        return () => el.removeEventListener('wheel', onWheel)
    }, [ max, select ])

    const onKeyDown = (event) =>
    {
        const keys = {
            ArrowDown: () => select(value + 1),
            ArrowRight: () => select(value + 1),
            ArrowUp: () => select(value - 1),
            ArrowLeft: () => select(value - 1),
            Home: () => select(0),
            End: () => select(max),
            Enter: () => onActivate?.(value),
            ' ': () => onActivate?.(value),
        }
        if(keys[event.key])
        {
            event.preventDefault()
            keys[event.key]()
        }
    }

    return (
        <div className={ `relative select-none ${className}` }>
            <motion.div
                ref={ rootRef }
                role="listbox"
                tabIndex={ 0 }
                aria-label={ label }
                aria-activedescendant={ `${id}-opt-${value}` }
                onKeyDown={ onKeyDown }
                onPanStart={ () =>
                {
                    dragging.current = true
                    dragStart.current = position.get()
                } }
                onPan={ (_, info) =>
                {
                    position.set(clamp(dragStart.current - info.offset.y / itemHeight, -0.45, max + 0.45))
                } }
                onPanEnd={ (_, info) =>
                {
                    dragging.current = false
                    lastDragEnd.current = performance.now()
                    select(position.get() - (info.velocity.y / itemHeight) * 0.18)
                } }
                className="relative cursor-grab touch-none overflow-hidden outline-none active:cursor-grabbing"
                style={ {
                    height,
                    perspective: 1100,
                    maskImage: 'linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent)',
                } }
            >
                {/* Selection band */}
                <div
                    aria-hidden="true"
                    className="crosshair-corners pointer-events-none absolute inset-x-0 border-y border-line-strong bg-bone-100/[0.025]"
                    style={ { top: `calc(50% - ${itemHeight / 2}px)`, height: itemHeight } }
                />

                <div className="absolute inset-0" style={ { transformStyle: 'preserve-3d' } }>
                    { items.map((item, index) => (
                        <WheelItem
                            key={ getKey(item, index) }
                            id={ `${id}-opt-${index}` }
                            index={ index }
                            active={ index === value }
                            spring={ spring }
                            radius={ radius }
                            stepDeg={ stepDeg }
                            itemHeight={ itemHeight }
                            onClick={ () =>
                            {
                                if(performance.now() - lastDragEnd.current < 120) return
                                index === value ? onActivate?.(index) : select(index)
                            } }
                        >
                            { renderItem ? renderItem(item, { active: index === value, index }) : String(item) }
                        </WheelItem>
                    )) }
                </div>
            </motion.div>

            {/* Readout */}
            <div className="label-mono mt-4 flex items-center justify-between text-mute-400">
                <span>
                    <span className="text-bone-100">{ String(value + 1).padStart(2, '0') }</span>
                    { ' / ' }{ String(items.length).padStart(2, '0') }
                </span>
                <span className="hidden sm:inline">Drag, Scroll, Arrows, or Enter</span>
            </div>
        </div>
    )
}

export default memo(OptionWheel)

function WheelItem({ id, index, active, spring, radius, stepDeg, itemHeight, onClick, children })
{
    const rotateX = useTransform(spring, (p) => (p - index) * stepDeg)
    const opacity = useTransform(spring, (p) =>
    {
        const a = Math.abs(p - index) * stepDeg
        return a >= 88 ? 0 : 1 - Math.pow(a / 90, 1.4)
    })
    const visibility = useTransform(opacity, (o) => (o <= 0.001 ? 'hidden' : 'visible'))

    return (
        <motion.div
            id={ id }
            role="option"
            aria-selected={ active }
            onClick={ onClick }
            className="absolute inset-x-0 top-1/2 flex items-center will-change-transform"
            style={ {
                height: itemHeight,
                marginTop: -itemHeight / 2,
                rotateX,
                transformOrigin: `50% 50% ${-radius}px`,
                opacity,
                visibility,
                backfaceVisibility: 'hidden',
            } }
        >
            { children }
        </motion.div>
    )
}
