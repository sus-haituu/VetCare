import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  Star, 
  Shield, 
  Heart, 
  Video, 
  FileText, 
  Bell,
  Stethoscope,
  Syringe,
  Activity,
  Phone,
  MapPin,
  ChevronRight,
  Award,
  Users,
  CheckCircle
} from 'lucide-react';

const Home = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const features = [
    {
      icon: Shield,
      title: 'Licensed Vets',
      description: 'All our veterinarians are certified and experienced professionals dedicated to your pet\'s health.'
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock access to veterinary care whenever your pet needs it most.'
    },
    {
      icon: Star,
      title: '5-Star Rated',
      description: 'Trusted by thousands of pet owners with consistently excellent reviews and outcomes.'
    }
  ];

  const services = [
    {
      icon: Stethoscope,
      title: 'Pet Health Checkups',
      description: 'Comprehensive health examinations to keep your pet in optimal condition.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Phone,
      title: 'Emergency Care',
      description: 'Immediate assistance for urgent pet health situations, available 24/7.',
      color: 'from-red-500 to-rose-500'
    },
    {
      icon: Video,
      title: 'Online Consultation',
      description: 'Connect with vets via video, voice, or chat from the comfort of your home.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Syringe,
      title: 'Vaccinations',
      description: 'Keep your pet protected with up-to-date vaccination schedules and reminders.',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: Activity,
      title: 'Pet Nutrition Advice',
      description: 'Expert guidance on diet and nutrition tailored to your pet\'s specific needs.',
      color: 'from-orange-500 to-amber-500'
    },
    {
      icon: FileText,
      title: 'Health Records',
      description: 'Digital health records accessible anytime, with vaccination and treatment history.',
      color: 'from-teal-500 to-cyan-500'
    }
  ];

  const veterinarians = [
    {
      name: 'Dr. Sarah Mitchell',
      specialization: 'Small Animal Medicine',
      experience: '12 years',
      rating: 4.9,
      image: '👩‍⚕️'
    },
    {
      name: 'Dr. James Cooper',
      specialization: 'Emergency & Critical Care',
      experience: '15 years',
      rating: 5.0,
      image: '👨‍⚕️'
    },
    {
      name: 'Dr. Emily Rodriguez',
      specialization: 'Surgery & Orthopedics',
      experience: '10 years',
      rating: 4.8,
      image: '👩‍⚕️'
    }
  ];

  const testimonials = [
    {
      name: 'Jessica Thompson',
      pet: 'Max (Golden Retriever)',
      text: 'VetCare saved Max\'s life during an emergency. The 24/7 availability and quick response were incredible!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      pet: 'Luna (Persian Cat)',
      text: 'The online consultation feature is amazing. Dr. Mitchell provided excellent care and advice for Luna.',
      rating: 5
    },
    {
      name: 'Amanda Williams',
      pet: 'Rocky (Beagle)',
      text: 'Best veterinary service I\'ve used. The health records system keeps everything organized and accessible.',
      rating: 5
    }
  ];

  const stats = [
    { icon: Users, value: '50K+', label: 'Happy Pet Owners' },
    { icon: Award, value: '200+', label: 'Licensed Vets' },
    { icon: Heart, value: '100K+', label: 'Pets Treated' },
    { icon: Star, value: '4.9', label: 'Average Rating' }
  ];

  return (
    <div className="min-h-screen bg-primary-bg">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(22, 163, 74, 0.3) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="inline-block px-4 py-2 bg-primary-accent/10 border border-primary-accent/30 rounded-full text-primary-accent text-sm font-medium mb-6">
                🐾 Premier Veterinary Care Platform
              </span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-heading font-bold text-text-primary mb-6 leading-tight"
            >
              Expert Veterinary Care,
              <br />
              <span className="gradient-text">Wherever You Are</span>
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-xl md:text-2xl text-text-secondary mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              Instant access to licensed vets, emergency help, and trusted health resources — anytime, anywhere.
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Link
                to="/appointments"
                className="px-8 py-4 gradient-bg text-white rounded-full font-semibold text-lg btn-glow inline-flex items-center justify-center space-x-2"
              >
                <Calendar size={24} />
                <span>Schedule Consultation</span>
              </Link>
              <a
                href="#emergency"
                className="px-8 py-4 bg-transparent border-2 border-primary-accent text-primary-accent rounded-full font-semibold text-lg hover:bg-primary-accent hover:text-white transition-all duration-300 inline-flex items-center justify-center space-x-2"
              >
                <Phone size={24} />
                <span>Emergency Locator</span>
              </a>
            </motion.div>

            {/* Feature Badges */}
            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap justify-center gap-6 text-text-secondary"
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <feature.icon size={20} className="text-primary-accent" />
                  <span className="font-medium">{feature.title}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronRight size={32} className="text-primary-accent rotate-90" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-accent/10 rounded-full mb-4">
                  <stat.icon size={32} className="text-primary-accent" />
                </div>
                <div className="text-4xl font-bold text-text-primary mb-2">{stat.value}</div>
                <div className="text-text-secondary">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Overview Section */}
      <section id="features" className="py-20 bg-primary-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
              Why Choose <span className="gradient-text">VetCare</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Comprehensive veterinary care designed with your pet's health and your peace of mind in focus.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-primary-secondary p-8 rounded-2xl card-hover border border-gray-800"
              >
                <div className="w-16 h-16 bg-gradient-bg rounded-xl flex items-center justify-center mb-6">
                  <feature.icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-text-primary mb-3">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-primary-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Comprehensive veterinary services tailored to meet all your pet's healthcare needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-primary-bg p-6 rounded-xl card-hover border border-gray-800 group"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <service.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">{service.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">{service.description}</p>
                <button className="text-primary-accent hover:text-primary-accentLight font-medium text-sm inline-flex items-center space-x-1">
                  <span>Learn More</span>
                  <ChevronRight size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Veterinarians Section */}
      <section id="veterinarians" className="py-20 bg-primary-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
              Meet Our <span className="gradient-text">Veterinarians</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Experienced, caring professionals dedicated to your pet's wellbeing.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {veterinarians.map((vet, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-primary-secondary p-6 rounded-2xl card-hover border border-gray-800 text-center"
              >
                <div className="text-6xl mb-4">{vet.image}</div>
                <h3 className="text-2xl font-semibold text-text-primary mb-2">{vet.name}</h3>
                <p className="text-primary-accent font-medium mb-2">{vet.specialization}</p>
                <p className="text-text-secondary text-sm mb-4">{vet.experience} Experience</p>
                <div className="flex items-center justify-center space-x-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < Math.floor(vet.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
                    />
                  ))}
                  <span className="text-text-primary ml-2 font-semibold">{vet.rating}</span>
                </div>
                <Link
                  to="/appointments"
                  className="w-full px-6 py-3 gradient-bg text-white rounded-full font-medium hover:opacity-90 transition-opacity inline-block"
                >
                  Book Now
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-primary-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
              What Pet Owners <span className="gradient-text">Say</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Trusted by thousands of pet owners across the country.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-primary-bg p-8 rounded-2xl border border-gray-800"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-text-secondary leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-gray-800 pt-4">
                  <p className="text-text-primary font-semibold">{testimonial.name}</p>
                  <p className="text-text-secondary text-sm">{testimonial.pet}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Care Section */}
      <section id="emergency" className="py-20 bg-primary-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-red-900/30 to-primary-secondary border border-red-500/30 rounded-3xl p-12 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-red-500/20 rounded-full mb-6">
                <Phone size={40} className="text-red-400" />
              </div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
                Emergency Care Available 24/7
              </h2>
              <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
                When your pet needs immediate help, we're here. Connect with emergency veterinarians instantly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+1234567890"
                  className="px-8 py-4 bg-red-500 text-white rounded-full font-semibold text-lg hover:bg-red-600 transition-colors inline-flex items-center justify-center space-x-2"
                >
                  <Phone size={24} />
                  <span>Call Emergency: +1 (234) 567-890</span>
                </a>
                <button className="px-8 py-4 bg-transparent border-2 border-red-500 text-red-400 rounded-full font-semibold text-lg hover:bg-red-500 hover:text-white transition-all duration-300 inline-flex items-center justify-center space-x-2">
                  <MapPin size={24} />
                  <span>Find Nearest Hospital</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-6">
              Ready to Give Your Pet the Best Care?
            </h2>
            <p className="text-xl text-text-secondary mb-8">
              Join thousands of pet owners who trust VetCare for their pet's health and wellbeing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="px-8 py-4 gradient-bg text-white rounded-full font-semibold text-lg btn-glow inline-flex items-center justify-center space-x-2"
              >
                <span>Get Started Free</span>
                <ChevronRight size={24} />
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 bg-transparent border-2 border-primary-accent text-primary-accent rounded-full font-semibold text-lg hover:bg-primary-accent hover:text-white transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
