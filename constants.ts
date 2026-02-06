
import { Product, Service } from './types.ts';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    slug: 'fluoroamp-inats',
    title: 'FluoroAMP iNATS',
    category: 'Molecular Diagnostics',
    shortDesc: 'Integrated Nucleic Acid Testing System for rapid molecular detection.',
    longDesc: 'iNATS is the fully integrated system for fast molecular diagnostics, which combines the nucleic acids extraction and realtime PCR amplification, by using the microfluidic cartridge preassembled kit to realize the fully integrated gene data analysis for the samples. It can be widely used for many kinds of gene detection, such as the clinical diagnostic market, food safety, agriculture, army and public security.',
    image: 'https://ik.imagekit.io/NishantSuman/picture1-Awv85BKx5zfkMpXO.avif', 
    features: [
      '**Fully-closed Microfluidic Kit, No Contamination** --- Without need of a three-part PCR laboratory, on-site detection after sampling can be realized through fully enclosed microfluidic cartridge. The ready-to-use kits do not require any dosage with the extraction reagents and detection reagents preassembled.',
      '**Real-time Fluorescent PCR Technology, High Sensitivity** --- It combines the specificity and sensitivity of PCR detection technology, which shortens the window period of disease detection, and all the extracted nucleic acids from the sample enter the reaction system, which greatly improves the sensitivity.',
      '**From sample to report as less as in 1 hour** --- The whole process, including the extraction, purification, amplification and detection of sample, will be done in about one hour, which shortens the period of detection.',
      '**Simple and intuitive software for easy operation** --- It\'s easy to operate with the optimized software interface and customizable experimental program. Test results can be traced and reports can be printed.',
      '**PC control + LIS connection available**'
    ],
    specs: [
      'Model: Smart-Life S',
      'Sample capacity: 1 samples',
      'Block temperature range: 40°C~99.9°C',
      'Block temperature fluctuation: ≤±0.5°C',
      'Block temperature accuracy: ≤0.5°C',
      'Temperature display accuracy: 0.1°C',
      'Fluorescence intensity detection repeatability: CV value≤3%',
      'Fluorescence intensity detection precision: CV value≤5%',
      'Dyes: F1:FAM、SYBER Green I; F2:HEX、VIC; F3:TEX RED、ROX; F4:Cy5',
      'Input power: AC100-240V, 50-60Hz, 120W',
      'Data connector: USB, WiFi, Network cable',
      'Size: 190 mm (L) × 278mm (W) × 343 mm (H)',
      'Weight: 6 Kg'
    ]
  },
  {
    id: '2',
    slug: 'instapreserve',
    title: 'instaPreserve',
    category: 'Biotechnology',
    shortDesc: 'Advanced DNA/RNA preservation and molecular biology reagents.',
    longDesc: 'instaPreserve provides a comprehensive suite of preservation solutions and DNA ladders essential for modern biotechnology research. Our proprietary buffer systems ensure sample stability at room temperature, eliminating the need for cold-chain logistics.',
    image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=800',
    features: [
      'Room temperature stability for nucleic acids',
      'High-resolution DNA ladders for electrophoresis',
      'Optimized for PCR and NGS workflows',
      'Non-toxic and eco-friendly reagents',
      'Validated for clinical and research use'
    ],
    specs: [
      'Stability: Up to 12 months at 25°C',
      'Ladder Range: 100bp to 10kb',
      'Format: Ready-to-use liquid',
      'Volume: 50ml or 100ml options',
      'Shelf Life: 2 years'
    ]
  },
  {
    id: '3',
    slug: 'critical-care',
    title: 'Critical Care',
    category: 'Medical Equipment',
    shortDesc: 'ICU ventilators and life support systems for intensive care units.',
    longDesc: 'Our Critical Care range features advanced ICU ventilators and patient monitoring systems. Designed for the most demanding hospital environments, these systems provide reliable support for patients with respiratory failure and other critical conditions.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800',
    features: [
      'High-performance turbine technology',
      'Intuitive touch-screen interface',
      'Multiple ventilation modes (Invasive/Non-invasive)',
      'Integrated battery backup for transport',
      'Real-time waveform analysis'
    ],
    specs: [
      'Oxygen Mix: 21% - 100%',
      'Tidal Volume: 20ml - 2000ml',
      'Battery Life: Up to 6 hours',
      'Screen: 12.1-inch color LCD',
      'Standards: CE and ISO certified'
    ]
  },
  {
    id: '4',
    slug: 'biotechnology',
    title: 'BioTechnology',
    category: 'Research',
    shortDesc: 'Laboratory tools and innovative molecular biology research equipment.',
    longDesc: 'BioTechnology solutions empower researchers with reliable tools for genetic engineering, protein analysis, and cell culture. We provide high-precision instruments that ensure consistency in experimental results.',
    image: 'https://ik.imagekit.io/NishantSuman/12.avif',
    features: [
      'Precision thermal cyclers',
      'Micro-volume spectrophotometers',
      'Automated pipetting systems',
      'Cold storage solutions (-80°C)',
      'Standardized assay kits'
    ],
    specs: [
      'Precision: ±0.1°C thermal accuracy',
      'Micro-volume range: 0.5µl - 2.0µl',
      'Connectivity: Wi-Fi and USB data export',
      'Warranty: 3 years parts and labor'
    ]
  },
  {
    id: '5',
    slug: 'histopathology',
    title: 'Histopathology',
    category: 'Pathology',
    shortDesc: 'Tissue processing and slide preparation equipment for pathology labs.',
    longDesc: 'Our histopathology line includes tissue processors, microtomes, and staining systems that streamline the workflow in clinical pathology laboratories. We focus on tissue integrity and slide clarity for accurate diagnoses.',
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800',
    features: [
      'Automated vacuum tissue processing',
      'Precision rotary microtomes',
      'Fast-acting staining stations',
      'Ergonomic workstation designs',
      'Digital slide scanning compatibility'
    ],
    specs: [
      'Processing Capacity: 300 cassettes',
      'Section Thickness: 0.5µm - 100µm',
      'Power: 110V/220V universal',
      'Safety: Chemical-resistant coatings'
    ]
  },
  {
    id: '6',
    slug: 'clinical-diagnostics',
    title: 'Clinical Diagnostics',
    category: 'Diagnostics',
    shortDesc: 'Diagnostic kits and biochemistry analyzers for medical laboratories.',
    longDesc: 'Comprehensive clinical diagnostic solutions including biochemistry, immunology, and hematology analyzers. Our kits are optimized for high sensitivity and rapid results, supporting clinicians in timely decision-making.',
    image: 'https://ik.imagekit.io/NishantSuman/123.avif',
    features: [
      'Fully automated chemistry analyzers',
      'Point-of-care testing (POCT) modules',
      'Extensive reagent menu',
      'LIS/HIS integration support',
      'User-friendly software interface'
    ],
    specs: [
      'Throughput: 400 tests per hour',
      'Sample positions: 80',
      'Reagent cooling: 2°C - 8°C',
      'Software: Windows-based diagnostics'
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'ICU Ventilator Support',
    description: 'Specialized support for ICU ventilation equipment, ensuring 24/7 uptime for life-critical systems.',
    icon: 'Activity'
  },
  {
    id: 's2',
    title: 'Equipment Maintenance',
    description: 'Preventative maintenance and on-site repair services for clinical and laboratory equipment.',
    icon: 'Settings'
  },
  {
    id: 's3',
    title: 'Calibration Services',
    description: 'NIST-traceable calibration for diagnostic tools to maintain accuracy and compliance standards.',
    icon: 'CheckCircle'
  },
  {
    id: 's4',
    title: 'Technical Support',
    description: 'Expert technical assistance for all our products, including training and remote troubleshooting.',
    icon: 'UserCheck'
  }
];

export const CONTACT_INFO = {
  name: 'NituMed Diagnostics',
  address: '204, SHARDA MANSION, 90 FEET ROAD KAILASHPURI, HANUMAN NAGAR PATNA, BIHAR (IN)-800020',
  email: 'info@nitumed.com',
  phone: '9955296315',
  mapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.156942472659!2d85.17646547525387!3d25.59969627745071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58f276228373%3A0xc023f05d53535941!2sKailashpuri%2C%20Hanuman%20Nagar%2C%20Patna%2C%20Bihar%20800020!5e0!3m2!1sen!2sin!4v1710240000000!5m2!1sen!2sin',
  externalMapsUrl: 'https://www.google.com/maps/search/?api=1&query=204+SHARDA+MANSION+90+FEET+ROAD+KAILASHPURI+HANUMAN+NAGAR+PATNA+BIHAR+800020'
};
