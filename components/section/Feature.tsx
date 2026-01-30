import React from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Feature = () => {
  return (
    <section className="pt-10">
      <div className="bg-green-50 py-3 px-4 sm:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Left Side - Content */}
            <div className="flex items-center gap-3">
              <span className="bg-teal-400 text-black font-bold text-xs px-2 py-1 rounded">
                NEW
              </span>
              <h3 className="text-gray-900 font-bold text-base">
                Share your resume in seconds
              </h3>
              <span className="text-gray-600 text-sm hidden sm:inline">
                — Upload your resume and video to create a unique link recruiters will love.
              </span>
            </div>

            {/* Right Side - Link */}
            <div>
              <Link
                href="#upload"
                className="text-teal-600 hover:text-teal-700 font-semibold text-sm flex items-center gap-1 transition-colors"
              >
                Upload Resume
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feature;
