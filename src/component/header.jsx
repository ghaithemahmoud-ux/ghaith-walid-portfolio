export default function Navbar() {
  return (
    <header className=" w-full fixed top-0  bg-[#0B0D17]">
      <div className="flex items-center justify-center gap-10 py-4">

        <img
          src="/wg.png"
          alt="logo"
          width={40}
          height={40}
          className="rounded-full"
        />

        <div>
          <span className="text-white font-semibold">WG</span>
        </div>

        <nav className="flex items-center gap-8 text-[#D946EF]">
          <a href="#" className="hover:text-white transition">Home</a>
          <a href="#" className="hover:text-white transition">About</a>
          <a href="#" className="hover:text-white transition">Services</a>
          <a href="#" className="hover:text-white transition">Projects</a>
          <a href="#" className="hover:text-white transition">Skills</a>
          <a href="#" className="hover:text-white transition">Reviews</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </nav>

        <button className="bg-gradient-to-r from-blue-500 to-purple-500 px-5 py-2 rounded-full text-white">
          Hire me
        </button>

      </div>
    </header>
  );
}