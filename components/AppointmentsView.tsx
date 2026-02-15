
import React from 'react';
import { Appointment } from '../types';

interface AppointmentsViewProps {
  appointments: Appointment[];
}

const AppointmentsView: React.FC<AppointmentsViewProps> = ({ appointments }) => {
  if (appointments.length === 0) {
    return (
      <div className="text-center py-20 px-6">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <h3 className="text-lg font-black text-slate-800">Nicio programare activă</h3>
        <p className="text-slate-500 text-sm mt-2">Dacă observați dăunători, folosiți asistentul AI pentru diagnostic.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-black text-slate-800">Intervențiile Mele</h2>
      {appointments.map(appt => (
        <div key={appt.id} className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${appt.status === 'Programat' ? 'bg-sky-50 text-sky-700' : 'bg-emerald-50 text-emerald-700'}`}>
                {appt.status}
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID: {appt.id}</span>
            </div>
            <h3 className="text-xl font-black text-slate-800 mb-2">{appt.serviceTitle}</h3>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Data & Ora</p>
                <p className="text-sm font-bold text-slate-700">{new Date(appt.date).toLocaleDateString('ro-RO')} - {appt.time}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Adresă</p>
                <p className="text-sm font-bold text-slate-700 truncate">{appt.address}</p>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-48 flex flex-col gap-2">
            <button className="w-full bg-slate-50 text-slate-700 py-3 rounded-xl text-xs font-black uppercase tracking-widest border border-slate-100 hover:bg-slate-100">
              Detalii Tehnice
            </button>
            {appt.certificateId && (
              <button className="w-full bg-emerald-600 text-white py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-emerald-100 flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Descarcă PV
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AppointmentsView;
