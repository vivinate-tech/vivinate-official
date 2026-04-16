import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="glass border-t border-b-0 border-l-0 border-r-0 mt-20 relative z-50 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="inline-block w-40">
            <Image
              src="/logo.png"
              alt="Vivinate Logo"
              width={500}
              height={500}
              className="h-10 w-auto object-contain scale-[2] origin-[center_left]"
            />
          </Link>
          <p className="text-sm text-gray-400">
            Smart solution for a connected future
          </p>
          <div className="flex space-x-4 pt-2">
            <Link href="#" className="text-gray-400 hover:text-[var(--color-indigo-light)] transition-colors">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </Link>
            <Link href="#" className="text-gray-400 hover:text-[var(--color-cyan)] transition-colors">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
              </svg>
            </Link>
            <Link href="#" className="text-gray-400 hover:text-[var(--color-indigo-light)] transition-colors">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-syne font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="/#services" className="hover:text-white transition-colors">Services</a></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><a href="/#contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-syne font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Design</li>
            <li>Development</li>
            <li>Marketing</li>
            <li>eCommerce</li>
          </ul>
        </div>

        <div>
          <h4 className="font-syne font-semibold mb-4">Connect</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>8735 Dunwoody Place Ste 7238</li>
            <li>Atlanta, GA 30350</li>
            <li className="pt-2"><a href="mailto:info@vivinate.com" className="hover:text-white transition-colors">info@vivinate.com</a></li>
            <li><a href="tel:+14048689121" className="hover:text-white transition-colors">+1 (404) 868-9121</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
