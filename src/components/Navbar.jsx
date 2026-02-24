import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-1 py-1 flex justify-between items-center">

        <div className="flex items-center"> 
          <img  className= " h-24 w-24 " src="/src/assets/logo.png" alt="logo"  />
        <div className="text-2xl font-bold text-blue-700">
          
          GPC Chunar
        </div>
          </div>

        {/* LOGO */}


        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-8 font-medium text-gray-700">
          <li>
  <Link
    to="/contact"
    className="relative inline-block group text-gray-800 hover:text-orange-600"
  >
    Home
    <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-orange-600 transition-all duration-400 ease-in-out group-hover:w-full"></span>
  </Link>
</li>


          <li>
  <Link
    to="/contact"
    className="relative inline-block group text-gray-800 hover:text-orange-600"
  >
    About
    <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-orange-600 transition-all duration-300 ease-in-out group-hover:w-full"></span>
  </Link>
</li>

          <li>
  <Link
    to="/contact"
    className="relative inline-block group text-gray-800 hover:text-orange-600"
  >
    Addmission
    <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-orange-600 transition-all duration-300 ease-in-out group-hover:w-full"></span>
  </Link>
</li>

<li>
  <Link
    to="/contact"
    className="relative inline-block group text-gray-800 hover:text-orange-600"
  >
    Facilities
    <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-orange-600 transition-all duration-400 ease-in-out group-hover:w-full"></span>
  </Link>
</li>

         <li>
  <Link
    to="/contact"
    className="relative inline-block group text-gray-800 hover:text-orange-600"
  >
    Gallary
    <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-orange-600 transition-all duration-300 ease-in-out group-hover:w-full"></span>
  </Link>
</li>

         <li>
  <Link
    to="/contact"
    className="relative inline-block group text-gray-800 hover:text-orange-600"
  >
    Contact
    <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-orange-600 transition-all duration-300 ease-in-out group-hover:w-full"></span>
  </Link>
</li>

        </ul>

        {/* APPLY BUTTON (DESKTOP) */}
        <div className="hidden md:block">
          <button className="  hover: border border-orange-600  text-orange-500 hover:bg-orange-600 hover:text-white px-5 py-2 rounded-full text-sm font-semibold">
            Apply Now
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col gap-4 p-6 font-medium text-gray-700">
            <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
            <li><Link to="/about" onClick={() => setOpen(false)}>About</Link></li>
            <li><Link to="/admission" onClick={() => setOpen(false)}>Admission</Link></li>
            <li><Link to="/gallery" onClick={() => setOpen(false)}>Gallery</Link></li>
            <li><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></li>

            <button className="mt-3 bg-orange-500 text-white py-2 rounded-full">
              Apply Now
            </button>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
