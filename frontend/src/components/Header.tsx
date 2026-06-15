import Link from 'next/link';
import { useState, useEffect } from 'react';
import { authAPI } from '@/services/api';
import { User } from '@/types';

const Header = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authAPI.getCurrentUser()
        .then((data) => setUser(data))
        .catch(() => {
          localStorage.removeItem('token');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  if (loading) {
    return (
      <header className="bg-gradient-to-r from-primary-500 via-primary-600 to-blue-700 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-white drop-shadow-lg">
              ✨ My Blog
            </Link>
            <div className="flex items-center space-x-4">
              <span className="text-white/70 text-sm">Loading...</span>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-gradient-to-r from-primary-500 via-primary-600 to-purple-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link 
            href="/" 
            className="text-2xl font-bold text-white drop-shadow-lg hover:text-white/90 transition-all duration-300 transform hover:scale-105"
          >
            ✨ My Blog
          </Link>
          <nav className="flex items-center space-x-6">
            <Link 
              href="/" 
              className="text-white/90 hover:text-white transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-white/10"
            >
              🏠 首页
            </Link>
            <Link 
              href="/categories" 
              className="text-white/90 hover:text-white transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-white/10"
            >
              📁 分类
            </Link>
            <Link 
              href="/about" 
              className="text-white/90 hover:text-white transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-white/10"
            >
              👤 关于
            </Link>
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                  <span className="text-white font-medium">👤 {user.username}</span>
                </div>
                <Link 
                  href="/admin" 
                  className="px-4 py-2 bg-white text-primary-600 rounded-full font-medium hover:bg-white/90 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  🎛️ 管理后台
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500/20 text-white rounded-full hover:bg-red-500/30 transition-all duration-300"
                >
                  🚪 退出
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link 
                  href="/register" 
                  className="px-4 py-2 text-white/90 hover:text-white transition-colors duration-300"
                >
                  注册
                </Link>
                <Link 
                  href="/login" 
                  className="px-4 py-2 bg-white text-primary-600 rounded-full font-medium hover:bg-white/90 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  🔐 登录
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
