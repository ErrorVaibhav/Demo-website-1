import heroDentalClinicImg from '../assets/images/hero_dental_clinic_1797786476868.jpg';
import doctorPriyaNairImg from '../assets/images/doctor_priya_nair_1797786479452.jpg';
import doctorMarcusVanceImg from '../assets/images/doctor_marcus_vance_1797786478481.jpg';
import doctorElenaRostovaImg from '../assets/images/doctor_elena_rostova_1797786479132.jpg';
import clinicExteriorFrontImg from '../assets/images/clinic_exterior_front_1798376951433.jpg';
import clinicReceptionDeskImg from '../assets/images/clinic_reception_desk_1798376954526.jpg';
import doctorCabinConsultImg from '../assets/images/doctor_cabin_consult_1798376955647.jpg';
import treatmentSuiteChairImg from '../assets/images/treatment_suite_chair_1798376953978.jpg';
import waitingLoungeCourtyardImg from '../assets/images/waiting_lounge_courtyard_1798376954349.jpg';
import clinicImagingSuiteImg from '../assets/images/clinic_imaging_suite_1798377567882.jpg';

export type DoctorName =
  | 'First Available Doctor'
  | 'Dr. Priya Nair, DDS'
  | 'Dr. Marcus Vance, DMD'
  | 'Dr. Elena Rostova, DDS';

export type TreatmentName =
  | 'Routine Checkup & Cleaning'
  | 'Toothache / Emergency'
  | 'Implants & Crowns'
  | 'Clear Aligners / Braces'
  | 'Cosmetic Consultation';

export type TimeSlot =
  | 'Morning (8:30–12:00)'
  | 'Afternoon (12:00–4:00)'
  | 'Evening (4:00–6:30)';

export interface Doctor {
  id: string;
  name: Exclude<DoctorName, 'First Available Doctor'>;
  shortActionLabel: string;
  specialty: string;
  specialtyMobile: string;
  credentials: string;
  credentialsMobile: string;
  bio: string;
  bioMobile: string;
  schedule: string;
  scheduleMobile: string;
  languages: string;
  languagesMobile: string;
  defaultTreatment: TreatmentName;
  imageUrl: string;
  imageAlt: string;
}

export interface Treatment {
  id: string;
  title: string;
  description: string;
  defaultDoctor: DoctorName;
  defaultTreatment: TreatmentName;
  icon: 'clean' | 'implant' | 'aligners' | 'urgent';
}

export interface InquiryDraft {
  name: string;
  doctor: DoctorName;
  time: TimeSlot;
  treatment: TreatmentName;
  note: string;
}

export const CLINIC = {
  name: 'Alder & Grove Dental',
  shortName: 'Alder & Grove',
  phoneDisplay: '+1 (555) 234-8900',
  whatsappNumber: '15552348900',
  hoursShort: 'Mon–Sat · 8:30–18:30',
  hoursFull: 'Mon–Sat 8:30 AM – 6:30 PM',
  addressShort: '412 Alder St, Suite 2B',
  addressCompact: '412 Alder St, 2B',
  addressFull: '412 Alder Street, Suite 2B, Portland, OR 97205',
  parkingNote: 'Free 2-hour patient parking behind the courtyard.',
  googleMapsUrl: 'https://maps.google.com/?q=412+Alder+Street+Portland+OR+97205',
  heroImageUrl: heroDentalClinicImg,
  heroImageAlt:
    'Sunlit reception and consultation lounge at Alder & Grove Dental with warm white oak slats, travertine desk, and indoor plants',
} as const;

