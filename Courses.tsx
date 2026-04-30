import { motion } from 'motion/react';
import { Search, Filter, BookOpen, Star, Clock, Users, ArrowRight, Tag } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const SAMPLE_COURSES = [
  {
    id: '1',
    title: 'Advanced Digital Marketing Masterclass',
    description: 'Master SEO, SEM, and Social Media Marketing to grow any business online.',
    price: 15000,
    discountedPrice: 9999,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    category: 'Marketing',
    instructor: 'Aman Shakya',
    duration: '12 Weeks',
    students: 1250,
    rating: 4.8
  },
  {
    id: '2',
    title: 'Professional Graphic Design with AI',
    description: 'Learn Photoshop, Figma and how to use Midjourney to speed up your workflow.',
    price: 12000,
    discountedPrice: 7999,
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    category: 'Design',
    instructor: 'Rita Tamang',
    duration: '8 Weeks',
    students: 840,
    rating: 4.9
  },
  {
    id: '3',
    title: 'Freelancing Success Roadmap',
    description: 'Start earning in USD from Upwork and Fiverr. Complete guide for Nepalese freelancers.',
    price: 8000,
    discountedPrice: 4999,
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80',
    category: 'Freelancing',
    instructor: 'Kiran KC',
    duration: '6 Weeks',
    students: 3100,
    rating: 4.7
  },
  {
    id: '4',
    title: 'Full Stack Web Development (React + Node)',
    description: 'Build production-ready web applications from scratch.',
    price: 25000,
    discountedPrice: 19999,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    category: 'Development',
    instructor: 'Sanjay Poudel',
    duration: '16 Weeks',
    students: 620,
    rating: 4.9
  },
  {
    id: '5',
    title: 'Content Creation & YouTube Growth',
    description: 'How to build your personal brand and monetize your content in 2024.',
    price: 10000,
    discountedPrice: 6999,
    image: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=800&q=80',
    category: 'Content',
    instructor: 'Yashaswi Singh',
    duration: '10 Weeks',
    students: 1500,
    rating: 4.6
  }
];

const CourseCard = ({ course }: { course: any, [key: string]: any }) => (
  <motion.div
    whileHover={{ y: -8 }}
    className="bento-card overflow-hidden flex flex-col h-full bg-white group border-slate-200"
  >
    <div className="relative aspect-video overflow-hidden">
      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-white uppercase tracking-widest">
        {course.category}
      </div>
      {course.discountedPrice && (
        <div className="absolute top-4 right-4 bg-emerald-500 px-3 py-1 rounded-full text-[10px] font-black text-slate-900 shadow-lg">
          -{Math.round((1 - course.discountedPrice / course.price) * 100)}% OFF
        </div>
      )}
    </div>
    <div className="p-8 flex-1 flex flex-col">
      <div className="flex items-center space-x-1 mb-3">
        <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
        <span className="text-xs font-black text-slate-800">{course.rating}</span>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-2">{course.students} Learners</span>
      </div>
      <h3 className="text-xl font-black text-slate-900 mb-3 leading-tight tracking-tight group-hover:text-emerald-600 transition-colors">
        {course.title}
      </h3>
      <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">
        {course.description}
      </p>
      
      <div className="mt-auto space-y-6">
        <div className="flex items-center justify-between border-t border-slate-50 pt-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-slate-900 tracking-tighter">रू {course.discountedPrice?.toLocaleString() || course.price.toLocaleString()}</span>
            {course.discountedPrice && (
              <span className="text-xs text-slate-400 line-through font-bold">रू {course.price.toLocaleString()}</span>
            )}
          </div>
        </div>

        <button className="w-full py-4 bg-slate-900 text-white rounded-[18px] font-black text-xs uppercase tracking-widest hover:bg-slate-800 shadow-xl shadow-slate-100 transition-all flex items-center justify-center gap-2">
           <span>Enroll Now</span>
           <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </motion.div>
);

export default function Courses() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Marketing', 'Development', 'Design', 'Freelancing', 'Content'];

  const filteredCourses = activeCategory === 'All' 
    ? SAMPLE_COURSES 
    : SAMPLE_COURSES.filter(c => c.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24 bg-[#F9FAFB] min-h-screen pt-24"
    >
      {/* Header */}
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-2xl text-slate-900">
                 <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Expand Your <span className="text-emerald-500">Horizons</span></h1>
                 <p className="text-lg text-slate-500 font-medium">Pick from our curated selection of high-income skills designed for the global digital economy.</p>
              </div>
              <div className="relative group min-w-[300px]">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500" />
                 <input 
                    type="text" 
                    placeholder="Search courses..." 
                    className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-[20px] focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/30 transition-all shadow-sm font-medium"
                 />
              </div>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Category Filters */}
        <div className="flex items-center space-x-3 overflow-x-auto pb-4 scrollbar-hide no-scrollbar">
           {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : 'bg-white text-gray-600 border border-gray-100 hover:border-indigo-200'
                }`}
              >
                {cat}
              </button>
           ))}
        </div>

        {/* Results Banner */}
        <div className="flex items-center justify-between mt-8 mb-12">
           <div className="text-sm text-gray-400 font-medium">
              Showing <span className="text-gray-900 font-bold">{filteredCourses.length}</span> results in <span className="text-indigo-600 font-bold">{activeCategory}</span>
           </div>
           <div className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer hover:text-indigo-600 font-semibold">
              <Filter className="w-4 h-4" />
              <span>Sort: Popularity</span>
           </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
           {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
           ))}
        </div>
      </div>
      
      {/* Newsletter */}
      <div className="max-w-7xl mx-auto px-4 mt-32 sm:px-6 lg:px-8">
        <div className="bg-indigo-50 border border-indigo-100 rounded-[2.5rem] p-12 text-center relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 flex space-x-4 opacity-10">
              <Tag className="w-12 h-12 rotate-12" />
           </div>
           <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Don't Miss Out on Discounts!</h2>
           <p className="text-gray-600 mb-8 max-w-xl mx-auto">Subscribe to our newsletter to get early bird access to new courses and flash sales.</p>
           <form className="max-w-md mx-auto flex gap-2">
              <input 
                type="email" 
                placeholder="you@example.com" 
                className="flex-1 px-6 py-3 rounded-xl border border-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white"
              />
              <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all">Join</button>
           </form>
        </div>
      </div>
    </motion.div>
  );
}
