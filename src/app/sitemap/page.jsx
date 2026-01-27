"use client";
import React from 'react';
import Link from 'next/link';
import TitleHeader from '@/components/TitleHeader';
import blogData from '../blogs/blogLists.json';

const SitemapPage = () => {
    // Defined Routes
    const mainRoutes = [
        { name: 'Home', url: '/' },
        { name: 'About Us', url: '/about_us' },
        { name: 'Contact Us', url: '/contact' },
        { name: 'Branch Details', url: '/branch_details' },
        { name: 'Batch Schedule', url: '/batch_schedule' },
        { name: 'Course Fee', url: '/course-fee' },
        { name: 'Apply Online', url: '/apply_online' },
        { name: 'Admission Online', url: '/admission_online' },
        { name: 'Request Call', url: '/request_call' },
        { name: 'Partners', url: '/partner' },
    ];

    const courseRoutes = [
        { name: 'IELTS', url: '/courses/ielts' },
        { name: 'Spoken English', url: '/courses/spoken-english' },
        { name: 'Advanced Writing', url: '/courses/advanced-writing-course' },
        { name: 'Grammar & Writing', url: '/courses/grammar_writing' },
        { name: 'After SSC English', url: '/courses/after_ssc_english' },
        { name: 'GED', url: '/courses/ged' },
        { name: 'IBA-BBA', url: '/courses/iba_bba' },
        { name: 'IBA-MBA', url: '/courses/iba_mba' },
        { name: 'Kid\'s English', url: '/courses/kids_english' },
        { name: 'PTE', url: '/courses/pte' },
        { name: 'SAT', url: '/courses/sat' },
    ];

    const legalRoutes = [
        { name: 'Privacy Policy', url: '/privacy-policy' },
        { name: 'Rules and Regulations', url: '/rules-and-regulations' },
        { name: 'Mission Statement', url: '/mission_statement' },
    ];

    // const blogRoutes = blogData.latest_posts.map(post => ({
    //     name: post.title,
    //     url: `/blogs/${post.slug}`
    // }));

    const otherRoutes = [
        { name: 'Events', url: '/events' },
        { name: 'Corporate Training', url: '/corporate_training' },
        // { name: 'Study Abroad', url: '/studyabroad' },
        { name: 'Test Center', url: '/test-center' },
        { name: 'Kids Fest', url: '/kidsfest' },
    ];


    const renderSection = (title, items) => (
        <div className="mb-10">
            <h2 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-black">{title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item, index) => (
                    <Link
                        key={index}
                        href={item.url}
                        className="flex items-center group p-3 rounded-lg hover:bg-gray-50 transition-all border border-transparent hover:border-gray-200"
                    >
                        <i className="fi fi-rr-arrow-small-right text-accent mr-3 mt-1 group-hover:translate-x-1 transition-transform"></i>
                        <span className="text-gray-700 font-medium group-hover:text-accent transition-colors line-clamp-1">{item.name}</span>
                    </Link>
                ))}
            </div>
        </div>
    );

    return (
        <div className="bg-bgMain min-h-screen font-[Manrope]">
            <TitleHeader title="Sitemap" />

            <div className="ic_container px-4 md:px-6 lg:px-8 pb-20">
                <div className="bg-white rounded-[30px] p-8 md:p-12 shadow-sm">
                    {renderSection("Main Pages", mainRoutes)}
                    {renderSection("Our Courses", courseRoutes)}
                    {renderSection("Events & Others", otherRoutes)}
                    {renderSection("Legal & Information", legalRoutes)}
                    {/* {renderSection("Latest Blogs", blogRoutes)} */}
                </div>
            </div>
        </div>
    );
};

export default SitemapPage;
