function SectionThree(){
    return(
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
            <div className="mb-10 max-w-xl">
                <h2 className="font-display text-3xl font-bold sm:text-4xl">
                    Trending right now
                </h2>
                <p className="mt-3 text-[gray]">
                    What other shoppers are adding to their carts this week.
                </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="group flex flex-col rounded-3xl bg-white p-3 transition hover:shadow-xl">
            <div className="relative overflow-hidden rounded-2xl">
                <img src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=80" className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" alt="" />
                <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-xs font-bold text-white">Best Seller</span>
                <span className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold bg-red-500 text-white">SALE</span>
            </div>
            <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                <p className="text-sm text-[gray] ">Women / Outerwear</p>
                <h3 className="mt-1 text-lg font-bold">Wool Blend Overcoat</h3>
                <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-xl font-bold text-sale">
                        ₹ 4499
                    </span>
                    <span className="text-sm text-[gray] line-through">₹5999</span>
                </div>
                <button className="mt-4 rounded-full py-3 text-sm font-medium transition bg-black text-white hover:bg-[#2B3BE5]">Add to cart</button>
            </div>
        </div>

        <div className="group flex flex-col rounded-3xl bg-white p-3 transition hover:shadow-xl">
            <div className="relative overflow-hidden rounded-2xl">
                <img src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=80" className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" alt="" />
                <span className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold bg-[gray] text-white">REGULAR</span>
            </div>
            <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                <p className="text-sm text-[gray] ">Men / Sweatshirts</p>
                <h3 className="mt-1 text-lg font-bold">Heavyweight  Hoodie</h3>
                <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-xl font-bold text-sale">
                        ₹ 2299
                    </span>
                </div>
                <button className="mt-4 rounded-full py-3 text-sm font-medium transition bg-black text-white hover:bg-[#2B3BE5]">Add to cart</button>
            </div>
            
        </div>
         
         <div className="group flex flex-col rounded-3xl bg-white p-3 transition hover:shadow-xl">
            <div className="relative overflow-hidden rounded-2xl">
                <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80" className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" alt="" />
                <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-xs font-bold text-white">Best Seller</span>
                <span className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold bg-red-500 text-white">SALE</span>
            </div>
            <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                <p className="text-sm text-[gray] ">Men / Basics</p>
                <h3 className="mt-1 text-lg font-bold">Classic White Tee</h3>
                <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-xl font-bold text-sale text-red-500">
                        ₹ 749
                    </span>
                    <span className="text-sm text-[gray] line-through">₹999</span>
                </div>
                <button className="mt-4 rounded-full py-3 text-sm font-medium transition bg-[#E4E8EF] text-[gray] ">Out of stock</button>
            </div>
        </div>
         
         <div className="group flex flex-col rounded-3xl bg-white p-3 transition hover:shadow-xl">
            <div className="relative overflow-hidden rounded-2xl">
                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80" className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" alt="" />
               
                <span className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold bg-[gray] text-white">REGULAR</span>
            </div>
            <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                <p className="text-sm text-[gray] ">Unisex / Footwear</p>
                <h3 className="mt-1 text-lg font-bold">Street Runner Sneakers</h3>
                <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-xl font-bold text-sale">
                        ₹ 3499
                    </span>
                </div>
                <button className="mt-4 rounded-full py-3 text-sm font-medium transition bg-[#E4E8EF] text-[gray] ">Out of stock</button>
            </div>
        </div>
         
         
            </div>
        </section>
    )
}
export default SectionThree;