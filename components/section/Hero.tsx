"use client";
import { useState } from "react";

interface Category {
  name: string;
  popular: string[];
}

const Hero = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Students");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories: Category[] = [
    { 
      name: "Students", 
      popular: ["Internship Resume", "Entry-Level Resume", "Campus Jobs", "Scholarship Applications"]
    },
    { 
      name: "Professionals", 
      popular: ["Corporate Resume", "Manager Resume", "Freelance Resume", "Career Change Resume"]
    },
    { 
      name: "Creatives", 
      popular: ["Portfolio Resume", "Designer Resume", "Developer Resume", "Media Resume"]
    },
    { 
      name: "Executives", 
      popular: ["Executive Resume", "C-Level Resume", "Board Applications", "Investor Pitch Resume"]
    }
  ];

  const currentCategory = categories.find((cat) => cat.name === selectedCategory);

  const handleSearch = (): void => {
    console.log({
      category: selectedCategory,
      searchQuery
    });
    // Here you can trigger your search or filter logic
  };

  const handlePopularClick = (filter: string): void => {
    setSearchQuery(filter);
    console.log({
      category: selectedCategory,
      searchQuery: filter
    });
  };

  return (
    <section className="px-4 sm:px-10 py-10">
      <main className="flex flex-col lg:flex-row max-w-7xl mx-auto w-full gap-12 items-center">
        <div className="flex flex-col lg:w-1/2">
          {/* Hero Title */}
          <h1 className="text-gray-900 font-bold text-3xl sm:text-4xl md:text-5xl leading-tight mb-3">
            Share your resume instantly with ResuShare
          </h1>

          <p className="text-gray-600 text-base mb-8">
            Stand out and get noticed with ResuShare create resumes with embedded videos to instantly connect with recruiters.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-4 py-2 cursor-pointer rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category.name
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for resume templates or categories"
              className="w-full pl-5 pr-16 py-4 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all"
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              autoComplete="off"
              list="no-suggestions"
            />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-teal-500 hover:bg-teal-600 text-white p-3 rounded-full transition-all"
            >
              Search
            </button>
          </div>

          {/* Popular Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-gray-900 font-semibold text-sm">Popular:</span>
            {currentCategory?.popular.map((filter) => (
              <button
                key={filter}
                onClick={() => handlePopularClick(filter)}
                className="px-3 py-1.5 bg-white hover:bg-gray-50 border border-gray-200 rounded-full text-xs text-gray-700 transition-all"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Right side - Reserved for image / illustration */}
        <div className="hidden lg:block lg:w-1/2">
          {/* You can place an image showing resume upload or sharing illustration here */}
        </div>
      </main>
    </section>
  );
};

export default Hero;
