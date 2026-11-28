import Image from "next/image";
import BooksBanner from "@/assets/hero_img.jpg";

const Banner = () => {
  return (
    <section className=" w-full  rounded-3xl bg-[#131313]/[0.05] px-6 py-12 sm:px-12 lg:px-24 lg:py-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Text & CTA Column */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
          <h1 className="font-['Playfair_Display'] text-3xl font-bold leading-tight tracking-normal text-[#131313] sm:text-4xl lg:text-[56px] lg:leading-[84px]">
            Books to freshen up <br className="hidden sm:inline" />
            your bookshelf
          </h1>

          <button className="mt-6 rounded-xl bg-[#23BE0A] px-7 py-3.5 text-base font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1fa309] hover:shadow-md active:translate-y-0 lg:mt-10 lg:text-xl">
            View The List
          </button>
        </div>

        {/* Image Column */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[360px]">
            <Image
              src={BooksBanner}
              alt="Books Banner"
              priority
              className="h-auto w-full rounded-2xl object-contain drop-shadow-xl transition-transform duration-300 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;

// import Image from "next/image";
// import BooksBanner from "@/assets/hero_img.jpg";

// const Banner = () => {
//   return (
//     <div className="grid grid-cols-3 items-center gap-5 px-25 py-20 bg-green-100/30 rounded-2xl">
//       <div className="col-span-3 lg:col-span-2 ">
//         <h2 className="font-['Playfair_Display'] font-semibold text-[24px] leading-10 lg:font-bold lg:text-[56px] lg:leading-21 tracking-normal text-left text-[#131313]">Books to freshen up <br/>your bookshelf</h2>
//         <button className="btn btn-success text-white mt-5 text-md px-3 py-3  lg:text-lg lg:px-6 lg:py-6">View The List</button>
//       </div>

//       <div className="col-span-3 lg:col-span-1">
//         <Image src={BooksBanner}  alt="Books Banner" />
//       </div>
//     </div>
//   );
// };
// export default Banner;
