const AboutSection = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-slate-800 mb-4">
            About <span className="font-bold text-[#004a80]">DhinakarPharma</span>
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            For over two decades, we've been at the forefront of pharmaceutical innovation, providing trusted healthcare solutions to communities across the region.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              To improve the quality of life by providing accessible, affordable, and reliable pharmaceutical products. We are committed to maintaining the highest standards of quality while ensuring our medicines reach those who need them most.
            </p>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed">
              To be a leading pharmaceutical company recognized for innovation, quality, and patient care. We strive to expand our reach while maintaining our core values of integrity, excellence, and compassion.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Core Values</h3>
            <div className="space-y-4">
              {['Quality First', 'Patient Safety', 'Innovation', 'Integrity', 'Sustainability'].map((value, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-slate-700 font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;