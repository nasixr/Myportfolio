// eslint-disable-next-line react/prop-types
export default function ExpertiseCard({ img, Title, Description }) {
  return (
    <div
      data-aos="fade-up"
      className={"w-full rounded-xl bg-[#1C1C22] p-7  border-b-4 border-[#599DFE0D]"}
    >
      <img src={img} alt="Branding & Logo" className="mb-8 w-12 xl:w-20" />
      <h1 className="mb-[1.33rem]  font-bold text-white  xl:text-[1.73256rem]">
        {Title}
      </h1>
      <p
        className={
          " text-xs leading-5 text-white text-opacity-[82]  xl:text-[1.155rem] xl:leading-8"
        }
      >
        {Description}
      </p>
    </div>
  );
}
