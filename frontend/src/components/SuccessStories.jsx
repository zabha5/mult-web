// src/components/SuccessStories.jsx
"use client";
import React from 'react';

const SuccessStories = ({ isVisible, onClose }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white text-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl font-bold"
          aria-label="Close"
        >
          &times;
        </button>

        <div className="p-8">
          <h2 className="text-3xl font-bold text-indigo-700 mb-6 border-b pb-4">Success Stories: Our Graduates</h2>
          
          {/* Main featured story */}
          <div className="mb-12 bg-indigo-50 p-6 rounded-lg">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/3">
                <div className="bg-indigo-700 text-white rounded-lg p-6 h-full flex flex-col justify-center items-center">
                  <div className="text-6xl font-bold mb-2">ME</div>
                  <div className="text-lg font-semibold">M.Emmanuel</div>
                  <div className="text-sm mt-2 bg-indigo-800 px-3 py-1 rounded-full">Full-Stack Developer</div>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-2xl font-bold text-indigo-700 mb-3">From Beginner to Professional in 6 Months</h3>
                <p className="mb-4">
                  "Before joining the Software Development program, I had minimal coding experience. I was working in customer service and felt stuck in my career. The structured curriculum and hands-on projects helped me build a strong foundation in both frontend and backend technologies."
                </p>
                <p className="mb-4">
                  "The mentors were incredibly supportive, providing code reviews and guidance whenever I needed help. Within 6 months, I completed 12 real-world projects and built a portfolio that impressed employers."
                </p>
                <div className="bg-white p-4 rounded border border-indigo-100 shadow-sm">
                  <h4 className="font-bold text-indigo-600 mb-2">Career Transformation:</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Previous role: Customer Service Representative</li>
                    <li>Current role: Full-Stack Developer at TechSolutions Inc.</li>
                    <li>Salary increase: 250%</li>
                    <li>Time to first job offer: 3 weeks after graduation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          {/* Additional success stories */}
          <h3 className="text-2xl font-bold text-indigo-700 mb-4">More Graduate Stories</h3>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Story 1 */}
            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
              <div className="flex items-center mb-3">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-3">JS</div>
                <div>
                  <h4 className="font-bold">James Smith</h4>
                  <p className="text-sm text-gray-600">Frontend Developer at UX Design Co.</p>
                </div>
              </div>
              <p className="text-sm">
                "After 10 years in retail management, I wanted a career with more growth potential. The program's focus on modern JavaScript frameworks gave me exactly the skills employers were looking for."
              </p>
              <div className="mt-3 text-xs text-gray-500">Completed program: 8 months ago • Salary increase: 180%</div>
            </div>
            
            {/* Story 2 */}
            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
              <div className="flex items-center mb-3">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-3">LK</div>
                <div>
                  <h4 className="font-bold">Lisa Kim</h4>
                  <p className="text-sm text-gray-600">Backend Developer at FinTech Solutions</p>
                </div>
              </div>
              <p className="text-sm">
                "With a background in accounting, I wanted to combine my domain knowledge with programming skills. The program helped me specialize in backend development with a focus on financial applications."
              </p>
              <div className="mt-3 text-xs text-gray-500">Completed program: 1 year ago • Salary increase: 210%</div>
            </div>
            
            {/* Story 3 */}
            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
              <div className="flex items-center mb-3">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold mr-3">RJ</div>
                <div>
                  <h4 className="font-bold">Robert Johnson</h4>
                  <p className="text-sm text-gray-600">Mobile App Developer at AppWorks</p>
                </div>
              </div>
              <p className="text-sm">
                "I was a graphic designer looking to expand into mobile development. The program's React Native module gave me the perfect bridge between my design skills and coding abilities."
              </p>
              <div className="mt-3 text-xs text-gray-500">Completed program: 6 months ago • Salary increase: 165%</div>
            </div>
            
            {/* Story 4 */}
            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
              <div className="flex items-center mb-3">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold mr-3">MP</div>
                <div>
                  <h4 className="font-bold">Maria Perez</h4>
                  <p className="text-sm text-gray-600">DevOps Engineer at CloudTech</p>
                </div>
              </div>
              <p className="text-sm">
                "With no prior tech experience, I was worried about changing careers at 35. The program's supportive community and step-by-step learning approach made the transition smooth and enjoyable."
              </p>
              <div className="mt-3 text-xs text-gray-500">Completed program: 9 months ago • Salary increase: 195%</div>
            </div>
          </div>
          
          {/* Call to action */}
          <div className="bg-indigo-700 text-white p-6 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-3">Ready to Write Your Success Story?</h3>
            <p className="mb-4">Join our Software Development program and transform your career in just 6 months.</p>
            <a 
              href="#programs" 
              onClick={(e) => {
                e.preventDefault();
                onClose();
                document.querySelector('#programs').scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-block bg-white text-indigo-700 hover:bg-indigo-50 font-semibold py-3 px-8 rounded-lg transition-all duration-300"
            >
              Explore Program Details
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessStories;