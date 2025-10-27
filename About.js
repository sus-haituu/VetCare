import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Target, Award, Users, Shield, Zap } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'We treat every pet with the love and attention they deserve, as if they were our own.'
    },
    {
      icon: Shield,
      title: 'Trust & Safety',
      description: 'Your pet\'s safety is our priority. All our vets are licensed and highly experienced.'
    },
    {
      icon: Zap,
      title: 'Quick Response',
      description: '24/7 availability ensures your pet gets help exactly when they need it most.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards of veterinary care and customer service.'
    }
  ];

  const team = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Chief Veterinarian',
      image: '👩‍⚕️',
      bio: 'Leading our team with 15+ years of experience in small animal medicine.'
    },
    {
      name: 'Dr. James Cooper',
      role: 'Emergency Care Specialist',
      image: '👨‍⚕️',
      bio: 'Expert in critical care with a passion for saving lives in emergency situations.'
    },
    {
      name: 'Dr. Emily Rodriguez',
      role: 'Surgical Director',
      image: '👩‍⚕️',
      bio: 'Specialized in advanced surgical procedures and orthopedic care.'
    },
    {
      name: 'Michael Chen',
      role: 'Technology Lead',
      image: '👨‍💼',
      bio: 'Building innovative solutions to make veterinary care more accessible.'
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Happy Pet Owners' },
    { number: '200+', label: 'Licensed Veterinarians' },
    { number: '100,000+', label: 'Pets Treated' },
    { number: '4.9/5', label: 'Average Rating' }
  ];

  return (
    <div className="min-h-screen bg-primary-bg pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-primary-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-text-primary mb-6">
              About <span className="gradient-text">VetCare</span>
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed">
              We're on a mission to make premium veterinary care accessible to every pet owner, 
              anywhere, anytime. Because every pet deserves the best care possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-primary-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <Target className="text-primary-accent" size={32} />
                <h2 className="text-3xl font-heading font-bold text-text-primary">Our Mission</h2>
              </div>
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                VetCare was founded with a simple yet powerful vision: to bridge the gap between 
                pet owners and quality veterinary care. We believe that distance, time, or 
                circumstances should never prevent a pet from receiving the care they need.
              </p>
              <p className="text-text-secondary text-lg leading-relaxed">
                Through innovative technology and a network of dedicated veterinary professionals, 
                we're making it easier than ever to ensure your pet's health and happiness.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary-secondary p-8 rounded-2xl border border-gray-800"
            >
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                    <div className="text-text-secondary text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-primary-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-heading font-bold text-text-primary mb-4">
              Our <span className="gradient-text">Values</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-primary-bg p-6 rounded-xl border border-gray-800 card-hover text-center"
              >
                <div className="w-16 h-16 bg-primary-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon size={32} className="text-primary-accent" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">{value.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-primary-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-heading font-bold text-text-primary mb-4">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Dedicated professionals committed to your pet's wellbeing
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-primary-secondary p-6 rounded-xl border border-gray-800 card-hover text-center"
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-semibold text-text-primary mb-1">{member.name}</h3>
                <p className="text-primary-accent font-medium mb-3 text-sm">{member.role}</p>
                <p className="text-text-secondary text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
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
            <h2 className="text-4xl font-heading font-bold text-text-primary mb-6">
              Join the VetCare Family
            </h2>
            <p className="text-xl text-text-secondary mb-8">
              Experience the difference that compassionate, accessible veterinary care can make.
            </p>
            <a
              href="/signup"
              className="inline-block px-8 py-4 gradient-bg text-white rounded-full font-semibold text-lg btn-glow"
            >
              Get Started Today
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
