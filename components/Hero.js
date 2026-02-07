import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 to-blue-50 py-20 md:py-32">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-1.5 bg-green-100 text-green-700 text-xs font-semibold tracking-widest uppercase rounded-full mb-6">
              Trusted Since 1999
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-slate-800 mb-6">
              Your Partner in <span className="font-bold text-[#004a80]">Healthcare Excellence</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              DhinakarPharma is committed to delivering high-quality pharmaceutical products that improve lives. With decades of experience and a dedication to innovation, we serve healthcare providers and patients across the region.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="px-8 py-4 bg-[#004a80] text-white text-sm font-bold uppercase tracking-widest hover:bg-[#003d66] transition-all rounded-sm shadow-lg hover:shadow-xl">
                Explore Products
              </Link>
              <Link href="/about" className="px-8 py-4 border-2 border-slate-300 text-slate-700 text-sm font-bold uppercase tracking-widest hover:border-[#004a80] hover:text-[#004a80] transition-all rounded-sm">
                Learn More
              </Link>
            </div>
          </div>
          <div className="relative group">
          <div className="aspect-square bg-gradient-to-br from-[#004a80] to-[#16a34a] rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 hover:shadow-green-600/20">
            <div className="text-center text-white p-8">
              {/* SVG Icon */}
              <svg 
                className="w-32 h-32 mx-auto mb-6 opacity-90 transition-transform duration-500 group-hover:scale-110" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="1" 
                  d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" 
                />
              </svg>
              
              {/* Text Content */}
              <p className="text-2xl font-light tracking-wider uppercase leading-tight">
                Quality You Can <span className="font-bold">Trust</span>
              </p>

              {/* Subtle underline that grows on hover */}
              <div className="w-16 h-0.5 bg-white/30 mx-auto mt-4 transition-all duration-500 group-hover:w-24 group-hover:bg-white/60"></div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;