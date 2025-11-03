import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/30 to-white overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-100/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-50/10 to-indigo-50/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            {/* Badge */}
            <div className="mb-12">
              <div className="inline-flex items-center bg-white/80 backdrop-blur-sm rounded-full px-8 py-3 shadow-sm border border-blue-100/50">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="text-blue-700 font-semibold text-sm tracking-wide uppercase">Professional AutoCAD Services</span>
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <div className="mb-8">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight">
                Bring Your Dream Home{" "}
                <br className="hidden sm:block" />
                to Life — in{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  2D & 3D
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <div className="mb-12">
              <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-4xl mx-auto font-light">
                We transform your architectural vision into precision-crafted AutoCAD designs.
                <br className="hidden md:block" />
                Professional blueprints, stunning visualizations, and technical excellence.
              </p>
            </div>

            {/* Stats */}
            <div className="flex justify-center items-center gap-8 mb-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">500+</div>
                <div className="text-sm text-gray-500 font-medium">Projects Completed</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">15+</div>
                <div className="text-sm text-gray-500 font-medium">Years Experience</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">98%</div>
                <div className="text-sm text-gray-500 font-medium">Client Satisfaction</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="#quote"
                className="group bg-blue-600 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 min-w-[200px]"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Get Free Quote</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
              <a
                href="#portfolio"
                className="group bg-white text-gray-900 px-10 py-4 rounded-xl text-lg font-semibold border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 transition-all duration-300 shadow-sm hover:shadow-lg min-w-[200px]"
              >
                <span className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <span>View Portfolio</span>
                </span>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16">
              <p className="text-sm text-gray-500 mb-8 font-medium">Trusted by leading architects, builders, and homeowners</p>
              <div className="flex justify-center items-center space-x-12 opacity-60">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-gray-600">AC</span>
                  </div>
                  <span className="text-sm font-medium text-gray-600">AutoCAD Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-gray-600">R</span>
                  </div>
                  <span className="text-sm font-medium text-gray-600">Revit Professional</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-gray-600">S</span>
                  </div>
                  <span className="text-sm font-medium text-gray-600">SketchUp Expert</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-sm text-gray-500 font-medium">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 rounded-full animate-bounce mt-2"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About HDHomes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We specialize in transforming your vision into precise, professional designs using industry-leading tools.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                HDHomes was founded with a passion for bringing architectural dreams to reality. We combine years of experience in AutoCAD, Revit, and SketchUp to deliver designs that exceed expectations.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our team understands that every home tells a story. Whether you're an individual planning your dream home, an architect refining concepts, or a builder bringing projects to life, we provide the precision and creativity you need.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">AutoCAD Expert</span>
                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">Revit Certified</span>
                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">SketchUp Pro</span>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 h-80 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🏡</div>
                  <p className="text-gray-700 font-medium">Quality • Precision • Creativity</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From concept to completion, we offer comprehensive design solutions for all your architectural needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-4xl mb-4">📐</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">2D Floor Plans</h3>
              <p className="text-gray-600 mb-4">Detailed layout designs with precise dimensions and room specifications.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Accurate measurements</li>
                <li>• Room layouts</li>
                <li>• Dimension details</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">3D Elevation Models</h3>
              <p className="text-gray-600 mb-4">Realistic exterior visualizations that bring your design to life.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Photorealistic renders</li>
                <li>• Multiple angles</li>
                <li>• Material textures</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-4xl mb-4">🛋️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Interior 3D Design</h3>
              <p className="text-gray-600 mb-4">Complete interior visualization with furniture, lighting, and textures.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Furniture placement</li>
                <li>• Lighting design</li>
                <li>• Color schemes</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">AutoCAD Drafting</h3>
              <p className="text-gray-600 mb-4">Professional technical drawings for construction and permits.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Construction drawings</li>
                <li>• Permit ready plans</li>
                <li>• Technical details</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Portfolio
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our collection of residential and commercial projects crafted with precision and creativity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="group cursor-pointer">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl aspect-[4/3] mb-4 flex items-center justify-center group-hover:from-blue-200 group-hover:to-blue-300 transition-all duration-300">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🏗️</div>
                    <p className="text-blue-800 font-medium">Project {item}</p>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Modern Family Home</h3>
                <p className="text-gray-600 text-sm">Complete 2D & 3D design with interior visualization</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our streamlined process ensures your vision becomes reality with precision and efficiency.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Share Your Idea</h3>
              <p className="text-gray-600">Tell us about your vision, plot size, and requirements. Upload any reference images or sketches you have.</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Concept Development</h3>
              <p className="text-gray-600">We prepare initial concept plans and 3D visualizations based on your requirements and preferences.</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Review & Feedback</h3>
              <p className="text-gray-600">Review the designs and provide feedback. We refine the plans until they perfectly match your vision.</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-6">4</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Final Delivery</h3>
              <p className="text-gray-600">Receive your complete 2D & 3D design files, ready for construction or further development.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Client Testimonials
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 mb-6 italic">
                "HDHomes transformed our rough sketch into a beautiful 3D design. The attention to detail was incredible!"
              </p>
              <div className="flex items-center justify-center">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 font-bold mr-4">
                  SM
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Sarah Miller</p>
                  <p className="text-gray-500 text-sm">Homeowner</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 mb-6 italic">
                "Professional service and quick turnaround. The AutoCAD drawings were perfect for our construction team."
              </p>
              <div className="flex items-center justify-center">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 font-bold mr-4">
                  RJ
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Robert Johnson</p>
                  <p className="text-gray-500 text-sm">Architect</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 mb-6 italic">
                "Amazing work! The 3D interior design helped us visualize our dream home perfectly before construction."
              </p>
              <div className="flex items-center justify-center">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center text-blue-600 font-bold mr-4">
                  LP
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Lisa Park</p>
                  <p className="text-gray-500 text-sm">Builder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section id="quote" className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center text-white mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Get Your Free Quote Today
            </h2>
            <p className="text-xl opacity-90">
              Ready to bring your dream home to life? Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your phone"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Plot Size</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 40x60 ft"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Project Details</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us about your project requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
              >
                Request Free Quote
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Have questions? We're here to help bring your architectural dreams to reality.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white rounded-xl p-8">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">WhatsApp</h3>
              <p className="text-gray-600 mb-4">Quick responses for urgent queries</p>
              <a href="#" className="text-green-600 font-semibold hover:underline">
                +1 (555) 123-4567
              </a>
            </div>

            <div className="bg-white rounded-xl p-8">
              <div className="text-4xl mb-4">✉️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Email</h3>
              <p className="text-gray-600 mb-4">For detailed project discussions</p>
              <a href="mailto:contact@hdhomes.com" className="text-blue-600 font-semibold hover:underline">
                contact@hdhomes.com
              </a>
            </div>

            <div className="bg-white rounded-xl p-8">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Phone</h3>
              <p className="text-gray-600 mb-4">Direct line for consultations</p>
              <a href="tel:+15551234567" className="text-blue-600 font-semibold hover:underline">
                +1 (555) 123-4567
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">HDHomes</h3>
              <p className="text-gray-400">
                Professional 2D & 3D AutoCAD home design services for individuals, architects, and builders.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#quote" className="hover:text-white transition-colors">Get Quote</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>2D Floor Plans</li>
                <li>3D Elevation Models</li>
                <li>Interior 3D Design</li>
                <li>AutoCAD Drafting</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <p>📧 contact@hdhomes.com</p>
                <p>📱 +1 (555) 123-4567</p>
                <div className="flex space-x-4 mt-4">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">📘 Facebook</a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">📷 Instagram</a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">🎬 YouTube</a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 HDHomes. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}