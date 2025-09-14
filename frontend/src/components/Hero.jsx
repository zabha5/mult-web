// src/components/Hero.jsx
const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-primary-800 to-primary-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-24 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Transform Your Career with Geospatial Intelligence</h2>
          <p className="text-lg md:text-xl mb-8 opacity-90">Master GIS, Remote Sensing & Machine Learning through our expert-led virtual coaching programs</p>
          <div className="flex flex-wrap gap-4">
            <a href="#programs" className="rounded-xl bg-white text-primary-700 px-6 py-3 font-semibold shadow-md hover:shadow-lg transition">
              Explore Programs
            </a>
            <a href="#book" className="rounded-xl bg-primary-500 text-white px-6 py-3 font-semibold shadow-md hover:shadow-lg transition hover:bg-primary-400">
              Book Consultation
            </a>
          </div>
        </div>
        <div className="md:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
            alt="Geospatial data analysis" 
            className="rounded-2xl shadow-xl w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;