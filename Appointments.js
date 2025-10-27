import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Star, CheckCircle, User, Mail, Phone, MessageSquare } from 'lucide-react';

const Appointments = () => {
  const [selectedVet, setSelectedVet] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const veterinarians = [
    {
      id: 1,
      name: 'Dr. Sarah Mitchell',
      specialization: 'Small Animal Medicine',
      experience: '12 years',
      rating: 4.9,
      image: '👩‍⚕️',
      availability: ['Morning', 'Afternoon'],
      price: '$75'
    },
    {
      id: 2,
      name: 'Dr. James Cooper',
      specialization: 'Emergency & Critical Care',
      experience: '15 years',
      rating: 5.0,
      image: '👨‍⚕️',
      availability: ['Morning', 'Afternoon', 'Evening'],
      price: '$85'
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialization: 'Surgery & Orthopedics',
      experience: '10 years',
      rating: 4.8,
      image: '👩‍⚕️',
      availability: ['Afternoon', 'Evening'],
      price: '$90'
    },
    {
      id: 4,
      name: 'Dr. Michael Chang',
      specialization: 'Exotic Animals',
      experience: '8 years',
      rating: 4.7,
      image: '👨‍⚕️',
      availability: ['Morning'],
      price: '$80'
    }
  ];

  const timeSlots = {
    Morning: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'],
    Afternoon: ['1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'],
    Evening: ['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM']
  };

  const handleBooking = (e) => {
    e.preventDefault();
    setShowConfirmation(true);
  };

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
            Book an <span className="gradient-text">Appointment</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Choose your preferred veterinarian and schedule a consultation at your convenience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Veterinarian Selection */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-semibold text-text-primary mb-4">Select a Veterinarian</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {veterinarians.map((vet) => (
                <motion.div
                  key={vet.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={() => setSelectedVet(vet)}
                  className={`bg-primary-secondary p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedVet?.id === vet.id
                      ? 'border-primary-accent shadow-glow'
                      : 'border-gray-800 hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-5xl">{vet.image}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-text-primary mb-1">{vet.name}</h3>
                      <p className="text-primary-accent text-sm font-medium mb-2">{vet.specialization}</p>
                      <div className="flex items-center space-x-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={i < Math.floor(vet.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
                          />
                        ))}
                        <span className="text-text-primary ml-2 text-sm font-semibold">{vet.rating}</span>
                      </div>
                      <p className="text-text-secondary text-sm mb-2">{vet.experience} Experience</p>
                      <div className="flex items-center justify-between">
                        <span className="text-text-primary font-semibold text-lg">{vet.price}</span>
                        {selectedVet?.id === vet.id && (
                          <CheckCircle className="text-primary-accent" size={24} />
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Date and Time Selection */}
            {selectedVet && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-primary-secondary p-6 rounded-xl border border-gray-800"
              >
                <h3 className="text-xl font-semibold text-text-primary mb-4">Select Date & Time</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-text-primary font-medium mb-2">
                      <Calendar className="inline mr-2" size={18} />
                      Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary focus:border-primary-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-text-primary font-medium mb-2">
                      <Clock className="inline mr-2" size={18} />
                      Preferred Time
                    </label>
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary focus:border-primary-accent"
                    >
                      <option value="">Select time slot</option>
                      {selectedVet.availability.map(period => (
                        <optgroup key={period} label={period}>
                          {timeSlots[period].map(time => (
                            <option key={time} value={time}>{time}</option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Available Time Slots */}
                {selectedDate && (
                  <div>
                    <p className="text-text-primary font-medium mb-3">Available Slots</p>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                      {selectedVet.availability.flatMap(period => 
                        timeSlots[period].map(time => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`px-4 py-2 rounded-lg border transition-all ${
                              selectedTime === time
                                ? 'bg-primary-accent text-white border-primary-accent'
                                : 'bg-primary-bg text-text-secondary border-gray-700 hover:border-primary-accent'
                            }`}
                          >
                            {time}
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800 sticky top-24">
              <h3 className="text-xl font-semibold text-text-primary mb-6">Booking Summary</h3>
              
              {selectedVet ? (
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-3 pb-4 border-b border-gray-700">
                    <div className="text-4xl">{selectedVet.image}</div>
                    <div>
                      <p className="text-text-primary font-semibold">{selectedVet.name}</p>
                      <p className="text-text-secondary text-sm">{selectedVet.specialization}</p>
                    </div>
                  </div>
                  
                  {selectedDate && (
                    <div className="flex items-center justify-between py-2">
                      <span className="text-text-secondary">Date:</span>
                      <span className="text-text-primary font-medium">{selectedDate}</span>
                    </div>
                  )}
                  
                  {selectedTime && (
                    <div className="flex items-center justify-between py-2">
                      <span className="text-text-secondary">Time:</span>
                      <span className="text-text-primary font-medium">{selectedTime}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between py-2 border-t border-gray-700 pt-4">
                    <span className="text-text-primary font-semibold">Consultation Fee:</span>
                    <span className="text-primary-accent font-bold text-xl">{selectedVet.price}</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar size={48} className="mx-auto text-text-secondary mb-3" />
                  <p className="text-text-secondary">Select a veterinarian to continue</p>
                </div>
              )}

              {selectedVet && selectedDate && selectedTime && (
                <form onSubmit={handleBooking} className="space-y-4">
                  <div>
                    <label className="block text-text-primary font-medium mb-2 text-sm">
                      <User className="inline mr-1" size={16} />
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-2 bg-primary-bg border border-gray-700 rounded-lg text-text-primary text-sm focus:border-primary-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-text-primary font-medium mb-2 text-sm">
                      <Mail className="inline mr-1" size={16} />
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-2 bg-primary-bg border border-gray-700 rounded-lg text-text-primary text-sm focus:border-primary-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-text-primary font-medium mb-2 text-sm">
                      <Phone className="inline mr-1" size={16} />
                      Phone
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (234) 567-890"
                      className="w-full px-4 py-2 bg-primary-bg border border-gray-700 rounded-lg text-text-primary text-sm focus:border-primary-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-text-primary font-medium mb-2 text-sm">
                      <MessageSquare className="inline mr-1" size={16} />
                      Notes (Optional)
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Any specific concerns or questions..."
                      className="w-full px-4 py-2 bg-primary-bg border border-gray-700 rounded-lg text-text-primary text-sm focus:border-primary-accent"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 gradient-bg text-white rounded-xl font-semibold btn-glow"
                  >
                    Confirm Booking
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Confirmation Modal */}
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setShowConfirmation(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-primary-secondary p-8 rounded-2xl max-w-md w-full border border-primary-accent"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="w-20 h-20 bg-primary-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={48} className="text-primary-accent" />
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-2">Booking Confirmed!</h3>
                <p className="text-text-secondary mb-6">
                  Your appointment with {selectedVet?.name} has been scheduled for {selectedDate} at {selectedTime}.
                </p>
                <p className="text-text-secondary text-sm mb-6">
                  A confirmation email has been sent to your inbox with all the details.
                </p>
                <button
                  onClick={() => setShowConfirmation(false)}
                  className="w-full py-3 gradient-bg text-white rounded-xl font-semibold btn-glow"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Appointments;
