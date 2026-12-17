function SectionFour(){
    return(
        <section className="mx-auto max-w-7xl px-4 p-16 sm:px-6">
            <div className="mb-10 max-w-xl">
                <h2 className="font-displayt text-3xl font-bold sm:text-4xl">
                    Why shop with STYLEHUB
                </h2>
                <p className="mt-3 text-[gray]">
                    Small promises we keep on every order.
                </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-3xl bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9EBFC] text-[30px]">🚚</div>
                    <h3 className="text-xl font-bold">Free Shipping</h3>
                    <p className="mt-2 text-[gray] ">Free delivery on every order above ₹1,999, across India.</p>
                </div>

                <div className="rounded-3xl bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9EBFC] text-[30px]">↩️</div>
                    <h3 className="text-xl font-bold">30-day returns</h3>
                    <p className="mt-2 text-[gray] ">Wrong size or changed your mind? Send it back, no questions.</p>
                </div>

                <div className="rounded-3xl bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9EBFC] text-[30px]">🔒</div>
                    <h3 className="text-xl font-bold">Secure payments</h3>
                    <p className="mt-2 text-[gray] ">UPI, cards and cash on delivery, all protected end to end.</p>
                </div>
            </div>
        </section>
    )
}
export default SectionFour;