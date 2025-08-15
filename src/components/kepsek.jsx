import kepsekImage from '../assets/images/kepsek.jpeg';
import { useEffect, useState } from 'react';

export default function Kepsek() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('kepsek-section');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section 
      id="kepsek-section"
      className="flex flex-col md:flex-row bg-blue-100 dark:bg-slate-900 px-6 md:px-12 gap-y-6 md:gap-x-8"
    >
      {/* kolom kiri */}
      <div className={`w-full md:w-1/2 h-[80vh] transform transition-all duration-1000 ${isVisible ? 'animate-[slideInLeft_1s_ease-out]' : 'opacity-0 -translate-x-12'}`}>
        <img
          src={kepsekImage}
          alt="Kepala Sekolah"
          className="w-full h-full object-cover md:rounded-4xl  transition-transform duration-500 "
        />
      </div>

      {/* kolom kanan */}
      <div className={`w-full md:w-1/2 flex flex-col items-center md:items-start justify-center py-8 text-center md:text-left transform transition-all duration-1000 delay-300 ${isVisible ? 'animate-[slideInRight_1s_ease-out_0.3s_both]' : 'opacity-0 translate-x-12'}`}>
        <div className={`border-4 border-black/20 dark:border-white/20 rounded-full px-4 py-2 inline-block mb-4 transform transition-all duration-700 delay-500 hover:scale-105 hover:border-blue-500/30 hover:shadow-lg ${isVisible ? 'animate-[fadeInScale_0.8s_ease-out_0.5s_both]' : 'opacity-0 scale-90'}`}>
          <h2 className="text-xl md:text-2xl text-gray-800 dark:text-gray-100 font-semibold">
            Meet the{' '}
            <span
              className="text-blue-600 dark:text-blue-400 italic animate-[textShimmer_3s_ease-in-out_infinite] inline-block hover:animate-[bounce_0.6s_ease-in-out]"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Principal
            </span>
          </h2>
        </div>

        <p className={`text-gray-800 dark:text-gray-100 mb-6 text-base md:text-lg italic font-mono tracking-tight leading-tight transform transition-all duration-800 delay-700 hover:text-gray-600 dark:hover:text-gray-300 ${isVisible ? 'animate-[fadeInUp_0.8s_ease-out_0.7s_both]' : 'opacity-0 translate-y-6'}`}>
          Thank God, I never stop saying it because thanks to His grace, grace
          and guidance, our beloved school website, SMK Antarctica 2 Sidoarjo
          was successfully published. I would like to thank the team behind the
          scenes on this website because thanks to its hard work this website
          was finally published to the general public.
        </p>

        <div className={`transform transition-all duration-800 delay-900 ${isVisible ? 'animate-[fadeInUp_0.8s_ease-out_0.9s_both]' : 'opacity-0 translate-y-4'}`}>
          <button className="bg-blue-500 rounded-full px-6 py-2 transition-all duration-300 shadow-lg hover:bg-blue-700 hover:shadow-blue-500/20 transform hover:scale-105 hover:-translate-y-1 active:scale-95 group">
            <p className="text-gray-100 dark:text-gray-100 text-base md:text-lg font-semibold transition-all duration-300 group-hover:tracking-wide">
              Learn More
            </p>
          </button>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes textShimmer {
          0%, 100% {
            text-shadow: 0 0 5px rgba(59, 130, 246, 0.3);
          }
          50% {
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
  );
}