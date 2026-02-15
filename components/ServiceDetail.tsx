
import React, { useState } from 'react';
import { RoventService, Appointment } from '../types';

interface ServiceDetailProps {
  service: RoventService;
  onBack: () => void;
  onBook: (appointment: Appointment) => void;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, onBack, onBook }) => {
  const [sqm, setSqm] = useState(50);
  const [clientType, setClientType] = useState<'Rezidențial' | 'Comercial'>('Rezidențial');
  const [isBooking, setIsBooking] = useState(false);

  const totalPrice = sqm * service.pricePerSqm;

  const handleBooking = () => {
    setIsBooking(true);
    setTimeout(() => {
      const newAppt: Appointment = {
        id: `RV-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
        serviceId: service.id,
        serviceTitle: service.title,
        date: new Date().toISOString(),
        time: "10:00",
        status: 'Programat',
        clientType: clientType,
        address: "Strada Exemplu Nr. 1, București",
        certificateId: `CERT-${Math.random().toString(36).substr(2, 4).toUpperCase()}`
      };
      onBook(newAppt);
      setIsBooking(false);
    }, 1200);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
      <button onClick={onBack} className="mb-6 flex items-center text-slate-500 font-bold hover:text-sky-700">
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Înapoi la servicii
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative h-64 md:h-96 rounded-3xl overflow-hidden shadow-xl">
            <img src={service.imageUrl} className="w-full h-full object-cover" alt={service.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-sky-900/60 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="bg-sky-600 text-white text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest">{service.category}</span>
              <h1 className="text-3xl font-black text-white mt-2">{service.title}</h1>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Descriere Tehnică</h2>
            <p className="text-slate-600 leading-relaxed">{service.description}</p>
            {service.targetedPests && (
              <div className="mt-6 flex flex-wrap gap-2">
                {service.targetedPests.map(p => (
                  <span key={p} className="bg-slate-50 text-slate-500 text-xs font-bold px-3 py-1 rounded-full border border-slate-100">Target: {p}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl sticky top-24">
            <h3 className="text-lg font-black text-slate-800 mb-6 uppercase tracking-tight">Configurare Intervenție</h3>
            
            <div className="space-y-6">
              <div>
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">Tip Client</label>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setClientType('Rezidențial')}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold border transition-all ${clientType === 'Rezidențial' ? 'bg-sky-50 border-sky-200 text-sky-700' : 'bg-white border-slate-100 text-slate-400'}`}
                  >Rezidențial</button>
                  <button 
                    onClick={() => setClientType('Comercial')}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold border transition-all ${clientType === 'Comercial' ? 'bg-sky-50 border-sky-200 text-sky-700' : 'bg-white border-slate-100 text-slate-400'}`}
                  >Comercial</button>
                </div>
              </div>

              <div>
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">Suprafață Estimată ({sqm} mp)</label>
                <input 
                  type="range" min="10" max="1000" step="10" 
                  value={sqm} onChange={(e) => setSqm(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky-600"
                />
              </div>

              <div className="pt-6 border-t border-slate-50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-slate-500 font-bold">Estimare Preț</span>
                  <span className="text-2xl font-black text-sky-700">{totalPrice} RON</span>
                </div>
                <button 
                  disabled={isBooking}
                  onClick={handleBooking}
                  className="w-full bg-sky-700 text-white py-4 rounded-2xl font-black text-lg hover:bg-sky-800 transition-all shadow-lg shadow-sky-100 flex items-center justify-center gap-2"
                >
                  {isBooking ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Programează Acum'}
                </button>
                <p className="text-center text-[10px] text-slate-400 mt-4 font-bold uppercase tracking-widest">Echipă Certificată Rovent.ro</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
