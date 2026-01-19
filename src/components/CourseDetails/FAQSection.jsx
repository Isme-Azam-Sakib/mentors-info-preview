"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQSection({ faqData }) {
    const [openIndex, setOpenIndex] = useState(null);

    if (!faqData || !faqData.is_active || !faqData.items || faqData.items.length === 0) {
        return null;
    }

    const activeItems = faqData.items
        .filter((item) => item.is_active)
        .sort((a, b) => (a.order || 0) - (b.order || 0));

    if (activeItems.length === 0) {
        return null;
    }

    const handleToggle = (index) => {
        setOpenIndex(prev => prev === index ? null : index);
    };

    return (
        <section className="w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0">
                <div className="mb-8 sm:mb-12 md:mb-16 relative">
                    <div className="flex items-center gap-2 sm:gap-3 md:gap-4 relative z-10">
                        <div className="text-accent opacity-10 flex-shrink-0">
                            <i className="fi fi-rs-comments-question text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-6xl"></i>
                        </div>
                        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-headingcolor -ml-4 sm:-ml-6 md:-ml-8 leading-tight">
                            Frequently Asked Questions
                        </h2>
                    </div>
                </div>

                <div className="space-y-3 sm:space-y-4">
                    {activeItems.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <motion.div
                                key={index}
                                className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl lg:rounded-[25px] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                                layout
                            >
                                <button
                                    onClick={() => handleToggle(index)}
                                    className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex justify-between items-start sm:items-center hover:bg-gray-50 transition-colors duration-200"
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${index}`}
                                >
                                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-black pr-3 sm:pr-4 leading-tight">
                                        {item.question}
                                    </h3>

                                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center mt-0.5 sm:mt-0">
                                        <motion.div
                                            animate={{ rotate: isOpen ? 180 : 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="relative w-4 h-4 sm:w-5 sm:h-5"
                                        >
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-3 sm:w-4 h-0.5 bg-black rounded-full"></div>
                                            </div>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <motion.div
                                                    animate={{ scaleY: isOpen ? 0 : 1 }}
                                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    className="w-0.5 h-3 sm:h-4 bg-black rounded-full origin-center"
                                                ></motion.div>
                                            </div>
                                        </motion.div>
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            id={`faq-answer-${index}`}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-4 sm:px-6 pb-4 sm:pb-5">
                                                <motion.p
                                                    initial={{ y: -10, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    exit={{ y: -10, opacity: 0 }}
                                                    transition={{ duration: 0.2, delay: 0.1 }}
                                                    className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed"
                                                >
                                                    {item.answer}
                                                </motion.p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
