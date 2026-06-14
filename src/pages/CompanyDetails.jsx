import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import { useParams } from "react-router-dom";
import companies from "../data/companies";

const CompanyDetails = () => {
  const { id } = useParams();

  const company = companies.find((c) => c.id === id);

  if (!company) return <div className="p-10">Not Found</div>;

return (
  <div className="pt-17">

    {/*  HERO */}
    <div className="relative h-[85vh] overflow-hidden">

  {/* Background */}
  <img
    src={company.image}
    className="absolute inset-0 w-full h-full object-cover animate-zoom z-0"
    alt={company.name}
  />

  {/* Overlay (ONLY ONE) */}
  <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>

  {/* Content */}
  <div className="relative z-20 flex flex-col justify-center items-center h-full text-center text-white px-4">

    <h1 className="text-4xl md:text-6xl font-bold mb-4">
      {company.name}
    </h1>

    <p className="max-w-2xl text-lg text-gray-200">
      {company.description}
    </p>

  </div>

</div>

    {/* 🔥 ABOUT */}
    <div className="py-16 px-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">About</h2>
      <p className="text-gray-600 leading-relaxed">
        {company.about || `${company.name} is a key part of Nahar Group delivering excellence and innovation.`}
      </p>
    </div>

    {/* 🔥 SERVICES / FEATURES */}
    {company.features && (
  <div className="bg-gray-100 py-16 px-8">
    <div className="max-w-6xl mx-auto">
      
      <h2 className="text-3xl font-bold mb-10 text-center">
        Key Features
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {company.features.map((item, i) => (
          
          <div
            key={i}
            className="group p-6 bg-white rounded-xl shadow-md text-center
                       transition duration-300 ease-in-out
                       hover:shadow-xl hover:-translate-y-2 hover:bg-blue-200"
          >
            
            <h3 className="font-semibold text-base text-gray-800 
                           transition duration-300
                           group-hover:scale-110 group-hover:text-blue-900">
              {item}
            </h3>

          </div>

        ))}
      </div>

    </div>
  </div>
)}

    {/* 🔥 MANAGEMENT TEAM */}
    {company.management && (
  <div className="py-16 px-8 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold mb-10 text-center">
      Management Team
    </h2>

    {/* 🔵 MOBILE SLIDER */}
    <div className="md:hidden">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={1.2}
        autoplay={{ delay: 2500 }}
        loop={true}
      >
        {company.management.map((member, i) => (
          <SwiperSlide key={i}>
            <div className="text-center bg-blue-300 p-6 rounded-lg shadow">

              <img
                src={member.image}
                className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
                alt={member.name}
              />

              <h3 className="font-semibold">{member.name}</h3>
              <p className="text-sm text-gray-500">{member.role}</p>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

    {/* 🔵 DESKTOP GRID */}
    <div className="hidden md:grid md:grid-cols-3 gap-8">
      {company.management.map((member, i) => (
        <div
          key={i}
          className="text-center bg-blue-300 p-6 rounded-lg shadow hover:shadow-xl transition duration-300"
        >

          <img
            src={member.image}
            className="w-50 h-50 object-cover rounded-b-full mx-auto mb-4 transition duration-300 hover:scale-105"
            alt={member.name}
          />

          <h3 className="font-semibold text-lg">
            {member.name}
          </h3>

          <p className="text-sm text-gray-500">
            {member.role}
          </p>

        </div>
      ))}
    </div>

  </div>
)};

    {/* 🔥 GALLERY */}
    {company.gallery && (
  <div className="bg-gray-100 py-8 px-8">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center">
        Gallery
      </h2>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {company.gallery.map((img, i) => (
          <SwiperSlide key={i}>
            <img
              src={img}
              className="w-full h-64 object-cover rounded-lg hover:scale-105 transition duration-500"
              alt=""
            />
          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  </div>
)}

    {/* 🔥 CTA */}
    <div className="py-16 text-center">
      <h2 className="text-2xl font-bold mb-4">
        Want to Learn More?
      </h2>

      <button className="bg-blue-900 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
        Contact Us
      </button>
    </div>

  </div>
);
};

export default CompanyDetails;

