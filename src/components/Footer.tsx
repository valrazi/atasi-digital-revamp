import React from 'react';
import { Phone, Mail, Globe, MessageCircle, Share2, Rss } from 'lucide-react';
import logoAtasi from '../assets/icon/logo_atasi_digital.png';

const Footer: React.FC = () => {
  return (
    <>
      {/* GARIS GRADASI (TETAP BESAR) */}
      <div className="w-full bg-gradient-to-r from-brand-orange to-brand-pink py-4 shadow-[0_10px_30px_-10px_rgba(216,27,96,0.3)]" />

      <footer className="bg-white border-t border-gray-200">
        <div className="px-4 py-10 mx-auto max-w-7xl sm:px-6 lg:px-[110px]">
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">

            {/* Brand */}
            <div>
              <img
                src={logoAtasi}
                alt="Logo"
                className="mb-4 h-14"
              />
              <p className="text-xs leading-relaxed text-gray-600">
                Alamat: Jl. Mawar No. 10<br />
                Kelurahan Sukamaju, Kecamatan Sukajaya,<br />
                Kota Depok, Jawa Barat 12345
              </p>
            </div>

            {/* Layanan */}
            <div>
              <h3 className="inline-block pb-1 mb-1 text-xs font-bold uppercase border-b-2 border-orange-400 text-brand-pink">
                Layanan
              </h3>
              <ul className="mt-2 space-y-2">
                <li><a href="#" className="text-xs text-gray-600 hover:text-brand-orange">Website Desktop</a></li>
                <li><a href="#" className="text-xs text-gray-600 hover:text-brand-orange">Aplikasi Mobile</a></li>
                <li><a href="#" className="text-xs text-gray-600 hover:text-brand-orange">UI/UX Design</a></li>
                <li><a href="#" className="text-xs text-gray-600 hover:text-brand-orange">Desain Grafis</a></li>
              </ul>
            </div>

            {/* Kontak */}
            <div>
              <h3 className="inline-block pb-1 mb-1 text-xs font-bold uppercase border-b-2 border-orange-400 text-brand-pink">
                Kontak
              </h3>
              <ul className="mt-2 space-y-3">
                <li className="flex items-center gap-2 text-xs text-gray-600">
                  <div className="p-1.5 text-white rounded-full bg-brand-pink">
                    <Phone size={12} />
                  </div>
                  0812-3456-7890
                </li>
                <li className="flex items-center gap-2 text-xs text-gray-600">
                  <div className="p-1.5 text-white rounded-full bg-brand-pink">
                    <Phone size={12} />
                  </div>
                  0822-5555-5555
                </li>
                <li className="flex items-center gap-2 text-xs text-gray-600">
                  <div className="p-1.5 text-white rounded-full bg-brand-pink">
                    <Mail size={12} />
                  </div>
                  atasi.digital@gmail.com
                </li>
              </ul>
            </div>

            {/* Sosial */}
            <div>
              <h3 className="inline-block pb-1 mb-1 text-xs font-bold uppercase border-b-2 border-orange-400 text-brand-pink">
                Sosial
              </h3>
              <div className="flex gap-2 mt-2">
                {[Share2, MessageCircle, Rss, Globe].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="p-1.5 text-white transition rounded-full bg-brand-pink hover:bg-brand-orange"
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom */}
          <div className="pt-4 mt-8 text-center border-t-2 border-brand-pink">
            <p className="text-[12px] font-bold tracking-wider text-gray-700 uppercase">
              © 2025 Atasi Digital | All Rights Reserved
            </p>
          </div>

        </div>
      </footer>
    </>
  );
};

export default Footer;