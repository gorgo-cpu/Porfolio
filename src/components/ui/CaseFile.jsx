import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Chip } from './primitives.jsx'
import { setScrollLocked } from '../../lib/runtime.js'

/**
 * <CaseFile /> — full-screen case study drawer.
 *
 * Upgraded transition & dismiss:
 * - Uses `#69db1d` (`bg-signal`) instead of the old orange-red.
 * - Separate `initial`, `animate`, and `exit` states so dismissing a case study
 *   doesn't awkwardly reverse the full-screen wipe across the screen — instead,
 *   a crisp `#69db1d` leading edge sweeps the drawer shut smoothly.
 * - Avoids full-screen `backdrop-blur` during motion so frame pacing stays locked.
 */
export default function CaseFile({ study, onClose })
{
    useEffect(() =>
    {
        if(!study) return
        const onKey = (event) => event.key === 'Escape' && onClose()
        setScrollLocked(true)
        window.addEventListener('keydown', onKey)
        return () =>
        {
            setScrollLocked(false)
            window.removeEventListener('keydown', onKey)
        }
    }, [ study, onClose ])

    return (
        <AnimatePresence mode="wait">
            { study && (
                <motion.div
                    key={ study.id }
                    className="fixed inset-0 z-[55]"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="case-file-title"
                >
                    {/* Dimmer / click-out backdrop */}
                    <motion.button
                        type="button"
                        aria-label="Close case file"
                        onClick={ onClose }
                        className="absolute inset-0 cursor-pointer bg-ink-950/80"
                        initial={ { opacity: 0 } }
                        animate={ { opacity: 1, transition: { duration: 0.3 } } }
                        exit={ { opacity: 0, transition: { duration: 0.28, delay: 0.08 } } }
                    />

                    {/* Signal green (#69db1d) shutter wipe — sleek forward sweep on enter, clean return sweep on exit */}
                    <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-full md:w-[min(920px,72vw)] bg-[#69db1d] will-change-transform"
                        initial={ { scaleX: 0, transformOrigin: '0% 50%' } }
                        animate={ {
                            scaleX: [ 0, 1, 0 ],
                            transformOrigin: [ '0% 50%', '0% 50%', '100% 50%' ],
                            transition: { duration: 0.55, times: [ 0, 0.45, 1 ], ease: [ 0.65, 0, 0.35, 1 ] },
                        } }
                        exit={ {
                            scaleX: [ 0, 1, 0 ],
                            transformOrigin: [ '100% 50%', '100% 50%', '0% 50%' ],
                            transition: { duration: 0.42, times: [ 0, 0.45, 1 ], ease: [ 0.65, 0, 0.35, 1 ] },
                        } }
                    />

                    {/* Drawer panel */}
                    <motion.article
                        data-lenis-prevent
                        className="relative z-10 flex h-full w-full flex-col overflow-y-auto border-r border-signal/30 bg-ink-900 will-change-transform md:w-[min(920px,72vw)]"
                        initial={ { x: '-4%', opacity: 0 } }
                        animate={ {
                            x: '0%',
                            opacity: 1,
                            transition: { duration: 0.45, delay: 0.2, ease: [ 0.16, 1, 0.3, 1 ] },
                        } }
                        exit={ {
                            x: '-4%',
                            opacity: 0,
                            transition: { duration: 0.22, ease: [ 0.65, 0, 0.35, 1 ] },
                        } }
                    >
                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-ink-900/95 px-6 py-4 md:px-12">
                            <span className="label-mono text-mute-400">
                                <span className="mr-1.5 text-signal">●</span> Specification, { study.kind }
                            </span>
                            <button
                                type="button"
                                autoFocus
                                onClick={ onClose }
                                className="label-mono border border-line px-3.5 py-2 text-bone-100 transition-colors hover:border-signal hover:text-signal"
                            >
                                Dismiss ✕
                            </button>
                        </div>

                        <div className="flex flex-col gap-12 px-6 py-12 md:px-12 md:py-16">
                            <header>
                                <p className="label-mono mb-4 text-signal">{ study.client }, { study.sector }</p>
                                <h2 id="case-file-title" className="text-headline font-medium text-bone-50">{ study.title }</h2>
                                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute-300">{ study.summary }</p>
                            </header>

                            <section className="grid gap-6 border-t border-line pt-8 md:grid-cols-[180px_1fr]">
                                <h3 className="label-mono text-mute-400">Problem</h3>
                                <p className="max-w-2xl leading-relaxed text-bone-100">{ study.challenge }</p>
                            </section>

                            <section className="grid gap-6 border-t border-line pt-8 md:grid-cols-[180px_1fr]">
                                <h3 className="label-mono text-mute-400">Architecture &amp; build</h3>
                                <ol className="flex max-w-2xl flex-col gap-4">
                                    { study.build.map((line, i) => (
                                        <li key={ i } className="flex gap-4 leading-relaxed text-bone-100">
                                            <span className="label-mono pt-1 text-signal">{ String(i + 1).padStart(2, '0') }</span>
                                            <span>{ line }</span>
                                        </li>
                                    )) }
                                </ol>
                            </section>

                            <section className="grid gap-6 border-t border-line pt-8 md:grid-cols-[180px_1fr]">
                                <h3 className="label-mono text-mute-400">Pipeline stages</h3>
                                <div className="grid max-w-2xl grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
                                    { study.groups.map((g) => (
                                        <div key={ g } className="label-mono bg-ink-900 px-3 py-4 text-bone-100">{ g }</div>
                                    )) }
                                </div>
                            </section>

                            <section className="grid gap-6 border-t border-line pt-8 md:grid-cols-[180px_1fr]">
                                <h3 className="label-mono text-mute-400">Stack</h3>
                                <div className="flex flex-wrap gap-2">
                                    { study.stack.map((s) => <Chip key={ s }>{ s }</Chip>) }
                                </div>
                            </section>
                        </div>
                    </motion.article>
                </motion.div>
            ) }
        </AnimatePresence>
    )
}
