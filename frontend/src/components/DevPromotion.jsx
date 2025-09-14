"use client";
import React, { useState } from "react";
import Link from "next/link";
import SuccessStories from "./SuccessStories"; // import your component

const DevPromotion = () => {
  const [showStories, setShowStories] = useState(false);

  return (
    <div className="dev-promotion bg-gradient-to-r from-primary-500 to-indigo-700 text-white rounded-xl overflow-hidden shadow-2xl">
      <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Success Story: M.Emmanuel
          </h2>
          <p className="text-lg mb-6">
            From beginner to professional developer in just 6 months. M.Emmanuel
            completed our Software Development program and now works as a
            full-stack developer building innovative solutions for clients
            worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#programs"
              className="bg-white text-indigo-700 hover:bg-indigo-100 font-semibold py-3 px-6 rounded-lg transition-all duration-300 text-center"
            >
              Join Our Program
            </a>
          <Link
  href="/success-stories"
  className="bg-transparent border-2 border-white hover:bg-white hover:text-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 text-center"
>
  Read More Stories
</Link>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center">
          <div className="relative">
            {/* Developer avatar */}
            <div className="w-64 h-64 bg-indigo-900 rounded-full flex items-center justify-center overflow-hidden border-4 border-indigo-300">
              <img
                src="/5.jpg"
                alt="M.Emmanuel"
                className="rounded-full w-64 h-64 object-cover"
              />
            </div>

            {/* Floating code snippets */}
            <div className="absolute -top-4 -right-4 bg-indigo-700 p-2 rounded-lg rotate-12 text-xs font-mono">
              <span className="text-blue-300">function</span>{" "}
              <span className="text-yellow-300">buildFuture</span>() &#123; &#125;
            </div>
            <div className="text-sm font-mono absolute bg-indigo-800 p-1 top-24 left-0 rounded">
              <span className="text-green-400">const</span>{" "}
              <span className="text-yellow-400">campany</span> ={" "}
              <span className="text-purple-400">"VersatIQ Ltd"</span>;
            </div>
            <div className="absolute -bottom-2 -left-6 bg-indigo-700 p-2 rounded-lg -rotate-6 text-xs font-mono">
              <span className="text-pink-300">import</span>{" "}
              <span className="text-green-300">&#123; success &#125;</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="bg-gradient-to-br to-indigo-700 py-4 px-6">
        <div className="flex flex-wrap justify-between text-sm font-mono">
          <div>
            <span className="text-green-400">skills</span>.
            <span className="text-yellow-400">level</span> ={" "}
            <span className="text-purple-400">"Expert"</span>;
          </div>
          <div>
            <span className="text-green-400">projects</span>.
            <span className="text-yellow-400">completed</span> ={" "}
            <span className="text-orange-400">42</span>;
          </div>
          <div>
            <span className="text-green-400">salary</span>.
            <span className="text-yellow-400">increase</span> ={" "}
            <span className="text-orange-400">250</span> +{" "}
            <span className="text-purple-400">"%"</span>;
          </div>
        </div>
      </div>

      {/* SuccessStories modal */}
      <SuccessStories
        isVisible={showStories}
        onClose={() => setShowStories(false)}
      />
    </div>
  );
};

export default DevPromotion;
