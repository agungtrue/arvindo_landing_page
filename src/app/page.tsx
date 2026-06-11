import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/styles/FadeIn";
import Carousel from "@/components/Carousel"
import ClientMarquee from "@/components/ClientMarquee";
import ReviewMarquee from "@/components/ReviewMarquee";
import WhyChooseUs from "@/components/WhyChooseUs"
import { Snowflake, Wrench, Hammer, Settings, Handshake, ShieldCheck } from 'lucide-react';

export default function Home() {
  const slides = [
    {name: '', image: "/assets/images/hero/hero_1.png", bg: 'bg-avd-primer'},
    {name: '', image: "/assets/images/hero/hero_2.png", bg: 'bg-blue-600'},
    {name: '', image: "/assets/images/hero/hero_3.png", bg: 'bg-gray-900'},
    {name: '', image: "/assets/images/services/PM_kondensor.png", bg: 'bg-gray-900'},
    {name: '', image: "/assets/images/services/repair_AC_4.png", bg: 'bg-gray-900'},
  ]

  const services = [
  {
    title: "Procurement",
    desc: "Solusi Pengadaan Sistem Pendingin Residensial, Komersial, dan Industri.",
    href: "/services/procurement",
    icon: <Wrench className="w-6 h-6" />,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Repairment",
    desc: "Solusi Cepat dan Tepat Untuk Perbaikan Sistem HVAC Industri Anda.",
    href: "/services/repairment",
    icon: <Hammer className="w-6 h-6" />,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "Rental AC & Chiller",
    desc: "Sewa Unit Pendingin Untuk Kebutuhan Operasional & Event Anda.",
    href: "/services/rental-ac-chiller",
    icon: <Snowflake className="w-6 h-6" />,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    title: "Installation",
    desc: "Jasa Instalasi Profesional Dengan Mengutamakan Prosedur K3.",
    href: "/services/installation",
    icon: <Handshake className="w-6 h-6" />,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Spare Part Supplier",
    desc: "Menyediakan Suku Cadang Original AC & Chiller berkualitas tinggi.",
    href: "/services/spare-part-supplier",
    icon: <Settings className="w-6 h-6" />,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Preventive Maintenance",
    desc: "Lindungi Aset Anda Dengan Perawatan Berkala agar usia pakai lebih lama.",
    href: "/services/preventive-maintenance",
    icon: <ShieldCheck className="w-6 h-6" />,
    color: "bg-red-50 text-red-600",
  },
  ];

  const whyChooseUsList = [
  {
    slug: "procurement",
    title: "PENGALAMAN 1 DEKADE",
    desc: "Ahli dalam menangani berbagai kompleksitas sistem HVAC selama lebih dari 10 tahun.",
    icon: <Handshake className="w-8 h-8" />
  },
  {
    slug: "installation",
    title: "TEKNISI AHLI & STANDAR K3",
    desc: "Tim teknisi bersertifikat yang bekerja dengan prosedur K3 yang ketat.",
    icon: <Wrench className="w-8 h-8" />
  },
  {
    slug: "preventive-maintenance",
    title: "RESPON CEPAT",
    desc: "Respon teknis cepat dan sigap untuk menjaga kelancaran operasional bisnis Anda",
    icon: <Wrench className="w-8 h-8" />
  },
  {
    slug: "repairment",
    title: "JAMINAN SUKU CADANG ASLI",
    desc: "aminan penggunaan suku cadang asli untuk performa mesin yang lebih awet.",
    icon: <Hammer className="w-8 h-8" />
  },
  {
    slug: "rental-ac-chiller",
    title: "10+ TAHUN PENGALAMAN",
    desc: "",
    icon: <Snowflake className="w-8 h-8" />
  },
  {
    slug: "spare-part-supplier",
    title: "50+ MITRA INDUSTRI",
    desc: "",
    icon: <Settings className="w-8 h-8" />
  },
  {
    slug: "spare-part-supplier",
    title: "500+ PROYEK SELESAI",
    desc: "",
    icon: <Settings className="w-8 h-8" />
  },
  {
    slug: "spare-part-supplier",
    title: "100% KOMITMEN K3",
    desc: "",
    icon: <Settings className="w-8 h-8" />
  }
];


  return (
    <div className="flex flex-col w-full">
      
      {/* --- SECTION 1: HERO (Full Height, Split Layout) --- */}
      <section className="relative bg-white py-5 lg:py-18 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            {/* Text Area */}
            <div className="flex-1 text-center lg:text-left z-10">
              {/* <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-600 text-sm font-semibold mb-4">
                🚀 New Version 2.0
              </span> */}

              <FadeIn>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                    Spesialis HVAC & Chiller Industri dengan pengalaman 10 Tahun! <br className="hidden lg:block"/>
                    <br className="hidden lg:block"/>
                    {/* <span className="text-avd-primer">ARVINDO jawabannya!</span> */}
                </h1>
              </FadeIn>

              <FadeIn delay={200}>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                  Kami menghadirkan solusi pendinginan presisi dengan standar kualitas tertinggi. Didukung teknisi ahli bersertifikat untuk menjamin kelancaran operasional bisnis Anda tanpa henti.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <Link 
                      href="/about-us" 
                      className="px-8 py-4 bg-avd-primer hover:bg-avd-primer-hover text-white font-bold rounded-lg"
                    >
                      More About Us
                    </Link>
                    {/* <Link 
                    href="/about-us" 
                    className="px-8 py-4 bg-white text-gray-700 border border-gray-300 font-bold rounded-lg hover:bg-gray-50 transition"
                    >
                    Pelajari Demo
                    </Link> */}
                </div>
              </FadeIn>
            </div>

            <div className="flex-1 w-full max-w-lg lg:max-w-full relative">
              {/* <Carousel>
                {slides.map((slide, idx) => (
                  <div key={idx} className={`h-64 md:h-96 ${slide.bg} rounded-2xl flex items-center justify-center text-white p-10 text-center`}>
                    <h2 className="text-3xl md:text-5xl font-bold">{slide.name}</h2>
                  </div>
                ))}
              </Carousel> */}

              <Carousel>
                {slides.map((slide, idx) => (
                  <div key={idx} className="relative h-64 md:h-[500px] w-full overflow-hidden rounded-3xl group">
                    
                    {/* 1. Komponen Gambar Utama */}
                    <Image
                      src={slide.image}
                      alt={slide.name}
                      fill
                      priority={idx === 0} // Prioritaskan slide pertama (LCP)
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 1200px"
                    />

                    {/* 2. Dark Overlay (Penting agar teks putih terlihat kontras) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* 3. Konten Teks */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 md:p-20 text-center">
                      <h2 className="text-3xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg mb-4">
                        {slide.name}
                      </h2>
                      <p className="text-sm md:text-lg text-gray-200 max-w-xl hidden md:block">
                        {/* Solusi HVAC terpercaya untuk kenyamanan industri dan bisnis Anda bersama Arvindo. */}
                      </p>
                    </div>

                  </div>
                ))}
              </Carousel>


              {/* Efek Blob Background */}
              {/* <div className="absolute top-0 right-0 -z-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
              <div className="absolute bottom-0 left-0 -z-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div> */}
              
              {/* Ganti div ini dengan <Image /> nanti */}
              {/* <div className="relative bg-gray-200 rounded-2xl shadow-2xl aspect-[4/3] flex items-center justify-center overflow-hidden border border-gray-100">
                <p className="text-gray-400 font-semibold">Place Image Here (600x450)</p>
                {
                <Image 
                   src="/assets/img/hero.png" 
                   alt="Hero Illustration" 
                   fill 
                   className="object-cover"
                   priority 
                /> 
                }
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: CLIENTS / LOGOS (Trust) --- */}
      <section className="py-10 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4 text-center">
        {/* <FadeIn> */}
          <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-6">
            They Trust with Us
          </p>
          <ClientMarquee />
          {/* <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="font-bold text-xl">GOOGLE</div>
            <div className="font-bold text-xl">NETFLIX</div>
            <div className="font-bold text-xl">SPOTIFY</div>
            <div className="font-bold text-xl">AMAZON</div>
          </div> */}
        {/* </FadeIn> */}
        </div>
      </section>

      {/* --- SECTION 3: FEATURES (Grid Layout) --- */}
      <section className="py-20 bg-white" id="features">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            {/* <p className="text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.facere aspernatur accusamus!
            </p> */}
          </div>


          <FadeIn delay={400}>
            {/* GRID SYSTEM */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div 
                  key={index}
                  className="group flex flex-col h-full p-8 border border-gray-100 rounded-3xl hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300 bg-white hover:-translate-y-2"
                >
                  {/* ICON BOX */}
                  <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                    {service.icon}
                  </div>

                  {/* CONTENT AREA */}
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-avd-primer transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-8">
                      {service.desc}
                    </p>
                  </div>

                  {/* ACTION AREA */}
                  <div className="pt-4 border-t border-gray-50">
                    <Link 
                      href={service.href} 
                      className="inline-flex items-center justify-center w-full md:w-auto px-6 py-3 bg-avd-primer hover:bg-avd-primer-hover text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              ))}
            </div>
        </FadeIn>
          
        </div>
      </section>

      {/* <WhyChooseUs/> */}

      <section className="py-5 bg-white" id="features">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
             Why Choose Us ?
            </h2>
            {/* <p className="text-gray-600">
              ARVINDO berkomitmen kepada kepuasan pelanggan, sehingga ARVINDO menawarkan pelayanan prima kepada setiap pelanggan agar terus dapat menjadi MITRA SEJATI industri Anda
            </p> */}
          </div>

          {/* <FadeIn delay={400}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="p-8 border border-gray-100 rounded-2xl hover:shadow-lg transition hover:-translate-y-1 bg-white">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                    ⚡️
                </div>
                <h3 className="text-xl font-bold mb-3">Next.js Core</h3>
                <p className="text-gray-600">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.facere aspernatur accusamus!
                </p>
              </div>

              <div className="p-8 border border-gray-100 rounded-2xl hover:shadow-lg transition hover:-translate-y-1 bg-white">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-6">
                    🐳
                </div>
                <h3 className="text-xl font-bold mb-3">Docker Ready</h3>
                <p className="text-gray-600">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.facere aspernatur accusamus!
                </p>
              </div>

              <div className="p-8 border border-gray-100 rounded-2xl hover:shadow-lg transition hover:-translate-y-1 bg-white">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-6">
                    🔍
                </div>
                <h3 className="text-xl font-bold mb-3">SEO Friendly</h3>
                <p className="text-gray-600">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.facere aspernatur accusamus!
                </p>
              </div>
            </div>
          </FadeIn> */}
        </div>
      </section>


      {/* apa kata mereka */}
      {/* <section className="py-15 bg-white" id="features">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
             Apa kata mereka?
            </h2>
            <p className="text-gray-600">
              Semua yang Anda butuhkan untuk membangun aplikasi web skala besar 
              dengan fondasi yang kokoh.
            </p>
          </div>

          <ReviewMarquee/>
        </div>
      </section> */}

      {/* --- SECTION 4: CTA (Full Width Color) --- */}
      {/* <section className="py-20 bg-avd-primer text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Hubungi kita untuk info lebih lanjut?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Jangan buang waktu setup dari nol. Gunakan core template ini dan fokus pada pengembangan bisnis.
          </p>
          <Link 
             href="/contact-us"
             className="inline-block px-10 py-4 bg-white text-avd-primer font-bold rounded-full hover:bg-gray-100 transition transform hover:scale-105"
          >
            Hubungi Kami Sekarang
          </Link>
        </div>
      </section> */}

      {/* <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <FadeIn key={index} delay={index * 100} className="h-full">
                <div className="p-8 border border-gray-100 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 bg-white h-full group min-h-[220px]">
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section> */}

      <section className="pb-20">
        <div className="container mx-auto px-4">
          {/* 1. Grid Container: justify-center memastikan kartu berada di tengah jika jumlahnya kurang dari 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
            {whyChooseUsList.map((service, index) => (
              <FadeIn key={index} delay={index * 100} className="h-full">
                {/* 2. Flexbox Inside: items-center (horizontal) & justify-center (vertikal) */}
                <div className="flex flex-col items-center justify-center text-center p-8 border border-gray-100 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 bg-white h-full group min-h-[220px]">
                  
                  {/* Jika nanti ada Icon, dia akan otomatis di tengah juga */}
                  {service.icon && (
                    <div className="text-4xl mb-4 text-avd-primer">
                      {service.icon}
                    </div>
                  )}

                  <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}