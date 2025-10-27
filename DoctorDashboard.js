import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Home,
  Calendar,
  Users,
  FileText,
  User,
  LogOut,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  Activity,
  Download,
  Upload,
  Search
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DoctorDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home');

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      petName: 'Max',
      ownerName: 'Jessica Thompson',
      date: '2024-11-15',
      time: '10:00 AM',
      type: 'Checkup',
      status: 'Pending'
    },
    {
      id: 2,
      petName: 'Luna',
      ownerName: 'Michael Chen',
      date: '2024-11-15',
      time: '11:30 AM',
      type: 'Vaccination',
      status: 'Confirmed'
    },
    {
      id: 3,
      petName: 'Rocky',
      ownerName: 'Amanda Williams',
      date: '2024-11-15',
      time: '2:00 PM',
      type: 'Emergency',
      status: 'Pending'
    },
    {
      id: 4,
      petName: 'Bella',
      ownerName: 'David Brown',
      date: '2024-11-16',
      time: '9:00 AM',
      type: 'Surgery Consultation',
      status: 'Confirmed'
    }
  ]);

  const [patients, setPatients] = useState([
    {
      id: 1,
      petName: 'Max',
      ownerName: 'Jessica Thompson',
      species: 'Dog',
      breed: 'Golden Retriever',
      age: 3,
      lastVisit: '2024-10-15',
      condition: 'Healthy'
    },
    {
      id: 2,
      petName: 'Luna',
      ownerName: 'Michael Chen',
      species: 'Cat',
      breed: 'Persian',
      age: 2,
      lastVisit: '2024-09-20',
      condition: 'Under Treatment'
    },
    {
      id: 3,
      petName: 'Rocky',
      ownerName: 'Amanda Williams',
      species: 'Dog',
      breed: 'Beagle',
      age: 5,
      lastVisit: '2024-11-01',
      condition: 'Healthy'
    }
  ]);

  const weeklyData = [
    { day: 'Mon', appointments: 12 },
    { day: 'Tue', appointments: 15 },
    { day: 'Wed', appointments: 10 },
    { day: 'Thu', appointments: 18 },
    { day: 'Fri', appointments: 14 },
    { day: 'Sat', appointments: 8 },
    { day: 'Sun', appointments: 5 }
  ];

  const monthlyData = [
    { month: 'Jan', patients: 45 },
    { month: 'Feb', patients: 52 },
    { month: 'Mar', patients: 48 },
    { month: 'Apr', patients: 61 },
    { month: 'May', patients: 55 },
    { month: 'Jun', patients: 67 }
  ];

  const sidebarItems = [
    { id: 'home', icon: Home, label: 'Dashboard' },
    { id: 'appointments', icon: Calendar, label: 'Appointments' },
    { id: 'patients', icon: Users, label: 'Patients' },
    { id: 'reports', icon: FileText, label: 'Reports' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  const handleApprove = (id) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status: 'Confirmed' } : apt
    ));
  };

  const handleCancel = (id) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status: 'Cancelled' } : apt
    ));
  };

  const handleLogout = () => {
    logout();
  };

  const renderHome = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-doctor to-cyan-600 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-heading font-bold mb-2">Welcome, Dr. {user?.name}! 👨‍⚕️</h2>
        <p className="text-white/90">Here's your practice overview for today</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="text-doctor" size={24} />
            <span className="text-3xl font-bold text-text-primary">
              {appointments.filter(a => a.status !== 'Cancelled').length}
            </span>
          </div>
          <p className="text-text-secondary text-sm">Today's Appointments</p>
        </div>
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <Users className="text-blue-400" size={24} />
            <span className="text-3xl font-bold text-text-primary">{patients.length}</span>
          </div>
          <p className="text-text-secondary text-sm">Total Patients</p>
        </div>
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <Clock className="text-yellow-400" size={24} />
            <span className="text-3xl font-bold text-text-primary">
              {appointments.filter(a => a.status === 'Pending').length}
            </span>
          </div>
          <p className="text-text-secondary text-sm">Pending Approvals</p>
        </div>
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="text-green-400" size={24} />
            <span className="text-3xl font-bold text-text-primary">92%</span>
          </div>
          <p className="text-text-secondary text-sm">Success Rate</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Weekly Appointments</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="day" stroke="#B3B3B3" />
              <YAxis stroke="#B3B3B3" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '8px' }}
                labelStyle={{ color: '#FFFFFF' }}
              />
              <Bar dataKey="appointments" fill="#14B8A6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Monthly Patient Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="month" stroke="#B3B3B3" />
              <YAxis stroke="#B3B3B3" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '8px' }}
                labelStyle={{ color: '#FFFFFF' }}
              />
              <Line type="monotone" dataKey="patients" stroke="#14B8A6" strokeWidth={3} dot={{ fill: '#14B8A6', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Today's Schedule */}
      <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Today's Schedule</h3>
        <div className="space-y-3">
          {appointments.slice(0, 3).map(appointment => (
            <div key={appointment.id} className="flex items-center justify-between p-4 bg-primary-bg rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-doctor/20 rounded-full flex items-center justify-center">
                  <Clock className="text-doctor" size={20} />
                </div>
                <div>
                  <p className="text-text-primary font-semibold">{appointment.time} - {appointment.petName}</p>
                  <p className="text-text-secondary text-sm">{appointment.ownerName} • {appointment.type}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                appointment.status === 'Confirmed' ? 'bg-green-500/20 text-green-400' :
                appointment.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                {appointment.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-heading font-bold text-text-primary">Appointments</h2>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
            <input
              type="text"
              placeholder="Search appointments..."
              className="pl-10 pr-4 py-2 bg-primary-secondary border border-gray-700 rounded-lg text-text-primary placeholder-text-secondary focus:border-doctor"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {appointments.map(appointment => (
          <motion.div
            key={appointment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-primary-secondary p-6 rounded-xl border border-gray-800 hover:border-doctor transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-semibold text-text-primary">{appointment.petName}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    appointment.status === 'Confirmed' ? 'bg-green-500/20 text-green-400' :
                    appointment.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {appointment.status}
                  </span>
                </div>
                <p className="text-text-secondary mb-1">Owner: <span className="text-text-primary">{appointment.ownerName}</span></p>
                <p className="text-text-secondary mb-1">Type: <span className="text-text-primary">{appointment.type}</span></p>
                <p className="text-doctor font-medium">{appointment.date} at {appointment.time}</p>
              </div>
              <div className="flex flex-col space-y-2">
                {appointment.status === 'Pending' && (
                  <>
                    <button
                      onClick={() => handleApprove(appointment.id)}
                      className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-2"
                    >
                      <CheckCircle size={16} />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => handleCancel(appointment.id)}
                      className="px-6 py-2 bg-error/20 text-error rounded-lg hover:bg-error/30 transition-colors flex items-center space-x-2"
                    >
                      <XCircle size={16} />
                      <span>Cancel</span>
                    </button>
                  </>
                )}
                {appointment.status === 'Confirmed' && (
                  <button className="px-6 py-2 bg-doctor text-white rounded-lg hover:opacity-90 transition-opacity">
                    View Details
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderPatients = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-heading font-bold text-text-primary">Patients</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
          <input
            type="text"
            placeholder="Search patients..."
            className="pl-10 pr-4 py-2 bg-primary-secondary border border-gray-700 rounded-lg text-text-primary placeholder-text-secondary focus:border-doctor"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {patients.map(patient => (
          <div key={patient.id} className="bg-primary-secondary p-6 rounded-xl border border-gray-800 hover:border-doctor transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-doctor/20 rounded-full flex items-center justify-center text-3xl">
                  {patient.species === 'Dog' ? '🐕' : '🐱'}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text-primary">{patient.petName}</h3>
                  <p className="text-text-secondary">Owner: {patient.ownerName}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm">
                    <span className="text-text-secondary">{patient.breed}</span>
                    <span className="text-text-secondary">•</span>
                    <span className="text-text-secondary">{patient.age} years</span>
                    <span className="text-text-secondary">•</span>
                    <span className={`font-medium ${
                      patient.condition === 'Healthy' ? 'text-green-400' : 'text-yellow-400'
                    }`}>
                      {patient.condition}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col space-y-2">
                <button className="px-6 py-2 bg-doctor text-white rounded-lg hover:opacity-90 transition-opacity">
                  View Records
                </button>
                <button className="px-6 py-2 bg-primary-bg text-text-primary rounded-lg hover:bg-primary-accent hover:text-white transition-all">
                  Add Notes
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-heading font-bold text-text-primary">Reports & Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Generate Report</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-text-primary font-medium mb-2">Report Type</label>
              <select className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary">
                <option>Patient Summary</option>
                <option>Appointment History</option>
                <option>Treatment Records</option>
                <option>Vaccination Schedule</option>
              </select>
            </div>
            <div>
              <label className="block text-text-primary font-medium mb-2">Date Range</label>
              <input
                type="date"
                className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary"
              />
            </div>
            <button className="w-full py-3 gradient-bg text-white rounded-xl font-medium btn-glow flex items-center justify-center space-x-2">
              <Download size={20} />
              <span>Generate & Download</span>
            </button>
          </div>
        </div>

        <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Upload Documents</h3>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-700 rounded-xl p-8 text-center hover:border-doctor transition-colors cursor-pointer">
              <Upload size={48} className="mx-auto text-text-secondary mb-3" />
              <p className="text-text-primary font-medium mb-1">Click to upload</p>
              <p className="text-text-secondary text-sm">or drag and drop files here</p>
            </div>
            <button className="w-full py-3 bg-doctor text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
              Upload Files
            </button>
          </div>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-primary-secondary p-6 rounded-xl border border-gray-800">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Recent Reports</h3>
        <div className="space-y-3">
          {['Patient Summary - October 2024', 'Vaccination Records - Q3 2024', 'Treatment Analysis - September 2024'].map((report, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-primary-bg rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="text-doctor" size={20} />
                <span className="text-text-primary">{report}</span>
              </div>
              <button className="px-4 py-2 bg-doctor/20 text-doctor rounded-lg hover:bg-doctor hover:text-white transition-all flex items-center space-x-2">
                <Download size={16} />
                <span>Download</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-heading font-bold text-text-primary mb-6">Doctor Profile</h2>
      <div className="bg-primary-secondary p-8 rounded-xl border border-gray-800 space-y-6">
        <div className="text-center mb-6">
          <div className="w-24 h-24 bg-doctor/20 rounded-full flex items-center justify-center text-5xl mx-auto mb-4">
            👨‍⚕️
          </div>
          <h3 className="text-2xl font-semibold text-text-primary">Dr. {user?.name}</h3>
          <p className="text-doctor">Veterinary Specialist</p>
        </div>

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
          <label className="block text-text-primary font-medium mb-2">Specialization</label>
          <input
            type="text"
            placeholder="e.g., Small Animal Medicine"
            className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary"
          />
        </div>
        <div>
          <label className="block text-text-primary font-medium mb-2">Years of Experience</label>
          <input
            type="number"
            placeholder="e.g., 10"
            className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary"
          />
        </div>
        <div>
          <label className="block text-text-primary font-medium mb-2">Bio</label>
          <textarea
            rows="4"
            placeholder="Tell us about yourself..."
            className="w-full px-4 py-3 bg-primary-bg border border-gray-700 rounded-xl text-text-primary"
          ></textarea>
        </div>
        <button className="w-full py-3 gradient-bg text-white rounded-xl font-medium btn-glow">
          Save Changes
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return renderHome();
      case 'appointments':
        return renderAppointments();
      case 'patients':
        return renderPatients();
      case 'reports':
        return renderReports();
      case 'profile':
        return renderProfile();
      default:
        return renderHome();
    }
  };

  return (
    <div className="min-h-screen bg-primary-bg pt-20">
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
                    ? 'bg-doctor text-white'
                    : 'text-text-secondary hover:bg-primary-bg hover:text-doctor'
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
          {sidebarItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center space-y-1 ${
                activeTab === item.id ? 'text-doctor' : 'text-text-secondary'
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

export default DoctorDashboard;
