import heroBg from '../assets/images/hero.png';
import heroMobileBg from '../assets/images/hero-mobile.png';
import Navbar from './Navbar';

export default function Hero() {
  return (
    <>
      <style>{`
        .hero-section {
          background-image: url(${heroMobileBg});
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        @media (min-width: 768px) {
          .hero-section {
            background-image: url(${heroBg});
          }
        }

        .hero-title {
          position: relative;
          display: inline-block;
        }

        .hero-title::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -12px;
          width: 90px;
          height: 4px;
          border-radius: 999px;
          background: linear-gradient(90deg, #ff5f1f, #ffbb72);
          opacity: 0.95;
          transition: width .3s ease;
        }

        .hero-title:hover::after {
          width: 120px;
        }

        .hero-accent {
          background: linear-gradient(135deg, #ff4a17 0%, #ff9f50 45%, #ffdd9e 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-copy:hover .hero-copy-line::before {
          opacity: 1;
          transform: translateX(0);
        }

        .hero-copy-line {
          position: relative;
          transition: color .25s ease;
        }

        .hero-copy-line::before {
          content: "";
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 55px;
          height: 2px;
          border-radius: 999px;
          background: linear-gradient(90deg, #ff5f1f, #ff9c4a);
          opacity: 0;
          transform: translateX(-10px);
          transition: all .25s ease;
        }
      `}</style>

      <section className="hero-section relative min-h-screen flex items-start pt-24 md:pt-40">
        {/* Subtle overlay for depth */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        <Navbar />

        <div className="absolute inset-x-0 top-[55%] z-10 mx-auto block w-full px-6 md:hidden lg:px-8">
          <div className="max-w-2xl mx-auto">
            <p className="hero-copy-line hero-accent font-medium mb-3 text-xs sm:text-sm tracking-wide uppercase">
              BSc (Hons) Computing Graduate
            </p>

            <h2 className="hero-copy-line text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 leading-relaxed" style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(255,230,180,0.95) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(1px 1px 3px rgba(0, 0, 0, 0.4))'
            }}>
              Software Developer, SEO Enthusiast<br />
              <span className="whitespace-nowrap">&amp; Entrepreneur</span>
            </h2>

            <p
              className="mt-6 mb-8 max-w-md text-sm sm:text-base leading-relaxed font-light"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(255,235,200,0.9) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(1px 1px 2px rgba(0,0,0,.3))",
              }}
            >
              Founder of <span className="font-semibold hero-accent">Aasu Clothing</span>,
              an online apparel brand serving customers through
              <span className="font-medium"> Facebook, Instagram</span> and
              <span className="font-medium"> TikTok.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 mt-8 sm:mt-10 md:mt-12">
              <button className="bg-white text-black px-6 sm:px-7 md:px-8 py-3 sm:py-3 md:py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg w-full sm:w-auto text-center">
                Download CV
              </button>

            </div>
          </div>
        </div>

        <div className="relative z-10 hidden md:block max-w-6xl mx-auto px-4 sm:px-6 md:px-8 w-full group hero-copy">

          <p className="hero-copy-line font-medium mb-3 sm:mb-4 md:mb-6 text-xs sm:text-sm tracking-wide uppercase" style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,220,180,0.9) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            BSc (Hons) Computing Graduate
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4 sm:mb-6 md:mb-8 hero-title">
            <span className="hero-accent">Suva</span> <span className="text-[#fff2d8]">Nepal</span>
          </h1>

          <h2 className="hero-copy-line text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 sm:mb-8 md:mb-10 leading-relaxed" style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(255,230,180,0.95) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(1px 1px 3px rgba(0, 0, 0, 0.4))'
          }}>
            Software Developer, SEO Enthusiast <br /> &
            Entrepreneur
          </h2>

          <p className="hero-copy-line max-w-2xl text-base sm:text-lg leading-relaxed mb-8 sm:mb-10 md:mb-12 font-light" style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,235,200,0.92) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(1px 1px 2px rgba(0, 0, 0, 0.3))'
          }}>
            Recent Computing graduate from Itahari
            International College with internship
            experience in Digital Marketing and SEO at
            Envision Tech Pvt. Ltd. Founder of Aasu Clothing,
            an online apparel brand serving customers through
            Facebook, Instagram and TikTok.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 mt-8 sm:mt-10 md:mt-12">
            <button className="bg-white text-black px-6 sm:px-7 md:px-8 py-3 sm:py-3 md:py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg w-full sm:w-auto text-center">
              Download CV
            </button>

            <button className="border-2 border-white backdrop-blur-sm px-6 sm:px-7 md:px-8 py-3 sm:py-3 md:py-4 rounded-xl font-semibold hover:bg-white/20 transition-colors w-full sm:w-auto text-center" style={{
              background: 'rgba(255,255,255,0.1)',
              color: 'white'
            }}>
              Contact Me
            </button>
          </div>

        </div>

      </section>
    </>
  );
}