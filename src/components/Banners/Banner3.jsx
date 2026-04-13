import React from "react";
import BannerImg from "../../assets/banner-bg.jpg";
import { motion } from "framer-motion";
import { FadeLeft } from "../../utility/animation";

const bgStyle = {
    backgroundImage: `url(${BannerImg})`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
}

const Banner3 = () => {
  return (
    <section className="container mb-12 px-6 md:px-12">
      <div style={bgStyle} className="grid grid-cols-1 md:grid-cols-2 items-center py-16 rounded-3xl overflow-hidden">

        {/* blank div Img  */}
        <div></div>

        {/* Brand Info  */}
        <div className="flex flex-col justify-center items-center p-4">
          <div className="text-center md:text-left space-y-5 lg:max-w-[400px]">
            <motion.h1 variants={FadeLeft(0.5)} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl lg:text-5xl font-bold uppercase">Get Fresh Fruits Today</motion.h1>
            <motion.p variants={FadeLeft(0.7)} initial="hidden" whileInView="visible" viewport={{ once: true }} >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              Recusandae iusto minima ad ut id eos accusantium aut, 
              aperiam quis incidunt!
            </motion.p>

            {/* button  */}
            <motion.div
              variants={FadeLeft(0.9)}
              initial="hidden"
              animate="visible"
              className="flex justify-center md:justify-start"
            >
              <button className="primary-btn font-semibold py-3 px-6 rounded-xl shadow-[0px_10px_14px_-7px_#de0029] hover:!scale-110 duration-300 flex items-center gap-2 mt-4">
                Learn More
              </button>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner3;
