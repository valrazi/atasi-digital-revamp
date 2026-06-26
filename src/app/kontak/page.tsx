import React from 'react';
import type { Metadata } from 'next';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hubungi Kami | Atasi Digital',
  description: 'Hubungi tim IT consultant Atasi Digital untuk konsultasi gratis mengenai pembuatan website, aplikasi mobile, chatbot AI, atau solusi digital lainnya.',
};

export default function KontakPage() {
  return (
    <div className="relative flex flex-col items-center text-center">
      {/* Background Atas */}
      <div className="w-full min-h-[40vh] flex flex-col justify-center items-center px-4">
        <h1 className="mb-4 text-2xl font-extrabold uppercase text-brand-pink">
          Hubungi Kami
        </h1>
        <p className="max-w-2xl text-base font-medium text-brand-orange md:text-lg">
          Kami Siap Membantu Kebutuhan Digital Anda
        </p>
      </div>

      {/* Konten Hubungi Kami */}
      <div className="relative z-10 w-full pt-10 min-h-[50vh] pb-20">
        {/* Background putih sejajar */}
        <div className="absolute top-[160px] md:top-[160px] bottom-0 left-0 right-0 bg-white z-0"></div>
        {/* Gradient ke footer */}
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent z-0"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          {/* Card Kontak */}
          <div className="-mt-16 bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12">
            <h2 className="text-xl font-extrabold text-gray-900 mb-6">
              Mulai Konsultasi Proyek Anda
            </h2>
            <p className="text-sm text-gray-600 mb-10 leading-relaxed max-w-xl mx-auto">
              Diskusikan kebutuhan pembuatan website, aplikasi mobile, atau integrasi chatbot pintar Anda dengan tim ahli kami. Kami siap memberikan solusi IT terbaik yang disesuaikan dengan anggaran Anda.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mb-10">
              {/* WhatsApp */}
              <div className="p-5 bg-[#FFF5F0] rounded-xl border border-[#FF9100]/10 flex flex-col items-center text-center">
                <div className="p-3 bg-brand-pink text-white rounded-full mb-4">
                  <Phone size={20} />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">Telepon & WA</h3>
                <p className="text-xs text-gray-600 mb-2">0812-3456-7890</p>
                <p className="text-xs text-gray-600">0822-5555-5555</p>
              </div>

              {/* Email */}
              <div className="p-5 bg-[#FFF5F0] rounded-xl border border-[#FF9100]/10 flex flex-col items-center text-center">
                <div className="p-3 bg-brand-pink text-white rounded-full mb-4">
                  <Mail size={20} />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">Email Resmi</h3>
                <p className="text-xs text-gray-600">atasi.digital@gmail.com</p>
              </div>

              {/* Alamat */}
              <div className="p-5 bg-[#FFF5F0] rounded-xl border border-[#FF9100]/10 flex flex-col items-center text-center">
                <div className="p-3 bg-brand-pink text-white rounded-full mb-4">
                  <MapPin size={20} />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">Kantor Utama</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Jl. Mawar No. 10, Kota Depok, Jawa Barat 12345
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FF9100] to-[#C52067] text-white font-bold rounded-xl shadow-lg hover:opacity-90 hover:scale-105 transition-all"
              >
                <MessageCircle size={18} />
                Hubungi Kami via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
