import React from "react";

const Button = ({ styles = "", href = "#cta", children = "Get Started" }) => (
  <button
    type="button"
    className={`inline-flex items-center justify-center py-4 px-8 font-display font-bold text-[18px] text-primary bg-gradient-to-r from-secondary to-accent rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary transition-all duration-300 ease-out hover:shadow-lg hover:brightness-110 active:scale-95 accent-glow ${styles}`}
  >
    {children}
  </button>
);

export default Button;
