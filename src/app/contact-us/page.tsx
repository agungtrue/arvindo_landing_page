import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description: "Konsultasikan kebutuhan project Anda sekarang.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader 
        title="Hubungi Kami" 
        description="Untuk informasi lebih lanjut, Silahkan kirim pesan kepada kami." 
      />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
            
            {/* Info Kiri (Biru) */}
            <div className="bg-gray-600 p-10 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-4">Informasi Kontak</h3>
                <p className="text-blue-100 mb-8">
                  Hubungi dan tim kami akan menghubungi Anda dalam 24 jam.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span>📍</span>
                    <p>Jl. Villa Mutiara, Ciantra, Cikarang Selatan, <br/>Kabupaten Bekasi, Jawa Barat 17530</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>📧</span>
                    <p>arvindomitrasejati@gmail.com</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>📞</span>
                    <p>Phone 1: +62 817-0111-350</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>📞</span>
                    <p>Phone 2: +62 852-1788-2007</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-10">
                <p className="text-sm text-blue-200">© 2025 ARVINDO</p>
              </div>
            </div>

            {/* Form Kanan (Putih) */}
            {/* <div className="p-10 md:w-3/5">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nama Depan</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nama Belakang</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Doe" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="john@example.com" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pesan</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Ceritakan kebutuhan project Anda..."></textarea>
                </div>

                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition">
                  Kirim Pesan
                </button>
              </form>
            </div> */}

          </div>
        </div>
      </section>
    </>
  );
}