export const DOCTORS: Doctor[] = [
  {
    id: 'priya-nair',
    name: 'Dr. Priya Nair, DDS',
    shortActionLabel: 'Book with Dr. Nair',
    specialty: 'General & Cosmetic Dentistry',
    specialtyMobile: 'General & Cosmetic',
    credentials: '12 yrs exp · NYU Dentistry',
    credentialsMobile: '12 yrs exp · NYU',
    bio: 'Specializes in gentle family checkups, composite bonding, and natural porcelain veneers with a calm, unhurried chairside approach.',
    bioMobile: 'Gentle family checkups, composite bonding, and porcelain veneers.',
    schedule: 'Mon–Fri · 8:30 AM – 5:00 PM',
    scheduleMobile: 'Mon–Fri · 8:30–17:00',
    languages: 'English, Hindi, Malayalam',
    languagesMobile: 'EN / HI / ML',
    defaultTreatment: 'Routine Checkup & Cleaning',
    imageUrl: doctorPriyaNairImg,
    imageAlt: 'Portrait of Dr. Priya Nair, DDS wearing deep forest teal scrubs',
  },
  {
    id: 'marcus-vance',
    name: 'Dr. Marcus Vance, DMD',
    shortActionLabel: 'Book with Dr. Vance',
    specialty: 'Implantology & Oral Surgery',
    specialtyMobile: 'Implants & Oral Surgery',
    credentials: '14 yrs exp · UCSF Dentistry',
    credentialsMobile: '14 yrs exp · UCSF',
    bio: 'Focuses on 3D-guided dental implants, painless wisdom tooth extractions, and full-arch ceramic restorations.',
    bioMobile: '3D-guided dental implants, gentle extractions, and ceramic crowns.',
    schedule: 'Tue–Sat · 9:00 AM – 6:30 PM',
    scheduleMobile: 'Tue–Sat · 9:00–18:30',
    languages: 'English, Spanish',
    languagesMobile: 'EN / ES',
    defaultTreatment: 'Implants & Crowns',
    imageUrl: doctorMarcusVanceImg,
    imageAlt: 'Portrait of Dr. Marcus Vance, DMD wearing deep forest teal scrubs',
  },
  {
    id: 'elena-rostova',
    name: 'Dr. Elena Rostova, DDS',
    shortActionLabel: 'Book with Dr. Rostova',
    specialty: 'Orthodontics & Aligners',
    specialtyMobile: 'Orthodontics & Aligners',
    credentials: '9 yrs exp · U-Michigan MS',
    credentialsMobile: '9 yrs exp · U-Michigan',
    bio: 'Designs custom clear aligner plans and low-profile braces for teens and adults, using radiation-free 3D digital scans.',
    bioMobile: 'Custom clear aligners and braces for teens and adults using 3D scans.',
    schedule: 'Mon, Wed, Fri, Sat · 9:00–5:30',
    scheduleMobile: 'M/W/F/Sa · 9:00–17:30',
    languages: 'English, Russian',
    languagesMobile: 'EN / RU',
    defaultTreatment: 'Clear Aligners / Braces',
    imageUrl: doctorElenaRostovaImg,
    imageAlt: 'Portrait of Dr. Elena Rostova, DDS wearing deep forest teal scrubs',
  },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'family-checkups',
    title: 'Family Checkups',
    description: 'Digital low-dose X-rays, ultrasonic cleanings, and pediatric exams.',
    defaultDoctor: 'First Available Doctor',
    defaultTreatment: 'Routine Checkup & Cleaning',
    icon: 'clean',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    description: '3D-guided titanium implants and natural-shade ceramic crowns.',
    defaultDoctor: 'Dr. Marcus Vance, DMD',
    defaultTreatment: 'Implants & Crowns',
    icon: 'implant',
  },
  {
    id: 'clear-aligners',
    title: 'Clear Aligners',
    description: 'Discreet aligner trays and ceramic braces for teens and adults.',
    defaultDoctor: 'Dr. Elena Rostova, DDS',
    defaultTreatment: 'Clear Aligners / Braces',
    icon: 'aligners',
  },
  {
    id: 'urgent-relief',
    title: 'Urgent Relief',
    description: 'Same-day assessment for toothaches, chipped teeth, or lost crowns.',
    defaultDoctor: 'Dr. Priya Nair, DDS',
    defaultTreatment: 'Toothache / Emergency',
    icon: 'urgent',
  },
];

export const DOCTOR_OPTIONS: { value: DoctorName; label: string }[] = [
  { value: 'First Available Doctor', label: 'First Available' },
  { value: 'Dr. Priya Nair, DDS', label: 'Dr. Priya Nair, DDS' },
  { value: 'Dr. Marcus Vance, DMD', label: 'Dr. Marcus Vance, DMD' },
  { value: 'Dr. Elena Rostova, DDS', label: 'Dr. Elena Rostova, DDS' },
];

export const TIME_OPTIONS: TimeSlot[] = [
  'Morning (8:30–12:00)',
  'Afternoon (12:00–4:00)',
  'Evening (4:00–6:30)',
];

