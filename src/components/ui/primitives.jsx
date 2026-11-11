import { motion } from 'motion/react'

/** Fade + rise on first entry into the viewport. */
export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' })
{
    const Tag = motion[as]
    return (
        <Tag
            className={ className }
            initial={ { opacity: 0, y } }
            whileInView={ { opacity: 1, y: 0 } }
            viewport={ { once: true, margin: '-10% 0px' } }
            transition={ { duration: 0.9, delay, ease: [ 0.16, 1, 0.3, 1 ] } }
        >
            { children }
        </Tag>
    )
}

/** Section header: index + label on a hairline, then the headline. */
export function SectionHeader({ index, label, title, aside })
{
    return (
        <header className="mb-14 md:mb-20">
            <Reveal className="label-mono mb-8 flex items-center gap-4 text-mute-400">
                <span className="text-signal">{ index }</span>
                <span className="h-px flex-1 bg-line" />
                <span>{ label }</span>
            </Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <Reveal delay={ 0.05 } as="h2" className="max-w-5xl text-headline font-medium text-bone-50">
                    { title }
                </Reveal>
                { aside && (
                    <Reveal delay={ 0.1 } className="max-w-lg text-sm leading-relaxed text-mute-300 md:text-base">
                        { aside }
                    </Reveal>
                ) }
            </div>
        </header>
    )
}

export function Chip({ children, tone = 'default' })
{
    const tones = {
        default: 'border-line text-mute-300',
        signal: 'border-signal/40 text-signal',
    }
    return (
        <span className={ `label-mono inline-flex items-center border px-2 py-1 ${tones[tone]}` }>
            { children }
        </span>
    )
}

export function ArrowLink({ children, onClick, href = '#', variant = 'solid' })
{
    const styles = variant === 'solid'
        ? 'bg-bone-100 text-ink-950 hover:bg-signal'
        : 'border border-line-strong text-bone-100 hover:border-bone-100'
    return (
        <a
            href={ href }
            onClick={ (event) =>
            {
                if(onClick)
                {
                    event.preventDefault()
                    onClick()
                }
            } }
            className={ `group inline-flex items-center gap-3 px-5 py-3 text-sm font-medium transition-colors duration-300 ${styles}` }
        >
            { children }
            <span aria-hidden="true" className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1">→</span>
        </a>
    )
}

