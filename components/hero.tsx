import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, CheckCircle, Star, Shield } from 'lucide-react';
import FloatingLines from './FloatingLines';

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  // Trigger animations on mount
  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    // TAMBAHAN: Class 'relative' di sini penting agar background absolute terkunci di section ini
    <div className="relative h-full top-[10%]">
      
      {/* Background Gradients & Floating Lines */}
      {/* PERBAIKAN: Menambahkan 'absolute', 'w-full', 'h-full', 'overflow-hidden' */}
      <div className="absolute top-0 inset-0 z-0 w-full overflow-hidden pointer-events-none">
        <FloatingLines 
            enabledWaves={['top', 'middle', 'bottom']}
            lineCount={[3, 5, 8]}
            lineDistance={[8, 6, 4]}
            bendRadius={5.0}
            bendStrength={-0.5}
            interactive={true}
            parallax={true}
        />
        {/* Opsional: Tambahan gradient overlay agar teks tetap terbaca jelas di atas garis */}
       
      </div>

      {/* Navbar Placeholder (bisa dimasukkan di sini jika ada) */}

      {/* Main Hero Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text */}
          <div className={`space-y-8 transition-all duration-1000 delay-100 ease-out ${loaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            
            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              A Smarter Place <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
                to Talk Crypto
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              Platform all-in-one untuk membantu tim Anda mendesain, mengembangkan, dan meluncurkan produk lebih cepat dari sebelumnya.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-full text-base font-semibold shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:shadow-2xl hover:shadow-indigo-300 transition-all transform hover:-translate-y-1">
                Coba Gratis Sekarang
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                <Play size={18} fill="currentColor" className="text-slate-900" />
                Lihat Demo
              </button>
            </div>

            {/* Social Proof */}
            <div className="pt-6 border-t border-slate-100">
              <p className="text-sm text-slate-500 mb-4">Dipercaya oleh 5,000+ tim inovatif</p>
              <div className="flex gap-6 grayscale opacity-60">
                 <div className="font-bold text-xl font-serif">Acme<span className="text-indigo-600">Corp</span></div>
                 <div className="font-bold text-xl italic font-mono">Global<span className="text-blue-600">Tech</span></div>
                 <div className="font-bold text-xl tracking-widest">STRIPE</div>
              </div>
            </div>
          </div>

          {/* Right Column: Visuals/Image */}
          <div className={`relative lg:h-[600px] flex items-center justify-center lg:justify-end transition-all duration-1000 delay-300 ease-out ${loaded ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            
            {/* Main Image Container */}
            <div className="relative w-full max-w-lg mx-auto lg:mr-0 z-10">
              {/* Background Blob */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl blur-lg opacity-30 animate-pulse"></div>
              
              {/* Main Card */}
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200/60 backdrop-blur-sm">
                {/* Mockup Header */}
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="ml-4 h-2 w-32 bg-slate-200 rounded-full"></div>
                </div>
                
                {/* Mockup Content */}
                <div className="relative aspect-[4/3] bg-slate-100 w-full overflow-hidden group">
                  <img 
                    src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Dashboard UI" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Mockup Stats Footer */}
                <div className="p-6 grid grid-cols-2 gap-4">
                  <div className="bg-indigo-50 p-3 rounded-lg">
                    <div className="text-xs text-indigo-600 font-bold uppercase mb-1">Total Users</div>
                    <div className="text-2xl font-bold text-slate-900">24.5k</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-xs text-green-600 font-bold uppercase mb-1">Revenue</div>
                    <div className="text-2xl font-bold text-slate-900">$1.2M</div>
                  </div>
                </div>
              </div>

              {/* Floating Elements (Badges) */}
              <div className={`absolute -right-8 top-12 bg-white p-3 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 flex items-center gap-3 transition-all duration-700 delay-500 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="bg-green-100 p-2 rounded-full text-green-600">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-800">Proyek Selesai</div>
                  <div className="text-xs text-slate-500">Baru saja</div>
                </div>
              </div>

              <div className={`absolute -left-12 bottom-24 bg-white p-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 max-w-[200px] transition-all duration-700 delay-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="flex text-yellow-400 mb-1">
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                </div>
                <div className="text-xs text-slate-600 italic">"Interface yang sangat intuitif!"</div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-6 h-6 rounded-full bg-slate-300"></div>
                  <div className="text-xs font-bold text-slate-800">Sarah K.</div>
                </div>
              </div>
                
               <div className={`absolute -bottom-6 right-8 bg-slate-900 text-white p-3 rounded-lg shadow-xl flex items-center gap-2 transition-all duration-700 delay-1000 ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                <Shield size={16} className="text-indigo-400" />
                <div className="text-xs font-bold">100% Secure</div>
              </div>

            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}