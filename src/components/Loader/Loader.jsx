"use client";
import React from "react";
import { ScaleLoader } from "react-spinners";

const Loader = () => {
  return (
    <div className="flex justify-center items-center my-10">
      <ScaleLoader
        color={"#FFFFFF"}
        className="bg-transparent"
        loading={true}
        size={40}
        aria-label="Loading"
        data-testid="loader"
      />
    </div>
  );
};

export default Loader;
