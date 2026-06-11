import Image from "next/image";

interface Client {
  name: string;
  logoUrl: string;
}

const clients: Client[] = [
  { name: "Google", logoUrl: "/assets/images/clients/1.png" },
  { name: "Google", logoUrl: "/assets/images/clients/2.png" },
  { name: "Google", logoUrl: "/assets/images/clients/3.png" },
  { name: "Google", logoUrl: "/assets/images/clients/4.png" },
  { name: "Google", logoUrl: "/assets/images/clients/5.png" },
  { name: "Google", logoUrl: "/assets/images/clients/6.png" },
  { name: "Google", logoUrl: "/assets/images/clients/7.png" },
  { name: "Google", logoUrl: "/assets/images/clients/8.png" },
  { name: "Google", logoUrl: "/assets/images/clients/9.png" },
  { name: "Google", logoUrl: "/assets/images/clients/10.png" },
  { name: "Google", logoUrl: "/assets/images/clients/11.png" },
  { name: "Google", logoUrl: "/assets/images/clients/12.png" },
  { name: "Google", logoUrl: "/assets/images/clients/13.png" },
  { name: "Google", logoUrl: "/assets/images/clients/14.png" },
  { name: "Google", logoUrl: "/assets/images/clients/15.png" },
  { name: "Google", logoUrl: "/assets/images/clients/16.png" },
];

export default function ClientMarquee() {
  return (
    <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_32px,_black_calc(100%-32px),transparent_100%)] md:[mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)] py-12">
      
      {/* Container Utama untuk Looping */}
      <div className="flex animate-infinite-scroll">
        
        {/* List 1 */}
        <ul className="flex items-center justify-start gap-0 md:gap-5 pr-16 md:pr-32">
          {clients.map((client, index) => (
            <li key={`list1-${index}`} className="flex-shrink-0">
              {/* UKURAN DITINGKATKAN: w-40 (HP) & w-72 (Desktop) */}
              <div className="relative w-50 h-18 md:w-80 md:h-42 transition-all duration-500 ease-in-out">
                <Image
                  src={client.logoUrl}
                  alt={client.name}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 160px, 288px"
                />
              </div>
            </li>
          ))}
        </ul>

        {/* List 2 (DUPLIKAT PERSIS) */}
        {/* aria-hidden agar tidak terbaca double oleh screen reader */}
        <ul className="flex items-center justify-start gap-0 md:gap-5 pr-16 md:pr-32" aria-hidden="true">
          {clients.map((client, index) => (
            <li key={`list2-${index}`} className="flex-shrink-0">
              <div className="relative w-50 h-18 md:w-80 md:h-42 transition-all duration-500 ease-in-out">
                <Image
                  src={client.logoUrl}
                  alt={client.name}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 160px, 288px"
                />
              </div>
            </li>
          ))}
        </ul>
        
      </div>
    </div>
  );
}