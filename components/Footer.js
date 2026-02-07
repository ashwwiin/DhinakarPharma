import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/logo.png" alt="DhinakarPharma Logo" width={40} height={40} className="object-contain" />
              <span className="text-xl font-light text-white">
                Dhinakar<span className="font-bold">Pharma</span>
              </span>
            </div>
            <p className="text-sm text-slate-400">
              Your trusted partner in healthcare excellence since 1999.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/quality" className="hover:text-white transition-colors">Quality</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Email: info@dhinakarpharma.com</li>
              <li>Phone: +91 XXX XXX XXXX</li>
              <li>Location: Payyanur, Kerala</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Certifications</h4>
            <p className="text-sm text-slate-400">
              ISO Certified | WHO-GMP Compliant
            </p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-sm">
          <p>&copy; 2024 DhinakarPharma. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;