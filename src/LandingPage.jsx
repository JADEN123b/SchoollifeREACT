import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaGraduationCap, 
  FaChalkboardTeacher, 
  FaCalendarAlt, 
  FaUsers, 
  FaChartLine, 
  FaHeadset, 
  FaChevronRight,
  FaArrowRight,
  FaCheck,
  FaQuoteLeft,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaYoutube
} from 'react-icons/fa';
import { FiMenu, FiX } from 'react-icons/fi';
import { BsArrowRight } from 'react-icons/bs';
import heroBg from './assets/f0404b9f-8914-4fbf-a39a-86646cf04e65.jpeg';

function LandingPage() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGetStarted = () => navigate('/login');
  const handleLoginClick = () => navigate('/login');
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="landing-page">
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-content">
          <a href="/" className="logo">
            <span className="logo-icon">SL</span>
            <span>SchoolLife</span>
          </a>
          
          <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
            <a href="#features" onClick={(e) => { e.preventDefault(); scrollToSection('features'); closeMenu(); }}>Features</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); closeMenu(); }}>About</a>
            <a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); closeMenu(); }}>Testimonials</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); closeMenu(); }}>Contact</a>
            <button onClick={handleLoginClick} className="btn btn-primary ml-4 hover:bg-blue-700 transition-colors">
              Login
            </button>
          </nav>

          <button 
            className="md:hidden text-white p-2 z-50" 
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <FiX size={28} className="text-white" />
            ) : (
              <FiMenu size={28} className="text-white" />
            )}
          </button>
        </div>
      </header>
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Transform Your School Experience with
              <span className="text-highlight">SchoolLife</span>
            </h1>
            <p className="hero-desc">
              The all-in-one platform that connects students, teachers, and parents in a seamless educational ecosystem. 
              Streamline communication, track progress, and enhance learning outcomes with our intuitive tools.
            </p>
            <div className="hero-buttons">
              <button onClick={handleGetStarted} className="btn btn-primary">
                Get Started
                <FaArrowRight className="ml-2" />
              </button>
              <button onClick={() => scrollToSection('features')} className="btn btn-outline">
                Explore Features
              </button>
            </div>
            
            <div className="hero-stats mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
              {[
                { number: '500+', label: 'Schools Trust Us' },
                { number: '1M+', label: 'Active Users' },
                { number: '24/7', label: 'Support' }
              ].map((stat, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                  <div className="text-3xl font-bold text-blue-400">{stat.number}</div>
                  <div className="text-gray-400 mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 text-sm font-medium text-blue-400 bg-blue-900/30 rounded-full mb-4">
              Features
            </span>
            <h2 className="text-4xl font-bold text-white mb-4">Everything You Need to Succeed</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Powerful tools designed to enhance the educational experience for everyone involved
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <FaGraduationCap className="text-2xl" />,
                title: 'Student Management',
                desc: 'Comprehensive student profiles with academic tracking, attendance, and behavior monitoring.'
              },
              {
                icon: <FaChalkboardTeacher className="text-2xl" />,
                title: 'Teacher Portal',
                desc: 'All-in-one workspace for lesson planning, grading, and student communication.'
              },
              {
                icon: <FaCalendarAlt className="text-2xl" />,
                title: 'Smart Scheduling',
                desc: 'Automated class scheduling and calendar management for optimal time utilization.'
              },
              {
                icon: <FaUsers className="text-2xl" />,
                title: 'Parent Engagement',
                desc: 'Real-time updates on student progress, attendance, and school announcements.'
              },
              {
                icon: <FaChartLine className="text-2xl" />,
                title: 'Advanced Analytics',
                desc: 'Data-driven insights to track performance and improve educational outcomes.'
              },
              {
                icon: <FaHeadset className="text-2xl" />,
                title: '24/7 Support',
                desc: 'Dedicated support team ready to assist with any questions or issues.'
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-900/30 text-blue-400 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 mb-4">{feature.desc}</p>
                <a 
                  href="#" 
                  className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors"
                >
                  Learn more
                  <BsArrowRight className="ml-2" />
                </a>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="btn btn-primary px-8 py-3 text-lg">
              View All Features
              <FaArrowRight className="ml-2" />
            </button>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-gray-800/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <span className="inline-block px-4 py-1 text-sm font-medium text-green-400 bg-green-900/30 rounded-full mb-4">
                About Us
              </span>
              <h2 className="text-4xl font-bold text-white mb-6">Transforming Education Through Innovation</h2>
              <p className="text-lg text-gray-300 mb-8">
                SchoolLife is revolutionizing the way educational institutions operate by providing a comprehensive, 
                cloud-based platform that connects all aspects of school management in one intuitive interface.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  'Cloud-based solution accessible from any device, anywhere',
                  'Intuitive interface designed for users of all technical levels',
                  'Enterprise-grade security and data protection',
                  'Continuous updates with the latest educational technology'
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="flex items-center justify-center h-5 w-5 rounded-full bg-green-900/30 text-green-400">
                        <FaCheck className="h-3 w-3" />
                      </div>
                    </div>
                    <p className="ml-3 text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-4">
                <button className="btn btn-primary">
                  Learn More About Us
                </button>
                <button className="btn btn-outline">
                  Watch Demo
                </button>
              </div>
            </div>
            
            <div className="lg:w-1/2 mt-12 lg:mt-0">
              <div className="relative rounded-2xl overflow-hidden border border-gray-700 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10"></div>
                <div className="relative p-8">
                  <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                    <div className="flex items-center mb-6">
                      <div className="h-3 w-3 rounded-full bg-red-500 mr-2"></div>
                      <div className="h-3 w-3 rounded-full bg-yellow-500 mr-2"></div>
                      <div className="h-3 w-3 rounded-full bg-green-500"></div>
                      <div className="ml-auto text-sm text-gray-500">dashboard.jsx</div>
                    </div>
                    <div className="space-y-4">
                      <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-800 rounded w-1/2"></div>
                      <div className="h-4 bg-gray-800 rounded w-5/6"></div>
                      <div className="h-4 bg-gray-800 rounded w-2/3"></div>
                      <div className="h-4 bg-gray-800 rounded w-4/5"></div>
                    </div>
                    <div className="mt-6 grid grid-cols-3 gap-4">
                      <div className="bg-blue-900/30 p-4 rounded-lg border border-blue-800/50">
                        <div className="text-2xl font-bold text-blue-400">95%</div>
                        <div className="text-xs text-gray-400">User Satisfaction</div>
                      </div>
                      <div className="bg-purple-900/30 p-4 rounded-lg border border-purple-800/50">
                        <div className="text-2xl font-bold text-purple-400">24/7</div>
                        <div className="text-xs text-gray-400">Support</div>
                      </div>
                      <div className="bg-green-900/30 p-4 rounded-lg border border-green-800/50">
                        <div className="text-2xl font-bold text-green-400">99.9%</div>
                        <div className="text-xs text-gray-400">Uptime</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 text-sm font-medium text-purple-400 bg-purple-900/30 rounded-full mb-4">
              Testimonials
            </span>
            <h2 className="text-4xl font-bold text-white mb-4">What Our Clients Say</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Success stories from educational institutions using SchoolLife
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "SchoolLife has transformed how we manage our school. The platform is intuitive and has saved us countless hours of administrative work.",
                author: "Sarah Johnson",
                role: "School Principal",
                school: "Greenfield Academy"
              },
              {
                quote: "The communication features have significantly improved engagement between teachers, students, and parents.",
                author: "Michael Chen",
                role: "IT Director",
                school: "Westside School District"
              },
              {
                quote: "Implementation was smooth and the support team was incredibly helpful throughout the process.",
                author: "Emily Rodriguez",
                role: "Administrator",
                school: "Bright Future High"
              }
            ].map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-purple-500/30 transition-all duration-300"
              >
                <div className="text-purple-400 text-4xl mb-4">"</div>
                <p className="text-gray-300 mb-6 leading-relaxed">{testimonial.quote}</p>
                <div className="flex items-center">
                  <div className="h-12 w-12 rounded-full bg-purple-900/30 flex items-center justify-center text-purple-400 font-bold text-lg">
                    {testimonial.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-white">{testimonial.author}</h4>
                    <p className="text-sm text-gray-400">{testimonial.role} • {testimonial.school}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgcGF0dGVyblRyYW5zZm9ybT0icm90YXRlKDQ1KSI+PHJlY3Qgd2lkdGg9IjUwJSIgaGVpZ2h0PSI1MCUiIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI3BhdHRlcm4pIi8+PC9zdmc+')] bg-repeat"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your School?</h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Join thousands of educational institutions using SchoolLife to streamline their operations and enhance learning experiences.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={handleGetStarted} 
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center"
              >
                Get Started for Free
                <FaArrowRight className="ml-2" />
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
                Schedule a Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 text-sm font-medium text-blue-400 bg-blue-900/30 rounded-full mb-4">
              Contact Us
            </span>
            <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-blue-900/30 text-blue-400 flex items-center justify-center text-xl">
                  <FaMapMarkerAlt />
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-semibold text-white mb-1">Our Office</h3>
                  <p className="text-gray-400">123 Education St, Tech City, TC 12345</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-blue-900/30 text-blue-400 flex items-center justify-center text-xl">
                  <FaEnvelope />
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-semibold text-white mb-1">Email Us</h3>
                  <a href="mailto:info@schoollife.com" className="text-blue-400 hover:underline">info@schoollife.com</a>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-blue-900/30 text-blue-400 flex items-center justify-center text-xl">
                  <FaPhone />
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-semibold text-white mb-1">Call Us</h3>
                  <p className="text-gray-400">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="pt-4">
                <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  {[
                    { icon: <FaFacebook className="text-xl" />, label: 'Facebook' },
                    { icon: <FaTwitter className="text-xl" />, label: 'Twitter' },
                    { icon: <FaLinkedin className="text-xl" />, label: 'LinkedIn' },
                    { icon: <FaYoutube className="text-xl" />, label: 'YouTube' }
                  ].map((social, index) => (
                    <a 
                      key={index} 
                      href="#" 
                      className="h-10 w-10 rounded-full bg-gray-800 text-gray-300 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            <form className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="John Doe"
                    required 
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="you@example.com"
                    required 
                  />
                </div>
              </div>
              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="How can we help?"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Your Message</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us more about your needs..."
                  required
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center"
              >
                Send Message
                <FaArrowRight className="ml-2" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center mb-4">
                <div className="h-10 w-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xl mr-3">
                  SL
                </div>
                <span className="text-xl font-bold text-white">SchoolLife</span>
              </div>
              <p className="text-gray-400 mt-4">
                Empowering educational institutions with innovative technology solutions for better learning outcomes and streamlined operations.
              </p>
              <div className="flex space-x-4 mt-6">
                {[
                  { icon: <FaFacebook />, label: 'Facebook' },
                  { icon: <FaTwitter />, label: 'Twitter' },
                  { icon: <FaLinkedin />, label: 'LinkedIn' },
                  { icon: <FaYoutube />, label: 'YouTube' }
                ].map((social, index) => (
                  <a 
                    key={index} 
                    href="#" 
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {['Features', 'About Us', 'Testimonials', 'Contact', 'Pricing'].map((item, index) => (
                  <li key={index}>
                    <a 
                      href={`#${item.toLowerCase().replace(' ', '-')}`} 
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Resources</h3>
              <ul className="space-y-3">
                {['Blog', 'Help Center', 'Tutorials', 'Webinars', 'API Docs'].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Newsletter</h3>
              <p className="text-gray-400 mb-4">Subscribe to our newsletter for the latest updates and news.</p>
              <form className="space-y-3">
                <div>
                  <input 
                    type="email" 
                    placeholder="Your email address" 
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required 
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-sm"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} SchoolLife. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, index) => (
                <a 
                  key={index} 
                  href="#" 
                  className="text-gray-500 hover:text-blue-400 text-sm transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage; 