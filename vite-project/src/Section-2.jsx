function SectionTwo(){
    return(
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 max-w-xl">
         <h2 className="font-display text-3xl font-bold sm:text-4xl">
               Shop by category
         </h2>
        <p className="mt-3 text-black">
                    Start with the pieces you reach for every day.
        </p>
            </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="group relative overflow-hidden rounded-3xl bg-white relative">
            <img src="	https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80" className="h-96  w-full object-cover transition duration-500 group-hover:scale-105" alt="" />
            <span className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-white bg-[#2B3BE5]">NEW</span>
            <div className="absolute inset-x-0 px-3 py-1 bottom-0  items-center text-white">
            <h3 className="font-display text-2xl font-bold">Women</h3>
                <p className="text-sm text-white/80">
                    240 items
                    </p>
                    </div>
                </div>
                <div className="group relative overflow-hidden rounded-3xl bg-white relative">
                    <img src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80" className="h-96  w-full object-cover transition duration-500 group-hover:scale-105" alt="" />
                    <span className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-white bg-black">Popular</span>
                    <div className="absolute inset-x-0 px-3 py-1 bottom-0  items-center text-white">
                    <h3 className="font-display text-2xl font-bold text-[#FFFFFF]">Men</h3>
                    <p className="text-sm text-white/80">
                    180 items
                    </p>
                    </div>
                </div>
                <div className="group relative overflow-hidden rounded-3xl bg-white relative">
                    <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80" className="h-96  w-full object-cover transition duration-500 group-hover:scale-105" alt="" />
                    <span className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-white bg-[#2B3BE5]">NEW</span>
                    <div className="absolute inset-x-0 px-3 py-1 bottom-0  items-center text-white">
                    <h3 className="font-display text-2xl font-bold text-[#FFFFFF]">Accessories</h3>
                    <p className="text-sm text-white/80">
                    95 items
                    </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default SectionTwo;