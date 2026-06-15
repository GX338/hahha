import Link from 'next/link';
import { Article } from '@/types';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard = ({ article }: ArticleCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <article className="bg-white rounded-2xl shadow-soft hover:shadow-hover transition-all duration-500 transform hover:-translate-y-1 overflow-hidden group">
      {article.coverImage ? (
        <div className="relative h-48 overflow-hidden">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      ) : (
        <div className="relative h-40 bg-gradient-to-br from-primary-100 via-blue-50 to-accent-100 flex items-center justify-center">
          <span className="text-6xl opacity-50">📝</span>
        </div>
      )}
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {article.category && (
            <Link
              href={`/categories/${article.category.id}`}
              className="inline-flex items-center px-3 py-1 text-xs font-medium bg-gradient-to-r from-primary-500 to-blue-600 text-white rounded-full hover:shadow-md transition-all duration-300"
            >
              📁 {article.category.name}
            </Link>
          )}
          {article.published && (
            <span className="inline-flex items-center px-3 py-1 text-xs font-medium bg-green-100 text-green-600 rounded-full">
              ✅ 已发布
            </span>
          )}
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
          <Link href={`/articles/${article.id}`}>
            {article.title}
          </Link>
        </h2>
        <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
          {article.summary || article.content.substring(0, 120) + '...'}
        </p>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
              {article.author.username.charAt(0).toUpperCase()}
            </div>
            <span className="text-gray-600">{article.author.username}</span>
          </div>
          <div className="flex items-center space-x-4 text-gray-400">
            <span className="flex items-center">
              📅 {formatDate(article.createdAt)}
            </span>
            <span className="flex items-center">
              👁️ {article.views}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
