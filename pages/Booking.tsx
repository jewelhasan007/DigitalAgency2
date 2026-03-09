
import React, { useEffect, useRef } from 'react';
import { Calendar, ShieldCheck, Clock, Video, UserCheck } from 'lucide-react';
import { User } from '../types';

interface BookingProps {
  user: User;
}

const Booking: React.FC<BookingProps> = ({ user }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const win = window as any;
    if (win.Calendly) {
      win.Calendly.initInlineWidget({
        url: 'https://calendly.com/nexus-agency/discovery?hide_event_type_details=1&hide_gdpr_banner=1',
        parentElement: containerRef.current,
        prefill: {
          email: user.email,
          name: user.name
        },
        utm: {}
      });
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 text-indigo-600 font-bold mb-4">
            <UserCheck size={20} />
            <span className="uppercase tracking-widest text-sm">Client-Only Strategy Session</span>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Welcome, {user.name.split(' ')[0]}</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Ready to take the next step? Choose a slot below for your exclusive consultation call.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Benefits Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Clock className="text-indigo-600" size={20} /> What to expect
              </h3>
              <ul className="space-y-4 text-sm text-slate-600">
                <li className="flex gap-3">
                  <div className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded flex items-center justify-center flex-shrink-0 text-[10px] font-bold">1</div>
                  <span>A deep dive into your current digital presence and pain points.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded flex items-center justify-center flex-shrink-0 text-[10px] font-bold">2</div>
                  <span>Expert recommendations on SEO, Ads, and Web Development.</span>
                </li>
                <li className="flex gap-3">
                  <div className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded flex items-center justify-center flex-shrink-0 text-[10px] font-bold">3</div>
                  <span>A clear roadmap and transparent pricing for your project.</span>
                </li>
              </ul>
            </div>

            <div className="bg-indigo-600 p-6 rounded-2xl shadow-xl text-white">
              <div className="flex items-center gap-3 mb-4">
                <Video size={24} />
                <span className="font-bold">Held via Zoom/Google Meet</span>
              </div>
              <p className="text-indigo-100 text-sm leading-relaxed">
                A calendar invitation with a video link will be sent to your email ({user.email}) immediately after booking.
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
              <ShieldCheck size={14} /> 
              Secure & Confidential Discovery
            </div>
          </div>

          {/* Calendly Inline Widget Container */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden min-h-[700px]">
            <div 
              ref={containerRef}
              className="calendly-inline-widget w-full h-full"
              style={{ minWidth: '320px', height: '700px' }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
