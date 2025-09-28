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
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGetStarted = () => navigate('/register');
  const handleLogin = () => navigate('/login');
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

  const handleDemo = () => {
    // Add your demo logic here
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    // Add your contact form submission logic here
    setFormStatus({ type: 'success', message: 'Thank you for your message!' });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    // Add your newsletter subscription logic here
    setFormStatus({ type: 'success', message: 'You have been subscribed to our newsletter!' });
  };

  return (
    <div className="landing-page bg-black">
      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: black;
          transition: all 0.3s ease;
          padding: 1rem 0;
        }
        .header.scrolled {
          background: rgba(17, 24, 39, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        .header-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          display: flex;
          align-items: center;
          font-size: 1.5rem;
          font-weight: bold;
          color: white;
          text-decoration: none;
        }
        .logo-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 2rem;
          height: 2rem;
          background: #3b82f6;
          color: white;
          border-radius: 0.375rem;
          margin-right: 0.75rem;
        }
        .nav {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav a {
          color: white;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s ease;
        }
        .nav a:hover {
          color: #60a5fa;
        }
        @media (max-width: 768px) {
          .nav {
            position: fixed;
            top: 0;
            left: -100%;
            width: 80%;
            max-width: 300px;
            height: 100vh;
            background: #111827;
            flex-direction: column;
            padding: 6rem 1.5rem 2rem;
            transition: left 0.3s ease;
            z-index: 40;
            box-shadow: 4px 0 10px rgba(0, 0, 0, 0.2);
            align-items: flex-start;
            justify-content: flex-start;
          }
          .nav.active {
            left: 0;
v          }
          .nav a {
            width: 100%;
            padding: 1rem 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            text-align: left;
            margin: 0;
          }
          .menu-overlay {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 30;
          }
          .menu-overlay.active {
            display: block;
          }
        }
      `}</style>
      
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-content">
          <div className="flex items-center">
            <button 
              className="md:hidden text-white p-2 z-50 mr-4" 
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
            <a href="/" className="logo">
              <span className="logo-icon">SL</span>
              <span>SchoolLife</span>
            </a>
          </div>
          
          <div 
            className={`menu-overlay ${isMenuOpen ? 'active' : ''}`}
            onClick={closeMenu}
          />
          
          <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
              className="text-white hover:text-blue-300 transition-colors"
            >
              Home
            </a>
            <a 
              href="#features" 
              onClick={(e) => { e.preventDefault(); scrollToSection('features'); }} 
              className="text-white hover:text-blue-300 transition-colors"
            >
              Features
            </a>
            <a 
              href="#about" 
              onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} 
              className="text-white hover:text-blue-300 transition-colors"
            >
              About
            </a>
            <a 
              href="#contact" 
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} 
              className="text-white hover:text-blue-300 transition-colors"
            >
              Contact
            </a>
            <button 
              onClick={handleLogin}
              className="ml-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
            >
              Login
            </button>
          </nav>
        </div>
      </header>
      <section className="hero relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-900 to-blue-800 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center md:text-left max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
              Transform Your School Experience with{' '}
              <span className="text-blue-300">SchoolLife</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 mb-8 leading-relaxed">
              The all-in-one platform that connects students, teachers, and parents in a seamless educational ecosystem. 
              Streamline communication, track progress, and enhance learning outcomes with our intuitive tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button 
                onClick={handleGetStarted} 
                className="px-6 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center"
              >
                Get Started
                <FaArrowRight className="ml-2" />
              </button>
              <button 
                onClick={() => scrollToSection('features')} 
                className="px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                Explore Features
              </button>
            </div>
            
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
              {[
                { number: '500+', label: 'Schools Trust Us' },
                { number: '1M+', label: 'Active Users' },
                { number: '24/7', label: 'Support' }
              ].map((stat, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm p-4 sm:p-6 rounded-xl border border-white/10 text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-300">{stat.number}</div>
                  <div className="text-blue-100 text-sm sm:text-base mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-16 sm:py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-1 text-sm font-medium text-blue-400 bg-blue-900/30 rounded-full mb-3 sm:mb-4">
              Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto px-4">
              Powerful tools designed to enhance the educational experience for everyone involved
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
            {[
              {
                icon: <FaGraduationCap className="text-2xl" />,
                title: 'Student Management',
                desc: 'Comprehensive student profiles with academic tracking, attendance, and behavior monitoring.',
                color: 'blue',
                iconBg: 'bg-blue-900/20',
                iconColor: 'text-blue-400',
                borderColor: 'hover:border-blue-500/30'
              },
              {
                icon: <FaChalkboardTeacher className="text-2xl" />,
                title: 'Teacher Portal',
                desc: 'All-in-one workspace for lesson planning, grading, and student communication.',
                color: 'purple',
                iconBg: 'bg-purple-900/20',
                iconColor: 'text-purple-400',
                borderColor: 'hover:border-purple-500/30'
              },
              {
                icon: <FaCalendarAlt className="text-2xl" />,
                title: 'Smart Scheduling',
                desc: 'Automated class scheduling and calendar management for optimal time utilization.',
                color: 'green',
                iconBg: 'bg-green-900/20',
                iconColor: 'text-green-400',
                borderColor: 'hover:border-green-500/30'
              },
              {
                icon: <FaUsers className="text-2xl" />,
                title: 'Parent Engagement',
                desc: 'Real-time updates on student progress, attendance, and school announcements.',
                color: 'yellow',
                iconBg: 'bg-yellow-900/20',
                iconColor: 'text-yellow-400',
                borderColor: 'hover:border-yellow-500/30'
              },
              {
                icon: <FaChartLine className="text-2xl" />,
                title: 'Advanced Analytics',
                desc: 'Data-driven insights to track performance and improve educational outcomes.',
                color: 'red',
                iconBg: 'bg-red-900/20',
                iconColor: 'text-red-400',
                borderColor: 'hover:border-red-500/30'
              },
              {
                icon: <FaHeadset className="text-2xl" />,
                title: '24/7 Support',
                desc: 'Dedicated support team ready to assist with any questions or issues.',
                color: 'indigo',
                iconBg: 'bg-indigo-900/20',
                iconColor: 'text-indigo-400',
                borderColor: 'hover:border-indigo-500/30'
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className={`bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-gray-700 ${feature.borderColor} transition-all duration-300 hover:-translate-y-1`}
              >
                <div className={`w-8 h-8 sm:w-12 sm:h-12 rounded-lg ${feature.iconBg} ${feature.iconColor} flex items-center justify-center mb-2 sm:mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-base sm:text-xl font-semibold text-white mb-1 sm:mb-2">{feature.title}</h3>
                <p className="text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">{feature.desc}</p>
                <a 
                  href="#" 
                  className="hidden sm:inline-flex items-center text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors"
                >
                  Learn more
                  <BsArrowRight className="ml-1 sm:ml-2" />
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

      <section id="about" className="py-20 bg-gray-800/50 ">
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
              
              <div className="flex flex-wrap gap-4 mt-8">
                <button 
                  onClick={() => scrollToSection('features')}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                >
                  Learn More
                </button>
                <button 
                  onClick={handleDemo}
                  className="px-6 py-3 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-medium rounded-lg transition-colors"
                >
                  Watch Demo
                </button>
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
                className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center"
              >
                Get Started for Free
                <FaArrowRight className="ml-2" />
              </button>
              <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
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
            
            <form onSubmit={handleContactSubmit} className="space-y-6">
              {formStatus.message && formStatus.message.includes('message') && (
                <div className={`p-4 rounded ${
                  formStatus.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {formStatus.message}
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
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
                    name="email"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="you@example.com"
                    required 
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Your Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  rows="4" 
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="How can we help you?"
                  required
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold text-white mb-4">Subscribe to our newsletter</h3>
        <p className="text-gray-400 mb-4">Get the latest updates and news delivered to your inbox.</p>
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            name="newsletterEmail"
            placeholder="Enter your email"
            className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
          <button 
            type="submit"
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            Subscribe
          </button>
        </form>
        {formStatus.message && formStatus.message.includes('newsletter') && (
          <p className="mt-2 text-sm text-green-500">{formStatus.message}</p>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xl mr-3">
                  SL
                </div>
                <span className="text-xl font-bold text-white">SchoolLife</span>
              </div>
              <p className="text-gray-500 mt-4">
                Empowering educational institutions with innovative technology solutions for better learning outcomes and streamlined operations.
              </p>
              <div className="flex space-x-6 mt-6">
                {[
                  { icon: <FaFacebook />, label: 'Facebook' },
                  { icon: <FaTwitter />, label: 'Twitter' },
                  { icon: <FaLinkedin />, label: 'LinkedIn' },
                  { icon: <FaYoutube />, label: 'YouTube' }
                ].map((social, index) => (
                  <a 
                    key={index} 
                    href="#" 
                    className="text-gray-500 hover:text-blue-400 transition-colors"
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
                      className="text-gray-500 hover:text-blue-400 transition-colors"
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
                    <a href="#" className="text-gray-500 hover:text-blue-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Newsletter</h3>
              <p className="text-gray-500 mb-4">Subscribe to our newsletter for the latest updates and news.</p>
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