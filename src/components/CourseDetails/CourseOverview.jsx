"use client";

import { useState } from "react";
import Image from "next/image";
import SvgIcon from "../SvgIcon";

export default function CourseOverview({ overviewData }) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  if (!overviewData || !overviewData.is_active) {
    return null;
  }

  const { description, statistics, thumbnail, video_url } = overviewData.data || {};

  const activeStatistics = statistics
    ?.filter((stat) => stat.is_active)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const isVideoEmbedUrl = (url) => {
    if (!url) return false;
    const videoDomains = ['youtube.com', 'youtu.be', 'vimeo.com', 'dailymotion.com'];
    return videoDomains.some(domain => url.includes(domain));
  };

  const convertToEmbedUrl = (url) => {
    if (!url) return url;
    
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    
    if (url.includes('vimeo.com/')) {
      const videoId = url.split('vimeo.com/')[1]?.split('?')[0];
      return `https://player.vimeo.com/video/${videoId}`;
    }
    
    return url;
  };

  const handleVideoPlay = () => {
    if (isVideoEmbedUrl(video_url)) {
      setIsVideoPlaying(true);
    } else {
      window.open(video_url, '_blank', 'noopener,noreferrer');
    }
  };

  const getDefaultIcon = (index) => {
    const icons = [
      <svg key="students" className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>,
      <svg key="teachers" className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>,
      <svg key="success" className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>,
    ];
    return icons[index % icons.length];
  };

  const renderIcon = (iconUrl, alt, sizeClass = "w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6") => {
    if (!iconUrl) return null;

    const isSvg = iconUrl.toLowerCase().endsWith('.svg');
    
    if (isSvg) {
      return (
        <SvgIcon
          src={iconUrl}
          alt={alt}
          className={sizeClass}
        />
      );
    } else {
      return (
        <Image
          src={iconUrl}
          alt={alt}
          width={24}
          height={24}
          className={`${sizeClass} object-contain`}
        />
      );
    }
  };

  return (
    <div className="w-full py-8 sm:py-12 md:py-16 lg:py-10">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
          <div className="space-y-6 sm:space-y-8">
            {description && (
              <div>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
                  {description}
                </p>
              </div>
            )}

            {activeStatistics && activeStatistics.length > 0 && (
              <div className="bg-white rounded-[20px] sm:rounded-[30px] p-3 sm:p-4 md:p-6 shadow-sm border border-gray-100">
                <div className="grid grid-cols-3 divide-x divide-gray-200 gap-2 sm:gap-0">
                  {activeStatistics.map((stat, index) => (
                    <div
                      key={index}
                      className={`flex flex-col items-start text-left ${index > 0 ? 'pl-2 sm:pl-3 md:pl-4 lg:pl-6' : ''} ${index < activeStatistics.length - 1 ? 'pr-2 sm:pr-3 md:pr-4 lg:pr-6' : ''}`}
                    >
                      <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2 sm:mb-3">
                        <div className="text-headingcolor">
                          {stat.icon ? (
                            renderIcon(stat.icon, stat.title)
                          ) : (
                            <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6">
                              {getDefaultIcon(index)}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight">
                        {stat.stats_number}
                      </div>
                      <div className="text-xs sm:text-sm md:text-base text-gray-600 font-medium leading-tight mt-1">
                        {stat.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative w-full mt-6 lg:mt-0">
            {(video_url || thumbnail) && (
              <div className="relative w-full aspect-video rounded-[20px] sm:rounded-[30px] md:rounded-[50px] overflow-hidden bg-gray-900 shadow-lg">
                {video_url && isVideoPlaying ? (
                  <iframe
                    src={convertToEmbedUrl(video_url)}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Course overview video"
                  />
                ) : (
                  <>
                    {thumbnail && (
                      <div className="absolute inset-0">
                        <Image
                          src={thumbnail}
                          alt="Course video thumbnail"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    {video_url && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <button
                          onClick={handleVideoPlay}
                          className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                          aria-label="Play video"
                        >
                          <svg
                            className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-gray-900 ml-1"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
