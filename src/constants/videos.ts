export type VideoItem = {
  id: number;
  url: string;
  title: string;
  width: number;
  height: number;
};

export const carouselVideos: VideoItem[] = [
  {
    id: 1,
    url: "/videos/english.mp4",
    title: "Video 1",
    width: 640,
    height: 360
  },
  {
    id: 2, 
    url: "/videos/community.mp4",
    title: "Video 2",
    width: 640,
    height: 360
  },
  {
    id: 3,
    url: "/videos/physical_security.mp4", 
    title: "Video 3",
    width: 640,
    height: 360,
  },
  {
    id: 4,
    url: "/videos/warehouse.mp4", 
    title: "Video 4",
    width: 640,
    height: 360,
  }
];