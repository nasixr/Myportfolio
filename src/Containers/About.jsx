export default function About() {
  return (
    <div id="aboutme" className="mb-12 px-4 py-10 sm:px-8 xl:px-14 xl:py-32">
      <div className="flex flex-col-reverse items-center gap-10 xl:flex-row">
        <img
          data-aos="fade-up"
          src="/AboutImage.png"
          alt=""
          className="h-40 object-contain sm:h-60 xl:h-[46rem]"
        />

        <div className="text-center xl:text-left">
          <h1 className="mb-6 text-xl font-semibold text-[#5D30BE] sm:text-3xl xl:text-5xl">
            About Me
          </h1>

          <p className="max-w-xl text-sm leading-loose text-[#C5C5C5] sm:text-base xl:max-w-2xl xl:text-xl">
            I am a creative professional specializing in strategy, branding, and
            UI/UX design. I help businesses define their direction, craft
            compelling brand identities, and design user-friendly interfaces to
            enhance user satisfaction and engagement. Alongside my creative
            work, I also have a background in cybersecurity, ensuring a deep
            understanding of how to protect digital environments. My diverse
            skill set allows me to contribute both to impactful visual
            experiences and secure technological solutions, always striving to
            exceed expectations.
          </p>
        </div>
      </div>
    </div>
  );
}
