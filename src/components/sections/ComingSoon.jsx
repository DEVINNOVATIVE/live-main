import Image from "next/image";

const ComingSoon = () => {
  return (
    <div className="flex flex-col w-full items-center justify-center">
      <div className="flex flex-col items-center max-w-[610px] gap-10 py-32 px-5 w-full">
        <Image
          src="/static/coming-soon.svg"
          width={522}
          height={386}
          alt="coming soon"
          loading="lazy"
        />
        <div className="flex flex-col items-center justify-center py-5 gap-5">
          <h1 className="text-4xl md:text-6xl text-center font-bold font-neue">
            Coming Soon
          </h1>
          <span className="text-center max-w-[470px]">
            The wait is almost over! 🚀 crypto data live products are coming
            soon—get ready to experience the future of decentralized data
            solutions. Stay tuned for updates!
          </span>
        </div>
        <div className="flex items-center w-full gap-4">
          <input
            type="email"
            placeholder="Enter your Email"
            className="py-3 px-3 rounded placeholder:text-gray-500 bg-white w-full outline-none border-2 border-white focus:border-primary"
          />
          <button className="px-5 text-nowrap bg-primary py-3 hover:border-primary transition-all ease-in duration-200 rounded border-white border-b-2 border-r-2">
            Sign up
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
