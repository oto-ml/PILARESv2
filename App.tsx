
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CourseCard from './components/CourseCard';
import { COURSES, CATEGORIES } from './constants';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>('Art & Design');
  const [selectedLevels, setSelectedLevels] = useState<string[]>(['Beginner']);
  const [sortBy, setSortBy] = useState('Most Popular');

  const filteredCourses = useMemo(() => {
    return COURSES.filter(course => {
      const categoryMatch = !selectedCategory || course.category === selectedCategory;
      const levelMatch = selectedLevels.length === 0 || selectedLevels.includes(course.level);
      return categoryMatch && levelMatch;
    });
  }, [selectedCategory, selectedLevels]);

  const toggleLevel = (level: string) => {
    setSelectedLevels(prev => 
      prev.includes(level) ? prev.filter(l => l !== level) : [...prev, level]
    );
  };

  return (
    <div className="min-h-screen flex flex-col text-[#171213]">
      <Header />
      
      <main className="flex-1 max-w-[1440px] mx-auto w-full px-4 md:px-10 lg:px-40 py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 mb-6 text-sm">
          <a className="text-[#85666e] hover:text-primary cursor-pointer">Home</a>
          <span className="material-symbols-outlined text-xs text-[#85666e]">chevron_right</span>
          <span className="text-primary font-bold">Course Catalog</span>
        </nav>

        {/* Page Heading */}
        <div className="mb-10 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-2xl">
            <h1 className="text-[#171213] text-4xl md:text-5xl font-black font-serif leading-tight mb-4">Educational Programs</h1>
            <p className="text-[#85666e] text-lg font-normal leading-relaxed">
              Refine your craft and expand your horizons through our professionally curated series. Taught by industry masters and local artisans.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-card-cream p-2 rounded-lg border border-accent-gold/20">
            <p className="text-sm font-medium px-2">Sort by:</p>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none text-sm font-bold text-primary focus:ring-0 cursor-pointer"
            >
              <option>Most Popular</option>
              <option>Newest Arrivals</option>
              <option>Price: Low to High</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full lg:w-72 flex-shrink-0 space-y-8">
            {/* Categories */}
            <div>
              <h3 className="font-serif text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-accent-gold">category</span>
                Categories
              </h3>
              <div className="space-y-1">
                {CATEGORIES.map(cat => {
                  const isActive = selectedCategory === cat.name;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all group ${
                        isActive 
                        ? 'bg-primary text-white shadow-md' 
                        : 'hover:bg-card-cream text-[#171213]'
                      }`}
                    >
                      <span className="flex items-center gap-3 font-medium">
                        <span className={`material-symbols-outlined text-lg ${isActive ? 'text-white' : 'text-accent-gold group-hover:text-primary'}`}>
                          {cat.icon}
                        </span> 
                        {cat.name}
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20' : 'text-[#85666e]'}`}>
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Skill Level */}
            <div className="pt-6 border-t border-[#e4dcde]">
              <h3 className="font-serif text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-accent-gold">stairs</span>
                Experience Level
              </h3>
              <div className="px-2 space-y-2">
                {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                  <label key={level} className="flex items-center gap-3 py-1 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={selectedLevels.includes(level)}
                      onChange={() => toggleLevel(level)}
                      className="w-5 h-5 rounded border-accent-gold text-primary focus:ring-primary focus:ring-offset-0"
                    />
                    <span className={`text-base transition-colors ${selectedLevels.includes(level) ? 'text-primary font-semibold' : 'group-hover:text-primary'}`}>
                      {level}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Schedule */}
            <div className="pt-6 border-t border-[#e4dcde]">
              <h3 className="font-serif text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-accent-gold">calendar_month</span>
                Schedule
              </h3>
              <div className="px-2 space-y-2">
                {['Weekday Evenings', 'Weekend Mornings', 'Intensive Workshops'].map(time => (
                  <label key={time} className="flex items-center gap-3 py-1 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 rounded border-accent-gold text-primary focus:ring-primary focus:ring-offset-0"
                    />
                    <span className="text-base group-hover:text-primary transition-colors">{time}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Grid Content */}
          <div className="flex-1">
            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredCourses.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <span className="material-symbols-outlined text-6xl text-accent-gold mb-4">search_off</span>
                <p className="text-lg text-[#85666e]">No courses found matching your criteria.</p>
                <button 
                  onClick={() => {setSelectedCategory(null); setSelectedLevels([]);}}
                  className="mt-4 text-primary font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-16 flex justify-center items-center gap-4">
              <button className="flex items-center justify-center size-10 rounded-lg border border-[#e4dcde] hover:border-primary hover:text-primary transition-all">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <div className="flex items-center gap-2">
                <button className="size-10 rounded-lg bg-primary text-white font-bold">1</button>
                <button className="size-10 rounded-lg border border-[#e4dcde] hover:border-accent-gold font-bold">2</button>
                <button className="size-10 rounded-lg border border-[#e4dcde] hover:border-accent-gold font-bold">3</button>
                <span className="px-2">...</span>
                <button className="size-10 rounded-lg border border-[#e4dcde] hover:border-accent-gold font-bold">12</button>
              </div>
              <button className="flex items-center justify-center size-10 rounded-lg border border-[#e4dcde] hover:border-primary hover:text-primary transition-all">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
