import Image from "next/image";
import Logo from "../app/images/logo.png";
export default function Header() {
  return (
    <div className="flex items-center justify-center h-[100px]">
      <div>
        <Image src={Logo} alt="Logo" className="h-[100px] w-[100px]"></Image>
      </div>
      <div className="flex items-center justify-center ml-4">
        <h1 className="text-4xl font-bold">1</h1>

        <h1 className="text-2xl font-bold">Minii huwiin web</h1>
      </div>
    </div>
  );
}
