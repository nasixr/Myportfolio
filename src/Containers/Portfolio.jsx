import PortFolioCard from "../Components/PortFolioCard";

const PortfolioItems = [
  {
    img: "/PortfolioImages/Invest.png",
    title: "Invest",
    description:
      "I designed features for the Invest platform, focusing on automated virtual interviews and task assignment to enhance team building.",
  },
   {
    img: "/PortfolioImages/Untitled.jpg",
    title: "R&D Post Design",
    description:
      "published a LinkedIn post highlighting the importance of research and development in creating competitive and intelligent products.",
  },
  {
    img: "/PortfolioImages/Mubeen.png",
    title: "Mubeen",
    description:
      "I designed user-friendly interfaces for a stuttering rehabilitation platform, focusing on real-time feedback and progress tracking to enhance therapy effectiveness.",
  },
  {
    img: "/PortfolioImages/Eda7.png",
    title: "Edah",
    description:
      " Designed personalized learning UI, using UX case studies, improving learner retention through flexible design.",
  },
  {
  img: "/PortfolioImages/Bayan.png",
    title: "Bayan",
    description:
      "I designed UI/UX features for the Bayan platform to enhance accessibility for visually impaired students through podcast lesson summaries.",
  },
];

export default function Portfolio() {
  return (
    <section id="projects" className="px-4 sm:px-8 xl:px-32 py-16">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start justify-between mb-12">
        <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight text-center sm:text-left">
          Look at My <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-[#FF8660] via-[#FF8660] to-[#9A33FF] bg-clip-text text-transparent">
            Projects.
          </span>
        </h1>

        <p className="text-sm sm:text-lg text-white font-light max-w-xl text-center sm:text-left">
          Here are some of my works. Each project represents my passion for UI/UX design and my commitment to creating beautiful and user-friendly digital experiences. ⬇️
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 sm:gap-y-12">
      {PortfolioItems.map((item, i) => (
          <PortFolioCard
            key={i}
            img={item.img}
            Title={item.title}
            Description={item.description}
            Link={"https://www.behance.net/1d9a73c1"}
          />
        ))}
      </div>
    </section>
  );
}
