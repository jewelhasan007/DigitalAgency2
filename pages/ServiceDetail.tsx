
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find(s => s.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Service not found.</h1>
      </div>
    );
  }

  const IconComp = (Icons as any)[service.icon] || Icons.Zap;

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="bg-slate-50 py-4 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-slate-500 flex gap-2 items-center">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <Icons.ChevronRight size={14} />
          <span className="font-medium text-slate-900">{service.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="w-16 h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-200">
              <IconComp size={32} />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
              {service.title}
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              {service.longDescription}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {service.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="bg-white p-2 rounded-lg text-indigo-600 shadow-sm">
                    <Icons.Check size={20} />
                  </div>
                  <span className="font-semibold text-slate-700">{feature}</span>
                </div>
              ))}
            </div>

            <Link 
              to="/book"
              className="inline-flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
            >
              Book a Consult for {service.title} <Icons.ArrowRight size={20} />
            </Link>
          </div>

          <div className="lg:sticky lg:top-32 space-y-8">
            <div className="bg-slate-900 p-10 rounded-3xl text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-10">
                 <IconComp size={150} />
               </div>
               <h3 className="text-2xl font-bold mb-4 relative z-10">Starting from</h3>
               <div className="flex items-baseline gap-2 mb-8 relative z-10">
                 <span className="text-6xl font-extrabold">${service.price}</span>
                 <span className="text-slate-400 font-medium">/project</span>
               </div>
               <ul className="space-y-4 mb-10 relative z-10">
                 <li className="flex items-center gap-3 text-slate-300">
                   <Icons.CircleCheck size={18} className="text-emerald-400" />
                   <span>Dedicated Project Manager</span>
                 </li>
                 <li className="flex items-center gap-3 text-slate-300">
                   <Icons.CircleCheck size={18} className="text-emerald-400" />
                   <span>Weekly Status Updates</span>
                 </li>
                 <li className="flex items-center gap-3 text-slate-300">
                   <Icons.CircleCheck size={18} className="text-emerald-400" />
                   <span>Post-launch Support</span>
                 </li>
               </ul>
               <Link 
                 to="/book"
                 className="block text-center w-full bg-indigo-600 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all relative z-10 shadow-lg shadow-indigo-500/30"
               >
                 Inquire Now
               </Link>
            </div>

            <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100">
              <h4 className="text-indigo-900 font-bold text-lg mb-4 flex items-center gap-2">
                <Icons.Sparkles size={20} className="text-indigo-600" />
                Special Offer
              </h4>
              <p className="text-indigo-800 text-sm leading-relaxed mb-6">
                Bundle this service with our SEO Growth plan and save 20% on your first 3 months.
              </p>
              <Link to="/book" className="text-indigo-600 font-bold flex items-center gap-2 hover:underline">
                View Bundle Options <Icons.ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
