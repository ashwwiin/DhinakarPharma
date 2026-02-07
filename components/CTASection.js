import Link from 'next/link';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-[#004a80] to-[#0066aa]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 lg:px-12 text-center">
        <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
          Ready to Partner With Us?
        </h2>
        <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
          Contact us today to learn more about our products and services, or to discuss how we can support your healthcare needs.
        </p>
        <Link href="/contact" className="inline-block px-10 py-4 bg-white text-[#004a80] text-sm font-bold uppercase tracking-widest hover:bg-slate-100 transition-all rounded-sm shadow-lg">
          Contact Us Today
        </Link>
      </div>
    </section>
  );
};

export default CTASection;