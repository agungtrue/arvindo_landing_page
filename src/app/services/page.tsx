import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import FadeIn from "@/components/styles/FadeIn";
import Link from "next/link";
import { Snowflake, Wrench, Hammer, Settings, Handshake } from 'lucide-react';

export const metadata: Metadata = {
  title: "Layanan Kami",
  description: "Solusi lengkap untuk kebutuhan dan Perawatan Aset anda",
};

const services = [
  {
    slug: "procurement",
    title: "Procurement",
    desc: "Solusi Pengadaan Sistem Pendingin Skala Industri",
    icon: <Handshake className="w-8 h-8" />
  },
  {
    slug: "installation",
    title: "Installation",
    desc: "Jasa Instalasi Profesional dan Skala Industri",
    icon: <Wrench className="w-8 h-8" />
  },
  {
    slug: "preventive-maintenance",
    title: "Preventive Maintenance",
    desc: "Lindungi Aset Anda Dengan Perawatan Berkala",
    icon: <Wrench className="w-8 h-8" />
  },
  {
    slug: "repairment",
    title: "Repairment",
    desc: "Solusi Cepat dan Tepat Untuk Perbaikan Sistem HVAC Industri Anda",
    icon: <Hammer className="w-8 h-8" />
  },
  {
    slug: "rental-ac-chiller",
    title: "Rental AC & Chiller",
    desc: "Sewa Unit Pendingin Untuk Kebutuhan Operasional & Event Anda",
    icon: <Snowflake className="w-8 h-8" />
  },
  {
    slug: "spare-part-supplier",
    title: "Spare Part Supplier",
    desc: "Menyediakan Suku Cadang Original AC & Chiller",
    icon: <Settings className="w-8 h-8" />
  }
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        bgColor="bg-avd-primer"
        title="Layanan Kami" 
        description="Solusi lengkap untuk kebutuhan dan Perawatan Aset anda" 
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <FadeIn key={index} delay={index * 100} className="h-full">
                <Link 
                    href={`/services/${service.slug}`} 
                  >
                    {/* More About Us */}
                  <div className="p-8 border border-gray-100 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 bg-white h-full group">
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-gray-600">{service.desc}</p>
                  </div>
                </Link>

                
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}