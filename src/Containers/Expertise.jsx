import ExpertiseCard from "../Components/ExpertiseCard";

export default function Expertise() {
  return (
    <div data-aos="fade-up" id="experience" className="mx-11 mb-36 sm:mx-32">
      <div className="flex flex-col justify-between sm:flex-row">
        <h1 className="mb-6 text-center text-4xl font-bold text-white sm:mb-16 sm:text-left sm:text-[4rem] sm:leading-[5rem]">
          Look at My <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-[#FF8660] via-[#FF8660] to-[#9A33FF] bg-clip-text text-transparent">
            Experties.
          </span>
        </h1>

        <p className="mb-11  font-light text-white sm:mb-0 sm:w-[31.5625rem] sm:text-xl">
          Here are some of my areas of expertise. Each reflects my deep passion
          for UI/UX design and my dedication to delivering innovative, effective
          solutions that enhance user experiences ⬇️
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-7 gap-y-10 px-4 sm:grid-cols-2 sm:px-6 xl:px-10">
        <ExpertiseCard
          img={"/CardImages/Strategy & Direction.png"}
          Title={"Strategy & Direction"}
          Description={`Building impactful business strategies that align with market trends and organizational goals. I help brands navigate challenges, define clear objectives, and execute plans that deliver measurable results.`}
        />

        <ExpertiseCard
          img={"/CardImages/Branding & Logo.png"}
          Title={"Branding & Logo"}
          Description={`Designing distinctive logos and cohesive brand identities that effectively communicate a company's values and resonate with its target audience. I focus on creating visually appealing branding that differentiates businesses and leaves a lasting impression.`}
        />

        <ExpertiseCard
          img={"/CardImages/UI & UX Design.png"}
          Title={"UI & UX Design"}
          Description={`Specializing in crafting user interfaces and experiences that prioritize usability, accessibility, and aesthetics. I aim to design intuitive digital products that enhance user satisfaction and engagement through a seamless and visually captivating experience.`}
        />
        <ExpertiseCard
          img={"/CardImages/UI & UX Design.png"}
          Title={"Front-End Development"}
          Description={`"Transforming design concepts into fully functional, responsive, and interactive web applications. Skilled in Angular, and modern front-end tools to deliver seamless user experiences.`}
        />
      </div>
    </div>
  );
}
