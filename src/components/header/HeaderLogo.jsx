import Image from "next/image";
import Link from "next/link";

const HeaderLogo = () => {
  return (
    <Link href="/" className="flex items-center">
      <Image src="/static/logo.svg" width={60} height={60} alt="LOGO" />
      <h1 className="sm:text-lg font-bold font-neue mt-1.5 uppercase text-nowrap">
        Crypto Data Live
      </h1>
    </Link>
  );
};

export default HeaderLogo;
