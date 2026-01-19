export type Hospital = {
  id: number;
  name: string;
  location: string;
  address: string;
  contact: string;
  distance: string;
  specialties: string[];
  mapLink: string;
  image: string;
};

export const hospitals: Hospital[] = [
  {
    id: 1,
    name: 'Malla Reddy Narayana Multispeciality Hospital',
    location: 'Suraram',
    address: 'Survey No 12, Suraram Village, Jeedimetla, Hyderabad',
    contact: '+91 40 6810 6810',
    distance: '3.2 km',
    specialties: ['Cardiology', 'Neurology', 'Orthopedics', 'Emergency Care'],
    mapLink: 'https://maps.google.com/?q=Malla+Reddy+Narayana+Hospital+Suraram+Hyderabad',
    image: 'https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    name: 'Russh Super Speciality Hospital',
    location: 'Suchitra',
    address: 'Beside Indian Oil Petrol Pump, Kompally Main Road, Suchitra',
    contact: '+91 40 4855 5555',
    distance: '1.8 km',
    specialties: ['General Surgery', 'Pediatrics', 'Gynecology', '24/7 Emergency'],
    mapLink: 'https://maps.google.com/?q=Russh+Super+Speciality+Hospital+Suchitra+Hyderabad',
    image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    name: 'Avn Namburu Healthcare Hospital',
    location: 'Kompally',
    address: 'Plot No. 4, Near Sai Baba Temple, Kompally, Hyderabad',
    contact: '+91 40 2971 1111',
    distance: '0.5 km',
    specialties: ['Internal Medicine', 'Diagnostics', 'Pharmacy', 'Outpatient Care'],
    mapLink: 'https://maps.google.com/?q=Avn+Namburu+Healthcare+Hospital+Kompally+Hyderabad',
    image: 'https://images.pexels.com/photos/668298/pexels-photo-668298.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    name: 'Harsha Hospitals',
    location: 'Suchitra Circle',
    address: 'Suchitra Circle, Main Road, Near Police Station, Kompally',
    contact: '+91 40 2971 2222',
    distance: '2.1 km',
    specialties: ['Multispecialty', 'Critical Care', 'Surgical Services', 'Lab Services'],
    mapLink: 'https://maps.google.com/?q=Harsha+Hospitals+Suchitra+Circle+Hyderabad',
    image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 5,
    name: 'KV Multispeciality Hospital',
    location: 'Jeedimetla',
    address: 'H.No: 1-98, Main Road, Jeedimetla, Hyderabad',
    contact: '+91 40 2383 3333',
    distance: '4.5 km',
    specialties: ['Cardiology', 'Pulmonology', 'Nephrology', 'Intensive Care'],
    mapLink: 'https://maps.google.com/?q=KV+Multispeciality+Hospital+Jeedimetla+Hyderabad',
    image: 'https://images.pexels.com/photos/1692693/pexels-photo-1692693.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];
