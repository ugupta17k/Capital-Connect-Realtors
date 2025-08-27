import React from "react";
import "./../index.css";
const About = () => {
  return (
    <div className="w-full h-full">
      <section className="aboutus-top">
        <div className="hero-section flex items-center justify-center flex-col w-[100%] h-[300px] ">
          <h1 className="text-[2rem]">About Us</h1>
          <p className="">
            Capital Connect Realtors helps you find the right property with
            trust, ease, and expert guidance. We offer honest advice and real
            estate solutions in Noida, Greater Noida, Yamuna Expressway, and
            other fast-growing cities —connecting you to homes, investments, and
            business spaces at the right price.
          </p>
        </div>
      </section>
      <section className="who-we-are w-full h-full">
        <div className="who-we flex items-center justify-center w-full ">
          <div className="left-side w-[50%] h-auto  ">
            <h2 className="text-[19px] opacity-[0.6]  ">Who We Are</h2>
            <h1 className="text-[2rem]">Trusted Real Estate Experts</h1>
            <p>
              Capital Connect Realtors is dedicated to helping you find the
              perfect property with trust, transparency, and expert guidance.
              Our experienced team specializes in residential and commercial
              real estate across Noida, Greater Noida, Yamuna Expressway, and
              other fast-growing cities. We build lasting relationships and
              deliver honest advice, making your property journey smooth and
              rewarding.
            </p>
            <ul>
              <li>
                <img src="./img/icons/check-cirlce.svg" alt="" />
                Expert consultants guiding you at every step.
              </li>
              <li>Strong network with buyers, sellers, and developers.</li>
              <li>
                Committed to trust, transparency, and long-term value for every
                client.
              </li>
            </ul>
          </div>
          <div className="right-side relative  w-[50%] h-auto ">
            <div className="w-[100%] h-[400px] mt-[5px] ">
              <div className=" who-pic w-[240px] h-[350px] bg-purple-700 rounded-xl absolute left-6 bottom-6">
                <img src="./img/aboutpic/" alt="" />
              </div>
              <div className=" who-pic w-[300px] h-[180px] bg-purple-700 rounded-xl absolute left-70 bottom-50 overflow-hidden ">
                <img
                  className="rounded-xl w-full h-full object-cover "
                  src="./img/aboutpic/team1.jpeg"
                  alt=""
                />
              </div>
              <div className=" who-pic w-[300px] h-[180px] bg-purple-700 rounded-xl absolute left-70 bottom-4 overflow-hidden">
                <img
                  className=" w-full h-full object-cover"
                  src="./img/aboutpic/team2.jpeg"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="boxes ">
        <div className="inner-cont flex justify-between">
          <div className=" boxy   flex">
            <img src="" alt="" />
            <h1>Happy clients</h1>
          </div>
          <div className=" boxy flex">
            <img src="" alt="" />
            <h1>Projects</h1>
          </div>{" "}
          <div className=" boxy flex">
            <img src="" alt="" />
            <h1>Hours Of Supports</h1>
          </div>{" "}
          <div className=" boxy flex">
            <img src="" alt="" />
            <h1>Hard Workers</h1>
          </div>
        </div>
      </section>
      <section className="wyus-sect mt-[150px]">
        <div>
          <div className="wyus-upper ">
            <div className="wyus-btn">
              <button>Join us</button>
            </div>
            <div className=" w-full">
              <h1 className="text-[2rem] font-medium ">
                WHY CHOOSE CAPITAL CONNECT REALTORS?
              </h1>
            </div>
            <div className="wyus-top-p w-full ">
              <p className=" text-[12px]  ">
                We make property buying and selling simple, transparent, and
                rewarding . <br /> Our team combines local expertise with a
                client-first approach, ensuring you get the best value and
                support at every step.
              </p>
            </div>
          </div>
          <div className="wyus-bottom mt-[100px] ">
            <div className="flex justify-center gap-10">
              <div className=" bottom-boxes w-[250px] h-[300px]  rounded-xl ">
                <h1>Expertise</h1>
                <p>
                  With years of expertise, Capital Connect Realtors delivers
                  premium residential and commercial projects, driven by a team
                  of highly skilled professionals in the real estate industry.
                </p>
              </div>
              <div className=" bottom-boxes w-[250px] h-[300px]  rounded-xl ">
                <h1>Innovation</h1>
                <p>
                  Utilizes cutting-edge technology and sustainable building
                  practices, ensuring all developments are modern, eco-friendly,
                  and tailored to meet future market demands.
                </p>
              </div>
              <div className=" bottom-boxes w-[250px] h-[300px]  rounded-xl ">
                <h1>Customer Focus</h1>
                <p>
                  We prioritize customer satisfaction by delivering
                  personalized, tailor-made real estate solutions that perfectly
                  align with each client's unique goals and needs.
                </p>
              </div>
              <div className=" bottom-boxes w-[250px] h-[300px] rounded-xl ">
                <h1>Growth</h1>
                <p>
                  Capital Connect Realtors is strategically expanding its
                  presence, entering high-growth markets such as Greater Noida,
                  Noida, Delhi, and the Yamuna Expressway to reinforce its
                  position as a leading name in the real estate sector.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="img-grid-sect w-full ">
        <div className="upper-img flex justify-center items-center gap-5 ">
          <div className="First-img w-[650px] h-[260px] rounded-xl  ">
            <h1>OUR MISSION</h1>
            <p>To get recognized as one of the most transparent , professional & trustworthy organization in the Real estate domain & to offer quality services beyond excellence</p>
          </div>
          <div className="Sec-img-green w-[450px] h-[260px] rounded-xl  ">
            <h1>OUR VISION</h1>
            <p>To get recognized as one of the most transparent , professional & trustworthy organization in the Real estate domain & to offer quality services beyond excellence</p>
          </div>
        </div>
        <div className="down-img flex justify-center items-center gap-5 ">
          <div className="first-img-green  w-[450px] h-[260px] rounded-xl ">
           <h1>OUR GOAL</h1>
           <p>To get recognized as one of the most transparent , professional & trustworthy organization in the Real estate domain & to offer quality services beyond excellence</p>
          </div>
          <div className="second-img  w-[650px] h-[260px] rounded-xl">
            <h1>OUR MANTRA</h1>
            <p>To get recognized as one of the most transparent , professional & trustworthy organization in the Real estate domain & to offer quality services beyond excellence</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
