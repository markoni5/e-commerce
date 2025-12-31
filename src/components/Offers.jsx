import logo3D from "../assets/logo3D.png";

export default function Offers() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center w-[80%] max-w-6xl mx-auto mt-20 px-6 md:px-14 bg-linear-to-b from-orange-200 to-gray-200 rounded-lg">
      {/* Left Section */}
      <div className="p-3 text-center md:text-left">
        <h1 className="font-medium text-3xl md:text-6xl leading-tight">
          Exclusive <br /> Offers For You
        </h1>
        <h1 className="font-normal mt-4 text-sm md:text-base">
          ONLY ON BEST SELLERS PRODUCTS
        </h1>

        <button className="py-2.5 px-8 md:px-12 bg-orange-600 rounded-full mt-6 md:mt-8 text-white text-sm md:text-base">
          Check now
        </button>
      </div>

      {/* Right Section */}
      <div className="p-3 mt-8 md:mt-0">
        <img src={logo3D} alt="logo" className="w-48 md:w-80 mx-auto md:mx-0" />
      </div>
    </div>
  );
}
