
import React from 'react';
import { 
  Globe, 
  Search, 
  Code, 
  Smartphone, 
  BarChart3, 
  Users, 
  Award,
  Zap
} from 'lucide-react';
import { Service } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Data-driven campaigns that scale your business growth across social, search, and content platforms.',
    longDescription: 'Our digital marketing strategies are built on a foundation of rigorous data analysis and creative excellence. We provide comprehensive coverage from top-of-funnel awareness to bottom-of-funnel conversion, including specialized SEO tactics to ensure holistic growth.',
    icon: 'BarChart3',
    price: 1500,
    features: ['Social Media Ads', 'PPC Management', 'On-Page SEO', 'Off-Page SEO', 'Content Strategy', 'Email Marketing']
  },
  {
    id: '2',
    slug: 'seo',
    title: 'SEO Services',
    description: 'Boost your organic visibility and dominate search results with our advanced SEO strategies.',
    longDescription: 'SEO is not just about rankings; it is about revenue. Our comprehensive SEO audits, technical optimizations, and link-building strategies are designed to place your brand at the forefront of user queries, building long-term authority and trust.',
    icon: 'Search',
    price: 1200,
    features: ['Technical Audit', 'Keyword Research', 'On-Page SEO', 'Backlink Building']
  },
  {
    id: '3',
    slug: 'web-development',
    title: 'Website Development',
    description: 'High-performance, custom websites built with modern frameworks like Next.js and React.',
    longDescription: 'We build digital experiences that are fast, accessible, and conversion-oriented. From simple landing pages to complex e-commerce platforms, our development team ensures your web presence is a powerful asset for your business.',
    icon: 'Code',
    price: 5000,
    features: ['Custom Design', 'Next.js/React', 'E-commerce Ready', 'Core Web Vitals Optimized']
  },
  {
    id: '4',
    slug: 'app-development',
    title: 'Mobile App Development',
    description: 'Cross-platform mobile applications that provide seamless user experiences on iOS and Android.',
    longDescription: 'Transform your idea into a mobile reality. We specialize in Flutter and React Native to deliver native-quality apps with a single codebase, reducing time-to-market while maintaining top-tier performance and design.',
    icon: 'Smartphone',
    price: 8000,
    features: ['iOS & Android', 'UI/UX Design', 'API Integration', 'App Store Deployment']
  }
];

export const PLANS = [
  {
    id: 'basic',
    name: 'Standard Growth',
    price: 999,
    description: 'Perfect for startups looking to establish their presence.',
    features: ['1 Core Service', 'Monthly Reports', 'Priority Support', 'Email Marketing']
  },
  {
    id: 'pro',
    name: 'Agency Scale',
    price: 2499,
    description: 'Advanced features for businesses ready to dominate.',
    features: ['3 Core Services', 'Bi-weekly Strategy Calls', 'Dedicated Manager', 'Custom Dashboard']
  },
  {
    id: 'enterprise',
    name: 'Custom Retainer',
    price: 5000,
    description: 'Fully tailored solutions for large-scale operations.',
    features: ['All Core Services', '24/7 Support', 'On-site Consultation', 'Unlimited Revisions']
  }
];
