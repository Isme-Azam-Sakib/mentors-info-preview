"use client";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { useRouter } from "next/navigation";
import styles from "./BlogSlider.module.css";

const BlogSlider = () => {
    const [slides, setSlides] = useState([]);
    const router = useRouter();

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await fetch("/api/blog");
                const data = await response.json();
                if (data.success) {
                    setSlides(data.data);
                } else {
                    console.error("Failed to fetch blogs:", data.message);
                }
            } catch (error) {
                console.error("Error fetching blogs:", error);
            }
        };

        fetchBlogs();
    }, []);

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        autoplay: true, // Enable auto-rotation
        autoplaySpeed: 3000, // Time in milliseconds for each slide
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 700, settings: { slidesToShow: 1 } },
        ],
    };

    const handleLearnMore = (id) => {
        router.push(`/blogs/${id}`); // Only pass the id
    };
    const stripHtmlTags = (htmlString) => {
        const div = document.createElement("div");
        div.innerHTML = htmlString;
        return div.textContent || div.innerText || "";
    };

    if (!slides.length) {
        return <p>Loading blogs...</p>;
    }

    return (
        <div className="ic_container">
            <Slider {...settings} className={styles.sliderContainer}>
                {slides.map((slide) => (
                    <div key={slide.id} className={styles.slide}>
                        <div className={styles.imageWrapper}>
                            <img src={slide.imageUrl} alt={slide.title} className={styles.image} />
                            <div className={styles.date}>
                                <span>{slide.date}</span>
                            </div>
                            <div className={styles.overlay}>
                                <div className={styles.content}>
                                    <h3 className="fs_18">{slide.title}</h3>
                                    <p
                                        className="fs_16"
                                        dangerouslySetInnerHTML={{
                                            __html: stripHtmlTags(slide.description).length > 50
                                                ? `${stripHtmlTags(slide.description).slice(0, 50)}...`
                                                : stripHtmlTags(slide.description),
                                        }}
                                    ></p>
                                </div>
                                <div className={styles.info}>
                                    <span>{slide.category}</span>
                                    <button
                                        className={styles.learnMore}
                                        onClick={() => handleLearnMore(slide.id)} // Pass only the id
                                    >
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default BlogSlider;
