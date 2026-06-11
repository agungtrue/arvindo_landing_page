import Link from "next/link";
import Image from "next/image";
import { Menu, X, Instagram, Phone, MapPin, Mail, ArrowRight, Star } from 'lucide-react';
import arvindoLogo from "@/../public/assets/images/arvindo_list_white_hd.png"

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // Tag <footer> memberi tahu Google ini adalah kaki halaman
    <footer className="bg-gray-900 text-white py-10 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Kolom 1: Info Brand */}
          <div>
            {/* <p>Piece of Arvindo</p> */}
            {/* <h3 className="text-xl font-bold mb-4 text-avd-primer">ARVINDO</h3> */}
            <Image 
              src={arvindoLogo} 
              alt="Arvindo"
              priority
              className="h-18 md:h-28 w-auto object-contain" 
            />
            <p className="text-gray-400">
             Spesialis Mesin Pendingin Industri dan Komersial Terpercaya. <br/>
             Mitra Sejati Industri Anda
            </p>
          </div>

          {/* Kolom 2: Quick Links (Bagus untuk Internal Linking SEO) */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-gray-300">Home</Link></li>
              <li><Link href="/about-us" className="hover:text-gray-300">About Us</Link></li>
              <li><Link href="/services" className="hover:text-gray-300">Services</Link></li>
              <li><Link href="/contact-us" className="hover:text-gray-300">Contact Us</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Kontak */}
          <div className="space-y-3 text-sm">
              {/* Maps Link */}
              <a 
                href=" https://maps.app.goo.gl/UQfPuVPR1udvY8KfA" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-white transition group"
              >
                <MapPin size={18} className="text-julu-orange mt-1 shrink-0 group-hover:animate-bounce"/>
                <span>Jl. Villa Mutiara, Ciantra, Cikarang Selatan, <br/>Kabupaten Bekasi, Jawa Barat 17530</span>
              </a>

              {/* Email Link */}
              <a 
                className="flex items-center gap-3 hover:text-white transition"
              >
                <Phone size={18} className="text-julu-orange shrink-0"/>
                <span>Phone 1: +62 817-0111-350</span>
              </a>
              <a 
                className="flex items-center gap-3 hover:text-white transition"
              >
                <Phone size={18} className="text-julu-orange shrink-0"/>
                <span>Phone 2: +62 852-1788-2007</span>
              </a>
              <a 
                href="mailto:arvindomitrasejati@gmail.com" 
                className="flex items-center gap-3 hover:text-white transition"
              >
                <Mail size={18} className="text-julu-orange shrink-0"/>
                <span>arvindomitrasejati@gmail.com</span>
              </a>
              <a 
                href="https://www.instagram.com/arvindomitrasejati" 
                className="flex items-center gap-3 hover:text-white transition"
              >
                <Instagram size={18} className="text-julu-orange shrink-0"/>
                <span>arvindomitrasejati</span>
              </a>
            </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
          <p>&copy; {currentYear} ARVINDO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}