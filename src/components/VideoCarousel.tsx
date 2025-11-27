"use client";

import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';

interface VideoCarouselProps {
  videos: {
    id: number;
    url: string;
    title: string;
    width: number;
    height: number;
  }[];
}

const VideoCarousel = ({ videos }: VideoCarouselProps) => {
  const videoRefs = useRef<HTMLVideoElement[]>([]);

  const handleSlideChange = (swiper: SwiperType) => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      
      const isActive = index === swiper.realIndex;
      
      if (isActive) {
        video.play().catch(console.error);
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Video Carousel Test</h1>
      
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={videos.length > 1}
        navigation
        speed={500}
        modules={[Navigation]}
        onSlideChange={handleSlideChange}
        className="rounded-lg overflow-hidden"
      >
        {videos.map((video, index) => (
          <SwiperSlide key={video.id}>
            <div className="bg-black rounded-lg">
              <video
                ref={(el) => {
                  if (el) videoRefs.current[index] = el;
                }}
                src={video.url}
                muted
                loop
                playsInline
                controls
                preload="metadata"
                width={video.width}
                height={video.height}
                className="w-full h-auto max-h-[500px] rounded-lg"
                onError={(e) => console.error(`Video ${video.id} error:`, e)}
              />
              <div className="p-4 text-white text-center">
                <h3 className="text-xl font-semibold">{video.title}</h3>
                <p className="text-gray-300">URL: {video.url}</p>
                <p className="text-gray-300">Dimensions: {video.width} x {video.height}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      
      <div className="mt-8 p-4 bg-gray-100 rounded-lg">
        <h3 className="font-bold mb-2">Debug Info:</h3>
        <p>Total Videos: {videos.length}</p>
        <p>Video URLs:</p>
        <ul className="list-disc list-inside">
          {videos.map(video => (
            <li key={video.id}>
              {video.url} ({video.width}x{video.height})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default VideoCarousel;