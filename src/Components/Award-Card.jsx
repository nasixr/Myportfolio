export default function AwardCard({ img, Company, Title, Link }) {
  return (
    <a href="google.com"
      className={`p-3 flex items-center justify-around h-[11.1875rem] rounded-[0.62169rem] 
    bg-[linear-gradient(110deg,#000_19.95%,#0E0717_67.64%,#14004D_107.08%,#000_156.61%,#000_183.21%)]`}
    >
      <div>
        <img src={img} alt={Company} className="h-[5.5rem] w-[7.875rem] object-contain" />
      </div>

      <div className="w-[10.625rem] h-full flex flex-col justify-center gap-y-4 text-white">
        <h3 className="text-[1.375rem] font-semibold">{Company}</h3>
        <p className=" text-[0.75rem] leading-[0.875rem] font-medium">
          {Title}
        </p>
      </div>
    </a>
  );
}
