import React, { useEffect, useState } from 'react';

function CardGuru({ guru, isVisible, delay }) {
  return (
    <div
      className={`relative aspect-[3/4] rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 bg-cover bg-center overflow-hidden group transform ${
        isVisible 
          ? 'animate-[slideInUp_0.8s_ease-out_both] opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-8'
      }`}
      style={{ 
        backgroundImage: `url(${guru.photo})`,
        animationDelay: `${delay}ms`
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent group-hover:from-black/60 group-hover:via-black/20 transition-all duration-300"></div>

      {/* Content */}
      <div className="relative z-10 p-6 flex flex-col justify-end h-full">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          <h3 className="font-bold text-xl text-white mb-1 group-hover:text-blue-200 transition-colors duration-300">{guru.nama}</h3>
          <p className="text-blue-300 text-sm group-hover:text-blue-200 transition-colors duration-300">{guru.jabatan}</p>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 mt-4 transform translate-y-2 group-hover:translate-y-0">
          <p className="text-white/80 text-sm line-clamp-3">{guru.desc || "Guru profesional dengan pengalaman mengajar bertahun-tahun"}</p>
        </div>
      </div>

      {/* Hover overlay effect */}
      <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-all duration-300"></div>
    </div>
  );
}

export default function GuruSlider() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const guruData = [
    {
      id: 2,
      nama: "Ir. Jendral Huza",
      jabatan: "Guru Jumpshot Perang Dunia II",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
      desc: "Pakar strategi militer dengan pengalaman lapangan langsung"
    },
    {
      id: 3,
      nama: "Ms. Lisa Chen",
      jabatan: "Guru Kimia",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=400&fit=crop",
      desc: "Spesialis kimia organik dengan metode pengajaran yang inovatif"
    },
    {
      id: 4,
      nama: "Dr. Michael Brown",
      jabatan: "Guru Biologi",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
      desc: "Ahli biologi molekuler dengan penelitian di bidang genetika"
    },
    {
      id: 5,
      nama: "Ms. Emma Wilson",
      jabatan: "Guru Bahasa Inggris",
      photo: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=600&h=400&fit=crop",
      desc: "Native speaker dengan sertifikasi TESOL dan pengalaman internasional"
    },
    {
      id: 6,
      nama: "Dr. Robert Kim",
      jabatan: "Guru Sejarah",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=400&fit=crop",
      desc: "Sejarawan dengan spesialisasi sejarah Asia Tenggara"
    }
  ];

  // Duplicate array for infinite loop effect
  const infiniteGuruData = [...guruData, ...guruData];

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

    const section = document.getElementById('guru-slider-section');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  // Auto slide effect
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setCurrentIndex(prev => prev + 1);
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isHovered]);

  // Reset animation when reaching the end
  useEffect(() => {
    if (currentIndex >= guruData.length) {
      const timeout = setTimeout(() => {
        setCurrentIndex(0);
      }, 500); // Small delay to allow smooth transition
      
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, guruData.length]);

  const handleNext = () => {
    setCurrentIndex(prev => prev + 1);
  };

  const handlePrev = () => {
    setCurrentIndex(prev => prev > 0 ? prev - 1 : guruData.length - 1);
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section 
      id="guru-slider-section"
      className="w-full bg-blue-100 dark:bg-slate-900 py-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <div className={`lg:w-1/2 space-y-8 transform transition-all duration-1000 ${
            isVisible 
              ? 'animate-[slideInLeft_1s_ease-out] opacity-100 translate-x-0' 
              : 'opacity-0 -translate-x-12'
          }`}>
            <div className="space-y-4">
              <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 dark:text-white leading-tight transform transition-all duration-800 delay-200 ${
                isVisible 
                  ? 'animate-[fadeInUp_0.8s_ease-out_0.2s_both]' 
                  : 'opacity-0 translate-y-6'
              }`}>
                Guru <span className="text-blue-600 dark:text-blue-400 italic animate-[textShimmer_3s_ease-in-out_infinite] hover:animate-[pulse_1s_ease-in-out]">Terbaik</span> di Sekolah Kami
              </h2>
              <p className={`text-gray-600 dark:text-slate-300 text-lg leading-relaxed transform transition-all duration-800 delay-400 ${
                isVisible 
                  ? 'animate-[fadeInUp_0.8s_ease-out_0.4s_both]' 
                  : 'opacity-0 translate-y-4'
              }`}>
                Bergabunglah dengan ribuan siswa yang telah merasakan pengalaman belajar luar biasa bersama guru-guru profesional dan berpengalaman dari berbagai bidang.
              </p>
            </div>

            <div className="space-y-4">
              {[
                "Guru bersertifikat dan berpengalaman",
                "Pembelajaran yang disesuaikan dengan kebutuhan",
                "Jadwal fleksibel dan metode pengajaran modern"
              ].map((text, i) => (
                <div 
                  key={i} 
                  className={`flex items-center space-x-3 transform transition-all duration-600 group hover:translate-x-2 ${
                    isVisible 
                      ? `animate-[slideInRight_0.6s_ease-out_${0.6 + i * 0.1}s_both]`
                      : 'opacity-0 translate-x-4'
                  }`}
                >
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 transform group-hover:scale-110 group-hover:bg-blue-700 transition-all duration-300">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700 dark:text-slate-300 group-hover:text-gray-900 dark:group-hover:text-slate-100 transition-colors duration-300">{text}</span>
                </div>
              ))}
            </div>

            <div className={`pt-6 transform transition-all duration-800 delay-1000 ${
              isVisible 
                ? 'animate-[fadeInScale_0.8s_ease-out_1s_both]' 
                : 'opacity-0 scale-90'
            }`}>
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-blue-500/20 transform hover:scale-105 hover:-translate-y-1 active:scale-95 group">
                <span className="group-hover:tracking-wide transition-all duration-300">
                  Mulai Belajar Sekarang
                </span>
              </button>
            </div>
          </div>

          {/* Right Column - Infinite Slider */}
          <div className={`lg:w-1/2 w-full relative transform transition-all duration-1000 delay-300 ${
            isVisible 
              ? 'animate-[slideInRight_1s_ease-out_0.3s_both] opacity-100 translate-x-0' 
              : 'opacity-0 translate-x-12'
          }`}>
            
            {/* Slider Container */}
            <div 
              className="relative overflow-hidden"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Cards Container with Infinite Animation */}
              <div 
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${(currentIndex * 288)}px)`, // 288px = 272px card width + 16px gap
                  width: `${infiniteGuruData.length * 288}px`
                }}
              >
                {infiniteGuruData.map((guru, index) => (
                  <div 
                    key={`${guru.id}-${Math.floor(index / guruData.length)}`} 
                    className="flex-shrink-0 w-68 mr-4"
                    style={{ width: '272px' }}
                  >
                    <CardGuru 
                      guru={guru} 
                      isVisible={isVisible}
                      delay={500 + (index % guruData.length) * 100}
                    />
                  </div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <button 
                onClick={handlePrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white dark:bg-slate-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:scale-110 z-10 opacity-0 group-hover:opacity-100"
              >
                <svg className="w-6 h-6 text-gray-600 dark:text-gray-300 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button 
                onClick={handleNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white dark:bg-slate-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:scale-110 z-10 opacity-0 group-hover:opacity-100"
              >
                <svg className="w-6 h-6 text-gray-600 dark:text-gray-300 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Gradient Masks for smooth edges */}
              <div className="absolute left-0 top-0 w-16 h-full bg-gradient-to-r from-blue-100 dark:from-slate-900 to-transparent z-10 pointer-events-none"></div>
              <div className="absolute right-0 top-0 w-16 h-full bg-gradient-to-l from-blue-100 dark:from-slate-900 to-transparent z-10 pointer-events-none"></div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center mt-8 space-x-2">
              {guruData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === (currentIndex % guruData.length)
                      ? 'bg-blue-600 scale-125' 
                      : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>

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

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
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

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Hover effect for the slider container */
        .relative:hover .opacity-0 {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}