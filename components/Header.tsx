
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-solid border-[#e4dcde] bg-[#fdfdfb]/95 backdrop-blur-sm px-4 md:px-10 lg:px-40 py-3">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between whitespace-nowrap">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="size-8 bg-primary rounded flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-xl">account_balance</span>
            </div>
            <h2 className="text-primary text-xl font-bold tracking-tight font-serif">Heritage Center</h2>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a className="text-sm font-semibold hover:text-primary transition-colors cursor-pointer" href="#">Home</a>
            <a className="text-sm font-semibold text-primary border-b-2 border-accent-gold cursor-pointer" href="#">Catalog</a>
            <a className="text-sm font-semibold hover:text-primary transition-colors cursor-pointer" href="#">Workshops</a>
            <a className="text-sm font-semibold hover:text-primary transition-colors cursor-pointer" href="#">Instructors</a>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:block relative min-w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-accent-gold text-lg">search</span>
            <input 
              className="w-full bg-[#f4f1f1] border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-accent-gold" 
              placeholder="Search courses..."
            />
          </div>
          <div className="flex items-center gap-3 border-l pl-6 border-[#e4dcde]">
            <span className="material-symbols-outlined text-primary cursor-pointer hover:scale-110 transition-transform">shopping_bag</span>
            <div className="h-8 w-8 rounded-full border-2 border-accent-gold overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
              <img 
                className="w-full h-full object-cover" 
                src="https://picsum.photos/id/64/100/100" 
                alt="User Profile" 
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
