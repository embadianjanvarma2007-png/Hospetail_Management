import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Activity, LogOut, User, Calendar, Phone, Menu, X } from 'lucide-react';
import { hospitals } from '../data/hospitals';
import HospitalCard from '../components/HospitalCard';
import AppointmentModal from '../components/AppointmentModal';
import ProfilePage from './ProfilePage';
import AppointmentsPage from './AppointmentsPage';
import { Hospital } from '../data/hospitals';

export default function Dashboard() {
  const { user, profile, signOut } = useAuth();
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'profile' | 'appointments'>('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
  };

  const handleBookAppointment = (hospital: Hospital) => {
    setSelectedHospital(hospital);
  };

  if (currentPage === 'profile') {
    return <ProfilePage onBack={() => setCurrentPage('home')} />;
  }

  if (currentPage === 'appointments') {
    return <AppointmentsPage onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.05),transparent_50%)]"></div>

      <nav className="relative border-b border-cyan-500/20 bg-gray-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2 rounded-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">HealthCare Plus</h1>
                <p className="text-xs text-gray-400">Kompally, Hyderabad</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => setCurrentPage('home')}
                className="text-gray-300 hover:text-cyan-400 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => setCurrentPage('appointments')}
                className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Appointments
              </button>
              <button
                onClick={() => setCurrentPage('profile')}
                className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition-colors"
              >
                <User className="w-4 h-4" />
                Profile
              </button>
              <a
                href="tel:108"
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors font-semibold"
              >
                <Phone className="w-4 h-4" />
                Emergency 108
              </a>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-white"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {menuOpen && (
            <div className="md:hidden py-4 space-y-2 border-t border-cyan-500/20">
              <button
                onClick={() => {
                  setCurrentPage('home');
                  setMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 rounded-lg"
              >
                Home
              </button>
              <button
                onClick={() => {
                  setCurrentPage('appointments');
                  setMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 rounded-lg"
              >
                Appointments
              </button>
              <button
                onClick={() => {
                  setCurrentPage('profile');
                  setMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 rounded-lg"
              >
                Profile
              </button>
              <a
                href="tel:108"
                className="block w-full text-left px-4 py-2 bg-red-500 text-white rounded-lg"
              >
                Emergency 108
              </a>
              <button
                onClick={handleSignOut}
                className="block w-full text-left px-4 py-2 bg-gray-700 text-white rounded-lg"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </nav>

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-xl p-6 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-white mb-2">
              Welcome back, {profile?.full_name || user?.email}!
            </h2>
            <p className="text-gray-400">
              Manage your health appointments and find nearby hospitals
            </p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-2xl font-bold text-white mb-2">Nearby Hospitals</h3>
          <p className="text-gray-400">Find the best healthcare facilities near Kompally</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hospitals.map((hospital) => (
            <HospitalCard
              key={hospital.id}
              hospital={hospital}
              onBookAppointment={handleBookAppointment}
            />
          ))}
        </div>
      </main>

      {selectedHospital && (
        <AppointmentModal
          hospital={selectedHospital}
          onClose={() => setSelectedHospital(null)}
        />
      )}
    </div>
  );
}
