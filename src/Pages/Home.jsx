import React from "react";
import Swiper from "../Components/Swiper"; // ✅ FIXED
import Partnerswiper from "../Components/partnerswiper"; // ✅ FIXED
import CircularGallery from "../Components/CircularGallery";

const Home = () => {
  return (
    <div>
      <section id="hero" class="hero section dark-background">
        <div
          id="hero-carousel"
          class="carousel slide"
          data-bs-ride="carousel"
          data-bs-interval="5000"
        >
          <div class="carousel-item active">
            <img class="uniwestbg" src="/img/uniwest2.jpg" alt="" />

            <div class="carousel-container">
              <div>
                <p>Luxury apartment</p>
                <h2>
                  <span>Uniwest</span> Aero Hub
                </h2>
                <a href="property-single.html" class="btn-get-started">
                  BOOK NOW
                </a>
              </div>
            </div>
          </div>

          <a
            class="carousel-control-prev"
            href="#hero-carousel"
            role="button"
            data-bs-slide="prev"
          >
            <span
              class="carousel-control-prev-icon bi bi-chevron-left"
              aria-hidden="true"
            ></span>
          </a>

          <a
            class="carousel-control-next"
            href="#hero-carousel"
            role="button"
            data-bs-slide="next"
          >
            <span
              class="carousel-control-next-icon bi bi-chevron-right"
              aria-hidden="true"
            ></span>
          </a>

          <ol class="carousel-indicators"></ol>
        </div>
      </section>

      <section id="services" class="services">
        <div class="container section-title" data-aos="fade-up">
          <h2>Our Services</h2>
          <p>
            Delivering trusted real estate solutions with integrity,
            transparency, and a personal touch — only at Capital Connect
            Realtors
          </p>
        </div>

        <div class="services-grid">
          <div class="service-card">
            <h3>Property Buying Assistance</h3>
            <p>
              We help you find the best property that suits your needs and
              budget — whether it's a plot, apartment, villa, or commercial
              space. From site visits to booking, we're with you at every step
            </p>
          </div>
          <div class="service-card">
            <h3>Property Selling Support</h3>
            <p>
              Want to sell your property? We help you find genuine buyers
              quickly and at the right price. We also handle all the paperwork
              and negotiation for a smooth sale.
            </p>
          </div>
          <div class="service-card">
            <h3>Property Loan Assistants</h3>
            <p>
              {" "}
              We assist you in getting the best property loans with easy
              process, low interest rates, and full support
            </p>
          </div>
          <div class="service-card">
            <h3>Legal & Documentation Help</h3>
            <p>
              {" "}
              We assist with all property-related paperwork — like sale deeds,
              registration, and legal checks — so you don't face any surprises
              later.
            </p>
          </div>
          <div class="service-card">
            <h3>After-Sale Support</h3>
            <p>
              {" "}
              Even after the deal is done, we're there for you — for things like
              possession updates, registry help, or future resale support.
            </p>
          </div>
        </div>
      </section>
      <Swiper />
      <div style={{ height: "600px", position: "relative" }}>
        <div className="w-full flex justify-center" >
        <h1 className=" text-[3rem] font-bold  " >Our Gallery</h1>
        </div>
        <CircularGallery
          bend={4}
          textColor="#ffffff"
          borderRadius={0.05}
          scrollEase={0.02}
        />
      </div>
      <Partnerswiper />
    </div>
  );
};

export default Home;
