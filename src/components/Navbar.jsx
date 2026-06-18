import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
        .nav-link {
          position: relative;
          display: inline-block;
          transition: color .25s ease;
        }

        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 0;
          height: 2px;
          border-radius: 999px;
          background: linear-gradient(90deg, #ff5f1f, #ffbb72);
          transition: width .25s ease;
        }

        .nav-link:hover::after,
        .nav-link:focus::after {
          width: 100%;
        }
      `}</style>

      <nav className="absolute top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <h1 className="font-bold text-xl text-white">
            Suva <span className="text-[#ff7a28]">Nepal</span>
          </h1>

          <div className="hidden md:flex gap-8 text-sm font-medium text-white">
            <a href="#about" className="nav-link">About</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>

          <button
            type="button"
            className="md:hidden flex items-center justify-center w-11 h-11 text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">Open menu</span>
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-6 bg-white transition-opacity ${menuOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>

        </div>

        <div className={`${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden transition-all duration-300 md:hidden bg-black/80 backdrop-blur-xl border-t border-white/10`}>
          <div className="px-6 pb-6 pt-4 space-y-4 text-white">
            <a
              href="#about"
              className="block text-base font-medium hover:text-gray-200"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#experience"
              className="block text-base font-medium hover:text-gray-200"
              onClick={() => setMenuOpen(false)}
            >
              Experience
            </a>
            <a
              href="#projects"
              className="block text-base font-medium hover:text-gray-200"
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </a>
            <a
              href="#contact"
              className="block text-base font-medium hover:text-gray-200"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>

            <div className="mt-3">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center border-2 border-white px-4 py-3 rounded-xl font-semibold hover:bg-white/20"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}