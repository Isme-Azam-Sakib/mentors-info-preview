import React from "react";

const TitleHeader = ({ title, image }) => {
  const backgroundImage = image || "/images/breadcrumb_bannaer.png";

  return (
    <div className="w-full flex justify-center px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0 pt-10">
      <div className="w-full max-w-7xl">
        <div
          className="relative w-full bg-cover bg-center bg-no-repeat py-32 md:py-36 rounded-[50px] overflow-hidden"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-accent via-accent to-transparent z-10" />
          
          <div className="relative z-20 px-4 md:px-6">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-[90px] font-bold text-white capitalize">
                {title}
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TitleHeader;

