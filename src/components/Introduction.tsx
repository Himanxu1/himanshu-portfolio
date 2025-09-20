"use client";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { Particles } from "@/components/ui/particles";
import { RippleButton } from "@/components/ui/ripple-button";
import { ShimmerButton } from "@/components/ui/shimmer-button";

const Introduction = () => {
  return (
    <div className="relative overflow-hidden min-h-screen w-full bg-black flex items-center justify-center">
      <Particles className="absolute inset-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="space-y-12">
          {/* Name and Title */}
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-white via-blue-100 to-blue-300 bg-clip-text text-transparent animate-fade-in">
              Himanshu Singh
            </h1>
            <p className="text-2xl md:text-4xl text-blue-300 font-light tracking-wide">
              Software Engineer
            </p>
          </div>

          {/* Description */}
          <div className="max-w-4xl mx-auto">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              Crafting exceptional digital experiences through innovative
              full-stack development. I specialize in building scalable
              applications that merge cutting-edge technology with intuitive
              user interfaces.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <ShimmerButton
              className="px-8 py-4 text-lg font-semibold bg-white text-white"
              onClick={() =>
                window.open(
                  "https://drive.google.com/file/d/1dr0jtAOi97WTRRAZeHujiWYp5MOBFYQv/view?usp=drivesdk",
                  "_blank"
                )
              }
            >
              <Download className="w-5 h-5 mr-2 text-white" />
              Resume
            </ShimmerButton>

            <div className="flex gap-4">
              <RippleButton
                className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black px-6 py-3 rounded-lg"
                rippleColor="rgba(59, 130, 246, 0.3)"
                onClick={() =>
                  window.open("https://github.com/Himanxu1", "_blank")
                }
              >
                <Github className="w-5 h-5" />
              </RippleButton>
              <RippleButton
                className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black px-6 py-3 rounded-lg"
                rippleColor="rgba(59, 130, 246, 0.3)"
                onClick={() =>
                  window.open(
                    "https://www.linkedin.com/in/himanshu-singh-692403202/",
                    "_blank"
                  )
                }
              >
                <Linkedin className="w-5 h-5" />
              </RippleButton>
              <RippleButton
                className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black px-6 py-3 rounded-lg"
                rippleColor="rgba(59, 130, 246, 0.3)"
                onClick={() =>
                  window.open("mailto:singhhimanshu27803@gmail.com", "_blank")
                }
              >
                <Mail className="w-5 h-5" />
              </RippleButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Introduction;
