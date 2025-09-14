// src/components/CTA.jsx
const CTA = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 text-center">
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-3xl p-12 shadow-xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Career?</h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
          Join hundreds of professionals who have accelerated their careers with VirsatIQ's industry-focused geospatial programs.
        </p>
        <div className="flex flex-wrap justify-center gap-5">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdU5urPEZKGWbYEkRZ7AFNIQXuRffhTTjWlh6_8XFLIJxd8ug/viewform"
            className="rounded-xl bg-white text-primary-700 px-8 py-3.5 font-semibold shadow-md hover:shadow-lg transition text-lg"
          >
            Book now
          </a>
          <a
            href="https://whatsapp.com/channel/0029Vb6DXSLGpLHIkSi4WW0i"
            className="rounded-xl bg-primary-500 text-white border border-primary-400 px-8 py-3.5 font-semibold hover:bg-primary-400 transition text-lg"
            target="_blank"
            rel="noreferrer"
          >
            Join on WhatsApp
          </a>
        </div>
        <p className="text-sm mt-8 opacity-80">Next cohort starts: September 15, 2025</p>
      </div>
    </section>
  );
};

export default CTA;