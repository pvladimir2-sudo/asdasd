
import React, { useState, useMemo } from 'react';
import { MOCK_SERVICES, SERVICE_CATEGORIES, ROMANIAN_CITIES } from './constants';
import { RoventService, ServiceCategory, Appointment } from './types';
import ServiceCard from './components/ServiceCard';
import AIChat from './components/AIChat';
import ServiceDetail from './components/ServiceDetail';
import AppointmentsView from './components/AppointmentsView';

type Tab = 'dashboard' | 'services' | 'diagnostic' | 'history' | 'profile';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'Toate'>('Toate');
  const [searchQuery, setSearchQuery] = useState('');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedService, setSelectedService] = useState<RoventService | null>(null);

  const filteredServices = useMemo(() => {
    return MOCK_SERVICES.filter(s => {
      const catMatch = selectedCategory === 'Toate' || s.category === selectedCategory;
      const searchMatch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.description.toLowerCase().includes(searchQuery.toLowerCase());
      return catMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  const handleServiceClick = (service: RoventService) => {
    setSelectedService(service);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBooking = (appt: Appointment) => {
    setAppointments(prev => [appt, ...prev]);
    setSelectedService(null);
    setActiveTab('history');
  };

  const renderContent = () => {
    if (selectedService) {
      return (
        <ServiceDetail 
          service={selectedService} 
          onBack={() => setSelectedService(null)} 
          onBook={handleBooking} 
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            <div className="bg-red-50 border border-red-100 rounded-3xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-sm">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-red-200 animate-pulse">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl font-black text-red-900">Urgență Dăunători?</h3>
                <p className="text-red-700">Intervenim în maxim 2 ore pentru situații critice de dezinsecție sau deratizare.</p>
              </div>
              <button className="bg-red-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-red-700 transition-all shadow-md active:scale-95">Sunați Acum</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div onClick={() => setActiveTab('diagnostic')} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <h4 className="text-lg font-bold text-slate-800">Diagnostic Rapid AI</h4>
                <p className="text-slate-500 text-sm mt-2">Identificăm tipul de dăunător și recomandăm tratamentul corect în câteva secunde.</p>
              </div>
              <div onClick={() => setActiveTab('services')} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <h4 className="text-lg font-bold text-slate-800">Programează Vizită</h4>
                <p className="text-slate-500 text-sm mt-2">Alegeți serviciul dorit și rezervați un expert pentru o inspecție la fața locului.</p>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-slate-800">Servicii Populare</h3>
                <button onClick={() => setActiveTab('services')} className="text-sky-600 font-bold text-sm">Vezi Tot</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_SERVICES.slice(0, 3).map(s => (
                  <div key={s.id} onClick={() => handleServiceClick(s)} className="cursor-pointer">
                    <ServiceCard service={s} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'services':
        return (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setSelectedCategory('Toate')} className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${selectedCategory === 'Toate' ? 'bg-sky-700 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>Toate</button>
              {SERVICE_CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${selectedCategory === cat ? 'bg-sky-700 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>{cat}</button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map(s => (
                <div key={s.id} onClick={() => handleServiceClick(s)} className="cursor-pointer">
                  <ServiceCard service={s} />
                </div>
              ))}
            </div>
          </div>
        );
      case 'diagnostic':
        return <div className="max-w-2xl mx-auto py-4"><AIChat /></div>;
      case 'history':
        return <AppointmentsView appointments={appointments} />;
      case 'profile':
        return (
          <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-center">
            <div className="w-24 h-24 rounded-full bg-slate-100 mx-auto mb-6 flex items-center justify-center overflow-hidden border-4 border-white shadow-xl">
               <img src="https://picsum.photos/seed/rovent/200/200" alt="Avatar" />
            </div>
            <h2 className="text-2xl font-black text-slate-800">Andrei Ionescu</h2>
            <p className="text-slate-500 mb-8">Partener Rovent Business</p>
            <div className="space-y-4">
              <button className="w-full bg-slate-50 text-slate-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-3">Adresele Mele</button>
              <button className="w-full bg-slate-50 text-slate-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-3">Setări Notificări</button>
              <button className="w-full text-slate-400 text-xs font-bold py-4">Deconectare</button>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-24 md:pb-8">
      <header className="bg-white border-b border-slate-100 py-4 px-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div onClick={() => { setActiveTab('dashboard'); setSelectedService(null); }} className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 bg-sky-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-sky-100">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h1 className="text-2xl font-black text-sky-800 tracking-tighter">ROVENT<span className="text-slate-400">.RO</span></h1>
          </div>
          <button className="hidden sm:flex items-center gap-2 bg-sky-50 text-sky-700 px-4 py-2 rounded-xl text-sm font-bold border border-sky-100">07xx-xxx-xxx</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {renderContent()}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-slate-100 px-6 py-3 flex justify-around items-center z-50 md:hidden shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
        <button onClick={() => { setActiveTab('dashboard'); setSelectedService(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'dashboard' ? 'text-sky-700' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill={activeTab === 'dashboard' ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="text-[9px] font-black uppercase tracking-widest">Home</span>
        </button>
        <button onClick={() => { setActiveTab('services'); setSelectedService(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'services' ? 'text-sky-700' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="text-[9px] font-black uppercase tracking-widest">Servicii</span>
        </button>
        <button onClick={() => { setActiveTab('diagnostic'); setSelectedService(null); }} className="relative flex flex-col items-center gap-1">
          <div className={`p-3 rounded-2xl -mt-8 shadow-xl border-4 border-white ${activeTab === 'diagnostic' ? 'bg-sky-700 text-white shadow-sky-200' : 'bg-white text-slate-400'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span className={`text-[9px] font-black uppercase tracking-widest mt-1 ${activeTab === 'diagnostic' ? 'text-sky-700' : 'text-slate-400'}`}>AI Expert</span>
        </button>
        <button onClick={() => { setActiveTab('history'); setSelectedService(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'history' ? 'text-sky-700' : 'text-slate-400'}`}>
          <div className="relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            {appointments.length > 0 && <span className="absolute -top-1 -right-1 bg-emerald-500 w-2 h-2 rounded-full" />}
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest">Intervenții</span>
        </button>
        <button onClick={() => { setActiveTab('profile'); setSelectedService(null); }} className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-sky-700' : 'text-slate-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="text-[9px] font-black uppercase tracking-widest">Cont</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
