"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { FaSearch, FaRegCalendarAlt } from 'react-icons/fa';

import blogData from './blogLists.json';
import TitleHeader from '@/components/TitleHeader';
// Helper function to format date
const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-GB', options);
};

export default function BlogsPage() {
    const [searchQuery, setSearchQuery] = useState('');

    // Combine all posts but distinct for sections
    const latestPosts = blogData.latest_posts;
    const featuredPosts = blogData.featured_posts.slice(0, 3); // Take top 3 for sidebar

    return (
        <div className="bg-bgmain min-h-screen font-[Manrope]">
            <div className="ic_container">

                {/* hero */}
                <div className="w-full flex justify-center px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0 pt-10 pb-5">
                    <div className="w-full max-w-7xl">
                        <div
                            className="relative w-full bg-cover bg-center bg-no-repeat py-16 md:py-32 rounded-[50px] overflow-hidden"
                            style={{ backgroundImage: `url('https://picsum.photos/seed/123/1920/1080')` }}
                        >
                            <div className="absolute inset-0 bg-bodyText opacity-75 backdrop-blur-3xl z-10" />

                            <div className="relative z-20 text-center px-4 md:px-6">
                                <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white capitalize">
                                    Discover Our Latest Blogs
                                </h1>
                                <div className="mt-6">
                                    <div className="relative w-full max-w-3xl mx-auto">
                                        <input
                                            type="text"
                                            placeholder="Search something : (E.g. How to prepare for studying in Australia )"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full pl-14 pr-16 py-4 bg-white opacity-85 rounded-full shadow-lg outline-none text-gray-700 placeholder-gray-400 font-[Manrope]"
                                            style={{
                                                animationName: 'pulseAccentShadow',
                                                animationDuration: '4s',
                                                animationTimingFunction: 'ease-in-out',
                                                animationIterationCount: 'infinite',
                                                boxShadow: '0 2px 12px #FF177C'
                                            }}
                                        />
                                        <i className="fi fi-br-search text-black text-xl absolute top-1/2 -translate-y-1/2 left-5"></i>
                                        <button className="absolute top-1/2 -translate-y-1/2 right-2 w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white hover:opacity-90 transition-opacity">
                                            <i className="fi fi-ss-paper-plane text-lg mt-1 mr-1"></i>
                                        </button>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* Main Content Column */}
                    <div className="lg:col-span-8 mt-6 px-2 md:px-0 pb-10">
                        <h2 className="text-2xl md:text-4xl font-bold text-black mb-6">Latest Posts</h2>
                        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 ">
                            {latestPosts.map((post) => (
                                <div key={post.id} className="group flex flex-col h-full">
                                    {/* Image Container with Hover Overlay */}
                                    <Link href={`/blogs/${post.slug}`} className="block relative overflow-hidden rounded-[30px]  lg:rounded-[35px] mb-4 aspect-[4/3]">
                                        <img
                                            src={post.thumbnail}
                                            alt={post.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        {/* Overlay appearing on hover */}
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                                            <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full px-2 py-2 flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                                <span className="font-medium text-sm">Learn More</span>
                                                <div className="bg-white hover:bg-transparent hover:border-white hover:text-white transition-all duration-200 text-black rounded-full w-6 h-6 p-4 flex items-center justify-center">
                                                    <i className="fi fi-ts-arrow-up-right "></i>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>

                                    {/* Content */}
                                    <div className="flex flex-col flex-1">
                                        <Link href={`/blogs/${post.slug}`} className="block">
                                            <h2 className="text-lg font-bold text-black mb-3 leading-tight group-hover:text-accent transition-colors">
                                                {post.title}
                                            </h2>
                                        </Link>

                                        {/* Tags */}
                                        <div className="flex flex-wrap gap-2 mt-auto">
                                            {post.tags?.map((tag, i) => (
                                                <span key={i} className="px-3 py-1 bg-bgsecondary text-bodyText2 text-xs font-medium rounded-md hover:bg-accent hover:text-white transition-colors cursor-pointer">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar Column */}
                    <div className="lg:col-span-4 pl-0 lg:pl-10 py-8 lg:sticky lg:top-28 self-start">

                        {/* Search */}
                        <div className="mb-6">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search an article"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 bg-white rounded-full border border-gray-100 shadow-sm focus:border-[var(--red)] focus:ring-1 focus:ring-[var(--red)] outline-none text-gray-700 transition-all font-[Manrope]"
                                />
                                <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-black" />
                            </div>
                        </div>

                        {/* Browse by Tags */}
                        <div className="mb-12">
                            <h3 className="text-xl font-bold text-black mb-6">Browse by tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {blogData.available_tags.map((tag, idx) => (
                                    <Link
                                        href={`#`}
                                        key={idx}
                                        className="px-3 py-1.5 bg-[#F2F2F2] text-[#525252] text-sm rounded-md hover:bg-[var(--black)] hover:text-white transition-all duration-300"
                                    >
                                        {tag}
                                    </Link>
                                ))}
                            </div>
                            <button className="text-[var(--red)] text-sm font-bold mt-4 hover:underline">
                                Show more...
                            </button>
                        </div>

                        {/* Featured Blogs */}
                        <div>
                            <h3 className="text-xl font-bold text-black mb-6">Featured Blogs</h3>
                            <div className="space-y-8">
                                {featuredPosts.map((post) => (
                                    <Link href={`/blogs/${post.slug}`} key={post.id} className="flex gap-4 group">
                                        <div className="aspect-[1/1] flex-shrink-0 rounded-3xl overflow-hidden shadow-sm">
                                            <img
                                                src={post.thumbnail}
                                                alt={post.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 "
                                            />
                                        </div>
                                        <div className="flex flex-col justify-start py-1">
                                            <div className="flex items-center gap-2 text-xs text-bodyText2 pb-2">
                                                <i className="fi fi-ss-calendar-clock"></i>
                                                <span>{formatDate(post.published_at)}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-bodyText2 pb-2">
                                                <i className="fi fi-sr-user-pen"></i>
                                                <span>{post.author?.name}</span>
                                            </div>
                                            <h4 className="text-lg font-bold text-black leading-snug line-clamp-3 group-hover:text-accent transition-colors">
                                                {post.title}
                                            </h4>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}
