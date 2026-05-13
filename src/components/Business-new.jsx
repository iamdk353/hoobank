import { features } from "../constants";
import styles, { layout } from "../style";
import Button from "./Button";
import React, { useState, useRef, useEffect } from "react";

const FeatureCard = ({ icon, title, content, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`flex flex-row p-8 rounded-[16px] border border-accent/10 bg-gradient-to-br from-accent/5 to-transparent ${index !== features.length - 1 ? "mb-6" : "mb-0"} feature-card transition-all duration-300 ease-out hover:border-accent/30 hover:shadow-lg ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div
        className={`w-[72px] h-[72px] rounded-lg ${styles.flexCenter} bg-gradient-to-br from-accent/20 to-secondary/20 flex-shrink-0 transition-transform duration-300 hover:scale-110`}
      >
        <img
          src={icon}
          alt=""
          aria-hidden="true"
          className="w-[50%] h-[50%] object-contain"
        />
      </div>
      <div className="flex-1 flex flex-col ml-6">
        <h4 className="font-display font-bold text-accent text-[20px] leading-[28px] mb-2 tracking-[-0.01em]">
          {title}
        </h4>
        <p className="font-sans font-normal text-dimWhite text-[16px] leading-[24px]">
          {content}
        </p>
      </div>
    </div>
  );
};

const Business = () => (
  <section id="features" className={layout.section}>
    <div className={layout.sectionInfo}>
      <h2 className={styles.heading2}>
        You do the business, <br className="sm:block hidden" /> we'll handle the
        money.
      </h2>
      <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
        With the right credit card, you can improve your financial life by
        building credit, earning rewards and saving money. But with hundreds of
        credit cards on the market.
      </p>

      <Button styles={`mt-10`} />
    </div>

    <div className={`${layout.sectionImg} flex-col`}>
      {features.map((feature, index) => (
        <FeatureCard key={feature.id} {...feature} index={index} />
      ))}
    </div>
  </section>
);

export default Business;
