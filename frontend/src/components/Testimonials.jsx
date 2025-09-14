// src/components/Testimonials.jsx
const Testimonials = () => {
  const testimonials = [
    {
      quote: "The GIS Essentials program completely transformed how I approach spatial data. I've already applied these skills to improve environmental monitoring at my organization.",
      name: "Sarah K.",
      role: "Environmental Analyst",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
    },
    {
      quote: "The Machine Learning for Geospatial course opened up new career opportunities I didn't know existed. The instructors were incredibly knowledgeable and supportive.",
      name: "Michael T.",
      role: "Data Scientist",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
    },
    {
      quote: "As a complete beginner, I was nervous about starting, but the Remote Sensing program made complex concepts accessible. I now feel confident applying these skills in my work.",
      name: "Jessica L.",
      role: "Urban Planner",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80"
    }
  ];

  return (
    <section id="testimonials" className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">What Our Students Say</h2>
        <p className="text-lg text-gray-700">Hear from professionals who have transformed their careers with our programs</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-md">
            <div className="flex items-center mb-4">
              <div className="text-primary-600 text-3xl mr-2">"</div>
              <div className="flex items-center">
                <div className="h-1 w-8 bg-primary-600 rounded-full"></div>
                <div className="h-1 w-4 bg-primary-300 rounded-full ml-1"></div>
                <div className="h-1 w-2 bg-primary-200 rounded-full ml-1"></div>
              </div>
            </div>
            <p className="text-gray-700 mb-6">{testimonial.quote}</p>
            <div className="flex items-center">
              <div className="h-12 w-12 bg-primary-100 rounded-full mr-4 overflow-hidden">
                <img src={testimonial.image} alt={testimonial.name} className="h-full w-full object-cover" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;