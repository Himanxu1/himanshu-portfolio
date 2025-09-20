"use client";

import { Heart, Mail, MessageCircle } from "lucide-react";
import { RippleButton } from "@/components/ui/ripple-button";
import { ShimmerButton } from "@/components/ui/shimmer-button";

const Connect = () => {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Let's Build Something
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Amazing Together
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            I'm always excited to discuss new opportunities, interesting
            projects, or just chat about the latest in technology. Reach out and
            let's connect!
          </p>
        </div>

        {/* CTA Section */}
        <div className="relative bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-xl">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <MessageCircle className="w-8 h-8 text-blue-600" />
              <h3 className="text-3xl font-bold text-slate-900">
                Ready to collaborate?
              </h3>
            </div>

            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Whether you have a groundbreaking idea, need technical expertise,
              or just want to explore possibilities, I'm here to help bring your
              vision to life.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ShimmerButton
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 text-lg font-semibold"
                onClick={() =>
                  window.open("mailto:singhhimanshu27803@gmail.com", "_blank")
                }
              >
                <Mail className="w-5 h-5 mr-2" />
                Start a Conversation
              </ShimmerButton>

              <RippleButton
                className="border-2 border-slate-300 text-slate-700 hover:border-slate-400 px-8 py-4 text-lg font-semibold"
                rippleColor="rgba(0, 0, 0, 0.1)"
                onClick={() =>
                  window.open("https://cal.com/himanxu/haveaproject", "_blank")
                }
              >
                Schedule a Call
              </RippleButton>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-slate-200">
          <p className="text-slate-500 flex items-center justify-center gap-2">
            Made with{" "}
            <Heart className="w-4 h-4 text-red-500" fill="currentColor" /> by
            Himanshu Singh
            <span className="mx-2">•</span>© 2025 All rights reserved
          </p>
        </div>
      </div>
    </div>
  );
};

export default Connect;
