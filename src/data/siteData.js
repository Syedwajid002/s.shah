import {
  FaAward,
  FaBolt,
  FaBuilding,
  FaCheckCircle,
  FaFacebookF,
  FaHammer,
  FaHardHat,
  FaHome,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPaintRoller,
  FaPhoneAlt,
  FaShieldAlt,
  FaTools,
  FaUsers,
  FaWhatsapp,
  FaWrench,
} from 'react-icons/fa'
import { MdBathroom, MdKitchen, MdRoofing } from 'react-icons/md'
import { GiBrickWall } from 'react-icons/gi'

export const company = {
  name: 'S. SHAH CONSTRUCTION LTD',
  location: 'London, United Kingdom',
  phones: ['07460 484 188', '07791 884 816'],
  hours: 'Monday to Saturday, 8:00 AM - 6:00 PM',
  whatsapp: '447460484188',
  email: 'info@sshahconstruction.co.uk',
}

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
]

export const services = [
  { title: 'New Build', icon: FaBuilding, text: 'Complete new build delivery from groundwork to final finish.' },
  { title: 'Loft Conversions', icon: FaHome, text: 'Smart loft transformations that add valuable living space.' },
  { title: 'Garages & Fencing', icon: FaTools, text: 'Secure garages, boundary work, gates and durable fencing.' },
  { title: 'Kitchen & Bathroom', icon: MdKitchen, text: 'Premium kitchens and bathrooms with practical detailing.' },
  { title: 'Electrical & Plumbing', icon: FaBolt, text: 'Reliable electrical, plumbing and maintenance support.' },
  { title: 'Heating & Roofing', icon: MdRoofing, text: 'Roofing, repairs and heating works for dependable homes.' },
  { title: 'Porches & Patios', icon: GiBrickWall, text: 'Welcoming entrances, paving, patios and exterior upgrades.' },
  { title: 'Side Extensions', icon: FaHammer, text: 'Side return extensions built to suit London properties.' },
  { title: 'Rear Extensions', icon: FaPaintRoller, text: 'Rear extensions that create bright open-plan family spaces.' },
  { title: 'General Construction Work', icon: FaWrench, text: 'Careful building works, repairs and property improvements.' },
]

export const features = [
  { title: 'Experienced Team', icon: FaUsers, text: 'Skilled tradespeople with years of London project experience.' },
  { title: 'High Quality Workmanship', icon: FaAward, text: 'Built with sharp detailing, durable materials and pride.' },
  { title: 'Fully Insured', icon: FaShieldAlt, text: 'Professional cover and responsible site practices.' },
  { title: 'Free Consultation', icon: FaCheckCircle, text: 'Clear advice before work begins, with no pressure.' },
]

export const stats = [
  { value: 150, suffix: '+', label: 'Projects Completed' },
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 98, suffix: '%', label: 'Customer Satisfaction' },
  { value: 24, suffix: '/7', label: 'Customer Support' },
]

export const projects = [
  {
    name: 'Chelsea Townhouse Renovation',
    category: 'Extensions',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Harrow Loft Conversion',
    category: 'Loft Conversion',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Ealing Kitchen Refit',
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Wembley New Build',
    category: 'New Build',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Uxbridge Roofing Works',
    category: 'Roofing',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Hounslow Bathroom Upgrade',
    category: 'Bathroom',
    image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Slough Rear Extension',
    category: 'Extensions',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'London Period Home Repair',
    category: 'New Build',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80',
  },
]

export const areas = ['London', 'Wembley', 'Harrow', 'Ealing', 'Hounslow', 'Slough', 'Uxbridge']

export const testimonials = [
  {
    name: 'Ayesha R.',
    review: 'The team handled our rear extension with excellent communication and a very clean finish. They were punctual, respectful and easy to trust.',
    rating: 5,
  },
  {
    name: 'Daniel M.',
    review: 'S. Shah Construction transformed our loft into a bright bedroom and office. The workmanship was strong and the project stayed organised.',
    rating: 5,
  },
  {
    name: 'Priya S.',
    review: 'We used them for a kitchen and bathroom renovation. Every stage was explained clearly and the result feels premium without being wasteful.',
    rating: 5,
  },
]

export const processSteps = [
  { title: 'Consultation', text: 'We discuss your needs, inspect the property and advise on the best route forward.' },
  { title: 'Planning', text: 'We shape a practical plan, timeline and scope so expectations are clear before site work starts.' },
  { title: 'Construction', text: 'Our team carries out the work with tidy site management and regular progress updates.' },
  { title: 'Delivery', text: 'We complete final checks, hand over the finished project and remain available for aftercare.' },
]

export const socialLinks = [
  { label: 'Facebook', icon: FaFacebookF, href: '#' },
  { label: 'Instagram', icon: FaInstagram, href: '#' },
  { label: 'LinkedIn', icon: FaLinkedinIn, href: '#' },
  { label: 'WhatsApp', icon: FaWhatsapp, href: `https://wa.me/${company.whatsapp}` },
]

export const contactCards = [
  { label: 'Location', value: company.location, icon: FaMapMarkerAlt },
  { label: 'Call Us', value: company.phones.join(' / '), icon: FaPhoneAlt },
  { label: 'Site Team', value: 'Experienced London builders', icon: FaHardHat },
]
