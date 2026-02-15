
import React from 'react';
import { RoventService } from '../types';

interface ServiceCardProps {
  service: RoventService;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-100 group">
      <div className="relative h-40 w-full">
        <img 
          src={service.imageUrl} 
          alt={service.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm text-sky-800 text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-widest shadow-sm">
            {service.category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight">{service.title}</h3>
        <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed mb-4">{service.description}</p>
        
        {service.targetedPests && (
          <div className="flex flex-wrap gap-1 mb-4">
            {service.targetedPests.map(pest => (
              <span key={pest} className="bg-slate-50 text-slate-500 text-[9px] font-bold px-2 py-1 rounded-md">
                {pest}
              </span>
            ))}
          </div>
        )}

        <div className="flex justify-between items-center pt-4 border-t border-slate-50">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">De la</p>
            <p className="text-lg font-black text-sky-700">{service.pricePerSqm} RON/mp</p>
          </div>
          <button className="bg-sky-50 text-sky-700 p-2 rounded-xl hover:bg-sky-700 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
