import { MapPin, Phone, Navigation, Calendar } from 'lucide-react';
import { Hospital } from '../data/hospitals';

type HospitalCardProps = {
  hospital: Hospital;
  onBookAppointment: (hospital: Hospital) => void;
};

export default function HospitalCard({ hospital, onBookAppointment }: HospitalCardProps) {
  return (
    <div className="bg-gray-800/40 backdrop-blur-sm border border-cyan-500/20 rounded-xl overflow-hidden hover:border-cyan-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 transform hover:-translate-y-1">
      <div className="h-48 overflow-hidden relative group">
        <img
          src={hospital.image}
          alt={hospital.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-60"></div>
        <div className="absolute top-3 right-3 bg-cyan-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
          <Navigation className="w-3 h-3" />
          {hospital.distance}
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-2">{hospital.name}</h3>

        <div className="flex items-start gap-2 text-gray-400 mb-3">
          <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
          <div>
            <p className="text-sm font-medium text-cyan-400">{hospital.location}</p>
            <p className="text-xs">{hospital.address}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-400 mb-4">
          <Phone className="w-4 h-4 text-cyan-400" />
          <a href={`tel:${hospital.contact}`} className="text-sm hover:text-cyan-400 transition-colors">
            {hospital.contact}
          </a>
        </div>

        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-2">Specialties:</p>
          <div className="flex flex-wrap gap-2">
            {hospital.specialties.map((specialty, index) => (
              <span
                key={index}
                className="text-xs px-2 py-1 bg-gray-700/50 text-gray-300 rounded-md border border-gray-600/30"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <a
            href={hospital.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-gray-700/50 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 border border-gray-600/30"
          >
            <MapPin className="w-4 h-4" />
            View Map
          </a>
          <button
            onClick={() => onBookAppointment(hospital)}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
          >
            <Calendar className="w-4 h-4" />
            Book
          </button>
        </div>
      </div>
    </div>
  );
}
