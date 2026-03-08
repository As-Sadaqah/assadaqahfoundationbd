
import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import PrayerTimes from './components/PrayerTimes.tsx';
import DailyDonationCounter from './components/DailyDonationCounter.tsx';
import ProjectCard from './components/ProjectCard.tsx';
import CampaignProgress from './components/CampaignProgress.tsx';
import AIAssistant from './components/AIAssistant.tsx';
import About from './components/About.tsx';
import RamadanCalendar from './components/RamadanCalendar.tsx';
import ZakatCalculator from './components/ZakatCalculator.tsx';
import ContactSection from './components/ContactSection.tsx';
import FAQSection from './components/FAQSection.tsx';
import Footer from './components/Footer.tsx';
import DonationModal from './components/DonationModal.tsx';
import ProjectDetailsModal from './components/ProjectDetailsModal.tsx';
import LoadingScreen from './components/LoadingScreen.tsx';
import BismillahSection from './components/BismillahSection.tsx';
import { PROJECTS as INITIAL_PROJECTS_MOCK } from './constants';
import { Project } from './types';
import { LanguageProvider, useLanguage } from './LanguageContext.tsx';
import { ThemeProvider } from './ThemeContext.tsx';

const INITIAL_PROJECTS: Project[] = INITIAL_PROJECTS_MOCK;

type CategoryFilter = 'All' | Project['category'];

