import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+1 (234) 567-890', 'Emergency: +1 (234) 567-999'],
      color: 'text-primary-accent'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@vetcare.com', 'support@vetcare.com'],
      color: 'text-blue-400'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: ['123 Pet Care Avenue', 'Veterinary District, VC 12345'],
      color: 'text-purple-400'
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Mon-Fri: 8:00 AM - 8:00 PM', 'Sat-Sun: 9:00 AM - 6:00 PM'],
      color: 'text-yellow-400'
    }
  ];

  return (
    <div className="min-h-screen bg-primary-bg pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-text-primary mb-4">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-primary-secondary p-8 rounded-2xl border border-gray-800"
            >
              <h2 className="text-2xl font-semibold text-text-primary mb-6 flex items-center">
                <MessageSquare className="mr-3 text-primary-accent" size={28} />
                Send us a Message
              </h2>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-primary-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send size={40} className="text-primary-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-primary mb-2">Message Sent!</h3>
                  <p className="text-text-secondary">
                    Thank you for contacting us. We'll get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-text-primary font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary placeholder-text-secondary focus:border-primary-accent"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-text-primary font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary placeholder-text-secondary focus:border-primary-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-text-primary font-medium mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (234) 567-890"
                        className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary placeholder-text-secondary focus:border-primary-accent"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-text-primary font-medium mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary focus:border-primary-accent"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="appointment">Appointment Question</option>
                        <option value="emergency">Emergency</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-text-primary font-medium mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      placeholder="Tell us how we can help you..."
                      className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary placeholder-text-secondary focus:border-primary-accent resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 gradient-bg text-white rounded-xl font-semibold text-lg btn-glow flex items-center justify-center space-x-2"
                  >
                    <Send size={20} />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </motion.div>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-primary-secondary p-6 rounded-2xl border border-gray-800"
            >
              <h3 className="text-xl font-semibold text-text-primary mb-6">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-primary-bg rounded-lg flex items-center justify-center flex-shrink-0 ${info.color}`}>
                      <info.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-text-primary font-semibold mb-1">{info.title}</h4>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-text-secondary text-sm">{detail}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-primary-secondary p-6 rounded-2xl border border-gray-800"
            >
              <h3 className="text-xl font-semibold text-text-primary mb-4">Follow Us</h3>
              <div className="grid grid-cols-4 gap-3">
                {['facebook-f', 'twitter', 'instagram', 'linkedin-in'].map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-12 h-12 bg-primary-bg rounded-lg flex items-center justify-center text-text-secondary hover:text-primary-accent hover:bg-primary-accent/10 transition-all"
                  >
                    <i className={`fab fa-${social}`}></i>
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Emergency Notice */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-red-900/30 to-primary-secondary p-6 rounded-2xl border border-red-500/30"
            >
              <h3 className="text-xl font-semibold text-text-primary mb-2 flex items-center">
                <Phone className="mr-2 text-red-400" size={24} />
                Emergency?
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                For urgent pet emergencies, call our 24/7 hotline immediately.
              </p>
              <a
                href="tel:+1234567999"
                className="block w-full py-3 bg-red-500 text-white rounded-lg font-semibold text-center hover:bg-red-600 transition-colors"
              >
                Call Emergency: +1 (234) 567-999
              </a>
            </motion.div>
          </div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-primary-secondary p-6 rounded-2xl border border-gray-800"
        >
          <h3 className="text-2xl font-semibold text-text-primary mb-4">Visit Us</h3>
          <div className="w-full h-96 bg-primary-bg rounded-xl flex items-center justify-center">
            <div className="text-center">
              <MapPin size={64} className="mx-auto text-text-secondary mb-4" />
              <p className="text-text-secondary">Map integration placeholder</p>
              <p className="text-text-secondary text-sm mt-2">123 Pet Care Avenue, Veterinary District, VC 12345</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
