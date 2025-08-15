import heroImage from '../assets/images/smk.jpg'

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center bg-white dark:bg-gray-800 px-4 py-12 sm:py-16 md:p-8 w-full min-h-screen md:h-screen overflow-hidden">
      {/* bg Image */}
      <img
        src={heroImage}
        alt="SMK Antartika 2 Sidoarjo"
        className="absolute inset-0 w-full h-full object-cover object-center filter brightness-20 rounded-b-4xl animate-[zoomIn_1.2s_ease-out] hover:scale-105 transition-transform duration-[3000ms]"
      />

      {/* main */}
      <div className="relative flex flex-col items-center max-w-4xl w-full gap-3 sm:gap-4 md:gap-6 text-center z-10 px-2 sm:px-4">
        <p className="text-xs sm:text-sm md:text-xl text-white/80 font-mono leading-tight animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
          Selamat Datang Di <span className='font-inter font-semibold text-white animate-[textGlow_2s_ease-in-out_infinite_alternate]'>SMK ANTARTIKA 2 SIDOARJO</span>
        </p>

        {/* h1 */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white font-inter leading-snug sm:leading-tight md:leading-none tracking-tight animate-[fadeInUp_1s_ease-out_0.4s_both]">
          Meet New <span className='italic font-extralight text-blue-600 dark:text-blue-400 animate-[slideInRight_1s_ease-out_0.6s_both] inline-block hover:animate-[bounce_0.6s_ease-in-out]' style={{ fontFamily: "'Instrument Serif', serif" }}>Friends</span> and <br className="hidden sm:block" />Learn from Experts.
        </h1>

        {/* btn */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 w-full sm:w-auto animate-[fadeInUp_1s_ease-out_0.8s_both]">
          <button className="bg-blue-600 dark:bg-blue-500 text-white font-semibold px-4 py-2 sm:px-6 sm:py-3 rounded-full hover:bg-blue-700 dark:hover:bg-blue-600 transition text-sm sm:text-base w-full sm:w-auto transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 transition-all duration-200">
            Tentang Kami
          </button>
          <button className="bg-transparent backdrop-blur-lg border border-blue-400 text-blue-400 font-semibold px-4 py-2 sm:px-6 sm:py-3 rounded-full hover:bg-blue-500/50 hover:text-white transition text-sm sm:text-base w-full sm:w-auto transform hover:scale-105 hover:shadow-lg hover:shadow-blue-400/25 active:scale-95 transition-all duration-200">
            Kontak Kami
          </button>
        </div>

      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(1.1);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes textGlow {
          from {
            text-shadow: 0 0 5px rgba(59, 130, 246, 0.3);
          }
          to {
            text-shadow: 0 0 20px rgba(59, 130, 246, 0.6), 0 0 30px rgba(59, 130, 246, 0.4);
          }
        }

        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0, 0, 0);
          }
          40%, 43% {
            transform: translate3d(0, -8px, 0);
          }
          70% {
            transform: translate3d(0, -4px, 0);
          }
          90% {
            transform: translate3d(0, -2px, 0);
          }
        }
      `}</style>
    </section>
  )
}