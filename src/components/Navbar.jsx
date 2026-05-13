import { useState } from "react";

import { close, logo, menu } from "../assets";
import { navLinks } from "../constants";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [toggle, setToggle] = useState(false);

  return (
    <nav className="w-full flex py-6 justify-between items-center navbar">
      <a href="#home" className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded-md">
        <img src={logo} alt="Hoobank" className="w-[124px] h-[32px]" />
      </a>

      <ul className="list-none sm:flex hidden justify-end items-center flex-1">
        {navLinks.map((nav, index) => (
          <li
            key={nav.id}
            className={`${index === navLinks.length - 1 ? "mr-0" : "mr-10"}`}
          >
            <a
              href={`#${nav.id}`}
              className={`font-sans font-normal text-[16px] transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded-sm ${
                active === nav.title ? "text-paper" : "text-dimWhite hover:text-paper"
              }`}
              onClick={() => setActive(nav.title)}
            >
              {nav.title}
            </a>
          </li>
        ))}
      </ul>

      <div className="sm:hidden flex flex-1 justify-end items-center">
        <button
          type="button"
          className="inline-flex items-center justify-center p-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          aria-label={toggle ? "Close menu" : "Open menu"}
          aria-expanded={toggle}
          aria-controls="mobile-menu"
          onClick={() => setToggle(!toggle)}
        >
          <img
            src={toggle ? close : menu}
            alt=""
            aria-hidden="true"
            className="w-[28px] h-[28px] object-contain"
          />
        </button>

        <div
          id="mobile-menu"
          className={`${
            !toggle ? "hidden" : "flex"
          } p-6 bg-black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[160px] rounded-xl sidebar`}
        >
          <ul className="list-none flex justify-end items-start flex-1 flex-col">
            {navLinks.map((nav, index) => (
              <li
                key={nav.id}
                className={`${index === navLinks.length - 1 ? "mb-0" : "mb-4"}`}
              >
                <a
                  href={`#${nav.id}`}
                  className={`font-sans font-medium text-[16px] transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded-sm ${
                    active === nav.title ? "text-paper" : "text-dimWhite hover:text-paper"
                  }`}
                  onClick={() => {
                    setActive(nav.title);
                    setToggle(false);
                  }}
                >
                  {nav.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
