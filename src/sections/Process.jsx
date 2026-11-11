import { Reveal, SectionHeader } from '../components/ui/primitives.jsx'
import { process } from '../data/content.js'

export default function Process()
{
    return (
        <section id="process" className="relative px-5 py-28 md:px-10 md:py-40">
            <SectionHeader
                index="04"
                label="Methodology"
                title={ <>How I architect, profile, <span className="font-serif font-normal italic text-mute-300">and ship systems.</span></> }
                aside="Direct engineering execution from initial CAD or codebase audit to production deployment."
            />

            <ol className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
                { process.map((p, i) => (
                    <Reveal as="li" key={ p.step } delay={ i * 0.08 } className="group relative flex min-h-[300px] flex-col justify-between bg-ink-950/90 p-6 md:p-8">
                        <div className="flex items-center justify-between">
                            <span className="label-mono text-signal">{ p.step }</span>
                            <span aria-hidden="true" className="h-px w-12 bg-line-strong transition-all duration-500 ease-out-expo group-hover:w-20 group-hover:bg-signal" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-medium tracking-[-0.03em] text-bone-50">{ p.title }</h3>
                            <p className="mt-4 leading-relaxed text-mute-300">{ p.body }</p>
                        </div>
                    </Reveal>
                )) }
            </ol>
        </section>
    )
}
