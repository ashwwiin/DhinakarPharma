const ServicesSection = () => {
  const services = [
    {
      icon: '💊',
      title: 'Pharmaceutical Manufacturing',
      description: 'State-of-the-art facilities producing high-quality pharmaceutical products with strict quality control.'
    },
    {
      icon: '🔬',
      title: 'Research & Development',
      description: 'Continuous innovation in drug formulation and development to meet evolving healthcare needs.'
    },
    {
      icon: '📦',
      title: 'Distribution Network',
      description: 'Extensive distribution channels ensuring timely delivery across regions with proper storage.'
    },
    {
      icon: '✓',
      title: 'Quality Assurance',
      description: 'ISO certified processes and rigorous testing protocols to ensure product safety and efficacy.'
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-slate-800 mb-4">
            Our <span className="font-bold text-[#004a80]">Services</span>
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Comprehensive pharmaceutical solutions backed by expertise and dedication to excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <div key={i} className="bg-slate-50 p-8 rounded-lg hover:shadow-xl transition-all duration-300 group">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-[#004a80] transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;