import Image from "next/image";

// ... (Interface dan Data Reviews TETAP SAMA) ...
interface Review {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
}

export default function ReviewMarquee() {
  const reviews: Review[] = [
    // ... (Data Reviews TETAP SAMA) ...
    {
      name: "Budi Santoso",
      role: "CEO, Tech Startup",
      avatar: "https://ui-avatars.com/api/?name=Budi+Santoso&background=0D8ABC&color=fff",
      rating: 5,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.facere aspernatur accusamus!",
    },
    {
      name: "Sarah Wijaya",
      role: "Marketing Manager",
      avatar: "https://ui-avatars.com/api/?name=Sarah+Wijaya&background=ffc107&color=fff",
      rating: 5,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.facere aspernatur accusamus!",
    },
    {
      name: "Dedi Mahendra",
      role: "Owner, Coffee Shop",
      avatar: "https://ui-avatars.com/api/?name=Dedi+Mahendra&background=2ecc71&color=fff",
      rating: 4,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.facere aspernatur accusamus!",
    },
    {
      name: "Anita Kusuma",
      role: "Freelance Designer",
      avatar: "https://ui-avatars.com/api/?name=Anita+Kusuma&background=9b59b6&color=fff",
      rating: 5,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.facere aspernatur accusamus!",
    },
  ];

  const renderStars = (rating: number) => {
    // ... (Render stars TETAP SAMA) ...
    return Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ));
  };

  const ReviewCard = ({ item }: { item: Review }) => (
     // ... (ReviewCard TETAP SAMA) ...
    <div className="w-full md:w-[400px] p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between">
      <div className="mb-6">
        <div className="mb-4 text-blue-100">
           <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
           </svg>
        </div>
        <p className="text-gray-600 italic leading-relaxed text-lg">
          "{item.text}"
        </p>
      </div>
      <div className="flex items-center gap-4 border-t border-gray-100 pt-4 mt-auto">
        <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gray-200">
          <Image src={item.avatar} alt={item.name} fill className="object-cover" unoptimized />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
          <p className="text-xs text-gray-500">{item.role}</p>
        </div>
        <div className="flex gap-0.5">
          {renderStars(item.rating)}
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full bg-gray-50 py-2 
                    block md:inline-flex md:flex-nowrap md:overflow-hidden 
                    md:[mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
      
      {/* --- LIST 1 (FIXED) --- */}
      {/* Perbaikan: 
          1. Mengganti 'md:animate-infinite-scroll' dengan 'md:animate-[infinite-scroll_30s_linear_infinite]'
          2. Menghapus 'md:w-auto' dan menggantinya dengan 'md:min-w-full' agar sama persis dengan List 2
      */}
      <ul className="flex flex-col md:flex-row items-center justify-center md:justify-start 
                     gap-4 md:gap-6 md:pr-6 px-4 md:px-0 md:mr-6 lg:mr-48
                     w-full md:min-w-full
                     animate-none md:animate-[infinite-scroll_30s_linear_infinite]
                     [&_img]:max-w-none">
        {reviews.map((item, index) => (
          <li key={index} className="w-full md:w-auto flex-shrink-0">
             <ReviewCard item={item} />
          </li>
        ))}
      </ul>

      {/* --- LIST 2 (DUPLIKAT) --- */}
      {/* Kita samakan class animasinya menggunakan syntax [] agar sinkron */}
      <ul className="hidden md:flex flex-row items-center justify-center md:justify-start 
                     gap-6 pr-6 
                     min-w-full 
                     animate-[infinite-scroll_30s_linear_infinite]
                     [&_img]:max-w-none" aria-hidden="true">
        {reviews.map((item, index) => (
          <li key={`dup-${index}`} className="flex-shrink-0">
             <ReviewCard item={item} />
          </li>
        ))}
      </ul>

    </div>
  );
}