"use client";

import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { RippleButton } from "@/components/ui/ripple-button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { blogs } from "@/utils/blogs";

const Blogs = () => {
  return (
    <div className="bg-slate-900 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical Insights
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Exploring the latest in web development and software engineering
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, _index) => (
            <article
              key={blog.title}
              className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Header */}
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <BookOpen className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white line-clamp-2 group-hover:text-blue-400 transition-colors">
                    {blog.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <p className="text-slate-400 mb-6 line-clamp-3 text-sm leading-relaxed">
                {blog.description}
              </p>

              {/* Action */}
              <RippleButton
                className="w-full border-2 border-blue-500/30 text-blue-400 hover:bg-blue-500/10 py-3 px-4 font-medium group"
                rippleColor="rgba(59, 130, 246, 0.3)"
                onClick={() => window.open(blog.link, "_blank")}
              >
                <span className="flex items-center justify-center gap-2">
                  Read Article
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </RippleButton>
            </article>
          ))}
        </div>

        {/* View All Blogs */}
        <div className="text-center mt-12">
          <ShimmerButton
            className="bg-blue-600 text-white px-8 py-3 text-lg font-semibold"
            onClick={() =>
              window.open("https://himanxu.hashnode.dev/", "_blank")
            }
          >
            View All Articles
            <ExternalLink className="w-5 h-5 ml-2" />
          </ShimmerButton>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
