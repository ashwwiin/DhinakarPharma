const Stats = () => {
  const stats = [
    { value: '25+', label: 'Years Experience' },
    { value: '500+', label: 'Products' },
    { value: '10K+', label: 'Happy Clients' },
    { value: '100%', label: 'Quality Assured' }
  ];

  return (
    <section className="py-16 bg-white border-y border-slate-200">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#004a80] mb-2">{stat.value}</div>
              <div className="text-sm text-slate-600 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;