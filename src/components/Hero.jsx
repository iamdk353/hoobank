import React, { useEffect, useState } from "react";

import styles from "../style";
import { discount, robot } from "../assets";
import GetStarted from "./GetStarted";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className={`flex md:flex-row flex-col ${styles.paddingY}`}>
      <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}>
        <div className={`flex flex-row items-center py-[6px] px-4 bg-discount-gradient rounded-[10px] mb-2 ${isVisible ? "animate-fade-in-down" : "opacity-0"}`}>
          <img src={discount} alt="discount" className="w-[32px] h-[32px]" />
          <p className={`${styles.paragraph} ml-2`}>
            <span className="text-paper">20%</span> Discount For{" "}
            <span className="text-paper">1 Month</span> Account
          </p>
        </div>

        <div className="flex flex-row justify-between items-center w-full">
          <h1 className={`flex-1 font-display font-bold ss:text-[80px] text-[56px] text-paper ss:leading-[96px] leading-[72px] tracking-[-0.03em] ${isVisible ? "animate-fade-in-up stagger-1" : "opacity-0"}`}>
            The Next <br className="sm:block hidden" />{" "}
            <span className="text-accent animate-pulse">Generation</span>{" "}
          </h1>
          <div className="ss:flex hidden md:mr-4 mr-0">
            <GetStarted />
          </div>
        </div>

        <h1 className={`font-display font-bold ss:text-[72px] text-[48px] text-paper ss:leading-[96px] leading-[64px] w-full tracking-[-0.03em] ${isVisible ? "animate-fade-in-up stagger-2" : "opacity-0"}`}>
          Payment Method.
        </h1>
        <p className={`${styles.paragraph} max-w-[470px] mt-5 ${isVisible ? "animate-fade-in-up stagger-3" : "opacity-0"}`}>
          Our team of experts uses a methodology to identify the credit cards
          most likely to fit your needs. We examine annual percentage rates,
          annual fees.
        </p>
      </div>

      <div className={`flex-1 flex ${styles.flexCenter} md:my-0 my-10 relative ${isVisible ? "animate-scale-in" : "opacity-0"}`}>
        <img src={robot} alt="Hoobank product illustration" className="w-[100%] h-[100%] relative z-[5] float-subtle" />

        {/* gradient start */}
        <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient" />
        <div className="absolute z-[1] w-[80%] h-[80%] rounded-full white__gradient bottom-40" />
        <div className="absolute z-[0] w-[50%] h-[50%] right-20 bottom-20 blue__gradient" />
        {/* gradient end */}
      </div>

      <div className={`ss:hidden ${styles.flexCenter}`}>
        <GetStarted />
      </div>
    </section>
  );
};

export default Hero;

