import React from "react";
import dynamic from "next/dynamic";
import Button from "components/general/button/Button";
import { bannerVideos } from "utils/videoData";
import { aiTools } from "utils/siteConfig";

// Dynamic import for VideoCarousel to optimize performance
const VideoCarousel = dynamic(
  () => import("components/general/VideoCarousel"),
  {
    loading: () => <div className="h-[200px] bg-gray-900 animate-pulse" />,
    ssr: false,
  }
);

const Banner = () => {
  const scrollToSection = (id) => {
    if (typeof window === "undefined") return;
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative w-full bg-[#0B0C10] overflow-hidden">
      {/* Video Background Section */}
      <div className="relative w-full">
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-30"
          style={{
            backgroundImage: "linear-gradient(to bottom, transparent, #0B0C10)",
          }}
        />
      </div>

      {/* Main Banner Content */}
      <div className="relative flex flex-col justify-center items-center pt-[80px] md:pt-[131px] pb-[40px] md:pb-[61px] wallpaper w-full min-h-[500px] px-5 md:px-[5%] lg:px-[8%] z-20">
        {/* Light Blue Patch with Backdrop Blur */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full z-[1]"
          style={{
            background: "#0055FF",
            backdropFilter: "blur(600px)",
            filter: "blur(100px)",
            opacity: 0.3,
          }}
        />

        {/* Content Container */}
        <div className="flex flex-col justify-center items-center text-center w-full max-w-4xl h-fit z-[5] relative">
          <h1 className="text-[#ffffff] bani-heading font-bold mb-3 md:mb-5 text-[28px] 3xs:text-[30px] md:text-[48px] lg:text-[56px]">
            AI-driven development that gets <br className="hidden md:block" />
            your <span className="text-[#3388FF]">software</span> live faster
          </h1>

          <p className="text-[#A4A5A8] font-thin bani-title mb-10 md:mb-12 text-[16px] 3xs:text-[18px] md:text-[20px] md:max-w-[600px]">
            We put AI at the center of how we build, so we move fast. We
            design and develop web, desktop, and mobile applications, and
            handle cloud, DevOps, and network security too.
          </p>

          {/* CTA Button */}
          <div className="flex w-full justify-center mb-8">
            <Button
              text="Contact us"
              onClick={() => {
                window?.dataLayer?.push({
                  event: "event",
                  eventProps: {
                    category: "Talk To Our Team",
                    action: "Talk To Our Team",
                    label: "Talk To Our Team - home banner",
                    value: 1,
                  },
                });
                scrollToSection("contact");
              }}
              height="h-[54px]"
              textClass="text-lg"
            />
          </div>

          {/* AI tools we build with */}
          <div className="w-full pt-[20px] md:pt-[40px] flex flex-col gap-[20px] items-center">
            <p className="text-[#A4A5A8] text-[12px] tracking-wider uppercase">
              We build with
            </p>
            <div className="flex flex-wrap gap-3 justify-center items-center">
              {aiTools.map((tool) => (
                <span
                  key={tool}
                  className="bg-white/5 backdrop-blur-sm border border-white/15 rounded-full px-5 py-2 text-white text-[14px] font-medium"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative Gradient Blob */}
        <div className="blue-black-fade-gradient absolute min-h-[20%] sm:min-h-[150%] bottom-0 w-[75%] sm:w-[60%] rounded-full" />
      </div>
    </div>
  );
};

export default Banner;
