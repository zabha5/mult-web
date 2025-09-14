// src/components/Programs.jsx
const Programs = () => {
  const programs = [
    {
      title: "GIS Essentials",
      level: "BEGINNER TO ADVANCED",
      image: "/satellite-license-fieldclimate.jpg",
      description: "Master the foundations of Geographic Information Systems with hands-on practice using industry-standard tools.",
      features: ["Spatial data management", "Geodatabase design", "Spatial analysis techniques"],
      link: "#book"
    },
    {
      title: "Remote Sensing",
      level: "INTERMEDIATE",
      image: "https://images.unsplash.com/photo-1643330683233-ff2ac89b002c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1528&q=80",
      description: "Understand satellite data acquisition, processing, and application to solve real-world environmental challenges.",
      features: ["Image processing techniques", "Spectral analysis", "Change detection applications"],
      link: "#book"
    },
    {
      title: "Software Development",
      level: "BEGINNER TO ADVANCED",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1472&q=80",
      description: "Transform from complete beginner to professional developer with our comprehensive program covering both web and mobile app development technologies.",
      features: ["Modern JavaScript frameworks (React, Vue, Node.js)", "Mobile development (React Native, Flutter)", "Real-world projects & portfolio building"],
      link: "#book"
    },
    {
      title: "ML for Geospatial",
      level: "ADVANCED",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      description: "Apply machine learning techniques to solve complex geospatial challenges and automate spatial analysis.",
      features: ["Predictive modeling", "Image classification", "Pattern recognition in spatial data"],
      link: "#book"
    }
  ];

  return (
    <section id="programs" className="max-w-7xl mx-auto px-6 py-20 bg-gray-50 rounded-3xl mt-10 mb-10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Our Programs</h2>
        <p className="text-lg text-gray-700">Comprehensive training designed to make you industry-ready in high-demand geospatial technologies</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {programs.map((program, index) => (
          <div key={index} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="h-48 overflow-hidden">
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full">{program.level}</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>
              <p className="text-gray-600 mb-4">
                {program.description}
              </p>
              <ul className="space-y-2 mb-6">
                {program.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href={program.link} className="block text-center rounded-lg bg-primary-600 text-white px-4 py-2.5 text-sm font-semibold hover:bg-primary-700 transition">Learn More</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Programs;