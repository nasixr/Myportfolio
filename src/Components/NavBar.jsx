import { HiMenuAlt3 } from "react-icons/hi";

// eslint-disable-next-line react/prop-types
export default function NavBar({ visibility, setVisibility }) {
  return (
    <>
      {/* Desktop */}
      <div className="hidden h-16 items-center justify-between bg-[#222] px-6 sm:flex md:px-16 lg:px-32">
        <img src="/WhiteLogo.png" alt="" className="my-auto w-[4rem]" />

        <div className="flex items-center gap-6  font-semibold text-white">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </div>

      {/* Mobile */}
      <div
        className={`flex h-16 items-center justify-between bg-[#222] px-4 transition-opacity duration-500 sm:hidden ${
          visibility ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <img src="/WhiteLogo.png" alt="Logo" className="h-9" />
        <HiMenuAlt3
          className="cursor-pointer text-white"
          size={24}
          onClick={() => setVisibility(!visibility)}
        />
      </div>
    </>
  );
}
