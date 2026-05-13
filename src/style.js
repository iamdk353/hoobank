const styles = {
  boxWidth: "xl:max-w-[1280px] w-full",

  // Amplified heading scale: bigger jumps, more weight contrast
  heading1:
    "font-display font-bold xs:text-[80px] text-[56px] xs:leading-[96px] leading-[72px] text-paper tracking-[-0.03em]",
  heading2:
    "font-display font-bold xs:text-[56px] text-[40px] xs:leading-[72px] leading-[56px] text-paper tracking-[-0.02em]",
  heading3:
    "font-display font-semibold xs:text-[40px] text-[28px] xs:leading-[56px] leading-[40px] text-paper tracking-[-0.01em]",

  paragraph: "font-sans font-normal text-dimWhite text-[18px] leading-[30.8px]",
  caption: "font-sans font-medium text-dimWhite text-[14px] leading-[24px] tracking-[0.02em] uppercase",

  flexCenter: "flex justify-center items-center",
  flexStart: "flex justify-center items-start",

  paddingX: "sm:px-16 px-6",
  paddingY: "sm:py-16 py-6",
  padding: "sm:px-16 px-6 sm:py-12 py-4",

  marginX: "sm:mx-16 mx-6",
  marginY: "sm:my-16 my-6",
};

export const layout = {
  section: `flex md:flex-row flex-col ${styles.paddingY}`,
  sectionReverse: `flex md:flex-row flex-col-reverse ${styles.paddingY}`,

  sectionImgReverse: `flex-1 flex ${styles.flexCenter} md:mr-10 mr-0 md:mt-0 mt-10 relative`,
  sectionImg: `flex-1 flex ${styles.flexCenter} md:ml-10 ml-0 md:mt-0 mt-10 relative`,

  sectionInfo: `flex-1 ${styles.flexStart} flex-col`,
};

export default styles;
