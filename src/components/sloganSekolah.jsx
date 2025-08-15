// components/SchoolSlogan.jsx
import { FaGraduationCap, FaBookOpen, FaUsers } from 'react-icons/fa';
import { useEffect, useState } from 'react';

export default function SloganSekolah() {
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
      { threshold: 0.1 }
    );

    const section = document.getElementById('slogan-section');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section 
      id="slogan-section"
      className="min-h-screen flex justify-center items-center py-16 bg-gradient-to-b from-white to-blue-100 dark:from-gray-800 dark:to-slate-900"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <span className={`inline-block px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 dark:text-blue-200 dark:bg-blue-900 rounded-full mb-4 transform transition-all duration-700 ${isVisible ? 'animate-[fadeInScale_0.6s_ease-out]' : 'opacity-0 scale-90'}`}>
            Visi Kami
          </span>
          <h2 className={`text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 transform transition-all duration-700 delay-200 ${isVisible ? 'animate-[fadeInUp_0.8s_ease-out_0.2s_both]' : 'opacity-0 translate-y-8'}`}>
            <span className="block">Membangun Generasi</span>
            <span
              className={`text-blue-600 dark:text-blue-400 italic inline-block transform transition-all duration-700 delay-400 ${isVisible ? 'animate-[slideInRight_0.8s_ease-out_0.4s_both]' : 'opacity-0 translate-x-8'}`}
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Cerdas dan Berkarakter
            </span>
          </h2>
          <p className={`text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto transform transition-all duration-700 delay-500 ${isVisible ? 'animate-[fadeInUp_0.8s_ease-out_0.5s_both]' : 'opacity-0 translate-y-4'}`}>
            "Berinovasi dalam pendidikan untuk menciptakan pemimpin masa depan yang kompeten dan berintegritas"
          </p>
        </div>

        {/* Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {/* Pillar 1 */}
          <div className={`bg-white dark:bg-white/5 border-2 border-white/15 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group ${isVisible ? 'animate-[fadeInUp_0.8s_ease-out_0.7s_both]' : 'opacity-0 translate-y-8'}`}>
            <div className="text-blue-600 dark:text-blue-400 text-4xl mb-4 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <FaGraduationCap />
            </div>
            <h3
              className="text-2xl font-bold mb-3 text-gray-900 dark:text-white transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Pendidikan Holistik
            </h3>
            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-200">
              Mengembangkan potensi akademik dan karakter secara seimbang
            </p>
          </div>

          {/* Pillar 2 */}
          <div className={`bg-white dark:bg-white/5 p-8 border-2 border-white/15 rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group ${isVisible ? 'animate-[fadeInUp_0.8s_ease-out_0.9s_both]' : 'opacity-0 translate-y-8'}`}>
            <div className="text-blue-600 dark:text-blue-400 text-4xl mb-4 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <FaBookOpen />
            </div>
            <h3
              className="text-2xl font-bold mb-3 text-gray-900 dark:text-white transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Kurikulum Modern
            </h3>
            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-200">
              Materi pembelajaran terkini yang relevan dengan kebutuhan industri
            </p>
          </div>

          {/* Pillar 3 */}
          <div className={`bg-white dark:bg-white/5 p-8 border-2 border-white/15 rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group ${isVisible ? 'animate-[fadeInUp_0.8s_ease-out_1.1s_both]' : 'opacity-0 translate-y-8'}`}>
            <div className="text-blue-600 dark:text-blue-400 text-4xl mb-4 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <FaUsers />
            </div>
            <h3
              className="text-2xl font-bold mb-3 text-gray-900 dark:text-white transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Komunitas Inklusif
            </h3>
            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-200">
              Lingkungan belajar yang mendukung dan penuh kolaborasi
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className={`text-center mt-16 transform transition-all duration-700 delay-1000 ${isVisible ? 'animate-[fadeInScale_0.8s_ease-out_1.2s_both]' : 'opacity-0 scale-90'}`}>
          <button className="px-8 py-3 bg-blue-600 dark:bg-blue-500 text-white font-medium rounded-full hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-300 shadow-lg hover:shadow-blue-500/20 transform hover:scale-105 hover:-translate-y-1 active:scale-95">
            Daftar Sekarang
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
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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
      `}</style>
    </section>
  );
}