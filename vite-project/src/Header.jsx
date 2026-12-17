       function Header() {
  return (
    <nav className="sticky top-0 z-20 border-b border-gray-300 bg-white/90 backdrop-blur">
       <div className="mx-auto max-w-7xl items-center justify-between   border-mist backdrop-blur flex gap-4 px-4 py-4 sm:px-6">

      <div className="text-[25px] font-bold">
        STYLEHUB
      </div>

      <div className="flex gap-10 text-[15px] font-[500] mt-2 ">
        <a href="" className="hover:text-[blue]">Categories</a>
        <a href="" className="hover:text-[blue]">Trendings</a>
        <a href="" className="hover:text-[blue]">Offers</a>
        <a href="" className="hover:text-[blue]">Why us</a>
      </div>

      <div>
        <input
          type="text"
          placeholder="Search jackets, shirts..."
          className="border border-gray-200 rounded-[40px] p-2 bg-[#F6F7F9] text-[13px] w-[200px]"
        />

        <button className="font-bold text-[15px] ml-4 w-[100px] rounded-[40px] bg-black text-white hover:bg-[blue] cursor-pointer p-2">
          Cart (0)
        </button>
      </div>

    </div>
    </nav>
   
  );
}

export default Header;