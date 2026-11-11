import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import OptionWheel from '../components/ui/OptionWheel.jsx'
import { ArrowLink, Chip, SectionHeader } from '../components/ui/primitives.jsx'
import { caseStudies } from '../data/content.js'

export default function Work({ onOpen })
{
    const [ index, setIndex ] = useState(0)
    const study = caseStudies[index]

    return (
        <section id="work" className="relative px-5 py-28 md:px-10 md:py-40">
            <SectionHeader
                index="01"
                label="Selected Work & Experience"
                title={ <>Ventures, commercial prototypes, <span className="font-serif font-normal italic">and prior engineering</span></> }
                aside="My work as Founder of PolyFlow SRL, commercial WebGL builds, and applied machine learning at Banca Comercială Română."
            />

            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                    <OptionWheel
                        label="Case studies"
                        items={ caseStudies }
                        value={ index }
                        onChange={ setIndex }
                        onActivate={ (i) => onOpen(caseStudies[i].id) }
                        getKey={ (s) => s.id }
                        itemHeight={ 72 }
                        renderItem={ (s, { active, index: i }) => (
                            <div className={ `flex w-full items-baseline gap-4 px-4 transition-colors duration-300 ${active ? 'text-bone-50' : 'text-mute-500'}` }>
                                <span className="label-mono w-8">{ String(i + 1).padStart(2, '0') }</span>
                                <span className="flex-1 truncate text-2xl font-medium tracking-[-0.03em] md:text-3xl">{ s.client }</span>
                                <span className={ `label-mono hidden sm:inline ${active ? 'text-signal' : ''}` }>{ s.kind }</span>
                            </div>
                        ) }
                    />
                </div>

                <div className="lg:col-span-7">
                    <div className="panel crosshair-corners relative min-h-[420px] p-6 md:p-10">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={ study.id }
                                initial={ { opacity: 0, y: 12 } }
                                animate={ { opacity: 1, y: 0 } }
                                exit={ { opacity: 0, y: -8 } }
                                transition={ { duration: 0.28, ease: [ 0.16, 1, 0.3, 1 ] } }
                                className="flex h-full flex-col gap-8 will-change-transform"
                            >
                                <div className="flex flex-wrap items-center gap-2">
                                    <Chip tone={ study.kind !== 'Prior experience' ? 'signal' : 'default' }>{ study.kind }</Chip>
                                    <Chip>{ study.sector }</Chip>
                                </div>

                                <div>
                                    <h3 className="text-3xl font-medium leading-tight tracking-[-0.03em] text-bone-50 md:text-4xl">{ study.title }</h3>
                                    <p className="mt-5 max-w-3xl text-base leading-relaxed text-mute-300 md:text-lg">{ study.summary }</p>
                                </div>

                                <div className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
                                    { study.groups.map((g) => (
                                        <div key={ g } className="label-mono bg-ink-900 px-3 py-3 text-mute-300">{ g }</div>
                                    )) }
                                </div>

                                <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex flex-wrap gap-2">
                                        { study.stack.map((s) => <Chip key={ s }>{ s }</Chip>) }
                                    </div>
                                    <ArrowLink href={ `#/work/${study.id}` } onClick={ () => onOpen(study.id) }>
                                        Inspect specification
                                    </ArrowLink>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    )
}
