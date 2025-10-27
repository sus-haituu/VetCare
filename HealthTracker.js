import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Calendar,
  Plus,
  AlertCircle,
  Heart,
  Weight,
  Utensils,
  FileText,
  Download,
  X,
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import aiService from '../services/aiService';

const HealthTracker = ({ petProfile }) => {
  const [healthLogs, setHealthLogs] = useState([]);
  const [healthScore, setHealthScore] = useState(85);
  const [showAddLog, setShowAddLog] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    loadHealthLogs();
  }, [petProfile]);

  useEffect(() => {
    if (healthLogs.length > 0) {
      // Calculate health score
      const score = aiService.calculateHealthScore(healthLogs);
      setHealthScore(score);

      // Prepare chart data
      const data = healthLogs.slice(-30).map(log => ({
        date: new Date(log.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        weight: log.weightKg || petProfile.weightKg,
        score: calculateLogScore(log),
      }));
      setChartData(data);
    }
  }, [healthLogs]);

  const loadHealthLogs = () => {
    // Load from localStorage (in production, fetch from API)
    const stored = localStorage.getItem(`health_logs_${petProfile.petId}`);
    if (stored) {
      setHealthLogs(JSON.parse(stored));
    } else {
      // Generate some sample data
      const sampleLogs = generateSampleLogs(petProfile);
      setHealthLogs(sampleLogs);
      localStorage.setItem(`health_logs_${petProfile.petId}`, JSON.stringify(sampleLogs));
    }
  };

  const saveHealthLog = (logData) => {
    const newLog = {
      entryId: `log_${Date.now()}`,
      petId: petProfile.petId,
      timestamp: new Date().toISOString(),
      ...logData,
    };

    const updated = [newLog, ...healthLogs];
    setHealthLogs(updated);
    localStorage.setItem(`health_logs_${petProfile.petId}`, JSON.stringify(updated));
    setShowAddLog(false);
  };

  const calculateLogScore = (log) => {
    let score = 100;
    if (log.appetite === 'reduced') score -= 10;
    if (log.stool !== 'normal') score -= 15;
    if (log.behavior === 'lethargic') score -= 20;
    if (log.symptoms && log.symptoms.length > 0) score -= log.symptoms.length * 10;
    return Math.max(0, score);
  };

  const exportHealthReport = () => {
    const report = `
VetCare Health Report - ${petProfile.name}
Generated: ${new Date().toLocaleDateString()}

Pet Information:
- Species: ${petProfile.species}
- Breed: ${petProfile.breed}
- Age: ${calculateAge(petProfile.dob)} years
- Current Weight: ${petProfile.weightKg} kg
- Health Score: ${healthScore}/100

Recent Health Logs (Last 30 days):
${healthLogs.slice(0, 30).map(log => `
Date: ${new Date(log.timestamp).toLocaleDateString()}
Weight: ${log.weightKg || petProfile.weightKg} kg
Appetite: ${log.appetite}
Stool: ${log.stool}
Behavior: ${log.behavior}
Symptoms: ${log.symptoms?.join(', ') || 'None'}
Notes: ${log.notes || 'None'}
---`).join('\n')}

Health Trends:
- Overall Health Score: ${healthScore}/100
- Weight Trend: ${analyzeWeightTrend()}
- Recent Issues: ${getRecentIssues()}
    `.trim();

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `health-report-${petProfile.name}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const calculateAge = (dob) => {
    if (!dob) return 0;
    const birthDate = new Date(dob);
    const today = new Date();
    return Math.floor((today - birthDate) / (365.25 * 24 * 60 * 60 * 1000));
  };

  const analyzeWeightTrend = () => {
    if (healthLogs.length < 2) return 'Stable';
    const recent = healthLogs.slice(0, 7).filter(log => log.weightKg);
    if (recent.length < 2) return 'Stable';
    
    const firstWeight = recent[recent.length - 1].weightKg;
    const lastWeight = recent[0].weightKg;
    const change = lastWeight - firstWeight;

    if (Math.abs(change) < 0.3) return 'Stable';
    return change > 0 ? `Gaining (${change.toFixed(1)}kg)` : `Losing (${Math.abs(change).toFixed(1)}kg)`;
  };

  const getRecentIssues = () => {
    const recentLogs = healthLogs.slice(0, 7);
    const issues = [];
    
    recentLogs.forEach(log => {
      if (log.symptoms && log.symptoms.length > 0) {
        issues.push(...log.symptoms);
      }
    });

    return issues.length > 0 ? [...new Set(issues)].join(', ') : 'None reported';
  };

  return (
    <div className="min-h-screen bg-primary-bg pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold text-text-primary mb-2">
            Health Tracker
          </h1>
          <p className="text-text-secondary">
            Monitor {petProfile.name}'s health and wellness over time
          </p>
        </div>

        {/* Health Score Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1 bg-primary-secondary rounded-xl p-6 border border-primary-accent/20"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text-primary">Health Score</h3>
              <Heart className="text-primary-accent" size={24} />
            </div>
            <div className="relative">
              <div className="text-5xl font-bold gradient-text mb-2">
                {healthScore}
              </div>
              <div className="text-sm text-text-secondary">out of 100</div>
              <div className="mt-4 h-2 bg-primary-bg rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${healthScore}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className={`h-full ${
                    healthScore >= 80 ? 'bg-green-500' : healthScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-primary-bg">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Status:</span>
                <span className={`font-semibold ${
                  healthScore >= 80 ? 'text-green-500' : healthScore >= 60 ? 'text-yellow-500' : 'text-red-500'
                }`}>
                  {healthScore >= 80 ? 'Excellent' : healthScore >= 60 ? 'Good' : 'Needs Attention'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 grid grid-cols-2 gap-4"
          >
            <div className="bg-primary-secondary rounded-xl p-6">
              <div className="flex items-center justify-between mb-2">
                <Weight className="text-primary-accent" size={20} />
                {analyzeWeightTrend().includes('Gaining') ? (
                  <TrendingUp className="text-green-500" size={20} />
                ) : analyzeWeightTrend().includes('Losing') ? (
                  <TrendingDown className="text-red-500" size={20} />
                ) : null}
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">
                {petProfile.weightKg} kg
              </div>
              <div className="text-sm text-text-secondary">
                {analyzeWeightTrend()}
              </div>
            </div>

            <div className="bg-primary-secondary rounded-xl p-6">
              <div className="flex items-center justify-between mb-2">
                <Activity className="text-primary-accent" size={20} />
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">
                {healthLogs.length}
              </div>
              <div className="text-sm text-text-secondary">
                Total Logs
              </div>
            </div>

            <div className="bg-primary-secondary rounded-xl p-6">
              <div className="flex items-center justify-between mb-2">
                <Utensils className="text-primary-accent" size={20} />
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">
                {healthLogs.filter(log => log.appetite === 'normal').length}
              </div>
              <div className="text-sm text-text-secondary">
                Normal Appetite Days
              </div>
            </div>

            <div className="bg-primary-secondary rounded-xl p-6">
              <div className="flex items-center justify-between mb-2">
                <AlertCircle className="text-primary-accent" size={20} />
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">
                {healthLogs.filter(log => log.symptoms && log.symptoms.length > 0).length}
              </div>
              <div className="text-sm text-text-secondary">
                Symptom Reports
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Weight Trend Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-primary-secondary rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Weight Trend (Last 30 Days)
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
                <XAxis dataKey="date" stroke="#B3B3B3" style={{ fontSize: '12px' }} />
                <YAxis stroke="#B3B3B3" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A1A',
                    border: '1px solid #16A34A',
                    borderRadius: '8px',
                    color: '#FFFFFF',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="#16A34A"
                  strokeWidth={2}
                  dot={{ fill: '#16A34A', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Health Score Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-primary-secondary rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Health Score Trend
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
                <XAxis dataKey="date" stroke="#B3B3B3" style={{ fontSize: '12px' }} />
                <YAxis stroke="#B3B3B3" style={{ fontSize: '12px' }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A1A',
                    border: '1px solid #16A34A',
                    borderRadius: '8px',
                    color: '#FFFFFF',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#4ADE80"
                  fill="#16A34A"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={() => setShowAddLog(true)}
            className="px-6 py-3 gradient-bg text-white rounded-lg hover:shadow-glow transition-all flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Add Health Log</span>
          </button>
          <button
            onClick={exportHealthReport}
            className="px-6 py-3 bg-primary-secondary text-text-primary rounded-lg hover:bg-primary-accent/20 transition-all flex items-center space-x-2"
          >
            <Download size={20} />
            <span>Export Report</span>
          </button>
        </div>

        {/* Health Logs Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-primary-secondary rounded-xl overflow-hidden"
        >
          <div className="p-6 border-b border-primary-bg">
            <h3 className="text-lg font-semibold text-text-primary">Recent Health Logs</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary-bg">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Weight
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Appetite
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Behavior
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Symptoms
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary-bg">
                {healthLogs.slice(0, 10).map((log) => (
                  <tr key={log.entryId} className="hover:bg-primary-bg/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                      {new Date(log.timestamp).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                      {log.weightKg || petProfile.weightKg} kg
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        log.appetite === 'normal' ? 'bg-green-500/20 text-green-400' :
                        log.appetite === 'reduced' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {log.appetite}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                      {log.behavior}
                    </td>
                    <td className="px-6 py-4 text-sm text-text-primary">
                      {log.symptoms && log.symptoms.length > 0 ? log.symptoms.join(', ') : 'None'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => setSelectedLog(log)}
                        className="text-primary-accent hover:text-primary-accentHover"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Add Log Modal */}
      {showAddLog && (
        <AddLogModal
          petProfile={petProfile}
          onSave={saveHealthLog}
          onClose={() => setShowAddLog(false)}
        />
      )}

      {/* View Log Modal */}
      {selectedLog && (
        <ViewLogModal
          log={selectedLog}
          onClose={() => setSelectedLog(null)}
        />
      )}
    </div>
  );
};

// Add Log Modal Component
const AddLogModal = ({ petProfile, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    weightKg: petProfile.weightKg,
    appetite: 'normal',
    stool: 'normal',
    urination: 'normal',
    behavior: 'normal',
    symptoms: [],
    notes: '',
  });

  const symptomOptions = [
    'vomiting', 'diarrhea', 'coughing', 'sneezing', 'limping',
    'scratching', 'lethargy', 'loss of appetite', 'excessive thirst',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const toggleSymptom = (symptom) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom],
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-primary-secondary rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6 border-b border-primary-bg flex items-center justify-between">
          <h3 className="text-xl font-heading font-bold text-text-primary">
            Add Health Log
          </h3>
          <button onClick={onClose} className="text-text-secondary hover:text-text-primary">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.weightKg}
                onChange={(e) => setFormData({ ...formData, weightKg: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 bg-primary-bg text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-accent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Appetite
              </label>
              <select
                value={formData.appetite}
                onChange={(e) => setFormData({ ...formData, appetite: e.target.value })}
                className="w-full px-4 py-2 bg-primary-bg text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-accent"
              >
                <option value="normal">Normal</option>
                <option value="reduced">Reduced</option>
                <option value="increased">Increased</option>
                <option value="none">No appetite</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Stool Quality
              </label>
              <select
                value={formData.stool}
                onChange={(e) => setFormData({ ...formData, stool: e.target.value })}
                className="w-full px-4 py-2 bg-primary-bg text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-accent"
              >
                <option value="normal">Normal</option>
                <option value="diarrhea">Diarrhea</option>
                <option value="constipation">Constipation</option>
                <option value="bloody">Bloody</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Behavior
              </label>
              <select
                value={formData.behavior}
                onChange={(e) => setFormData({ ...formData, behavior: e.target.value })}
                className="w-full px-4 py-2 bg-primary-bg text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-accent"
              >
                <option value="normal">Normal</option>
                <option value="lethargic">Lethargic</option>
                <option value="aggressive">Aggressive</option>
                <option value="anxious">Anxious</option>
                <option value="hyperactive">Hyperactive</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Symptoms (select all that apply)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {symptomOptions.map((symptom) => (
                <button
                  key={symptom}
                  type="button"
                  onClick={() => toggleSymptom(symptom)}
                  className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                    formData.symptoms.includes(symptom)
                      ? 'bg-primary-accent text-white'
                      : 'bg-primary-bg text-text-secondary hover:bg-primary-accent/20'
                  }`}
                >
                  {symptom}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Additional Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 bg-primary-bg text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-accent"
              placeholder="Any other observations..."
            />
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              className="flex-1 px-6 py-3 gradient-bg text-white rounded-lg hover:shadow-glow transition-all"
            >
              Save Log
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-primary-bg text-text-primary rounded-lg hover:bg-primary-accent/20 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

// View Log Modal Component
const ViewLogModal = ({ log, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-primary-secondary rounded-xl max-w-lg w-full"
      >
        <div className="p-6 border-b border-primary-bg flex items-center justify-between">
          <h3 className="text-xl font-heading font-bold text-text-primary">
            Health Log Details
          </h3>
          <button onClick={onClose} className="text-text-secondary hover:text-text-primary">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <span className="text-sm text-text-secondary">Date:</span>
            <p className="text-text-primary font-medium">
              {new Date(log.timestamp).toLocaleString()}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm text-text-secondary">Weight:</span>
              <p className="text-text-primary font-medium">{log.weightKg} kg</p>
            </div>
            <div>
              <span className="text-sm text-text-secondary">Appetite:</span>
              <p className="text-text-primary font-medium capitalize">{log.appetite}</p>
            </div>
            <div>
              <span className="text-sm text-text-secondary">Stool:</span>
              <p className="text-text-primary font-medium capitalize">{log.stool}</p>
            </div>
            <div>
              <span className="text-sm text-text-secondary">Behavior:</span>
              <p className="text-text-primary font-medium capitalize">{log.behavior}</p>
            </div>
          </div>

          {log.symptoms && log.symptoms.length > 0 && (
            <div>
              <span className="text-sm text-text-secondary">Symptoms:</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {log.symptoms.map((symptom, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-primary-accent/20 text-primary-accent rounded-full text-sm"
                  >
                    {symptom}
                  </span>
                ))}
              </div>
            </div>
          )}

          {log.notes && (
            <div>
              <span className="text-sm text-text-secondary">Notes:</span>
              <p className="text-text-primary mt-1">{log.notes}</p>
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full px-6 py-3 gradient-bg text-white rounded-lg hover:shadow-glow transition-all"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// Helper function to generate sample logs
const generateSampleLogs = (petProfile) => {
  const logs = [];
  const now = new Date();

  for (let i = 0; i < 30; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    logs.push({
      entryId: `log_sample_${i}`,
      petId: petProfile.petId,
      timestamp: date.toISOString(),
      weightKg: petProfile.weightKg + (Math.random() - 0.5) * 0.5,
      appetite: i < 3 && Math.random() > 0.7 ? 'reduced' : 'normal',
      stool: Math.random() > 0.9 ? 'diarrhea' : 'normal',
      urination: 'normal',
      behavior: i < 2 && Math.random() > 0.8 ? 'lethargic' : 'normal',
      symptoms: i < 5 && Math.random() > 0.8 ? ['mild coughing'] : [],
      notes: i === 0 ? 'Regular checkup - all good!' : '',
    });
  }

  return logs;
};

export default HealthTracker;
