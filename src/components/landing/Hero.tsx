import Link from "next/link";

export default function Hero() {
    return (
        <main className="flex-1 px-4 pb-24 pt-12 sm:px-6 sm:pt-16 bg-white">
            <section className="mx-auto flex max-w-4xl flex-col items-center text-center">
                <p className="text-xs uppercase tracking-widest text-neutral-400">
                    Placeholder eyebrow text
                </p>

                <h1 className="mt-4 max-w-xl text-balance text-3xl font-bold tracking-tight text-neutral-800 sm:text-4xl lg:text-5xl">
                    Lo-Fi Dummy Headline Goes Here
                </h1>

                <p className="mt-5 max-w-md text-sm text-neutral-500 sm:text-base">
                    Placeholder supporting copy for the dummy landing page. This text
                    stands in for real messaging until content is finalized.
                </p>

                <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                    <Link href="#" className="rounded-md bg-neutral-700 px-6 py-2.5 text-sm text-white transition-colors hover:bg-neutral-800">
                        Get Started
                    </Link>
                    <Link href="#" className="rounded-md border border-neutral-300 bg-white px-6 py-2.5 text-sm text-neutral-700 transition-colors hover:bg-neutral-100">
                        Learn More
                    </Link>
                </div>

                <div className="mt-8 grid aspect-[4/3] w-full place-items-center bg-neutral-300/70 sm:aspect-[13/6]">
                    <span className="text-xs uppercase tracking-wider text-neutral-400">
                        Image placeholder
                    </span>
                </div>
            </section>
        </main>
    );
}
