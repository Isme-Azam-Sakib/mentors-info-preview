"use client"
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "./partner.module.css";
import Image from "next/image";
import { RiArrowRightLine, RiArrowLeftLine } from 'react-icons/ri';

function NextArrow(props) {
  const { className, onClick } = props;
  return <RiArrowRightLine className={className} onClick={onClick} style={{ color: 'white',background:'grey', zIndex:2}} />;
}

function PrevArrow(props) {
  const { className, onClick } = props;
  return <RiArrowLeftLine className={className} onClick={onClick} style={{ color: 'white',background:'grey'  }} />;
}

const Partner = ({ partner }) => {
  //slider settings
  var settings = {
    dots: true,
    infinite: true,
    speed: 1500,
    autoplay: true,
    loop: true,
    slidesToShow: partner?.length > 4 ? 4 : partner?.length,
    slidesToScroll: 1,
    centerMode: true,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    adaptiveHeight: false,
    centerPadding: "0px",
    responsive: [
      {
        breakpoint: 1199,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <div className="ic-partner-slider-wrap">
      <Slider {...settings}>
        {partner?.map((item, index) => (
          <div key={index}>
            <div className={styles.ic_partner_item}>
              <Image
                src={item?.image_url}
                width={239}
                height={120}
                alt="partner"
              />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Partner;
