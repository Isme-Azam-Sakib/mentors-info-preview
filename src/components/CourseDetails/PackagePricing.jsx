"use client";

import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const calculateDiscountedPrice = (originalPrice, discountPercent) => {
    if (!originalPrice || !discountPercent) return null;
    const price = typeof originalPrice === 'string'
        ? parseFloat(originalPrice.replace(/[^\d.]/g, ''))
        : parseFloat(originalPrice);
    const discount = typeof discountPercent === 'string'
        ? parseFloat(discountPercent.replace(/[^\d.]/g, ''))
        : parseFloat(discountPercent);
    if (isNaN(price) || isNaN(discount)) return null;
    return Math.round(price * (1 - discount / 100));
};

const formatPrice = (price) => {
    if (!price) return null;
    const numPrice = typeof price === 'string'
        ? parseFloat(price.replace(/[^\d.]/g, ''))
        : parseFloat(price);
    if (isNaN(numPrice)) return price;
    return numPrice.toLocaleString('en-US');
};

export default function PackagePricing({ courseSlug }) {
    const [pricingData, setPricingData] = useState([]);
    const [loading, setLoading] = useState(true);
    const sliderRef = useRef(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [slidesToShow, setSlidesToShow] = useState(3);

    useEffect(() => {
        const fetchPricing = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/get-related-package/${courseSlug}`,
                    { cache: "no-store" }
                );
                const data = await response.json();

                if (data?.success && data?.data) {
                    setPricingData(data.data);
                } else {
                    setPricingData([]);
                }
            } catch (error) {
                console.error("Error fetching pricing data:", error);
                setPricingData([]);
            } finally {
                setLoading(false);
            }
        };

        if (courseSlug) {
            fetchPricing();
        }
    }, [courseSlug]);

    useEffect(() => {
        const updateSlidesToShow = () => {
            const width = window.innerWidth;
            if (width >= 1280) {
                setSlidesToShow(3);
            } else if (width >= 1024) {
                setSlidesToShow(3);
            } else if (width >= 768) {
                setSlidesToShow(2);
            } else {
                setSlidesToShow(1);
            }
        };

        updateSlidesToShow();
        window.addEventListener('resize', updateSlidesToShow);
        return () => window.removeEventListener('resize', updateSlidesToShow);
    }, []);

    useEffect(() => {
        const styleId = 'package-pricing-slider-styles';
        if (!document.getElementById(styleId)) {
            const style = document.createElement('style');
            style.id = styleId;
            style.textContent = `
                .package-pricing-slider-container .slick-slider {
                    overflow: visible !important;
                    position: relative;
                }
                .package-pricing-slider-container .slick-list {
                    overflow-y: visible !important;
                    overflow-x: hidden !important;
                    padding: 20px 0 !important;
                    margin: -20px 0 !important;
                    max-height: none !important;
                    height: auto !important;
                }
                .package-pricing-slider-container .slick-track {
                    display: flex !important;
                    align-items: stretch !important;
                    height: auto !important;
                    margin-left: 0 !important;
                    margin-right: 0 !important;
                }
                .package-pricing-slider-container .slick-slide {
                    height: auto !important;
                }
                .package-pricing-slider-container .slick-slide > div {
                    height: 100%;
                    padding: 0 8px;
                }
            `;
            document.head.appendChild(style);
        }
        return () => {
            const styleElement = document.getElementById(styleId);
            if (styleElement) {
                styleElement.remove();
            }
        };
    }, []);

    if (!courseSlug) {
        return null;
    }

    const handlePrev = () => {
        sliderRef.current?.slickPrev();
    };

    const handleNext = () => {
        sliderRef.current?.slickNext();
    };

    const getSliderSettings = () => {
        return {
            infinite: pricingData.length > slidesToShow,
            slidesToShow: slidesToShow,
            slidesToScroll: 1,
            arrows: false,
            autoplay: false,
            adaptiveHeight: false,
            cssEase: "linear",
            initialSlide: 0,
            rtl: false,
            swipe: true,
            swipeToSlide: true,
            touchMove: true,
            beforeChange: (current, next) => setCurrentSlide(next),
        };
    };

    const [showNavigation, setShowNavigation] = useState(false);

    useEffect(() => {
        const updateShowNavigation = () => {
            if (typeof window !== 'undefined') {
                setShowNavigation(pricingData.length > 3 && window.innerWidth >= 1024);
            }
        };
        updateShowNavigation();
        if (typeof window !== 'undefined') {
            window.addEventListener('resize', updateShowNavigation);
            return () => window.removeEventListener('resize', updateShowNavigation);
        }
    }, [pricingData.length]);

    if (loading) {
        return (
            <div className="w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0">
                    <div className="text-center">Loading packages...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0">
                <div className="my-8 relative">
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 relative z-10">
                            <div className="text-accent opacity-10 flex-shrink-0">
                                <i className="fi fi-rs-hand-holding-box text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-6xl"></i>
                            </div>
                            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-headingcolor -ml-4 sm:-ml-6 md:-ml-8 leading-tight">
                                Package Pricing
                            </h2>
                        </div>
                        {showNavigation && (
                            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 w-full lg:w-auto justify-start lg:justify-end">
                                <button
                                    onClick={handlePrev}
                                    disabled={currentSlide === 0}
                                    className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 border border-gray-300 rounded-lg flex items-center justify-center text-headingcolor hover:text-accent hover:border-accent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    aria-label="Previous"
                                >
                                    <i className="fi fi-br-angle-left text-base sm:text-lg md:text-xl lg:text-2xl"></i>
                                </button>
                                <button
                                    onClick={handleNext}
                                    disabled={!getSliderSettings().infinite && currentSlide >= packageTypes.length - slidesToShow}
                                    className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 border border-gray-300 rounded-lg flex items-center justify-center text-headingcolor hover:text-accent hover:border-accent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    aria-label="Next"
                                >
                                    <i className="fi fi-br-angle-right text-base sm:text-lg md:text-xl lg:text-2xl"></i>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {pricingData.length > 0 ? (
                    <div className="package-pricing-slider-container relative overflow-visible py-5">
                        <Slider ref={sliderRef} {...getSliderSettings()}>
                            {pricingData.map((pkg, index) => {
                                const offlinePricing = pkg.pricing?.offline;
                                const onlinePricing = pkg.pricing?.online;
                                
                                const offlineOriginalPrice = offlinePricing?.original_price;
                                const offlineDiscount = offlinePricing?.discount;
                                const hasDiscount = (d) => d != null && String(d).trim() !== "" && parseFloat(d) > 0;
                                
                                let offlinePrice = null;
                                if (offlineOriginalPrice != null) {
                                    if (hasDiscount(offlineDiscount)) {
                                        offlinePrice = calculateDiscountedPrice(offlineOriginalPrice, offlineDiscount);
                                    } else {
                                        offlinePrice = offlineOriginalPrice;
                                    }
                                } else if (pkg.offline && pkg.offline !== "_") {
                                    offlinePrice = pkg.offline;
                                }
                                
                                const onlineOriginalPrice = onlinePricing?.original_price;
                                const onlineDiscount = onlinePricing?.discount;
                                
                                let onlinePrice = null;
                                if (onlineOriginalPrice != null) {
                                    if (hasDiscount(onlineDiscount)) {
                                        onlinePrice = calculateDiscountedPrice(onlineOriginalPrice, onlineDiscount);
                                    } else {
                                        onlinePrice = onlineOriginalPrice;
                                    }
                                } else if (pkg.online && pkg.online !== "_" && pkg.online !== "") {
                                    onlinePrice = pkg.online;
                                }

                                const content = pkg.content || {};

                                return (
                                    <div key={index}>
                                        <div
                                            className="bg-white rounded-[30px] sm:rounded-[35px] md:rounded-[40px] lg:rounded-[50px] p-6 sm:p-8 md:p-10 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 h-full"
                                        >
                                            <h3 className="text-2xl sm:text-3xl font-bold text-black mb-6 sm:mb-8">
                                                {pkg.title}
                                            </h3>

                                            {((offlinePrice && offlinePrice !== "-" && offlinePrice !== "") || (onlinePrice && onlinePrice !== "-" && onlinePrice !== "_" && onlinePrice !== "")) && (
                                                <div className="flex items-start gap-4 sm:gap-6 mb-6 sm:mb-8">
                                                    {offlinePrice && offlinePrice !== "-" && offlinePrice !== "" && (
                                                        <>
                                                            <div className="flex-1">
                                                                <div className="flex items-center gap-2 mb-2">
                                                                    <i className="fi fi-br-building text-black text-base"></i>
                                                                    <span className="text-sm font-semibold text-black">On Campus</span>
                                                                </div>
                                                                <div className="flex items-baseline gap-2 flex-wrap mb-1">
                                                                    {offlineOriginalPrice && hasDiscount(offlineDiscount) && (
                                                                        <>
                                                                            <span className="text-sm text-gray-400 line-through">
                                                                                {formatPrice(offlineOriginalPrice)}
                                                                            </span>
                                                                            <span className="bg-[#FCEFEF] text-accent text-xs font-semibold px-2 py-1 rounded-md">
                                                                                {offlineDiscount}% off
                                                                            </span>
                                                                        </>
                                                                    )}
                                                                </div>
                                                                <p className="text-2xl sm:text-3xl font-bold text-black">
                                                                    ৳ {formatPrice(offlinePrice)}
                                                                </p>
                                                            </div>
                                                            {onlinePrice && onlinePrice !== "-" && onlinePrice !== "_" && onlinePrice !== "" && (
                                                                <div className="w-px bg-gray-200 h-full min-h-[60px]"></div>
                                                            )}
                                                        </>
                                                    )}

                                                    {onlinePrice && onlinePrice !== "-" && onlinePrice !== "_" && onlinePrice !== "" && (
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <i className="fi fi-sr-video-camera-alt text-black text-base"></i>
                                                                <span className="text-sm font-semibold text-black">Online</span>
                                                            </div>
                                                            <div className="flex items-baseline gap-2 flex-wrap mb-1">
                                                                {onlineOriginalPrice && hasDiscount(onlineDiscount) && (
                                                                    <>
                                                                        <span className="text-sm text-gray-400 line-through">
                                                                            {formatPrice(onlineOriginalPrice)}
                                                                        </span>
                                                                        <span className="bg-[#FCEFEF] text-accent text-xs font-semibold px-2 py-1 rounded-md">
                                                                            {onlineDiscount}% off
                                                                        </span>
                                                                    </>
                                                                )}
                                                            </div>
                                                            <p className="text-2xl sm:text-3xl font-bold text-black">
                                                                ৳ {formatPrice(onlinePrice)}
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                            )}

                                            {content.classes && (
                                                <div className="mb-6 sm:mb-8">
                                                    <div className="flex items-center justify-between mb-4">
                                                        <div className="flex items-center gap-2">
                                                            <i className="fi fi-rr-users-alt text-black text-base"></i>
                                                            <span className="text-base font-bold text-black">Classes</span>
                                                        </div>
                                                        <span className="text-base text-black">{content.classes.total} Classes</span>
                                                    </div>
                                                    <ul className="space-y-2">
                                                        {content.classes.items?.map((item, idx) => (
                                                            <li key={idx} className="flex items-start gap-2">
                                                                <i className="fi fi-rr-check text-green-500 text-sm mt-1 flex-shrink-0"></i>
                                                                <span className="text-sm text-black">
                                                                    {item.name} - <span className="font-bold">{item.count}</span>
                                                                </span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {content.tests && (
                                                <div className="mb-6 sm:mb-8">
                                                    <div className="flex items-center justify-between mb-4">
                                                        <div className="flex items-center gap-2">
                                                            <i className="fi fi-rr-clipboard-list text-black text-base"></i>
                                                            <span className="text-base font-bold text-black">Tests</span>
                                                        </div>
                                                        <span className="text-base text-black">{content.tests.total} Tests</span>
                                                    </div>
                                                    <ul className="space-y-2">
                                                        {content.tests.items?.map((item, idx) => (
                                                            <li key={idx} className="flex items-start gap-2">
                                                                <i className="fi fi-rr-check text-green-500 text-sm mt-1 flex-shrink-0"></i>
                                                                <span className="text-sm text-black">
                                                                    {item.name} - <span className="font-bold">{item.count}</span>
                                                                </span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {content.course_duration && (
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <i className="fi fi-rr-calendar text-black text-base"></i>
                                                        <span className="text-base font-bold text-black">Course Duration</span>
                                                    </div>
                                                    <span className="text-base text-black">{content.course_duration}</span>
                                                </div>
                                            )}

                                            {content.class_duration && (
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <i className="fi fi-rr-clock text-black text-base"></i>
                                                        <span className="text-base font-bold text-black">Class Duration</span>
                                                    </div>
                                                    <span className="text-base text-black">{content.class_duration}</span>
                                                </div>
                                            )}

                                            {content.class_days && (
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <i className="fi fi-rr-calendar-days text-black text-base"></i>
                                                        <span className="text-base font-bold text-black">Class Days</span>
                                                    </div>
                                                    <span className="text-base text-black">{content.class_days}</span>
                                                </div>
                                            )}

                                            {content.exclusive_benefits && content.exclusive_benefits.length > 0 && (
                                                <div className="py-6">
                                                    <div className="flex items-center gap-4 mb-4">
                                                        <div className="flex-1 h-px bg-gray-200"></div>
                                                        <span className="text-xs uppercase text-gray-400 tracking-wider">EXCLUSIVE BENEFITS</span>
                                                        <div className="flex-1 h-px bg-gray-200"></div>
                                                    </div>
                                                    <ul className="space-y-2">
                                                        {content.exclusive_benefits.map((benefit, idx) => (
                                                            <li key={idx} className="flex items-start gap-2">
                                                                <i className="fi fi-rr-check text-green-500 text-sm mt-1 flex-shrink-0"></i>
                                                                <span className="text-sm text-black">{benefit}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </Slider>
                    </div>
                ) : !loading && (
                    <div className="text-center py-8 text-gray-500">
                        No packages available
                    </div>
                )}
            </div>
        </div>
    );
}
