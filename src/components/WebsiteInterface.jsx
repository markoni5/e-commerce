import logo3D from "../assets/logo3D.png";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";

export default function WebsiteInterface() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-6xl mx-auto py-6 px-6 md:px-14 mt-14">
      {/* Left Section */}
      <div className="p-3 text-center md:text-left">
        <h1 className="font-medium text-sm md:text-base">NEW ARRIVALS ONLY</h1>
        <h1 className="font-medium text-4xl md:text-6xl leading-tight mt-2">
          new <br /> collections <br /> for everyone
        </h1>

        <button className="py-2.5 px-6 bg-orange-600 rounded-full mt-6 md:mt-8 text-white flex items-center justify-center space-x-2 mx-auto md:mx-0">
          <span>Latest Collection</span>
          <ArrowRightAltIcon />
        </button>
      </div>

      {/* Right Section */}
      <div className="p-3 mt-8 md:mt-0">
        <img src={logo3D} alt="logo" className="w-48 md:w-80 mx-auto md:mx-0" />
      </div>
    </div>
  );
}
