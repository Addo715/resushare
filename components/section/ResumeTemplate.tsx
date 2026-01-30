"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ResumeTemplate = () => {
  return (
    <section className="relative min-h-screen bg-[#0b1623] text-white flex flex-col items-center justify-center p-10">
      {/* Title */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-semibold mb-2">
          Get noticed quickly with your personalized video resume
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto text-sm md:text-base">
          Recruiters go through dozens of resumes daily. ResuShare helps you showcase your story front and center so you leave a lasting impression.
        </p>
      </div>

      {/* Resume Image and Analysis Cards */}
      <div className="relative">
        <Image
          src="/images/newresume.png"
          alt="resume"
          width={600}
          height={800}
          className="rounded-lg shadow-lg border border-gray-700"
        />

        {/* ===== Cards (Hidden on small screens) ===== */}
        <div className="hidden lg:block">
          {/* Top Left Card */}
          <div className="absolute -left-50 top-10 bg-[#132030] border border-gray-700 rounded-xl p-5 w-72 shadow-lg">
            <h3 className="text-teal-500 font-semibold mb-2">
              Showcase Your Top Skills
            </h3>
            <p className="text-sm text-gray-300 mb-3">
              Customize your video resume to highlight the skills and experiences that matter most for the role you’re targeting.
            </p>
            <h3 className="text-yellow-400 font-semibold mb-1">
              Quick Tip
            </h3>
            <p className="text-sm text-gray-300">
              Focus on the skills that will make you stand out and align with the job description.
            </p>
            <div className="mt-3">
              <div className="h-2 bg-gray-700 rounded-full">
                <div className="h-2 bg-teal-500 rounded-full w-[88%]"></div>
              </div>
              <p className="text-xs mt-1 text-gray-400">
                88% profile completeness
              </p>
            </div>
          </div>

          {/* Top Right Card */}
          <div className="absolute -right-50 top-10 bg-[#132030] border border-gray-700 rounded-xl p-5 w-72 shadow-lg">
            <h3 className="text-teal-500 text-lg font-bold mb-1">
              Stand Out From Others
            </h3>
            <p className="text-teal-500 text-sm font-semibold mb-4">
              Separate yourself from other applicants by sending a unique video introduction—no more ordinary resumes lost in the inbox.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Video Plays</span>
                <span>95</span>
              </div>
              <div className="flex justify-between">
                <span>Resume Views</span>
                <span>120</span>
              </div>
              <div className="flex justify-between">
                <span>Link Shares</span>
                <span>60</span>
              </div>
              <div className="flex justify-between">
                <span>Profile Completeness</span>
                <span>88%</span>
              </div>
              <div className="flex justify-between">
                <span>Recommendations</span>
                <span>5/5</span>
              </div>
            </div>
          </div>

          {/* Bottom Left Card */}
          <div className="absolute -left-50 bottom-10 bg-[#132030] border border-gray-700 rounded-xl p-5 w-72 shadow-lg">
            <h3 className="text-teal-500 font-semibold mb-2">
              Build Instant Connections
            </h3>
            <p className="text-sm text-gray-300 mb-3">
              In under a minute, demonstrate why you’re the perfect fit with a compelling video pitch.
            </p>
            <h3 className="text-yellow-400 font-semibold mb-1">
              Pro Tip
            </h3>
            <p className="text-sm text-gray-300 mb-4">
              Keep your video concise, authentic, and tailored to the role to instantly engage recruiters.
            </p>
            <button className="bg-pink-500 hover:bg-pink-600 transition text-white text-sm px-4 py-2 rounded-md font-semibold">
              ADD VIDEO HIGHLIGHT
            </button>
          </div>

          {/* Bottom Right Card */}
          <div className="absolute -right-50 bottom-10 bg-[#132030] border border-gray-700 rounded-xl p-5 w-72 shadow-lg">
            <h3 className="text-teal-500 font-semibold mb-2">Land Interviews Faster</h3>
            <p className="text-sm text-gray-300 mb-3">
              Boost your chances of getting noticed and securing interviews when you share a ResuShare video resume instead of a plain document.
            </p>
            <h3 className="text-yellow-400 font-semibold mb-1">
              Action Tip
            </h3>
            <p className="text-sm text-gray-300 mb-4">
              Combine a strong resume with a personalized video pitch to significantly increase your interview rate.
            </p>
            <Link href="/signup">
              <button className="cursor-pointer bg-blue-500 hover:bg-blue-600 transition text-white text-sm px-4 py-2 rounded-md font-semibold">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeTemplate;