const AppContent: React.FC = () => {
  const { lang } = useLanguage();
  const [projects] = useState<Project[]>(INITIAL_PROJECTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProjectForModal, setSelectedProjectForModal] = useState<Project | null>(null);
  const [selectedProjectForDetails, setSelectedProjectForDetails] = useState<Project | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [isAppLoading, setIsAppLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAppLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const toggleModal = (project: Project | null = null) => {
    setSelectedProjectForModal(project);
    setIsModalOpen(!isModalOpen);
  };

  const handleDetailsClick = (project: Project) => {
    setSelectedProjectForDetails(project);
    setIsDetailsOpen(true);
  };

  const handleCloseDetails = () => {
    setIsDetailsOpen(false);
    setSelectedProjectForDetails(null);
  };

  const categories: { value: CategoryFilter; bn: string; en: string }[] = [
    { value: 'All', bn: 'সবগুলো', en: 'All' },
    { value: 'Social', bn: 'সামাজিক', en: 'Social' },
    { value: 'Emergency', bn: 'জরুরি', en: 'Emergency' },
    { value: 'Religious', bn: 'ধর্মীয়', en: 'Religious' },
    { value: 'Education', bn: 'শিক্ষা', en: 'Education' },
    { value: 'Eid Gift for Helpless People', bn: 'ঈদ উপহার', en: 'Eid Gift' },
  ];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter(project => project.category === selectedCategory);
  }, [selectedCategory, projects]);

  const t = {
    workTitle: lang === 'bn' ? 'আমাদের কার্যক্রম' : 'Our Work',
    viewAll: lang === 'bn' ? 'সবগুলো প্রকল্প দেখুন' : 'View All Projects',
    reliefTitle: lang === 'bn' ? 'নির্দিষ্ট খাতে দান করুন' : 'Donate to Specific Causes',
    reliefSubtitle: lang === 'bn' ? 'আপনার যাকাত বা সদকা সরাসরি নির্দিষ্ট কোনো প্রজেক্টে দিন' : 'Designate your Zakat or Sadaqah to a specific project',
    contribute: lang === 'bn' ? 'সহযোগিতা করুন' : 'Contribute',
    ctaTitle: lang === 'bn' ? 'আপনার সামান্য দান কারো জীবনে বয়ে আনতে পারে হাসি' : 'Your small donation can bring a smile to someone\'s life',
    ctaDesc: lang === 'bn' ? 'আপনার একটি সদকা বা দান হতে পারে কারো বাঁচার অবলম্বন। আজই এগিয়ে আসুন মানবিক সেবায়।' : 'Your charity or donation could be someone\'s lifeline. Step forward for humanity today.',
    confirmDonation: lang === 'bn' ? 'দান নিশ্চিত করুন' : 'Confirm Donation',
  };

  const reliefCauses = [
    { id: 'disaster', icon: 'https://cdn-icons-png.freepik.com/512/13157/13157002.png?fd=1&filename=storm_13157002.png', bn: 'প্রাকৃতিক দুর্যোগ কর্মসূচি', en: 'Natural Disaster', cat: 'Emergency' as const },
    { id: 'winter', icon: 'https://cdn-icons-png.flaticon.com/512/6241/6241657.png', bn: 'শীতবস্ত্র বিতরণ', en: 'Winter Clothes', cat: 'Emergency' as const },
    { id: 'education', icon: 'https://cdn-icons-png.flaticon.com/512/4248/4248888.png', bn: 'পথ শিশু শিক্ষা কর্মসূচি', en: 'Education Program', cat: 'Education' as const },
    { id: 'reliance', icon: 'https://cdn-icons-png.flaticon.com/512/16469/16469181.png', bn: 'স্বাবলম্বীকরণ প্রজেক্ট', en: 'Self Reliance', cat: 'Social' as const },
    { id: 'water', icon: 'https://cdn-icons-png.flaticon.com/512/1683/1683015.png', bn: 'নিরাপদ খাবার পানি', en: 'Safe Drinking Water', cat: 'Social' as const },
    { id: 'mosque', icon: 'https://cdn-icons-png.flaticon.com/512/10324/10324895.png', bn: 'মসজিদ সংরক্ষণ', en: 'Mosque Preservation', cat: 'Religious' as const },
    { id: 'iftar', icon: 'https://cdn-icons-png.freepik.com/512/7099/7099438.png?fd=1&filename=iftar_7099438.png', bn: 'ইফতার কর্মসূচি', en: 'Iftar Program', cat: 'Religious' as const },
    { id: 'eid', icon: 'https://cdn-icons-png.freepik.com/512/15546/15546064.png?fd=1&filename=gift_15546064.png', bn: 'ঈদ উপহার', en: 'Eid Mubarak With Love', cat: 'Eid Gift for Helpless People' as const }
  ];

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 dark:bg-slate-950 ${lang === 'bn' ? 'font-["Noto_Sans_Bengali"]' : 'font-inter'}`}>
      <BismillahSection />
      <LoadingScreen />
      
      <Header 
        onDonateClick={() => toggleModal()} 
      />
      
      <main className={`flex-grow transition-opacity duration-1000 ${isAppLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Hero onDonateClick={() => toggleModal()} />
        <PrayerTimes />
        <DailyDonationCounter />

        <section id="projects" className="py-20 bg-white dark:bg-slate-900 transition-colors scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl mb-4">{t.workTitle}</h2>
              <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full mb-8"></div>
              
              <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`px-4 md:px-5 py-2 md:py-2.5 rounded-full font-bold text-[10px] md:text-sm transition-all border-2 ${
                      selectedCategory === cat.value
                        ? 'bg-teal-600 border-teal-600 text-white shadow-lg scale-105'
                        : 'bg-white dark:bg-slate-800 border-gray-100 dark:border-slate-700 text-gray-500 dark:text-slate-400 hover:border-teal-200 dark:hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400'
                    }`}
                  >
                    {lang === 'bn' ? cat.bn : cat.en}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredProjects.length > 0 ? (
                filteredProjects.map(project => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onDonateClick={() => toggleModal(project)} 
                    onDetailsClick={handleDetailsClick}
                  />
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <p className="text-gray-400 dark:text-slate-500 font-medium">
                    {lang === 'bn' ? 'এই ক্যাটাগরিতে কোনো প্রকল্প পাওয়া যায়নি।' : 'No projects found in this category.'}
                  </p>
                </div>
              )}
            </div>
            
            <div className="mt-16 text-center mb-24">
              <button 
                onClick={() => setSelectedCategory('All')}
                className="bg-white dark:bg-slate-800 border-2 border-teal-600 text-teal-600 dark:text-teal-400 px-10 py-4 rounded-full font-bold hover:bg-teal-50 dark:hover:bg-slate-700 transition-all"
              >
                {t.viewAll}
              </button>
            </div>

            <div className="pt-16 border-t border-gray-100 dark:border-slate-800">
              <div className="text-center mb-12">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">{t.reliefTitle}</h3>
                <p className="text-gray-500 dark:text-slate-400 max-w-xl mx-auto">{t.reliefSubtitle}</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {reliefCauses.map((cause) => (
                  <div 
                    key={cause.id}
                    onClick={() => toggleModal()}
                    className="group bg-teal-50/50 dark:bg-slate-800/50 hover:bg-teal-50 dark:hover:bg-slate-800 border border-teal-100/50 dark:border-slate-700/50 hover:border-teal-300 dark:hover:border-teal-600 p-6 rounded-3xl text-center cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                  >
                    <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
                      <img src={cause.icon} alt="" className="w-10 h-10 object-contain" />
                    </div>
                    <h4 className="font-bold text-gray-800 dark:text-slate-200 text-sm">{lang === 'bn' ? cause.bn : cause.en}</h4>
                    <p className="text-teal-600 dark:text-teal-400 text-[10px] font-black uppercase tracking-widest mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {t.contribute}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CampaignProgress projects={projects} />
        <About />
        <RamadanCalendar />
        <FAQSection />
        <ZakatCalculator onDonateClick={() => toggleModal()} />
        <ContactSection />

        <section className="py-20 bg-teal-600 relative overflow-hidden">
           <div className="absolute inset-0 bg-black/10"></div>
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
           <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">{t.ctaTitle}</h2>
              <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">{t.ctaDesc}</p>
              <button 
                onClick={() => toggleModal()}
                className="bg-amber-500 text-teal-900 px-12 py-5 rounded-full font-black text-xl hover:bg-amber-400 transition-all shadow-[0_8px_0_rgb(180,120,0),0_15px_30px_rgba(0,0,0,0.2)] active:shadow-none active:translate-y-2"
              >
                {t.confirmDonation}
              </button>
           </div>
        </section>
      </main>

      <Footer />
      <AIAssistant />
      
      {/* Modals */}
      <DonationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedProject={selectedProjectForModal}
      />
      <ProjectDetailsModal 
        project={selectedProjectForDetails}
        isOpen={isDetailsOpen}
        onClose={handleCloseDetails}
        onDonateClick={() => toggleModal(selectedProjectForDetails)}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
