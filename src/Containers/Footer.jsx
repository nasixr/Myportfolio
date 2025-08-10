import { RiLinkedinFill } from "react-icons/ri";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

export default function Footer() {
  const to = (url) => () => (window.location.href = url);

  return (
    <div className="py-10 px-4 sm:px-[7.5rem] bg-[#161513] text-[#F0F2F5]">
      {/* خط علوي */}
      <span className="mb-12 block h-px bg-[#F0F2F5]" />

      {/* الجزء العلوي */}
      <div className="mb-10 flex flex-col sm:flex-row items-center justify-between gap-y-6">
        <img src="WhiteLogo.png" alt="Nasser" className="w-16" />
        <div className="flex flex-col sm:flex-row gap-y-3 sm:gap-x-11 text-center sm:text-left ">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
        </div>
      </div>

      {/* الجزء السفلي */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-y-6">
        <p className=" text-center sm:text-left">
          © Designed by Naser
        </p>

        <div className="flex gap-x-4">
          {[ 
            { icon: RiLinkedinFill, url: "https://www.linkedin.com/in/nasixr/" },
            { icon: FaTwitter, url: "https://x.com/nasixrA" },
            { icon: FaInstagram, url: "https://www.instagram.com/nasixr/" }
          ].map(({ icon: Icon, url }, index) => (
            <div
              key={index}
              className="rounded-[1.5rem] bg-gradient-to-r from-[#F4A776] to-[#FA00FF] p-[0.09rem]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-[1.5rem] bg-[#161513]">
                <Icon
                  className="rounded-[1.5rem] p-1 text-2xl cursor-pointer"
                  onClick={to(url)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
