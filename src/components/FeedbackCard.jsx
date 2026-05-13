import { quotes } from "../assets";

const FeedbackCard = ({ content, name, title, img }) => (
  <div className="flex justify-between flex-col px-12 py-12 rounded-[16px] max-w-[380px] md:mr-10 sm:mr-5 mr-0 my-5 feedback-card border border-accent/10 bg-gradient-to-br from-accent/5 to-transparent transition-all duration-300 ease-out hover:border-accent/30 hover:shadow-lg">
    <img src={quotes} alt="Quote" className="w-[42.6px] h-[27.6px] object-contain text-accent" />
    <p className="font-sans font-normal text-[18px] leading-[32.4px] text-paper my-10">
      "{content}"
    </p>

    <div className="flex flex-row">
      <img src={img} alt={name} className="w-[48px] h-[48px] rounded-full" />
      <div className="flex flex-col ml-4">
        <h4 className="font-display font-bold text-accent text-[20px] leading-[28px] tracking-[-0.01em]">
          {name}
        </h4>
        <p className="font-sans font-normal text-[16px] leading-[24px] text-dimWhite">
          {title}
        </p>
      </div>
    </div>
  </div>
);


export default FeedbackCard;
