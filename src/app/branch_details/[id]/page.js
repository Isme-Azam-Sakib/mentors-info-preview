"use client";
import React, { useState } from "react";
import BranchDetails from "../../../components/Branch_Details/BranchDetails";
const page = () => {
  const queryParams = new URLSearchParams(window?.location?.search);
  const [showBranchPage, setShowBranchPage] = useState(false);
  setTimeout(() => {
    setShowBranchPage(true);
  }, 300);
  // Example: Get query parameters
  const name = queryParams.get("name");
  const address = queryParams.get("address");
  const email = queryParams.get("email");
  const phone = queryParams.get("phone");
  const imageLink = queryParams.get("imageLink");
  const data = {
    name: name,
    address: address,
    email: email,
    phone: phone,
    imageLink: imageLink || "/images/Test_Center/2.JPG",
  };
  // const { id } = router.query;
  return (
    <div className="ic_container">
      {showBranchPage && data?.address && data?.name && (
        <BranchDetails branchData={data} />
      )}
    </div>
  );
};

export default page;
