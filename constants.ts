import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Winter Clothes Distribution',
    titleBn: 'শীতবস্ত্র বিতরণ (Winter Clothes)',
    description: 'Providing warm blankets and clothing to the poor and needy during the harsh winter months.',
    descriptionBn: 'শীতার্ত ও অসহায় মানুষের মাঝে শীতবস্ত্র ও কম্বল বিতরণ কার্যক্রম।',
    image: 'https://static.vecteezy.com/system/resources/previews/059/957/870/non_2x/a-character-wearing-warm-clothes-in-shivering-cold-weather-flat-illustration-vector.jpg',
    gallery: [
      'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1481016570479-9eab6349fef7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=800&q=80'
    ],
    targetAmount: 50000,
    raisedAmount: 15200,
    daysLeft: 30,
    category: 'Emergency'
  },
  {
    id: 'ananya',
    title: 'Others (Humanitarian Aid)',
    titleBn: 'অনন্যা (মানবিক সহায়তা)',
    description: 'A special initiative to provide comprehensive support to helpless women and children.',
    descriptionBn: 'অসহায় নারী ও শিশুদের জন্য বিশেষ মানবিক সহায়তা কর্মসূচি।',
    image: 'https://img.freepik.com/free-vector/charity-concept-illustration_114360-1011.jpg',
    targetAmount: 100000,
    raisedAmount: 25000,
    category: 'Social'
  },
  {
    id: '2',
    title: 'Iftar Distribution',
    titleBn: 'ইফতার কর্মসূচি (Iftar Program)',
    description: 'Providing healthy and nutritious Iftar meals to fasting people in need during the month of Ramadan.',
    descriptionBn: 'পবিত্র রমজান মাসে রোজাদারদের মাঝে মানসম্মত ইফতার ও খাদ্য সামগ্রী বিতরণ।',
    image: 'https://i.pinimg.com/736x/8d/23/4f/8d234fa6540918434137a86f294ffb56.jpg',
    gallery: [
      'https://cdn.jagonews24.com/media/imgAllNew/BG/2023March/rahmat-20230328164150.jpg',
      'https://d2u0ktu8omkpf6.cloudfront.net/24032e7779e7b76a709b592237b354bf36f50b5fdfd3f135.jpg',
      'https://www.ajker-cumilla.com/wp-content/uploads/2021/04/171238338_503016710713131_814348521389674868_n.jpg'
    ],
    targetAmount: 30000,
    raisedAmount: 5000,
    daysLeft: 30,
    category: 'Religious'
  },
  {
    id: '3',
    title: 'Self-Reliance Project',
    titleBn: 'স্বাবলম্বীকরণ প্রজেক্ট (Self-Reliance)',
    description: 'Empowering underprivileged individuals through skill training and income-generating assets to break the cycle of poverty.',
    descriptionBn: 'দরিদ্র ও বেকারদের কর্মসংস্থান সৃষ্টির মাধ্যমে স্বাবলম্বী করে তোলা।',
    image: 'https://img.freepik.com/free-vector/farmer-man-around-with-vegetables-fruits_1308-141063.jpg',
    raisedAmount: 0,
    alwaysShowRaised: true,
    category: 'Social'
  },
  {
    id: '4',
    title: 'Safe Drinking Water',
    titleBn: 'নিরাপদ খাবার পানি (Safe Water)',
    description: 'Installing deep tube wells and water filtration systems in coastal and remote areas where clean water is scarce.',
    descriptionBn: 'প্রত্যন্ত ও উপকূলীয় অঞ্চলে নিরাপদ পানীয় জলের অভাব দূর করতে টিউবওয়েল স্থাপন।',
    image: 'https://greendotbd.com/assets/uploads/media-uploader/sisuder-pani-pane-ovzst-krar-upay1757408104.jpg',
    raisedAmount: 0,
    alwaysShowRaised: true,
    category: 'Social'
  },
  {
    id: '6',
    title: 'Mosque Preservation',
    titleBn: 'মসজিদ সংরক্ষণ (Mosque Preservation)',
    description: 'Supporting the maintenance, cleaning, and essential repairs of local mosques to ensure a suitable environment for worship.',
    descriptionBn: 'মসজিদের রক্ষণাবেক্ষণ, পরিষ্কার-পরিচ্ছন্নতা এবং প্রয়োজনীয় সংস্কার কাজে সহায়তা।',
    image: 'https://img.freepik.com/free-vector/muslim-mosque-facade_24908-81668.jpg?semt=ais_hybrid&w=740&q=80',
    raisedAmount: 8500,
    alwaysShowRaised: true,
    category: 'Religious'
  },
  {
    id: '7',
    title: 'Natural Disaster Program',
    titleBn: 'প্রাকৃতিক দুর্যোগ কর্মসূচি (Natural Disaster)',
    description: 'Immediate relief and long-term rehabilitation support for people affected by natural calamities like floods, cyclones, and earthquakes.',
    descriptionBn: 'বন্যা, ঘূর্ণিঝড় ও ভূমিকম্পের মতো প্রাকৃতিক দুর্যোগে ক্ষতিগ্রস্তদের জরুরি সহায়তা ও পুনর্বাসন।',
    image: 'https://www.electronic-sirens.com/wp-content/uploads/2020/10/natural-disasters.jpg',
    raisedAmount: 0,
    alwaysShowRaised: true,
    category: 'Emergency'
  },
  {
    id: '8',
    title: 'Street Child Education Program',
    titleBn: 'পথ শিশু শিক্ষা কর্মসূচি (Street Child Education Program)',
    description: 'Educating street children enhances their human qualities and self-confidence, reduces their criminal tendencies, and helps them become self-reliant and return to the mainstream of society.',
    descriptionBn: 'পথশিশু শিক্ষা তাদের মানবিক গুণাবলি ও আত্মবিশ্বাস বাড়ায়, অপরাধ প্রবণতা কমায় এবং স্বাবলম্বী হয়ে সমাজের মূলধারায় ফিরতে সাহায্য করে।',
    image: 'https://www.21kschool.com/bd/wp-content/uploads/sites/27/2025/05/The-Purpose-of-Education.png',
    raisedAmount: 0,
    alwaysShowRaised: true,
    category: 'Education'
  },
  {
    id: '9',
    title: 'Eid Mubarak With Love',
    titleBn: 'ঈদ উপহার (Eid Gift)',
    description: 'Eid is a beautiful way to share the joy. Small or large gifts are given to loved ones to express love and joy on Eid. This makes the relationship sweeter and increases the joy of Eid.',
    descriptionBn: 'ঈদের খুশি ভাগাভাগি করার একটি সুন্দর মাধ্যম। প্রিয়জনকে ঈদের দিনে ভালোবাসা ও আনন্দ জানাতে ছোট বা বড় উপহার দেওয়া হয়। এতে সম্পর্ক আরও মধুর হয় এবং ঈদের আনন্দ বাড়ে।',
    image: 'https://images.boldsky.com/bn/img/2020/05/eb-1590232990.jpg',
    raisedAmount: 0,
    alwaysShowRaised: true,
    category: 'Eid Gift for Helpless People'
  },
];

export const NAV_LINKS = [
  { name: 'Home', bn: 'হোম', href: '#' },
  { name: 'Our Work', bn: 'আমাদের কার্যক্রম', href: '#projects' },
  { name: 'About Us', bn: 'আমাদের সম্পর্কে', href: '#about' },
  { name: 'Ramadan 2026', bn: 'রমজান ২০২৬', href: '#ramadan-calendar' },
  { name: 'FAQ', bn: 'সাধারণ জিজ্ঞাসা', href: '#faq' },
  { name: 'Zakat Calculate', bn: 'যাকাত ক্যালকুলেটর', href: '#zakat-calculator' },
  { name: 'Contact Us', bn: 'যোগাযোগ', href: '#contact' }
];