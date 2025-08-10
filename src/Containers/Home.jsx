import Infos from "../Components/Infos";

export default function Home() {
  return (
    <div id="home" className="mx-4 mb-36 pt-10 sm:mx-8 sm:pt-20 xl:mx-32">
      <img
        src="/bitmoji.png"
        alt="bitmoji"
        className="mx-auto mb-8 w-40 rounded-full sm:w-52 xl:w-72"
      />

<h1 className="mb-8 text-center text-xl font-extrabold text-white sm:text-[3.4375rem] sm:leading-[5.15625rem]">
        I design intuitive user interfaces and create engaging
        <span className="bg-gradient-to-r from-[#FF8660] via-[#FF8660] to-[#9A33FF] bg-clip-text text-transparent">
          {" experiences for users!"}
        </span>
      </h1>


      <p className="mb-12 text-center text-sm leading-relaxed text-white sm:text-base xl:mx-52 xl:text-lg">
        I am a creative professional specializing in strategy, branding, and
        UI/UX design. I help businesses define their direction, craft compelling
        brand identities, and design user-friendly interfaces to enhance user
        satisfaction and engagement. Alongside my creative work, I also have a
        background in cybersecurity, ensuring a deep understanding of how to
        protect digital environments. My diverse skill set allows me to
        contribute both to impactful visual experiences and secure technological
        solutions, always striving to exceed expectations.
      </p>

      <div className="mx-auto w-fit">
        <h1 className="mb-9 text-center  text-2xl tracking-[0.3rem] text-[#C5C5C5] sm:text-[2.5rem]">
          EXPERIENCE WITH
        </h1>

        <div className="mb-20 flex max-w-full flex-wrap justify-center gap-4 sm:gap-x-8">
          <img
            className="w-6 sm:w-[3.21431rem]"
            src="EXPERIENCE\trello.png"
            alt="trello"
          />
          <img
            className="w-6 sm:w-[3.21431rem]"
            src="EXPERIENCE\figma.png"
            alt="figma"
          />
          <img
            className="w-6 sm:w-[3.21431rem]"
            src="EXPERIENCE\notion.png"
            alt="notion"
          />
          <img
            className="w-6 sm:w-[3.21431rem]"
            src="EXPERIENCE\canva.png"
            alt="canva"
          />
          <img
            className="w-6 sm:w-[3.21431rem]"
            src="EXPERIENCE\Prototype.png"
            alt="Prototype"
          />
          <img
            className="w-6 sm:w-[3.21431rem]"
            src="EXPERIENCE\Search.png"
            alt="Search"
          />
        </div>
        <Infos />
      </div>
    </div>
  );
}
