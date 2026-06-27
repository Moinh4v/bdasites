export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-indigo-600 tracking-tight">
            BDA<span className="text-gray-900">Sites</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#services" className="hover:text-indigo-600 transition-colors">Services</a>
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
            <a href="#portfolio" className="hover:text-indigo-600 transition-colors">Portfolio</a>
            <a href="#testimonials" className="hover:text-indigo-600 transition-colors">Testimonials</a>
            <a href="#contact" className="bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 transition-colors">
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase">
            Top-Rated Web Agency
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
            We Build Websites
            <br />
            <span className="text-indigo-600">That Convert</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-500 mb-10 leading-relaxed">
            Professional web design, development, and digital marketing solutions that help businesses grow online. Trusted by 500+ clients across India and worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              Start Your Project
            </a>
            <a
              href="#portfolio"
              className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-indigo-300 hover:text-indigo-600 transition-colors"
            >
              View Our Work
            </a>
          </div>
          <div className="mt-16 flex flex-wrap justify-center gap-12 text-center">
            {[
              { value: "500+", label: "Happy Clients" },
              { value: "1000+", label: "Projects Delivered" },
              { value: "8+", label: "Years Experience" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-extrabold text-indigo-600">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-indigo-600 font-semibold uppercase tracking-widest text-sm">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">Our Services</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              From design to deployment, we deliver end-to-end digital solutions tailored to your business needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🎨",
                title: "Web Design",
                description:
                  "Beautiful, responsive designs that captivate visitors and reflect your brand identity perfectly.",
              },
              {
                icon: "💻",
                title: "Web Development",
                description:
                  "Robust, scalable web applications built with the latest technologies and best practices.",
              },
              {
                icon: "📱",
                title: "Mobile Apps",
                description:
                  "Native and cross-platform mobile apps for iOS and Android that deliver exceptional UX.",
              },
              {
                icon: "🚀",
                title: "SEO & Digital Marketing",
                description:
                  "Data-driven strategies to boost your online visibility and drive qualified traffic.",
              },
              {
                icon: "🛒",
                title: "E-Commerce Solutions",
                description:
                  "Feature-rich online stores with seamless checkout and payment gateway integration.",
              },
              {
                icon: "☁️",
                title: "Cloud & Hosting",
                description:
                  "Fast, secure, and scalable cloud hosting with 99.9% uptime guarantee.",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="p-8 rounded-2xl border border-gray-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-gradient-to-br from-gray-50 to-indigo-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-indigo-600 font-semibold uppercase tracking-widest text-sm">About Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
              Your Trusted Digital Partner
            </h2>
            <p className="text-gray-500 text-lg mb-6 leading-relaxed">
              BDA Sites is a full-service digital agency based in India, helping businesses establish a powerful online presence since 2016. We combine creativity with cutting-edge technology to deliver results that matter.
            </p>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
              Our team of expert designers, developers, and marketers work collaboratively to bring your vision to life — on time, on budget, and beyond expectations.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Expert Team Members", value: "25+" },
                { label: "Countries Served", value: "15+" },
                { label: "Awards Won", value: "12" },
                { label: "Support Hours", value: "24/7" },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                  <div className="text-3xl font-extrabold text-indigo-600">{item.value}</div>
                  <div className="text-sm text-gray-500 mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { bg: "bg-indigo-600", label: "Creative Design" },
              { bg: "bg-purple-500", label: "Clean Code" },
              { bg: "bg-pink-500", label: "SEO Optimized" },
              { bg: "bg-orange-400", label: "Fast Delivery" },
            ].map((item) => (
              <div
                key={item.label}
                className={`${item.bg} rounded-2xl p-8 text-white font-bold text-lg flex items-end h-40`}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-indigo-600 font-semibold uppercase tracking-widest text-sm">Our Work</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">Recent Projects</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              A glimpse of the work we&apos;ve delivered for clients across diverse industries.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "E-Commerce Platform", category: "Web Development", color: "from-indigo-400 to-purple-500" },
              { title: "Restaurant Website", category: "Web Design", color: "from-pink-400 to-red-500" },
              { title: "Real Estate Portal", category: "Full Stack", color: "from-green-400 to-teal-500" },
              { title: "Educational App", category: "Mobile App", color: "from-orange-400 to-yellow-500" },
              { title: "Healthcare System", category: "Web Development", color: "from-blue-400 to-cyan-500" },
              { title: "Travel Booking Site", category: "E-Commerce", color: "from-violet-400 to-indigo-500" },
            ].map((project) => (
              <div key={project.title} className="group cursor-pointer rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                  <span className="text-white text-5xl opacity-60">🌐</span>
                </div>
                <div className="p-6 bg-white">
                  <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">{project.category}</span>
                  <h3 className="text-lg font-bold text-gray-900 mt-1 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-6 bg-indigo-600">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-indigo-200 font-semibold uppercase tracking-widest text-sm">Client Stories</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Rajesh Kumar",
                role: "CEO, TechStart India",
                text: "BDA Sites transformed our online presence completely. Our sales increased by 200% within 3 months of launching the new website. Highly professional team!",
                avatar: "RK",
              },
              {
                name: "Priya Sharma",
                role: "Founder, FashionHub",
                text: "The e-commerce platform they built for us is absolutely stunning and converts visitors to buyers effortlessly. Best investment for our business.",
                avatar: "PS",
              },
              {
                name: "Mohammed Ali",
                role: "Director, AlphaCorp",
                text: "Outstanding work quality and on-time delivery. Their SEO services brought us to the first page of Google within 2 months. Truly remarkable results.",
                avatar: "MA",
              },
            ].map((testimonial) => (
              <div key={testimonial.name} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-white">
                <div className="text-indigo-200 text-4xl mb-4">&ldquo;</div>
                <p className="text-indigo-100 leading-relaxed mb-6">{testimonial.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-indigo-300 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA Section */}
      <section id="contact" className="py-24 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-indigo-600 font-semibold uppercase tracking-widest text-sm">Contact Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-gray-500 text-lg mb-10">
            Let&apos;s discuss your project. Our team is ready to help you build something amazing. Get a free consultation today.
          </p>
          <form className="space-y-4 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-200 rounded-xl px-5 py-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent bg-white"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-gray-200 rounded-xl px-5 py-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent bg-white"
              />
            </div>
            <input
              type="text"
              placeholder="Project Type (Website, App, SEO...)"
              className="w-full border border-gray-200 rounded-xl px-5 py-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent bg-white"
            />
            <textarea
              placeholder="Tell us about your project..."
              rows={5}
              className="w-full border border-gray-200 rounded-xl px-5 py-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent bg-white resize-none"
            />
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              Send Message &rarr;
            </button>
          </form>
          <div className="mt-10 flex flex-wrap justify-center gap-8 text-gray-500 text-sm">
            <span>📧 hello@bdasites.in</span>
            <span>📞 +91 98765 43210</span>
            <span>📍 Mumbai, India</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="text-2xl font-bold text-white mb-3">
                BDA<span className="text-indigo-400">Sites</span>
              </div>
              <p className="text-sm leading-relaxed">
                Your trusted digital partner for web design, development, and online growth.
              </p>
            </div>
            {[
              {
                title: "Services",
                links: ["Web Design", "Web Development", "Mobile Apps", "SEO", "E-Commerce"],
              },
              {
                title: "Company",
                links: ["About Us", "Portfolio", "Blog", "Careers", "Contact"],
              },
              {
                title: "Connect",
                links: ["Facebook", "Twitter", "LinkedIn", "Instagram", "YouTube"],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold mb-4">{col.title}</h4>
                <ul className="space-y-2 text-sm">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="hover:text-indigo-400 transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 BDA Sites. All rights reserved. Built with ❤️ in India.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
