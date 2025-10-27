import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  PawPrint,
  Calendar,
  FileText,
  Bell,
  MessageCircle,
  User,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Activity,
  Syringe,
  Clock,
  AlertCircle,
  Heart,
  Utensils,
  TrendingUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import FloatingAIButton from '../components/FloatingAIButton';
import HealthTracker from './HealthTracker';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [pets, setPets] = useState([
    {
      id: 1,
      name: 'Max',
      type: 'Dog',
      breed: 'Golden Retriever',
      age: 3,
      weight: '30 kg',
      image: '🐕',
      lastCheckup: '2024-10-15',
      nextVaccination: '2025-01-20'
    },
    {
      id: 2,
      name: 'Luna',
      type: 'Cat',
      breed: 'Persian',
      age: 2,
      weight: '4 kg',
      image: '🐱',
      lastCheckup: '2024-09-20',
      nextVaccination: '2024-12-15'
    }
  ]);

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      petName: 'Max',
      doctor: 'Dr. Sarah Mitchell',
      date: '2024-11-15',
      time: '10:00 AM',
      type: 'Checkup',
      status: 'Upcoming'
    },
    {
      id: 2,
      petName: 'Luna',
      doctor: 'Dr. James Cooper',
      date: '2024-11-20',
      time: '2:30 PM',
      type: 'Vaccination',
      status: 'Upcoming'
    }
  ]);

  const [reminders, setReminders] = useState([
    {
      id: 1,
      title: 'Max - Vaccination Due',
      date: '2025-01-20',
      type: 'vaccination',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Luna - Deworming',
      date: '2024-12-01',
      type: 'medication',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Max - Grooming Appointment',
      date: '2024-11-25',
      type: 'grooming',
      priority: 'low'
    }
  ]);

  const [selectedPet, setSelectedPet] = useState(null);

  // Convert pet data to AI-compatible format
  const getAIPetProfile = (pet) => ({
    petId: pet.id.toString(),
    ownerId: user?.id || 'user1',
    name: pet.name,
    species: pet.type.toLowerCase(),
    breed: pet.breed,
    dob: new Date(new Date().setFullYear(new Date().getFullYear() - pet.age)).toISOString().split('T')[0],
    sex: 'unknown',
    neutered: true,
    weightKg: parseFloat(pet.weight) || 0,
    activityLevel: 'moderate',
    allergies: [],
    medicalConditions: [],
  });

  const sidebarItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'pets', icon: PawPrint, label: 'My Pets' },
    { id: 'health', icon: Heart, label: 'Health Tracker' },
    { id: 'appointments', icon: Calendar, label: 'Appointments' },
    { id: 'records', icon: FileText, label: 'Health Records' },
    { id: 'reminders', icon: Bell, label: 'Reminders' },
    { id: 'chat', icon: MessageCircle, label: 'Consultation' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  const handleLogout = () => {
    logout();
  };

  const renderHome = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-accent to-primary-accentLight rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-heading font-bold mb-2">Welcome back, {user?.name}! 👋</h2>
        <p className="text-white/90">Here's what's happening with your pets today</p>
      </div>

      {/* AI-Powered Insights Banner */}
      <div className="bg-gradient-to-r from-doctor/20 to-primary-accent/20 border border-primary-accent/30 rounded-xl p-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
            <TrendingUp className="text-white" size={24} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              🤖 VCAI Health Insights
            </h3>
            <p className="text-text-secondary text-sm mb-3">
              Your pets are doing great! Max's weight is stable, and Luna's vaccination is coming up soon. 
              Click on Health Tracker to get personalized diet plans and symptom checking powered by AI.
            </p>
            <button
              onClick={() => {
                setSelectedPet(pets[0]);
                setActiveTab('health');
              }}
              className="px-4 py-2 bg-primary-accent text-white rounded-lg hover:bg-primary-accentHover transition-colors text-sm font-medium"
            >
              View Health Tracker
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <PawPrint className="text-primary-accent" size={24} />
            <span className="text-3xl font-bold text-text-primary">{pets.length}</span>
          </div>
          <p className="text-text-secondary text-sm">Total Pets</p>
        </div>
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="text-blue-400" size={24} />
            <span className="text-3xl font-bold text-text-primary">{appointments.length}</span>
          </div>
          <p className="text-text-secondary text-sm">Upcoming Appointments</p>
        </div>
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <Bell className="text-yellow-400" size={24} />
            <span className="text-3xl font-bold text-text-primary">{reminders.length}</span>
          </div>
          <p className="text-text-secondary text-sm">Active Reminders</p>
        </div>
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800 cursor-pointer hover:border-primary-accent transition-colors"
             onClick={() => {
               setSelectedPet(pets[0]);
               setActiveTab('health');
             }}>
          <div className="flex items-center justify-between mb-2">
            <Heart className="text-green-400" size={24} />
            <span className="text-3xl font-bold text-text-primary">98%</span>
          </div>
          <p className="text-text-secondary text-sm">AI Health Score</p>
        </div>
      </div>

      {/* Next Appointment */}
      {appointments.length > 0 && (
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <h3 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
            <Clock className="mr-2 text-primary-accent" size={24} />
            Next Appointment
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-primary font-semibold text-lg">{appointments[0].petName} - {appointments[0].type}</p>
              <p className="text-text-secondary">with {appointments[0].doctor}</p>
              <p className="text-primary-accent font-medium mt-1">{appointments[0].date} at {appointments[0].time}</p>
            </div>
            <Link
              to="/appointments"
              className="px-6 py-3 gradient-bg text-white rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              View Details
            </Link>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Recent Pets</h3>
          <div className="space-y-4">
            {pets.slice(0, 3).map(pet => (
              <div key={pet.id} className="flex items-center space-x-4 p-4 bg-primary-bg rounded-lg hover:bg-primary-bg/70 transition-colors cursor-pointer">
                <div className="text-4xl">{pet.image}</div>
                <div className="flex-1">
                  <p className="text-text-primary font-semibold">{pet.name}</p>
                  <p className="text-text-secondary text-sm">{pet.breed} • {pet.age} years</p>
                </div>
                <Activity className="text-primary-accent" size={20} />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Upcoming Reminders</h3>
          <div className="space-y-4">
            {reminders.slice(0, 3).map(reminder => (
              <div key={reminder.id} className="flex items-center space-x-4 p-4 bg-primary-bg rounded-lg">
                <div className={`w-2 h-2 rounded-full ${
                  reminder.priority === 'high' ? 'bg-red-500' :
                  reminder.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                }`}></div>
                <div className="flex-1">
                  <p className="text-text-primary font-medium">{reminder.title}</p>
                  <p className="text-text-secondary text-sm">{reminder.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderPets = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-heading font-bold text-text-primary">My Pets</h2>
        <button className="px-6 py-3 gradient-bg text-white rounded-full font-medium btn-glow flex items-center space-x-2">
          <Plus size={20} />
          <span>Add New Pet</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map(pet => (
          <motion.div
            key={pet.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-primary-secondary p-6 rounded-xl border border-gray-800 card-hover"
          >
            <div className="text-center mb-4">
              <div className="text-6xl mb-3">{pet.image}</div>
              <h3 className="text-2xl font-semibold text-text-primary">{pet.name}</h3>
              <p className="text-primary-accent font-medium">{pet.breed}</p>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Type:</span>
                <span className="text-text-primary font-medium">{pet.type}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Age:</span>
                <span className="text-text-primary font-medium">{pet.age} years</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Weight:</span>
                <span className="text-text-primary font-medium">{pet.weight}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Last Checkup:</span>
                <span className="text-text-primary font-medium">{pet.lastCheckup}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Next Vaccination:</span>
                <span className="text-primary-accent font-medium">{pet.nextVaccination}</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 px-4 py-2 bg-primary-accent text-white rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2">
                <Edit size={16} />
                <span>Edit</span>
              </button>
              <button className="px-4 py-2 bg-error/20 text-error rounded-lg hover:bg-error/30 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-heading font-bold text-text-primary">Appointments</h2>
        <Link
          to="/appointments"
          className="px-6 py-3 gradient-bg text-white rounded-full font-medium btn-glow flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Book Appointment</span>
        </Link>
      </div>

      <div className="space-y-4">
        {appointments.map(appointment => (
          <div key={appointment.id} className="bg-primary-secondary p-6 rounded-xl border border-gray-800 hover:border-primary-accent transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-semibold text-text-primary">{appointment.petName}</h3>
                  <span className="px-3 py-1 bg-primary-accent/20 text-primary-accent rounded-full text-sm font-medium">
                    {appointment.status}
                  </span>
                </div>
                <p className="text-text-secondary mb-1">Type: <span className="text-text-primary">{appointment.type}</span></p>
                <p className="text-text-secondary mb-1">Doctor: <span className="text-text-primary">{appointment.doctor}</span></p>
                <p className="text-primary-accent font-medium">{appointment.date} at {appointment.time}</p>
              </div>
              <div className="flex flex-col space-y-2">
                <button className="px-6 py-2 bg-primary-accent text-white rounded-lg hover:opacity-90 transition-opacity">
                  Reschedule
                </button>
                <button className="px-6 py-2 bg-error/20 text-error rounded-lg hover:bg-error/30 transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return renderHome();
      case 'pets':
        return renderPets();
      case 'appointments':
        return renderAppointments();
      case 'records':
        return (
          <div className="text-center py-20">
            <FileText size={64} className="mx-auto text-text-secondary mb-4" />
            <h3 className="text-2xl font-semibold text-text-primary mb-2">Health Records</h3>
            <p className="text-text-secondary">View and manage your pet's medical history</p>
          </div>
        );
      case 'reminders':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-heading font-bold text-text-primary">Reminders</h2>
            <div className="space-y-4">
              {reminders.map(reminder => (
                <div key={reminder.id} className="bg-primary-secondary p-6 rounded-xl border border-gray-800 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      reminder.priority === 'high' ? 'bg-red-500' :
                      reminder.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    <div>
                      <p className="text-text-primary font-semibold">{reminder.title}</p>
                      <p className="text-text-secondary text-sm">{reminder.date}</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-primary-accent text-white rounded-lg hover:opacity-90 transition-opacity">
                    Mark Done
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'health':
        return selectedPet ? (
          <HealthTracker petProfile={getAIPetProfile(selectedPet)} />
        ) : (
          <div className="text-center py-20">
            <Heart size={64} className="mx-auto text-text-secondary mb-4" />
            <h3 className="text-2xl font-heading font-bold text-text-primary mb-2">
              Select a Pet
            </h3>
            <p className="text-text-secondary mb-6">
              Choose a pet to view their health tracker
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {pets.map(pet => (
                <button
                  key={pet.id}
                  onClick={() => {
                    setSelectedPet(pet);
                    setActiveTab('health');
                  }}
                  className="bg-primary-secondary p-6 rounded-xl hover:bg-primary-accent/10 transition-all border border-gray-800 hover:border-primary-accent"
                >
                  <div className="text-4xl mb-3">{pet.image}</div>
                  <h4 className="text-lg font-semibold text-text-primary">{pet.name}</h4>
                  <p className="text-sm text-text-secondary">{pet.breed}</p>
                </button>
              ))}
            </div>
          </div>
        );
      case 'chat':
        return (
          <div className="text-center py-20">
            <MessageCircle size={64} className="mx-auto text-text-secondary mb-4" />
            <h3 className="text-2xl font-semibold text-text-primary mb-2">Consultation</h3>
            <p className="text-text-secondary mb-6">Connect with veterinarians via chat or video</p>
            <Link
              to="/chat"
              className="inline-block px-8 py-3 gradient-bg text-white rounded-full font-medium btn-glow"
            >
              Start Consultation
            </Link>
          </div>
        );
      case 'profile':
        return (
          <div className="max-w-2xl">
            <h2 className="text-3xl font-heading font-bold text-text-primary mb-6">Profile Settings</h2>
            <div className="bg-primary-secondary p-8 rounded-xl border border-gray-800 space-y-6">
              <div>
                <label className="block text-text-primary font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue={user?.name}
                  className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary"
                />
              </div>
              <div>
                <label className="block text-text-primary font-medium mb-2">Email</label>
                <input
                  type="email"
                  defaultValue={user?.email}
                  className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary"
                />
              </div>
              <div>
                <label className="block text-text-primary font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  placeholder="+1 (234) 567-890"
                  className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary"
                />
              </div>
              <button className="w-full py-3 gradient-bg text-white rounded-xl font-medium btn-glow">
                Save Changes
              </button>
            </div>
          </div>
        );
      default:
        return renderHome();
    }
  };

  return (
    <div className="min-h-screen bg-primary-bg pt-20">
      {/* Floating AI Assistant */}
      {selectedPet && <FloatingAIButton petProfile={getAIPetProfile(selectedPet)} />}
      
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 bg-primary-secondary border-r border-gray-800 min-h-screen fixed left-0 top-20">
          <div className="p-6 space-y-2">
            {sidebarItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id
                    ? 'bg-primary-accent text-white'
                    : 'text-text-secondary hover:bg-primary-bg hover:text-primary-accent'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-error hover:bg-error/10 transition-all mt-4"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-primary-secondary border-t border-gray-800 px-4 py-3 z-40">
        <div className="flex justify-around">
          {sidebarItems.slice(0, 5).map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center space-y-1 ${
                activeTab === item.id ? 'text-primary-accent' : 'text-text-secondary'
              }`}
            >
              <item.icon size={24} />
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
