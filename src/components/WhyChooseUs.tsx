import React from 'react';

const reasons = [
  {
    title: "Pelayanan Prima",
    description: "Komitmen kami adalah memberikan layanan terbaik dengan respon cepat dan solusi yang tepat sasaran untuk setiap masalah Anda.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Mitra Sejati Industri",
    description: "Kami tidak hanya menjadi penyedia jasa, tetapi mitra strategis yang tumbuh bersama industri Anda untuk jangka panjang.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    color: "bg-green-50 text-green-600"
  },
  {
    title: "Teknologi Modern",
    description: "Dibangun dengan teknologi terbaru untuk memastikan performa maksimal, keamanan tinggi, dan kemudahan pengelolaan.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    color: "bg-purple-50 text-purple-600"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">
            Keunggulan Kami
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Mengapa Memilih ARVINDO?
          </h3>
          <p className="text-gray-600 text-lg leading-relaxed">
            ARVINDO berkomitmen kepada kepuasan pelanggan dengan menawarkan pelayanan prima agar terus dapat menjadi MITRA SEJATI industri Anda.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="group p-10 border border-gray-100 rounded-3xl bg-white hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300"
            >
              <div className={`w-16 h-16 ${reason.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                {reason.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">
                {reason.title}
              </h4>
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}