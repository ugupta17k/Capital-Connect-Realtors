import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "./../index.css";

const projects = [
  {
    img: "/img/projects/fusionpic.png",
    title: "Fusion The rivulet",
    desc: "Modern riverside apartments with premium living and peaceful surroundings.",
  },
  {
    img: "/img/projects/nimbus.jpg",
    title: "UNIWEST AERO HUB",
    desc: "Uniwest Aero Hub offers smart, furnished studio apartments with assured returns on Yamuna Expressway.",
  },
  {
    img: "/img/uniwest2.jpg",
    title: "NIMBUS THE PALM VILLAGE",
    desc: "Affordable luxury homes with modern amenities on Yamuna Expressway.",
  },
  {
    img: "/img/projects/fusionpic.png",
    title: "Fusion The rivulet 2",
    desc: "Another riverside apartment with premium living.",
  },
  {
    img: "/img/projects/nimbus.jpg",
    title: "UNIWEST AERO HUB 2",
    desc: "Smart, furnished studio apartments with assured returns.",
  },
];

export default function ProjectSwiper() {
  return (
    <section className="projects section">
      <div className="container section-title" style={{ marginBottom: 0 }}>
        <h2>Trending Projects</h2>
        <p>
          Premium homes and shops in top locations with modern facilities and trusted builders.
        </p>
      </div>
      <div className="container">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={3}
          spaceBetween={30}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {projects.map((project, idx) => (
            <SwiperSlide key={idx}>
              <div className="project">
                <div className="pic">
                  <img src={project.img} className="img-fluid" alt={project.title} />
                </div>
                <div className="member-info">
                  <h4>{project.title}</h4>
                  <span>{project.desc}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}