import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import FadeIn from "@/components/styles/FadeIn";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Solusi Terintegrasi Sistem Pendingin Industri & Komersial Selama Lebih dari Satu Dekade.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader 
        title="Solusi Terintegrasi Sistem Pendingin Industri & Komersial" 
        description="Arvindo hadir sebagai mitra terpercaya dalam pengadaan, instalasi, hingga perawatan HVAC dengan standar keamanan tertinggi dan teknisi ahli bersertifikat." 
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Image Placeholder */}
            <div className="flex-1 w-full">
              <div className="relative h-[400px] w-full bg-gray-200 rounded-2xl overflow-hidden">
                {/* <Image src="/team.jpg" fill className="object-cover" alt="Team" /> */}
                <div className="flex items-center justify-center h-full text-gray-500">
                  {/* Team Photo (600x400) */}
                  <Image
                      src="/assets/images/repair_AC.png"
                      alt="Repair AC"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 1200px"
                    />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <FadeIn>
                <h2 className="text-3xl font-bold mb-6">Visi Kami: Membangun Masa Depan yang Lebih Sejuk dan Produktif</h2>
                <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                 Berawal dari dedikasi untuk memberikan solusi pendingin yang efisien, Arvindo telah tumbuh menjadi pemain kunci dalam industri HVAC di Indonesia. Dengan pengalaman lebih dari 10 tahun, kami memahami bahwa sistem pendingin bukan sekadar perangkat, melainkan jantung dari kenyamanan operasional bisnis dan kelancaran proses produksi industri Anda. Kami telah sukses menyelesaikan 500+ proyek di berbagai sektor, didukung oleh jaringan 50+ mitra industri terkemuka. Kepercayaan ini kami bangun melalui komitmen tanpa kompromi terhadap kualitas kerja dan ketepatan waktu.
                </p>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Siap Mengoptimalkan Sistem Pendingin Anda? Konsultasikan kebutuhan HVAC industri atau komersial Anda bersama teknisi ahli kami. Kami siap memberikan solusi yang efisien, aman, dan berkelanjutan. Hubungi Kami Sekarang!
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}