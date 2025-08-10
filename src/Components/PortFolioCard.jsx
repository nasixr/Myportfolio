export default function PortFolioCard({ img, Title, Description, Link }) {
  const handleClick = () => {
    window.open(Link, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="mb-6 flex w-full flex-col items-center justify-start rounded-[1.25rem] bg-[#1C1C22] text-white shadow-Portfolio transition-all duration-300 hover:scale-[1.02] focus:outline-none focus:ring-0 sm:mb-0"
    >
      
      <img
        src={img}
        alt={Title}
        className="h-[10rem] w-full rounded-t-[1.25rem] object-cover sm:h-[11rem] xl:h-[18.5rem]"
      />
      <div className="w-full px-6 py-6 text-left">
        <h1 className="mb-3  text-base font-bold sm:text-lg xl:text-2xl">
          {Title}
        </h1>
        <p className=" text-sm leading-relaxed text-white/90 sm:text-base xl:text-lg">
          {Description}
        </p>
      </div>
    </button>
  );
}
