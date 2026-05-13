import styles from "../style";
import { arrowUp } from "../assets";

const GetStarted = () => (
        <div className={`${styles.flexCenter} group w-[160px] h-[160px] rounded-full bg-gradient-to-br from-accent to-secondary p-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary shadow-lg hover:shadow-xl transition-shadow duration-300`}>
          <div
            className={`${styles.flexCenter} flex-col bg-primary w-[100%] h-[100%] rounded-full transition-all duration-300 ease-out group-hover:scale-[0.96] group-focus-visible:scale-[0.96]`}
          >
            <div className={`${styles.flexStart} flex-row gap-1`}>
              <p className="font-display font-bold text-[20px] leading-[28px] text-accent tracking-tight">
                Get
              </p>
              <img
                src={arrowUp}
                alt=""
                aria-hidden="true"
                className="w-[24px] h-[24px] object-contain text-accent"
              />
            </div>

            <p className="font-display font-bold text-[20px] leading-[28px] text-accent">
              Started
            </p>
          </div>
        </div>
);

export default GetStarted;
