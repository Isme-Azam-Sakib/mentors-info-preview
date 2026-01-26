"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { FaCalendarAlt, FaSearch,  FaUser } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import blogData from '../blogLists.json';

// Helper function to format date
const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-GB', options);
};

export default function BlogDetail() {
    const params = useParams();
    const router = useRouter();
    const { slug } = params;

    // Find the blog post
    const post = blogData.latest_posts.find((p) => p.slug === slug) ||
        blogData.featured_posts.find((p) => p.slug === slug);

    const [searchQuery, setSearchQuery] = useState('');

    if (!post) {
        return (
            <div className="ic_container py-20 text-center">
                <h1 className="text-3xl font-bold mb-4">Blog Post Not Found</h1>
                <p className="text-gray-600 mb-8">The article you are looking for does not exist.</p>
                <Link href="/blogs" className="normal_button text-white inline-block">
                    Back to Blogs
                </Link>
            </div>
        );
    }

    // Use details from JSON if available, otherwise fallback to existing structure or mock
    const { details } = post;
    const authorName = details?.author?.name || "Mentors' Team";
    // const authorAvatar = details?.author?.avatar; 
    const contentHtml = details?.content || `
       <p class="mb-6 leading-relaxed fs_18 text-justify">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </p>

        <h3 class="text-2xl font-bold text-black mb-4 mt-8">Why Collaboration Matters</h3>
        <p class="mb-6 leading-relaxed fs_18 text-justify">
           Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </p>

        <div class="my-8 p-8 bg-[var(--grey3)] rounded-xl border-l-4 border-[var(--red)]">
            <p class="text-xl font-medium italic text-gray-700">
                "The best educational solutions often come from collaboration between students, mentors, and institutions. Small changes in study habits can lead to remarkable results."
            </p>
        </div>

        <h3 class="text-2xl font-bold text-black mb-4 mt-8">Implementing Modern Strategies</h3>
        <p class="mb-6 leading-relaxed fs_18 text-justify">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
        </p>

        <ul class="list-disc list-inside mb-6 space-y-3 fs_18 text-gray-800">
            <li><strong>Interactive Learning:</strong> Engagement through peer-to-peer discussion groups.</li>
            <li><strong>Resource Accessibility:</strong> Ensuring all materials are available across digital platforms.</li>
            <li><strong>Adaptive Assessment:</strong> Utilizing data to tailor teaching methods to individual needs.</li>
        </ul>

        <h3 class="text-2xl font-bold text-black mb-4 mt-8">Future Perspectives</h3>
        <p class="mb-6 leading-relaxed fs_18 text-justify">
            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
        </p>

        <div class="my-8 p-8 bg-[var(--grey3)] rounded-xl border-l-4 border-[var(--red)]">
            <p class="text-xl font-medium italic text-gray-700">
                "Innovation in the classroom isn't just about technology; it's about fostering a mindset of continuous curiosity and resilience."
            </p>
        </div>

        <p class="mb-6 leading-relaxed fs_18 text-justify">
            Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.
        </p>
    `;


    // Filter other posts for "Related" or "Latest" section
    const relatedPosts = blogData.latest_posts
        .filter((p) => p.id !== post.id)
        .slice(0, 3);

    // Featured posts for sidebar
    const featuredPosts = blogData.featured_posts.slice(0, 3);

    return (
        <div className="bg-bgMain min-h-screen font-[Manrope]">
            <div className="ic_container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-8 lg:py-16 px-2 xl:px-0">
                    <div className="lg:col-span-8 ">
                        {/* Title */}
                        <h1 className="text-xl md:text-2xl lg:text-[42px] font-bold text-black mb-6  lg:leading-[1.0]">
                            {post.title}
                        </h1>

                        {/* Topics */}
                        <div className="flex flex-wrap items-center gap-2 mb-8 text-sm">
                            <span className="font-bold text-black">Topics:</span>
                            {post.tags?.map((tag, idx) => (
                                <React.Fragment key={idx}>
                                    <span className="text-gray-500 hover:text-accent cursor-pointer bg-gray-100 px-2 py-1 rounded">
                                        {tag}
                                    </span>
                                </React.Fragment>
                            ))}
                        </div>

                        {/* Featured Image */}
                        <div className="rounded-[30px] overflow-hidden mb-8 shadow-sm">
                            <img
                                src={post.thumbnail}
                                alt={post.title}
                                className="w-full h-auto object-cover"
                            />
                        </div>

                        {/* Meta Row: Date | Author | Share */}
                        <div className="flex flex-wrap items-center justify-between border-b border-gray-200 pb-8 mb-8 gap-4">
                            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                    <FaCalendarAlt className="w-4 h-4" />
                                    <span>{formatDate(post.published_at)}</span>
                                </div>
                                <span className="h-4 w-[1px] bg-red-500 hidden sm:block"></span>
                                <div className="flex items-center gap-2">
                                    <FaUser className="w-4 h-4" />
                                    <span>{authorName}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-black">Share this article:</span>
                                <div className="flex items-center gap-3">
                                    <button className="text-black hover:text-[#0A66C2] transition-colors"><i className="fi fi-brands-linkedin"></i></button>
                                    <button className="text-black hover:text-[#1877F2] transition-colors"><i className="fi fi-brands-facebook"></i></button>
                                    <button className="text-black hover:text-[#25D366] transition-colors"><i className="fi fi-brands-whatsapp"></i></button>
                                    <button className="text-black hover:text-black transition-colors"><i className="fi fi-brands-twitter-alt"></i></button>
                                    <button className="text-black hover:text-[#C13584] transition-colors"><i className="fi fi-brands-instagram"></i></button>
                                    <button className="text-black hover:text-gray-600 transition-colors"><i className="fi fi-br-share-square"></i></button>
                                </div>
                            </div>
                        </div>

                        {/* Content Body */}
                        <div
                            className="prose prose-lg max-w-none text-[#525252] font-[Manrope] prose-headings:font-bold prose-headings:text-black prose-a:text-accent"
                            dangerouslySetInnerHTML={{ __html: contentHtml }}
                        />


                        {/* Article Footer: Share | Author | Similar Topics */}
                        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between gap-10">
                            {/* Left Side: Share & Author */}
                            <div className="flex flex-col gap-8">
                                <div>
                                    <h4 className="text-gray-500 text-lg mb-4">Share this article</h4>
                                    <div className="flex items-center gap-5">
                                        <button className="text-black hover:scale-110 transition-all duration-300 hover:text-[#0A66C2]"><i className="fi fi-brands-linkedin text-3xl"></i></button>
                                        <button className="text-black hover:scale-110 transition-all duration-300 hover:text-[#1877F2]"><i className="fi fi-brands-facebook text-3xl"></i></button>
                                        <button className="text-black hover:scale-110 transition-all duration-300 hover:text-[#25D366]"><i className="fi fi-brands-whatsapp text-3xl"></i></button>
                                        <button className="text-black hover:scale-110 transition-all duration-300 hover:text-black "><i className="fi fi-brands-twitter-alt text-3xl"></i></button>
                                        <button className="text-black hover:scale-110 transition-all duration-300 hover:text-[#C13584] "><i className="fi fi-brands-instagram text-3xl"></i></button>
                                        <button className="text-black hover:scale-110 transition-all duration-300 hover:text-gray-600 "><i className="fi fi-br-share-square text-3xl"></i></button>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-gray-500 text-lg mb-4">Article Author:</h4>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                                            {/* Logo placeholder as seen in screenshot (red target/circle) */}
                                            <div className="w-full h-full border-2 border-accent rounded-full flex items-center justify-center bg-white p-1">
                                                <div className="w-2 h-2 bg-accent rounded-full"></div>
                                            </div>
                                        </div>
                                        <span className="text-black font-medium text-lg">Mentors' Study Abroad</span>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side: Similar Topics */}
                            <div className="max-w-xs">
                                <h4 className="text-black font-bold text-lg mb-4">View articles on Similar Topics:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {blogData.available_tags.slice(0, 8).map((tag, i) => (
                                        <Link
                                            href="#"
                                            key={i}
                                            className="px-4 py-1.5 border border-gray-200 rounded-full text-gray-600 text-sm hover:bg-[var(--black)] hover:text-white transition-all bg-white"
                                        >
                                            {tag}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>


                    </div>

                    {/* Sidebar Column */}
                    <div className="lg:col-span-4 pl-0 lg:pl-10 lg:sticky lg:top-36 self-start">
                        {/* Search Widget */}
                        <div className="bg-white rounded-[50px] shadow-sm border border-gray-100 mb-12 overflow-hidden">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search an article"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-6 pr-12 py-4 bg-white text-gray-700 outline-none text-sm placeholder-gray-400"
                                />
                                <FaSearch className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            </div>
                        </div>

                        {/* Browse by Topics */}
                        <div className="mb-12">
                            <h3 className="text-xl font-bold text-black mb-6">Browse by topics:</h3>
                            <div className="flex flex-wrap gap-2">
                                {blogData.available_tags.map((tag, i) => (
                                    <Link href={`#`} key={i} className="px-3 py-1.5 bg-[#F4F4F4] text-[#525252] text-sm rounded hover:bg-black hover:text-white transition-all">
                                        {tag}
                                    </Link>
                                ))}
                            </div>
                            <button className="text-accent text-sm font-bold mt-4 hover:underline">
                                Show more...
                            </button>
                        </div>

                        {/* Featured Blogs */}
                        <div>
                            <h3 className="text-xl font-bold text-black mb-6">Featured Blogs</h3>
                            <div className="space-y-6">
                                {featuredPosts.map((feat) => (
                                    <Link href={`/blogs/${feat.slug}`} key={feat.id} className="flex gap-4 group">
                                        <div className="w-32 h-32 flex-shrink-0 rounded-3xl overflow-hidden relative">
                                            <img
                                                src={feat.thumbnail}
                                                alt={feat.title}
                                                className="w-full h-full object-cover transition-transform group-hover:scale-110"
                                            />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-center">
                                            <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                                                <FaCalendarAlt className="w-3 h-3" />
                                                {formatDate(feat.published_at)}
                                            </div>
                                            <h4 className="text-md font-bold text-black leading-snug line-clamp-3 group-hover:text-accent transition-colors">
                                                {feat.title}
                                            </h4>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>



                </div>

                {/* Related Articles Section */}
                <div className="my-24 sm:mx-2 xl:mx-0">
                    <h3 className="text-2xl font-bold text-black mb-8">Related Articles</h3>
                    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {relatedPosts.map((relatedPost) => (
                            <Link href={`/blogs/${relatedPost.slug}`} key={relatedPost.id} className="group block h-full">
                                <div className="bg-white rounded-[30px] lg:rounded-[40px] overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full flex flex-col border border-gray-100">
                                    <div className="h-48 overflow-hidden relative">
                                        <img
                                            src={relatedPost.thumbnail}
                                            alt={relatedPost.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute top-4 right-4 bg-headingcolor backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-white">
                                            {formatDate(relatedPost.published_at).split(' ').slice(0, 2).join(' ')}
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-1">
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {relatedPost.tags.slice(0, 2).map((tag, i) => (
                                                <span key={i} className="text-xs font-medium px-2 py-1 bg-gray-50 text-gray-600 rounded">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                        <h4 className="text-lg font-bold text-black mb-3 line-clamp-2 group-hover:text-accent transition-colors">
                                            {relatedPost.title}
                                        </h4>
                                        <div className="mt-auto pt-2 flex items-center text-accent text-sm font-semibold">
                                            Read More <i className="fi fi-rs-arrow-up-right ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
