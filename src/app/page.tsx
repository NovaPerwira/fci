'use client'
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Spline from '@splinetool/react-spline/next';
import Ai from "../../components/ai";


export default function Home() {

// State dan Ref sekarang berada di dalam komponen 'Home'
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fungsi untuk memeriksa apakah elemen sudah masuk ke dalam viewport
    const handleScroll = () => {
      if (sectionRef.current) {
        const top = sectionRef.current.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        // Jika elemen sudah 75% terlihat, set state menjadi true
        if (top < windowHeight * 0.75) {
          setIsInView(true);
        }
      }
    };

    // Tambahkan event listener saat komponen dimuat
    window.addEventListener('scroll', handleScroll);
    // Jalankan sekali saat awal untuk memeriksa posisi
    handleScroll();

    // Hapus event listener saat komponen dibongkar untuk mencegah memory leak
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Dependency array kosong memastikan ini hanya berjalan sekali saat mount dan unmount

  return (
    <div className="px-5%">
      {/* Hero Section */}
      <section 
        ref={sectionRef} 
        className="w-full min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-2 sm:p-4 font-sans transition-colors duration-500"
      >
        {/* Kontainer untuk gambar dan teks. 
          'group' digunakan untuk mengaktifkan efek hover pada elemen anak.
          Efek transisi dan bayangan ditambahkan untuk interaktivitas.
        */}
        <div className="relative w-full aspect-video sm:aspect-[2/1] group overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-500 hover:scale-105 hover:shadow-cyan-500/30">
          
          {/* Elemen untuk gambar latar belakang */}
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-110"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511920183353-30b5037c27e3?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
            aria-hidden="true"
          />

          {/* Overlay gelap untuk membuat teks lebih mudah dibaca */}
          <div className="absolute inset-0 w-full h-full bg-black bg-opacity-50 transition-opacity duration-500 group-hover:bg-opacity-40"></div>

          {/* Kontainer untuk konten teks */}
          <div className="relative w-full h-full flex flex-col items-center justify-center text-white p-6 sm:p-12 text-center select-none">
            
            {/* Judul dengan animasi */}
            <h1
              className={`text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg transition-all duration-700 ease-out ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Temukan Ketenangan Anda
            </h1>
            
            {/* Paragraf dengan animasi */}
            <p
              className={`max-w-xl text-lg sm:text-xl text-gray-200 transition-all duration-700 ease-out ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              Di setiap cangkir kopi, ada sebuah cerita. Di setiap sudut kafe kami, ada inspirasi yang menanti. Nikmati momen Anda, teguk demi teguk.
            </p>
          </div>
        </div>
      </section>
      
      {/* Backstory */}
      <section 
      ref={sectionRef}
      className="flex items-center min-h-screen w-full bg-white dark:bg-gray-900 font-sans transition-colors duration-500 overflow-hidden"
    >
      <div className="flex flex-col md:flex-row items-center justify-between w-full  mx-auto px-6 sm:px-8 py-16 md:py-24">
        
        {/* Kolom Kiri: Judul Utama dan Tombol Aksi */}
        <div className={`w-full md:w-1/2 lg:w-5/12 transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
            Our brand is more
            than just clothing –
            it's a movement.
          </h1>
          {/* Garis bawah bergelombang dengan animasi */}
          <svg
            className="w-full h-auto mt-2"
            viewBox="0 0 340 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 20.5C28.5 9 86.5 -1.5 130 5.5C181 13.5 204.5 29.5 264.5 22.5C324.5 15.5 351.5 6.5 338 2"
              stroke="#FDBA74"
              strokeWidth="4"
              strokeLinecap="round"
              className={`transition-all duration-1000 ease-out ${isInView ? 'stroke-dashoffset-0' : 'stroke-dashoffset-[1000]'}` }
              style={{ strokeDasharray: 1000 }}
            />
          </svg>
          <button className={`mt-10 flex items-center gap-2 text-lg font-semibold text-gray-800 dark:text-gray-200 border-2 border-gray-800 dark:border-gray-200 rounded-lg px-6 py-3 transition-all duration-300 hover:bg-gray-800 hover:text-white dark:hover:bg-gray-200 dark:hover:text-gray-900 transform hover:scale-105 ${isInView ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '400ms'}}>
            Our Story
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>

        {/* Kolom Kanan: Teks Deskriptif */}
        <div className={`w-full md:w-1/2 mt-12 md:mt-0 md:pl-12 lg:pl-16 transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{transitionDelay: '200ms'}}>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            At Flowers & Saints, we believe in wearing your story with pride. Every product we design is crafted with intention, combining style, quality, and purpose. Whether you're looking for a staple piece or something that speaks to your unique journey, we've got you covered.
          </p>
          <div className="mt-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Explore Our Journey</h3>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
              Discover the passion behind our designs and the community we're building together.
            </p>
          </div>
        </div>
        
      </div>
    </section>

    < Ai />
    </div>
  );
}
