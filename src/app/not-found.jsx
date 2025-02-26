import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaHome } from "react-icons/fa";

const NotFound = () => {
  return (
    <>
      <div className="h-screen w-screen bg-gray-50 flex items-center">
        <div className="container flex flex-col md:flex-row items-center justify-between px-5 text-gray-700">
          <div className="w-full lg:w-1/2 mx-8">
            <p className="text-2xl md:text-3xl font-light leading-normal mb-8">
              Sorry we couldn&apos;t find the page you&apos;re looking for
            </p>
            <Link
              href="/"
              className="w-full lg:w-1/2 px-5 flex justify-center items-center py-3 text-sm font-medium leading-5 shadow-2xl text-white transition-all duration-400 border border-transparent rounded-lg focus:outline-none bg-rose-600 hover:bg-green-600"
            >
              <FaHome className="text-2xl mx-2" /> Back to homepage
            </Link>
          </div>
          <div className="w-full lg:flex lg:justify-end lg:w-1/2 mx-5 my-12">
            <Image
              width={800}
              height={400}
              src="/images/404_Not_Found.svg"
              alt="Page not found"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
