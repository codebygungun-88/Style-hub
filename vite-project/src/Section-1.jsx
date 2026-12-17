function SectionOne(){
    return(
     <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20">
        <div>
            <p className="mb-4 inline-block rounded-full bg-[#E1E4F7] px-4 py-1 text-sm font-medium text-[#2B3BE5]">Winter edit 2026</p>
            <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">Dress for the season you actually live in.</h1>
            <p className="mt-6 max-w-md text-lg text-[gray]">Layers, tailoring and everyday basics, made to be worn on repeat and priced to be bought without guilt.</p>
            <div className="mt-8 flex flex-wrap gap-4">
                <a href="" className="rounded-full bg-[#2B3BE5] px-8 py-3 font-medium  text-white transition hover:bg-black">Shop the edit</a>
                <a href="" className="rounded-full border  px-8 py-3 font-medium  text-black transition hover:bg-black hover:text-white">Browse categories</a>
            </div>
            </div>
            <div className="relative"> <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80" className="h-[480px] w-full rounded-[2rem] object-cover sm:h-[560px]" alt="" />
            <div className="absolute -bottom-5 left-4 rounded-2xl bg-white px-5 py-4 shadow-lg sm:left-[-1.5rem]">
                <p className="text-sm text-[gray]">New this week</p>
                <p className="font-display text-xl font-bold">120+ fresh styles</p>
            </div>
            </div>
        </section>
    )
}
export default SectionOne;