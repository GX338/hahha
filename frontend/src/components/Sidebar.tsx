
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Category, Article } from '@/types';
import { categoryAPI, articleAPI } from '@/services/api';

const Sidebar = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [latestArticles, setLatestArticles] = useState<Article[]>([]);

  useEffect(() => {
    categoryAPI.getAllCategories().then(setCategories).catch(console.error);
    articleAPI.getLatestArticles().then(setLatestArticles).catch(console.error);
  }, []);

  return (
    <aside className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">分类</h3>
        <ul className="space-y-2">
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/categories/${category.id}`}
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">最新文章</h3>
        <ul className="space-y-2">
          {latestArticles.map((article) => (
            <li key={article.id}>
              <Link
                href={`/articles/${article.id}`}
                className="text-gray-600 hover:text-primary-600 transition-colors text-sm line-clamp-1"
              >
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