export const TREATMENT_OPTIONS: TreatmentName[] = [
  'Routine Checkup & Cleaning',
  'Toothache / Emergency',
  'Implants & Crowns',
  'Clear Aligners / Braces',
  'Cosmetic Consultation',
];

export interface ClinicSpace {
  id: string;
  title: string;
  category: 'front' | 'clinical';
  categoryLabel: string;
  locationNote: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export const CLINIC_SPACES: ClinicSpace[] = [
  {
    id: 'clinic-front',
    title: 'Clinic Front & Entrance',
    category: 'front',
    categoryLabel: 'Exterior',
    locationNote: '412 Alder St · Street-level access',
    description:
      'Step straight in from SW Alder Street through our sunlit oak-and-glass storefront, with step-free entry and courtyard parking just behind the building.',
    imageUrl: clinicExteriorFrontImg,
    imageAlt:
      'Exterior storefront entrance of Alder & Grove Dental framed in warm white oak and black steel windows with planted olive shrubs',
  },
  {
    id: 'reception-desk',
    title: 'Reception Desk',
    category: 'front',
    categoryLabel: 'Reception',
    locationNote: 'Suite 2B · Check-in lounge',
    description:
      'A calm, unhurried welcome counter in fluted white oak and honed travertine where our coordinators handle scheduling, insurance, and same-day inquiries.',
    imageUrl: clinicReceptionDeskImg,
    imageAlt:
      'Close view of the fluted white oak and travertine reception desk with a warm ceramic lamp and eucalyptus vase',
  },
  {
    id: 'doctor-cabin',
    title: 'Doctor Consultation Cabin',
    category: 'clinical',
    categoryLabel: 'Consultation',
    locationNote: 'Private room · Treatment planning',
    description:
      'Sit down face-to-face away from the dental chair to review 3D scans, discuss transparent fee options, and ask questions without feeling rushed.',
    imageUrl: doctorCabinConsultImg,
    imageAlt:
      'Sunlit private dentist consultation cabin with a warm oak desk, linen patient chairs, shelving, and garden view window',
  },
  {
    id: 'treatment-suite',
    title: 'Treatment Suite',
    category: 'clinical',
    categoryLabel: 'Operatory',
    locationNote: 'Suites 1–3 · Daylight rooms',
    description:
      'Quiet, daylight-filled treatment suites equipped with ergonomic chairs, low-dose digital imaging, and frosted garden windows for privacy.',
    imageUrl: treatmentSuiteChairImg,
    imageAlt:
      'Clean modern dental treatment suite with cream ergonomic chair, white oak cabinetry, and frosted window letting in daylight',
  },
  {
    id: 'waiting-lounge',
    title: 'Courtyard Waiting Lounge',
    category: 'front',
    categoryLabel: 'Lounge',
    locationNote: 'Garden wing · Complimentary tea',
    description:
      'Pause before your appointment on low linen seating overlooking our quiet landscaped courtyard garden with filtered water and herbal tea.',
    imageUrl: waitingLoungeCourtyardImg,
    imageAlt:
      'Patient waiting lounge with linen sofa, sage cushions, oak slat wall, and open glass doors to a green courtyard garden',
  },
  {
    id: 'imaging-suite',
    title: '3D Imaging & Scan Suite',
    category: 'clinical',
    categoryLabel: 'Diagnostics',
    locationNote: 'Low-dose CBCT · Digital planning',
    description:
      'Calm, daylight-lit digital scanning suite for radiation-free aligner impressions and precision 3D implant planning.',
    imageUrl: clinicImagingSuiteImg,
    imageAlt:
      'Minimalist matte white 3D CBCT dental scanner against a warm oak slat wall beside a frosted daylight window and stone counter',
  },
];

export const DEFAULT_INQUIRY: InquiryDraft = {
  name: '',
  doctor: 'First Available Doctor',
  time: 'Morning (8:30–12:00)',
  treatment: 'Routine Checkup & Cleaning',
  note: '',
};

export function buildWhatsAppMessage(draft: InquiryDraft): string {
  const trimmedName = draft.name.trim();
  const trimmedNote = draft.note.trim();

  let msg = 'Hello Alder & Grove Dental, ';
  if (trimmedName) {
    msg += `my name is ${trimmedName}. `;
  }
  msg += `I'd like to inquire about ${draft.treatment} with ${draft.doctor} (${draft.time}).`;
  if (trimmedNote) {
    msg += ` Note: ${trimmedNote}`;
  }
  return msg;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
