import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "./../index.css";

const partnerswiper = () => {
  const partners = [
    {
      img: "/img/partners/ace.png",
    },
    {
      img: "/img/partners/ats.png",
    },
    {
      img: "/img/partners/civitech.png",
    },
    {
      img: "/img/partners/fusionhome.png",
    },
    {
      img: "/img/partners/gaurs.png",
    },
    {
      img: "/img/partners/group108.png",
    },
    {
      img: "/img/partners/nirala.png",
    },
  ];

  return (
    <section className="partners section">
      <div className="container section-title" style={{ marginBottom: 0 }}>
        <h2>Our Trusted Partners</h2>
        <p>
          Premium homes and shops in top locations with modern facilities and
          trusted builders.
        </p>
      </div>
      <div className="container">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={4}
          spaceBetween={10}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {partners.map((partners, idx) => (
            <SwiperSlide key={idx}>
              <div className="partners">
                <div className="partnerspic ">
                  <img
                    src={partners.img}
                    className="img-fluid"
                    alt=""
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default partnerswiper;
