import { stats } from "../constants";
import styles from "../style";

const Stats = () => (
  <section className={`${styles.flexCenter} flex-row flex-wrap sm:mb-20 mb-6`}>
    {stats.map((stat, idx) => (
      <div
        key={stat.id}
        className={`flex-1 flex justify-start items-center flex-row m-3 animate-fade-in-up stagger-${(idx % 4) + 1}`}
      >
        <h4 className="font-display font-bold xs:text-[48px] text-[36px] xs:leading-[64px] leading-[48px] text-accent tracking-[-0.02em]">
          {stat.value}
        </h4>
        <p className="font-sans font-bold xs:text-[20px] text-[16px] xs:leading-[28px] leading-[24px] text-secondary uppercase tracking-widest ml-4">
          {stat.title}
        </p>
      </div>
    ))}
  </section>
);

export default Stats;
