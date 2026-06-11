import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

// 1. DUMMY DATA (Biasanya ini dipisah ke file /data/services.ts)
// later get from api detail
const serviceData: Record<string, any> = {
  "procurement": {
    title: "Procurement",
    tagline: "Solusi Pengadaan Sistem Pendingin Skala Industri",
    description: "Industri Anda memiliki permasalahan dan membutuhkan jasa konsultasi terkait system HVAC? Hubungi langsung ARVINDO! Dengan pengalaman 10 tahun di bidang HVAC, kami akan berusaha untuk memecahkan masalah industry Anda.",
    icon: "🌐",
    image: "/assets/images/hero/hero_1.png",
    features: [
      "Konsultasi Kebutuhan (Analisis beban pendinginan gedung/pabrik untuk menentukan kapasitas PK/Tonase yang tepat)",
      "penyediaan Unit (Menjual berbagai tipe AC (split,Standing,Cassette) dan Chiller (Air Cooled/Water Cooled) dari berbagai merek ternama)",
      "Jaminan Produk (Unit yang kami berikan 100% baru, original, dan bergaransi resmi)",
    ],
    details: "Kami juga menyediakan unit pendingin baru yang pastinya original dan bergaransi!"
  },
  "installation": {
    title: "Installation",
    tagline: "Jasa Instalasi Profesional dan Skala Industri",
    description: "ARVINDO sebagai salah satu kontraktor terkemuka di JABODETABEK, tentunya melayani jasa instalasi untuk usaha dan industry Anda.",
    icon: "📱",
    image: "/assets/images/services/install_cassette_ac_2.png",
    features: [
      "Pemasangan Terpadu (Instalasi unit AC/Chiller, sistem pemipaan (piping) hingga pengerjaan Ducting",
      "Commissioning tes (Pengujian sistem secara menyeluruh sebelum serah terima untuk memastikan performa maksimal)",
      "Tim Ahli (Dikerjakan oleh teknisi bersertifikat yang berpengalaman menangani proyek skala besar.",
    ],
    details: "Dengan mengutamakan aspek teknis dan standar keamanan (K3), ARVINDO telah dipercaya oleh banyak usaha dan Industri besar."
  },
  "preventive-maintenance": {
    title: "Preventive Maintenance",
    tagline: "Lindungi Aset Anda Dengan Perawatan Berkala",
    description: "Setiap usaha dan Industri disarankan untuk menjalankan Preventive Maintenance atau biasa disebut juga Perawatan Berkala. Dengan melaksanakan Preventive Maintenance, asset yang dimiliki dapat berfungsi dengan baik dan normal serta memiliki umur yang Panjang.",
    icon: "🔍",
    image: "/assets/images/services/PM_wall_mounted_AC.png",
    features: [
      "Kontrak pelayanan (Pilihan paket perawatan bulanan, kuartal, atau tahunan)",
      "Pengecekan menyeluruh (Pembersihan unit, pengecekan tekanan refrigeran, arus listrik, dan kalibrasi sitem kontrol)",
      "Laporan detail (memberikan laporan status unit secara transparan untuk memprediksi kebutuhan servis di masa yang akan datang.",
    ],
    details: "ARVINDO juga hadir dalam jasa Preventive Maintenance. Dengan teknisi yang berpengalaman dan bersertifikat, kami percaya bahwa asset yang dirawat akan menghemat biaya operasional serta meningkatkan produktivitas."
  },
  "repairment": {
    title: "Repairment",
    tagline: "Solusi Cepat dan Tepat Untuk Perbaikan Sistem HVAC Industri Anda",
    description: "Repairment atau biasa juga disebut perbaikan dilakukan Ketika asset yang dimiliki mengalami trouble. Hal ini sangat wajar terjadi pada barang elektronik. Setiap barang yang rusak, tidak harus langsung menggantinya dengan yang baru karena pasti masih dapat diperbaiki.",
    icon: "🔍",
    image: "/assets/images/services/repair_AC_5.png",
    features: [
      "Troubleshooting (Diagnosa kerusakan sistem secara akurat menggunakan alat ukur modern)",
      "Layanan Darurat (Respon cepat untuk menangani kerusakan fatal yang mengganggu operasional bisnis)",
      "Garansi perbaikan (Kami memberikan garansi atas setiap komponen yang diperbaiki atau diganti)",
    ],
    details: "ARVINDO juga hadir dalam jasa perbaikan system HVAC industry dan usaha Anda."
  },
  "rental-ac-chiller": {
    title: "Rental AC & Chiller",
    tagline: "Sewa Unit Pendingin Untuk Kebutuhan Operasional & Event Anda",
    description: "Ketika asset yang rusak sedang diperbaiki, sementara kegiatan produksi harus tetap berjalan, ARVINDO hadir menjawab kebutuhan Anda dengan jasa Rental AC & Chiller. Tidak hanya itu, Rental AC & chiller ini juga dapat dilakukan secara mingguan, bulanan, ataupun tahunan.",
    icon: "🔍",
    image: "/assets/images/services/rental_2.png",
    features: [
      "Fleksibilitas sewa (Tersedia untuk mingguan, bulanan, hingga tahunan)",
      "Kebutuhan Industri (Solusi saat unit utama sedang dalam perbaikan besar (overhaul) atau penambahan beban produksi sementara)",
      "Layanan full-service (harga sewa sudah termasuk biaya pemasangan, pembongkaran, dan perawatan selama masa sewa)",
    ],
    details: "Kami memiliki banyak jenis AC dan Chiller sesuai dengan kebutuhan Industri dan usaha anda."
  },
  "spare-part-supplier": {
    title: "Spare Part Supplier",
    tagline: "Menyediakan Suku Cadang Original AC & Chiller",
    description: "",
    icon: "🔍",
    image: "/assets/images/services/repair_AC_6.png",
    features: [
      "komponen lengkap (Menyediakan kompresor, evaporator, fan motor, filter, hingga modul elektronik (PCB)",
      "Keaslian terjamin (Stok suku cadang asli dari berbagai brand (Daikin, York, Trane, dll)",
      "Pengiriman Cepat, Layanan pengiriman suku cadang ke seluruh wilayah untuk meminimalisir waktu henti mesin (Downtime)",
    ],
    details: ""
  }
};

