import React from 'react';
import VideoCarousel from '../components/VideoCarousel';
import { carouselVideos } from '../constants/videos';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <VideoCarousel videos={carouselVideos} />
    </main>
  );
}
