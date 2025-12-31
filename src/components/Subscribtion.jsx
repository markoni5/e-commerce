import React from "react";

export default function Subscription() {
  return (
    <div className="flex justify-center items-center w-[80%] max-w-6xl mx-auto mt-20 px-4 md:px-20 py-10 bg-linear-to-b from-orange-200 to-gray-200 rounded-lg">
      <div className="p-3 flex flex-col justify-center items-center text-center ">
        {/* Heading */}
        <h1 className="font-medium text-lg sm:text-2xl md:text-4xl">
          Get Exclusive Offers On Your Email
        </h1>
        <h1 className="font-normal mt-4 text-xs sm:text-sm md:text-base">
          Subscribe to our newsletter and stay updated.
        </h1>

        {/* Input + Button */}
        <div className="flex flex-col sm:flex-row mt-6 w-full max-w-md">
          <input
            type="email"
            className="py-2.5 px-4 sm:px-6 border border-orange-600 sm:border-r-0 rounded-t-full sm:rounded-l-full sm:rounded-t-none focus:outline-none w-full text-sm md:text-base"
            placeholder="Enter your email"
          />
          <button className="cursor-pointer py-2.5 px-6 bg-orange-600 text-white rounded-b-full sm:rounded-r-full sm:rounded-b-none border border-orange-600 sm:border-l-0 mt-2 sm:mt-0 text-sm md:text-base">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}
