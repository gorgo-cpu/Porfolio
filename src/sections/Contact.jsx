import MagnetLines from '../components/ui/MagnetLines.jsx'
import { Reveal } from '../components/ui/primitives.jsx'
import { studio } from '../data/content.js'

export default function Contact()
{
    const year = new Date().getFullYear()

    return (
        <section id="contact" className="relative px-5 pt-28 md:px-10 md:pt-40">
            <div className="panel crosshair-corners relative overflow-hidden">
                <div className="absolute inset-0 opacity-70">
                    <MagnetLines rows={ 10 } columns={ 24 } />
                </div>

                <div className="relative flex min-h-[72svh] flex-col justify-between gap-16 p-8 md:p-16">
                    <Reveal className="label-mono flex items-center gap-4 text-mute-400">
                        <span className="text-signal">05</span>
                        <span className="h-px flex-1 bg-line" />
                        <span>Contact</span>
                    </Reveal>

                    <div className="mx-auto my-8 flex w-full max-w-[92rem] flex-col items-center text-center">
                        <Reveal
                            as="h2"
                            className="w-full text-[clamp(2.5rem,6vw,7rem)] leading-[0.96] font-medium tracking-[-0.045em] text-bone-50"
                        >
                            <span className="block">Work with me directly,</span>
                            <span className="mt-2 block font-serif font-normal italic tracking-[-0.02em]">
                                or commission a build<span className="text-signal">.</span>
                            </span>
                        </Reveal>

                        <Reveal delay={ 0.1 } className="mt-10 flex w-full max-w-4xl flex-col items-center gap-10">
                            <p className="max-w-3xl text-base leading-relaxed text-mute-300 md:text-xl">
                                Reach out for WebGL and spatial web contracts through PolyFlow SRL, systems and graphics engineering roles, or technical collaborations. Send your brief, CAD assembly, or inquiry and I will reply directly within 24 hours.
                            </p>
                            <a
                                href={ `mailto:${studio.email}` }
                                className="group inline-flex items-baseline gap-3 text-2xl font-medium tracking-[-0.03em] text-bone-50 md:text-4xl"
                            >
                                <span className="border-b border-line-strong pb-1.5 transition-colors group-hover:border-signal group-hover:text-signal">
                                    { studio.email }
                                </span>
                                <span aria-hidden="true" className="text-signal transition-transform duration-300 ease-out-expo group-hover:translate-x-1">↗</span>
                            </a>
                        </Reveal>
                    </div>

                    <div className="label-mono flex items-center justify-between text-mute-500">
                        <span>{ studio.legalName }, { studio.base }</span>
                        <span>Direct response, under 24h</span>
                    </div>
                </div>
            </div>

            <footer className="label-mono flex flex-col gap-3 py-8 text-mute-500 md:flex-row md:items-center md:justify-between">
                <span>© { year } { studio.legalName }</span>
                <span>{ studio.registeredOffice }</span>
                <span>Founder of { studio.venture }</span>
            </footer>
        </section>
    )
}
