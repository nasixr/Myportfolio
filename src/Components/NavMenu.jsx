import { IoIosCloseCircleOutline } from "react-icons/io";
import Infos from "./Infos";

export default function NavMenu({ visibility, setNavMenuVisibility }) {
  const handleVisibility = () => {
    setNavMenuVisibility(!visibility);
  };

  return (
    <div
      className={`absolute left-0 right-0 top-10 z-10 mx-auto flex w-full max-w-[90%] flex-col items-center justify-center rounded-[1.25rem] bg-[linear-gradient(180deg,_#000_1.26%,rgba(0,0,0,0.61)100%),radial-gradient(58.09%_74.45%_at_26.15%_31.82%,rgba(82,1,227,0.82)0%,#000_62.83%)] px-6 py-8 transition-all duration-300 ease-in-out sm:max-w-[600px] sm:px-12 ${
        visibility
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-[-20px] scale-95 opacity-0"
      } `}
    >
      <button onClick={handleVisibility}>
        <IoIosCloseCircleOutline
          className="absolute left-8 top-8 z-50"
          color="#AFB0B6"
          size={40}
        />
      </button>

      <div className="flex flex-col items-center gap-y-12">
        <img src="WhiteLogo.png" alt="Logo" className="h-16" />

        <div className=" flex flex-col items-center justify-center gap-y-4 rounded-[0.625rem_0.625rem_0rem_0rem] border-l border-r border-t border-[#1C1C21] px-[0.88rem] py-[2.19rem] text-[0.875rem] text-[#AFB0B6]">
          <button className="px-[1.88rem] py-6" onClick={handleVisibility}>
            <a href="#about">About Me</a>
          </button>
          <button className="px-[1.88rem] py-6" onClick={handleVisibility}>
            <a href="#skills">My Skills</a>
          </button>

          <button className="px-[1.88rem] py-6" onClick={handleVisibility}>
            <a href="#experties">Experties</a>
          </button>

          <button className="px-[1.88rem] py-6" onClick={handleVisibility}>
            <a href="#projects">Projects</a>
          </button>

          <button className="px-[1.88rem] py-6" onClick={handleVisibility}>
            <a href="#volunteer">Volunteer</a>
          </button>
        </div>
      </div>
      <Infos Hori />
    </div>
  );
}
