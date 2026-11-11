import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import OptionWheel from '../components/ui/OptionWheel.jsx'
import { SectionHeader } from '../components/ui/primitives.jsx'
import { services } from '../data/content.js'

export default function Services()
{
    const [ index, setIndex ] = useState(0)
    const service = services[index]

    return (
        <section id="services" className="relative px-5 py-28 md:px-10 md:py-40">
            <SectionHeader
                index="02"
                label="Capabilities & Stack"
                title={ <>Engineering disciplines, <span className="font-serif font-normal italic text-mute-300">graphics pipelines, and systems.</span></> }
                aside="From low level C++ and Rust to custom GLSL shaders, CAD decimation pipelines, and commercial WebGL delivery."
            />

            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="order-2 lg:order-1 lg:col-span-7">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={ service.id }
                            initial={ { opacity: 0, x: -16 } }
                            animate={ { opacity: 1, x: 0 } }
                            exit={ { opacity: 0, x: 12 } }
                            transition={ { duration: 0.45, ease: [ 0.16, 1, 0.3, 1 ] } }
                            className="flex flex-col gap-10"
                        >
                            <div className="flex items-baseline gap-6">
                                <span className="label-mono text-signal">{ service.code }</span>
                                <h3 className="text-4xl font-medium tracking-[-0.035em] text-bone-50 md:text-6xl">{ service.title }</h3>
                            </div>
                            <p className="max-w-3xl text-lg leading-relaxed text-mute-300 md:text-xl">{ service.body }</p>
                            <ul className="grid w-full gap-px border border-line bg-line sm:grid-cols-3">
                                { service.deliverables.map((d) => (
                                    <li key={ d } className="bg-ink-950/90 px-5 py-6 text-sm text-bone-100">
                                        <span className="label-mono mb-2 block text-mute-500">Focus area</span>
                                        { d }
                                    </li>
                                )) }
                            </ul>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="order-1 lg:order-2 lg:col-span-5">
                    <OptionWheel
                        label="Capabilities"
                        items={ services }
                        value={ index }
                        onChange={ setIndex }
                        getKey={ (s) => s.id }
                        itemHeight={ 64 }
                        renderItem={ (s, { active }) => (
                            <div className={ `flex w-full items-baseline justify-end gap-4 px-4 text-right transition-colors duration-300 ${active ? 'text-bone-50' : 'text-mute-500'}` }>
                                <span className="truncate text-xl font-medium tracking-[-0.025em] md:text-2xl">{ s.title }</span>
                                <span className={ `label-mono w-10 ${active ? 'text-signal' : ''}` }>{ s.code }</span>
                            </div>
                        ) }
                    />
                </div>
            </div>
        </section>
    )
}