// 2. SEO METADATA DINAMIS
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const service = serviceData[slug];
  
  return {
    title: `${service?.title || "Service"} - Arvindo Digital`,
    description: service?.description || "Layanan profesional dari Arvindo Digital.",
  };
}

// 3. KOMPONEN HALAMAN UTAMA
export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const data = serviceData[slug];
  // Proteksi jika slug tidak ditemukan
  if (!data) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative py-10 md:py-15 lg:py-20 bg-avd-primer text-white">
        <div className="container mx-auto px-4 relative z-10">
          <Link 
            href="/services" 
            className="text-white-400 hover:text-blue-300 transition mb-6 inline-block text-sm font-medium"
          >
            ← Back to list
          </Link>
          <div className="max-w-3xl">
            {/* <span className="text-5xl mb-6 block">{data.icon}</span> */}
            <h1 className="text-4xl md:text-6xl font-bold mb-6">{data.title}</h1>
            <p className="text-xl text-white-400 leading-relaxed">
              {data.tagline}
            </p>
          </div>
        </div>
        {/* Dekorasi Abstract */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 hidden md:block">
           <div className="absolute inset-0 from-blue-600 to-transparent"></div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-start">

            {/* Kanan: Deskripsi & Fitur */}
            <div className="space-y-8">
              <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
                <Image 
                  src={data.image} 
                  alt={data.title} 
                  fill 
                  className="object-cover"
                />
              </div>

              {/* <div className="bg-blue-600 rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Siap Memulai Proyek?</h3>
                <p className="mb-6 opacity-90">Konsultasikan kebutuhan teknologi bisnis Anda dengan tim ahli kami secara gratis.</p>
                <Link 
                  href="/contact-us" 
                  className="block w-full py-4 bg-white text-blue-600 text-center font-bold rounded-xl hover:bg-gray-100 transition shadow-lg"
                >
                  Hubungi Kami Sekarang
                </Link>
              </div> */}
            </div>
            
            {/* Kiri: Image & Sidebar CTA */}
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-900">{data.title}</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {data.description}
              </p>
              <p className="text-gray-600 mb-10">
                {data.details}
              </p>

              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                <h3 className="text-xl font-bold mb-6">What we offer:</h3>
                <ul className="grid gap-4">
                  {data.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs">
                        ✓
                      </div>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}