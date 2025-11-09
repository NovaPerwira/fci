import React, { useState } from 'react';

// --- Icon Components ---

const ArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 md:w-5 md:h-5">
        <path d="M7 17l9.2-9.2M17 17V7H7" />
    </svg>
);

const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
);

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
);

// --- UI Components ---

const RotatingText = () => (
    <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 transform -translate-y-1/3 translate-x-1/4 lg:translate-y-0 lg:translate-x-0">
        <div className="relative w-full h-full flex items-center justify-center">
            <svg className="w-full h-full animate-spin-slow" viewBox="0 0 100 100">
                <defs>
                    <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                </defs>
                <text fill="#000" fontSize="10" letterSpacing="1.5">
                    <textPath href="#circlePath">
                        GET IN THE PERFECT TIME • GET IN THE PERFECT TIME •
                    </textPath>
                </text>
            </svg>
            <div className="absolute w-10 h-10 md:w-12 md:h-12 bg-black rounded-full flex items-center justify-center cursor-pointer shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white" className="w-5 h-5 md:w-6 md:h-6">
                    <path d="M8 5v14l11-7z"></path>
                </svg>
            </div>
        </div>
    </div>
);

const DecorativeBackground = () => (
    <div className="absolute inset-0 overflow-hidden hidden lg:block">
         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute -top-1/4 -left-1/4 w-[150%] h-[150%]" style={{ zIndex: 0 }}>
            <path d="M -100,50 C 200,100 300,800 1400,600" stroke="#E0E0E0" fill="none" strokeWidth="2"/>
        </svg>
         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0 w-full h-full" style={{ zIndex: 0 }}>
            <path d="M 400,-100 C 500,300 1000,200 1200,900" stroke="#111827" fill="none" strokeWidth="2"/>
        </svg>
    </div>
);

const Header = () => (
    <div className="flex flex-col items-center text-center max-w-3xl">
        <p className="text-sm md:text-base font-medium text-gray-600 tracking-wide">
            Big 2.00" Amoled Display | 100+ Sport Modes
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-tight mt-4">
            The Perfect Moment Between <strong className="font-bold">Past</strong> and <strong className="font-bold">Future</strong>
        </h1>
    </div>
);

const ImageGallery = () => (
    <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-12 mt-8">
        {/* Left Card */}
        <div className="w-48 sm:w-60 md:w-72 p-4 bg-purple-200 translate-y-1/2 rounded-3xl shadow-lg transform lg:-rotate-6 hover:rotate-0 hover:scale-105 transition-transform duration-300">
             <img 
                src="https://i.ibb.co/4T1sQGg/hand-with-watch.jpg"
                alt="Hand with smartwatch" 
                className="w-full h-auto rounded-2xl mb-3"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/300x200/DDD6FE/4B5563?text=Usage'; }}
            />
            <div className="flex items-center justify-between">
                <div className="flex -space-x-3">
                    <img className="w-8 h-8 rounded-full border-2 border-purple-200" src="https://i.pravatar.cc/40?img=1" alt="Customer 1" />
                    <img className="w-8 h-8 rounded-full border-2 border-purple-200" src="https://i.pravatar.cc/40?img=2" alt="Customer 2" />
                    <img className="w-8 h-8 rounded-full border-2 border-purple-200" src="https://i.pravatar.cc/40?img=3" alt="Customer 3" />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-gray-800">+15K Customers</p>
            </div>
        </div>
        
        {/* Middle Card */}
        <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:scale-110 xl:scale-125 z-10 my-8 lg:my-0">
            <div className="relative p-6 bg-gradient-to-br from-purple-200 via-pink-100 to-blue-200 rounded-3xl sm:rounded-4xl lg:rounded-5xl shadow-xl transform hover:scale-105 transition-transform duration-500">
                 <img 
                    src="https://i.ibb.co/6PZ0g4N/smartwatch-mockup.png"
                    alt="Modern Smartwatch" 
                    className="w-full h-auto drop-shadow-2xl"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/400x400/000000/FFFFFF?text=Watch'; }}
                />
                <button className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 w-4/5 sm:w-auto sm:px-8 py-3 bg-white/80 backdrop-blur-sm rounded-full text-sm sm:text-base font-semibold shadow-md hover:bg-white transition-colors duration-300">
                    View All Product
                    <span className="bg-black text-white rounded-full p-1.5 flex items-center justify-center">
                        <ArrowIcon />
                    </span>
                </button>
            </div>
        </div>

        {/* Right Card */}
        <div className="relative bg-pink-100 p-4 rounded-3xl -translate-y-1/2 shadow-lg w-full max-w-xs sm:max-w-sm transform lg:rotate-6 hover:rotate-0 hover:scale-105 transition-transform duration-300">
            <img 
                src="https://i.ibb.co/hCj4C66/woman-with-watch.jpg"
                alt="Woman wearing smartwatch" 
                className="w-full h-auto rounded-2xl"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/400x300/FBCFE8/4B5563?text=Model'; }}
            />
            <RotatingText />
        </div>
    </div>
);

const TrustInfo = () => (
    <p className="text-sm md:text-base text-gray-600 max-w-xs text-center mt-8">
        Trusted by over 15,000 companies and millions of learners around the world
    </p>
);

interface PageNavigationProps {
    slideCount: number;
    activeIndex: number;
    setActiveIndex: (index: number) => void;
    handlePrev: () => void;
    handleNext: () => void;
}

const PageNavigation = ({ slideCount, activeIndex, setActiveIndex, handlePrev, handleNext }: PageNavigationProps) => (
    <footer className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 lg:bottom-10 lg:right-10 flex items-center gap-6">
        <div className="flex items-center justify-center gap-2">
            {Array.from({ length: slideCount }).map((_, index) => (
                <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        activeIndex === index ? 'w-5 bg-black' : 'bg-gray-400'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                />
            ))}
        </div>
        <div className="flex items-center gap-2">
            <button onClick={handlePrev} className="p-3 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors duration-300 disabled:opacity-50" aria-label="Previous slide">
                <ChevronLeftIcon />
            </button>
            <button onClick={handleNext} className="p-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors duration-300" aria-label="Next slide">
                <ChevronRightIcon />
            </button>
        </div>
    </footer>
);

// --- Main App Component ---

export default function Ai() {
    const [activeIndex, setActiveIndex] = useState(0);
    const slideCount = 3; // Example slide count for pagination

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % slideCount);
    };

    return (
        <div className="bg-[#F6F6F6] min-h-screen font-sans text-gray-900 overflow-hidden">
            <div className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8">
                
                <DecorativeBackground />
                
                <main className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-12 lg:gap-4 pt-24 pb-32">
                    <Header />
                    <ImageGallery />
                    <TrustInfo />
                </main>

                <PageNavigation 
                    slideCount={slideCount}
                    activeIndex={activeIndex}
                    setActiveIndex={setActiveIndex}
                    handlePrev={handlePrev}
                    handleNext={handleNext}
                />
            </div>
            
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700;900&display=swap');
                body {
                    font-family: 'Inter', sans-serif;
                }
                .rounded-4xl { border-radius: 2rem; }
                .rounded-5xl { border-radius: 2.5rem; }
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-spin-slow {
                    animation: spin-slow 10s linear infinite;
                }
            `}</style>
        </div>
    );
}

