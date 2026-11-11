import { Reveal, SectionHeader } from '../components/ui/primitives.jsx'
import { founder } from '../data/content.js'

export default function Founder()
{
    return (
        <section id="founder" className="relative px-5 py-28 md:px-10 md:py-40">
            <SectionHeader
                index="03"
                label="About Me"
                title={ <>Background, education, <span className="font-serif font-normal italic">and technical focus.</span></> }
            />

            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-5">
                    <div className="panel crosshair-corners p-6 md:p-8">
                        <p className="label-mono text-mute-500">Profile</p>
                        <h3 className="mt-6 text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-bone-50 md:text-5xl">
                            Constantin George<br />Tănase
                        </h3>
                        <p className="mt-3 text-mute-300">{ founder.role }</p>

                        <dl className="mt-10 grid grid-cols-2 gap-px border border-line bg-line">
                            { [
                                [ 'Age', founder.age ],
                                [ 'Based', founder.city ],
                            ].map(([ k, v ]) => (
                                <div key={ k } className="bg-ink-900 px-4 py-3">
                                    <dt className="label-mono text-mute-500">{ k }</dt>
                                    <dd className="mt-1 text-bone-100">{ v }</dd>
                                </div>
                            )) }
                            <div className="col-span-2 bg-ink-900 px-4 py-3">
                                <dt className="label-mono text-mute-500">Education</dt>
                                <dd className="mt-1 text-bone-100">{ founder.education }</dd>
                            </div>
                        </dl>
                    </div>
                </Reveal>

                <div className="flex flex-col gap-12 lg:col-span-7">
                    <Reveal delay={ 0.05 }>
                        <p className="font-serif text-3xl leading-[1.2] text-bone-50 md:text-[2.6rem]">
                            “{ founder.statement }”
                        </p>
                    </Reveal>

                    <Reveal delay={ 0.1 }>
                        <ul className="border-t border-line">
                            { founder.disciplines.map((d) => (
                                <li key={ d.label } className="grid grid-cols-[1fr_auto] items-baseline gap-6 border-b border-line py-5 md:grid-cols-[220px_1fr]">
                                    <span className="label-mono text-mute-400">{ d.label }</span>
                                    <span className="text-right text-lg text-bone-100 md:text-left">{ d.value }</span>
                                </li>
                            )) }
                        </ul>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
