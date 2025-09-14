// src/components/About.jsx
const About = () => {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 py-20">
      <div className="bg-gradient-to-br from-primary-50 to-white border border-gray-100 rounded-2xl p-10 shadow-sm">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Coaching for Your Future</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            At <span className="font-semibold text-primary-600">VirsatIQ Ltd</span>, we're dedicated to providing industry-relevant training that bridges the gap between academic knowledge and professional expertise in geospatial technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="bg-primary-100 p-3 rounded-lg mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Cutting-Edge Curriculum</h3>
                <p className="text-gray-700">Our training covers <span className="font-semibold">GIS</span>, <span className="font-semibold">Remote Sensing</span>, and <span className="font-semibold text-primary-600">Machine Learning for Geospatial</span> applications with real-world projects.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-primary-100 p-3 rounded-lg mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">100% Virtual Learning</h3>
                <p className="text-gray-700">Our <span className="font-semibold text-primary-600">completely virtual</span> programs allow you to learn from anywhere while maintaining a flexible schedule.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-primary-100 p-3 rounded-lg mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Industry-Ready Skills</h3>
                <p className="text-gray-700">Gain practical, employable skills through hands-on projects and personalized coaching from industry experts.</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80"
              alt="Team collaborating virtually"
              className="rounded-2xl shadow-lg w-full h-auto"
            />
            <div className="absolute -bottom-5 -left-5 bg-primary-600 text-white p-4 rounded-xl shadow-lg">
              <p className="font-bold text-lg">98%</p>
              <p className="text-sm">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6 mt-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="w-full md:w-1/2 flex justify-center md:justify-start">
            <img src="/4.jpg" 
                 className="border-2 rounded-3xl shadow border-gray-100 w-1/2 sm:w-1/3 md:w-5/6"  
                 alt="Mission Image" />
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 text-gray-900">Mission</h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-snug">
              We harness advanced satellite technology and artificial intelligence to transform geospatial data into actionable insights that empower smarter decisions worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;