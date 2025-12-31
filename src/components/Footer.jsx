import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import logo3D from "../assets/logo3D.png";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";

export default function Footer() {
  return (
    <div className="flex justify-center items-center w-full px-6 md:px-14 mt-20">
      <div className="p-3 flex flex-col justify-center items-center text-center w-full max-w-6xl">
        {/* Logo + Title */}
        <div className="flex items-center space-x-3">
          <img src={logo3D} className="w-10 h-10 md:w-12 md:h-12" alt="logo" />
          <h1 className="text-2xl md:text-3xl font-medium">Markoni</h1>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mt-6 text-sm md:text-base">
          <h2 className="cursor-pointer hover:text-gray-300">Company</h2>
          <h2 className="cursor-pointer hover:text-gray-300">Products</h2>
          <h2 className="cursor-pointer hover:text-gray-300">Offices</h2>
          <h2 className="cursor-pointer hover:text-gray-300">About</h2>
          <h2 className="cursor-pointer hover:text-gray-300">Contact</h2>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center space-x-6 mt-8">
          <WhatsAppIcon className="cursor-pointer hover:scale-110 transition-transform" />
          <InstagramIcon className="cursor-pointer hover:scale-110 transition-transform" />
          <XIcon className="cursor-pointer hover:scale-110 transition-transform" />
        </div>

        {/* Divider + Copyright */}
        <div className="mt-10 space-y-6 text-center w-full">
          <hr className="border-none rounded-full bg-orange-400 h-0.5 mx-auto w-3/4 md:w-1/2" />
          <p className="text-sm md:text-base font-bold">
            &copy; 2025 - All Rights Reserved
          </p>
        </div>
      </div>
    </div>
  );
}
