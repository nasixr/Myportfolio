import AwardCard from "../Components/Award-Card";

export default function Award() {
  return (
    <section id="volunteer" className="px-4 sm:px-8 xl:px-32 py-12">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start justify-between mb-12">
        <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight text-center sm:text-left">
          Look at My <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-[#FF8660] via-[#FF8660] to-[#9A33FF] bg-clip-text text-transparent">
            Awards.
          </span>
        </h1>

        <p className="text-sm sm:text-lg text-white font-light max-w-xl text-center sm:text-left">
          These awards represent recognition of my efforts and creativity in UI/UX design. 
          Each reflects my commitment to innovative and user-centered solutions.⬇️
        </p>
      </div>

      {/* 🧩 عرض البطاقات بمرونة */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        <AwardCard
          img={"Awards/Code.svg"}
          Company={"CODE"}
          Title={"Second place CODE Hackathons"}
          Link={"https://example.com/code"}
        />
        <AwardCard
          img={"Awards/Monshaat.svg"}
          Company={"Monshaat"}
          Title={"Third place in the university ideas marathon"}
          Link={"https://example.com/monshaat"}
        />
        <AwardCard
          img={"Awards/Eduthon 2.png"}
          Company={"Eduthon 2"}
          Title={"Fourth place in the Innovation in Education Hackathon"}
          Link={"https://example.com/eduthon"}
        />
      </div>
    </section>
  );
}
