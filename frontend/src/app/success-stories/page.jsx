"use client";
import React from "react";
import Header from "./Header";
import Footer from "@/components/Footer";

const SuccessStoriesPage = () => {
  return (
    <div>
    <Header/>
    <div className="min-h-screen bg-gray-100 p-6 mt-24">
      <div className="max-w-6xl mx-auto bg-white text-gray-800 rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-primary-700 mb-6 border-b pb-4">
          Success Stories: Our Graduates
        </h2>

        {/* Main featured story */}
        <div className="mb-12 bg-primary-100 p-6 rounded-lg">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3">
             <div className="bg-gradient-to-r from-primary-500 text-white rounded-lg p-6 h-full flex flex-col justify-center shadow-lg">
                          {/* Code header */}
                          <div className="text-xs uppercase tracking-wide text-gray-200 mb-3">
                            Example Code
                          </div>
                         
                          {/* Fake code snippet */}
                          <div className="bg-gray-800 text-green-400 font-mono text-sm rounded-md p-4 leading-relaxed">
                            <span>"use client";</span>
                            <br />
                            <span className="text-indigo-400">import</span> React{" "}
                            <span className="text-pink-400">from</span>{" "}
                            <span className="text-yellow-300">"react"</span>;
                            <br />
                            <span className="text-indigo-400">const</span>{" "}
                            <span className="text-blue-400">Developer</span> = () =&gt; {"{"}
                            <br />
                            &nbsp;&nbsp;<span className="text-pink-400">return</span> (
                            <br />
                            &nbsp;&nbsp;&nbsp;&nbsp;&lt;div className="bg-primary-800 text-white
                            px-3 py-1 rounded-full"&gt;
                            <br />
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Full-Stack Developer
                            <br />
                            &nbsp;&nbsp;&nbsp;&nbsp;&lt;/div&gt;
                            <br />
                            &nbsp;&nbsp;);
                            <br />
                            {"}"};
                          </div>
                     </div>

            </div>
            <div className="md:w-2/3">
              <h3 className="text-2xl font-bold text-primary-700 mb-3">
                From Beginner to Professional in 6 Months
              </h3>
              <p className="mb-4">
                "Before joining the Software Development program, I had minimal
                coding experience. I was working in customer service and felt
                stuck in my career. The structured curriculum and hands-on
                projects helped me build a strong foundation in both frontend
                and backend technologies."
              </p>
              <p className="mb-4">
                "The mentors were incredibly supportive, providing code reviews
                and guidance whenever I needed help. Within 6 months, I
                completed 12 real-world projects and built a portfolio that
                impressed employers."
              </p>
              <div className="bg-white p-4 rounded border border-primary-100 shadow-sm">
                <h4 className="font-bold text-primary-600 mb-2">
                  Career Transformation:
                </h4>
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
        <h3 className="text-2xl font-bold text-primary-700 mb-4">
          More Graduate Stories
        </h3>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Story 1 */}
          <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                JN
              </div>
              <div>
                <h4 className="font-bold">James Ndihokubwayo</h4>
                <p className="text-sm text-gray-600">
                  Frontend Developer at UX Design Co.
                </p>
              </div>
            </div>
            <p className="text-sm">
              "After 10 years in retail management, I wanted a career with more
              growth potential. The program's focus on modern JavaScript
              frameworks gave me exactly the skills employers were looking for."
            </p>
            <div className="mt-3 text-xs text-gray-500">
              Completed program: 8 months ago • Salary increase: 180%
            </div>
          </div>

          {/* Story 2 */}
          <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                LK
              </div>
              <div>
                <h4 className="font-bold">Lisa Kimenyi</h4>
                <p className="text-sm text-gray-600">
                  Backend Developer at FinTech Solutions
                </p>
              </div>
            </div>
            <p className="text-sm">
              "With a background in accounting, I wanted to combine my domain
              knowledge with programming skills. The program helped me specialize
              in backend development with a focus on financial applications."
            </p>
            <div className="mt-3 text-xs text-gray-500">
              Completed program: 1 year ago • Salary increase: 210%
            </div>
          </div>

          {/* Story 3 */}
          <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                RJ
              </div>
              <div>
                <h4 className="font-bold">Rwahama Johnson</h4>
                <p className="text-sm text-gray-600">
                  Mobile App Developer at AppWorks
                </p>
              </div>
            </div>
            <p className="text-sm">
              "I was a graphic designer looking to expand into mobile
              development. The program's React Native module gave me the perfect
              bridge between my design skills and coding abilities."
            </p>
            <div className="mt-3 text-xs text-gray-500">
              Completed program: 6 months ago • Salary increase: 165%
            </div>
          </div>

          {/* Story 4 */}
          <div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                SM
              </div>
              <div>
                <h4 className="font-bold">Sonia Masengesho</h4>
                <p className="text-sm text-gray-600">
                  DevOps Engineer at CloudTech
                </p>
              </div>
            </div>
            <p className="text-sm">
              "With no prior tech experience, I was worried about changing
              careers at 35. The program's supportive community and step-by-step
              learning approach made the transition smooth and enjoyable."
            </p>
            <div className="mt-3 text-xs text-gray-500">
              Completed program: 9 months ago • Salary increase: 195%
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="bg-primary-600 text-white p-6 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-3">
            Ready to Write Your Success Story?
          </h3>
          <p className="mb-4">
            Join our Software Development program and transform your career in
            just 6 months.
          </p>
          <a
            href="#programs"
            className="inline-block bg-white text-primary-700 hover:bg-gray-200 font-semibold py-3 px-8 rounded-lg transition-all duration-300"
          >
            Join now
          </a>
          <a
            href="#programs"
            className="inline-block bg-primary-500  ml-4 text-white hover:text-gray-300 font-semibold py-3 px-8 rounded-lg transition-all duration-300"
          >
            Join Whatsapp
          </a>
        </div>
      </div>
    </div>
    <Footer/>
    </div>
  );
};

export default SuccessStoriesPage;
