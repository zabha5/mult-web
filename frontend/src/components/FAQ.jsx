// src/components/FAQ.jsx
const FAQ = () => {
  const faqs = [
    {
      question: "Who can join the programs?",
      answer: "Our programs are designed for students, recent graduates, and working professionals from diverse backgrounds. Whether you're looking to start a career in geospatial technologies or upgrade your existing skills, our courses are tailored to meet your needs."
    },
    {
      question: "Do I need prior experience?",
      answer: "No prior experience is required for our beginner programs. We start with fundamental concepts and gradually progress to advanced topics. For our intermediate and advanced courses, we provide clear prerequisites to help you determine if you're ready."
    },
    {
      question: "How long are the programs?",
      answer: "Program lengths vary based on complexity: GIS Essentials: 6 weeks (8-10 hours/week), Remote Sensing: 8 weeks (10-12 hours/week), Machine Learning for Geospatial: 10 weeks (12-15 hours/week)"
    },
    {
      question: "Will I get a certificate?",
      answer: "Yes! Upon successful completion of any program, you'll receive a verified certificate that you can share on LinkedIn and include in your resume. Our certificates are recognized by industry partners."
    }
  ];

  return (
    <section id="faq" className="max-w-5xl mx-auto px-6 py-20 bg-gray-50 rounded-3xl">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Frequently Asked Questions</h2>
        <p className="text-lg text-gray-700">Everything you need to know about our programs</p>
      </div>
      
      <div className="space-y-6">
        {faqs.map((faq, index) => (
          <div key={index} className="border border-gray-200 rounded-xl p-6 bg-white hover:shadow-md transition">
            <h3 className="font-semibold text-gray-900 mb-3 text-lg flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {faq.question}
            </h3>
            <p className="text-gray-700 pl-8">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;