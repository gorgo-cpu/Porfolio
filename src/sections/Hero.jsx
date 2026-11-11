import { motion } from 'motion/react'
import { ArrowLink } from '../components/ui/primitives.jsx'
import { studio } from '../data/content.js'

const line = {
    hidden: { y: '110%' },
    visible: (i) => ({ y: '0%', transition: { duration: 1.1, delay: 0.15 + i * 0.09, ease: [ 0.16, 1, 0.3, 1 ] } }),
}

export default function Hero({ onNavigate })
{
    const spec = [
        [ 'Engineer', `${studio.legalName}, 20yo` ],
        [ 'Base', `${studio.base}, ASE Economic Informatics` ],
        [ 'Studio', `${studio.venture}, Founder` ],
    ]

    return (
        <section id="top" className="relative flex min-h-svh flex-col justify-between px-5 pb-8 pt-28 md:px-10 md:pt-32">
            <motion.p
                className="label-mono text-center text-mute-400"
                initial={ { opacity: 0 } }
                animate={ { opacity: 1 } }
                transition={ { duration: 1, delay: 0.1 } }
            >
                <span className="mr-2 text-signal">●</span>Constantin George Tănase, Systems, WebGL, and Spatial Web Engineering
            </motion.p>

            <div className="mx-auto my-12 flex w-full max-w-[92rem] flex-col items-center text-center md:my-0">
                <h1 className="w-full text-[clamp(2.5rem,6.2vw,7.25rem)] leading-[0.95] font-medium tracking-[-0.045em] text-bone-50">
                    <span className="block overflow-hidden pb-[0.06em]">
                        <motion.span className="block" variants={ line } initial="hidden" animate="visible" custom={ 0 }>
                            Constantin George,
                        </motion.span>
                    </span>
                    <span className="block overflow-hidden pb-[0.1em]">
                        <motion.span className="block font-serif font-normal italic tracking-[-0.02em]" variants={ line } initial="hidden" animate="visible" custom={ 1 }>
                            WebGL &amp; systems engineer<span className="text-signal">.</span>
                        </motion.span>
                    </span>
                </h1>

                <motion.div
                    className="mt-10 flex w-full max-w-4xl flex-col items-center gap-8"
                    initial={ { opacity: 0, y: 16 } }
                    animate={ { opacity: 1, y: 0 } }
                    transition={ { duration: 1, delay: 0.45, ease: [ 0.16, 1, 0.3, 1 ] } }
                >
                    <p className="max-w-3xl text-base leading-relaxed text-mute-300 md:text-xl">
                        { studio.intro }
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <ArrowLink href="#/work" onClick={ () => onNavigate('work') }>Explore my work</ArrowLink>
                        <ArrowLink href="#/contact" variant="ghost" onClick={ () => onNavigate('contact') }>Get in touch</ArrowLink>
                    </div>
                </motion.div>
            </div>

            <motion.dl
                className="mx-auto grid w-full max-w-[92rem] grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
                initial={ { opacity: 0 } }
                animate={ { opacity: 1 } }
                transition={ { duration: 1, delay: 0.9 } }
            >
                { spec.map(([ k, v ]) => (
                    <div key={ k } className="bg-ink-950/85 px-4 py-3">
                        <dt className="label-mono text-mute-500">{ k }</dt>
                        <dd className="mt-1 text-sm text-bone-100">{ v }</dd>
                    </div>
                )) }
                <div className="flex items-center justify-between bg-ink-950/85 px-4 py-3">
                    <span className="label-mono text-mute-500">Scroll to explore</span>
                    <span className="relative h-8 w-px overflow-hidden bg-line">
                        <span className="absolute inset-0 animate-scan bg-signal" />
                    </span>
                </div>
            </motion.dl>
        </section>
    )
}
