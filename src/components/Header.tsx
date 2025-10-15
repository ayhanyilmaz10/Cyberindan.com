import React from 'react';
import { Link } from 'react-router'; 
import { Plus, Search } from 'lucide-react';

const Header = () => {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between shadow px-5 bg-gradient-to-r from-purple-500 to-purple-300 w-full rounded py-2">
      
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3 h-5 w-5 text-purple-200" />
        <input
          type="text"
          placeholder="Bir ev ara..."
          className="w-64 rounded-full bg-purple-900/50 py-2 pl-10 pr-4 text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      <div className='flex items-center space-x-2'>
        <Link to={"/"} className="hover:bg-purple-400/50 transition-all duration-300 rounded p-3">Anasayfa</Link>
        <Link to={"/houses"} className="hover:bg-purple-400/50 transition-all duration-300 rounded p-3">Evler</Link>
        <Link to={"/houses/add"} className="flex items-center gap-1 hover:bg-purple-400/50 transition-all duration-300 rounded p-3">
          Ev Ekle
          <Plus className='w-4 h-4 mt-1'/>
        </Link>
      </div>

    </nav>
  );
};

export default Header;