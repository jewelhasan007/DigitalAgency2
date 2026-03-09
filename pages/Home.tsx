
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, PLANS } from '../constants';
import * as Icons from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-32">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 blur-3xl opacity-20 pointer-events-none">
          <div className="w-[500px] h-[500px] bg-indigo-500 rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-indigo-600 uppercase bg-indigo-50 rounded-full">
              Trusted by 500+ global brands
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight">
              Scale Your Brand with <br />
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Digital Precision</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              We combine creative strategy with technical excellence to build web platforms and marketing campaigns that drive measurable revenue.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/book"
                className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 w-full sm:w-auto"
              >
                Book a Strategy Call
              </Link>
              <Link to="/#testimonials" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all w-full sm:w-auto">
                View Case Studies
              </Link>
            </div>
          </div>

          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 grayscale opacity-50">
             <div className="flex items-center justify-center font-bold text-2xl text-slate-400 italic">Google</div>
             <div className="flex items-center justify-center font-bold text-2xl text-slate-400 italic">Amazon</div>
             <div className="flex items-center justify-center font-bold text-2xl text-slate-400 italic">Shopify</div>
             <div className="flex items-center justify-center font-bold text-2xl text-slate-400 italic">Stripe</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Expertise</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              End-to-end digital solutions designed to work in harmony for your business growth.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => {
              const IconComp = (Icons as any)[service.icon] || Icons.Zap;
              return (
                <div key={service.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
                  <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <IconComp size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                  <Link 
                    to={`/services/${service.slug}`} 
                    className="flex items-center gap-2 text-indigo-600 font-semibold hover:gap-3 transition-all"
                  >
                    Explore Service <Icons.ChevronRight size={18} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-indigo-600 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-extrabold mb-2">98%</div>
              <p className="text-indigo-100 font-medium">Client Retention</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold mb-2">250+</div>
              <p className="text-indigo-100 font-medium">Projects Delivered</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold mb-2">$50M+</div>
              <p className="text-indigo-100 font-medium">Ad Spend Managed</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold mb-2">15+</div>
              <p className="text-indigo-100 font-medium">Industry Awards</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Flexible Plans</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Transparent pricing models to fit businesses at every stage of growth.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PLANS.map((plan) => (
              <div key={plan.id} className={`p-10 rounded-3xl border ${plan.id === 'pro' ? 'border-indigo-600 ring-4 ring-indigo-50 shadow-2xl relative' : 'border-slate-100 bg-slate-50 shadow-sm'}`}>
                {plan.id === 'pro' && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-slate-500 mb-8 text-sm">{plan.description}</p>
                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900">${plan.price}</span>
                  <span className="text-slate-500 font-medium">/mo</span>
                </div>
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-600">
                      <Icons.Check className="text-indigo-600 flex-shrink-0" size={20} />
                      <span className="text-sm font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/book"
                  className={`block text-center w-full py-4 rounded-xl font-bold transition-all ${plan.id === 'pro' ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-200' : 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50'}`}
                >
                  Choose {plan.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ/CTA Section */}
      <section className="bg-slate-900 py-24 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-8 leading-tight">
            Ready to Accelerate Your Business Growth?
          </h2>
          <p className="text-xl text-slate-400 mb-12">
            Schedule a free 30-minute consultation with our digital strategists and discover how we can help you hit your revenue targets.
          </p>
          <Link 
            to="/book"
            className="inline-flex items-center gap-3 bg-white text-slate-900 px-10 py-5 rounded-full font-bold text-lg hover:bg-slate-100 transition-all"
          >
            Schedule Your Call <Icons.ArrowRight size={22} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
