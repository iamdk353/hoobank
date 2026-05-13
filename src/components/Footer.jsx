import styles from "../style";
import { logo } from "../assets";
import { footerLinks, socialMedia } from "../constants";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <section className={`${styles.flexCenter} ${styles.paddingY} flex-col`}>
    <div className={`${styles.flexStart} md:flex-row flex-col mb-8 w-full`}>
      <div className="flex-[1] flex flex-col justify-start mr-10">
        <img
          src={logo}
          alt="hoobank"
          className="w-[266px] h-[72.14px] object-contain"
        />
        <p className={`${styles.paragraph} mt-4 max-w-[312px]`}>
          A new way to make the payments easy, reliable and secure.
        </p>
      </div>

      <div className="flex-[1.5] w-full flex flex-row justify-between flex-wrap md:mt-0 mt-10">
        {footerLinks.map((footerlink) => (
          <div key={footerlink.title} className={`flex flex-col ss:my-0 my-4 min-w-[150px]`}>
            <h4 className="font-display font-medium text-[18px] leading-[27px] text-paper">
              {footerlink.title}
            </h4>
            <ul className="list-none mt-4">
              {footerlink.links.map((link, index) => (
                <li
                  key={link.name}
                  className={`${index !== footerlink.links.length - 1 ? "mb-4" : "mb-0"}`}
                >
                  <a
                    href={link.link}
                    target="_blank"
                    rel="noreferrer"
                    className="font-sans font-normal text-[16px] leading-[24px] text-dimWhite hover:text-secondary transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    <div className="w-full flex justify-between items-center md:flex-row flex-col pt-6 border-t-[1px] border-t-[#3F3E45]">
      <p className="font-sans font-normal text-center text-[18px] leading-[27px] text-paper">
        Copyright © {year} Hoobank. All rights reserved.
      </p>

      <div className="flex flex-row md:mt-0 mt-6">
        {socialMedia.map((social, index) => (
          <a
            key={social.id}
            href={social.link}
            target="_blank"
            rel="noreferrer"
            aria-label={social.id.replace(/-/g, " ")}
            className={`inline-flex items-center justify-center p-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
              index !== socialMedia.length - 1 ? "mr-2" : "mr-0"
            }`}
          >
            <img
              src={social.icon}
              alt=""
              aria-hidden="true"
              className="w-[21px] h-[21px] object-contain"
            />
          </a>
        ))}
      </div>
    </div>
  </section>
  );
};

export default Footer;
