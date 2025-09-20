/** biome-ignore-all lint/a11y/useAriaPropsSupportedByRole: <explanation> */
/** biome-ignore-all lint/a11y/noStaticElementInteractions: <explanation> */
"use client";

import { ExternalLink, Eye, Github, Play, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { RippleButton } from "@/components/ui/ripple-button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { ProjectsDataAll } from "@/utils/projects";

const Projects = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  // Function to determine media type based on file extension
  const getMediaType = (imagePath: string) => {
    if (
      imagePath.endsWith(".mp4") ||
      imagePath.endsWith(".webm") ||
      imagePath.endsWith(".mov")
    ) {
      return "video";
    } else if (
      imagePath.endsWith(".png") ||
      imagePath.endsWith(".jpg") ||
      imagePath.endsWith(".jpeg") ||
      imagePath.endsWith(".gif")
    ) {
      return "image";
    }
    return "placeholder";
  };

  const openVideoModal = (videoSrc: string) => {
    setSelectedVideo(videoSrc);
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
  };

  // Handle ESC key to close modal
  // biome-ignore lint/correctness/useExhaustiveDependencies: closeVideoModal function is stable
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && selectedVideo) {
        closeVideoModal();
      }
    };

    if (selectedVideo) {
      document.addEventListener("keydown", handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [selectedVideo]);

  return (
    <div className="bg-gradient-to-br from-white to-slate-100 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Showcasing innovative solutions and creative implementations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ProjectsDataAll.slice(0, 6).map((project, _index) => {
            const mediaType = getMediaType(project.image);

            return (
              <div
                key={project.title}
                className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Project Media Preview */}
                {/** biome-ignore lint/a11y/noStaticElementInteractions: <explanation> */}
                <div
                  className="aspect-video relative overflow-hidden bg-gray-100 cursor-pointer"
                  onClick={() =>
                    mediaType === "video" && openVideoModal(project.image)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (mediaType === "video") {
                        openVideoModal(project.image);
                      }
                    }
                  }}
                  role={mediaType === "video" ? "button" : undefined}
                  tabIndex={mediaType === "video" ? 0 : -1}
                  aria-label={
                    mediaType === "video"
                      ? `Play ${project.title} video`
                      : undefined
                  }
                >
                  {mediaType === "video" ? (
                    <video
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      autoPlay
                      muted
                      loop
                      playsInline
                    >
                      <source src={project.image} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : mediaType === "image" ? (
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    // Fallback for projects without media
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="text-4xl mb-2">🚀</div>
                        <h3 className="text-lg font-semibold">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />

                  {/* Play button for videos */}
                  {mediaType === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-16 h-16 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Play
                          className="w-6 h-6 text-white ml-1"
                          fill="white"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-6 line-clamp-3 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <ShimmerButton
                      className="flex-1 bg-slate-900 text-white py-2.5 px-4 text-sm font-medium"
                      onClick={() => window.open(project.live, "_blank")}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Demo
                    </ShimmerButton>

                    <RippleButton
                      className="flex-1 border-2 border-slate-200 text-slate-700 hover:border-slate-300 py-2 px-4 text-sm font-medium"
                      rippleColor="rgba(0, 0, 0, 0.1)"
                      onClick={() => window.open(project.code, "_blank")}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </RippleButton>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-12">
          <ShimmerButton
            className="bg-blue-600 text-white px-8 py-3 text-lg font-semibold"
            onClick={() => window.open("https://github.com/Himanxu1", "_blank")}
          >
            View All Projects
            <ExternalLink className="w-5 h-5 ml-2" />
          </ShimmerButton>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeVideoModal}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              closeVideoModal();
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Video player modal"
        >
          <div
            className="relative max-w-4xl w-full aspect-video bg-black rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            role="presentation"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeVideoModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors duration-200"
              aria-label="Close video modal"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            {/* Video Player */}
            <video
              className="w-full h-full object-contain"
              controls
              autoPlay
              playsInline
              aria-label="Project demonstration video"
            >
              <source src={selectedVideo} type="video/mp4" />
              <track kind="captions" srcLang="en" label="English" default />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
