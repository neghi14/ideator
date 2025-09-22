const HeroSection = () => {
    return (
        <>
            <section className="col-span-12 px-6 py-12">
                <header className="flex justify-between">
                    <div className="size-8 bg-white rounded-full"></div>
                    <button className="rounded-lg px-4 py-2 font-text font-medium bg-blue-500 text-white">Download CV</button>
                </header>
                <div className="max-w-xl mx-auto my-24">
                    <div className="mb-6">
                        <h1 className="font-display font-medium text-6xl">Ideate, Design and Implement</h1>
                        <p className="font-text text-base text-black/60">Standing out in a crowded space has never been easier. Discover innovative, cutting edge designs to put you on the map.</p>
                    </div>
                    <div className="text-center">
                        <button className="border rounded-lg px-4 py-2 font-text font-medium mx-center">Need To Talk?</button>
                    </div>
                </div>
            </section>
        </>
    )
}

export default HeroSection