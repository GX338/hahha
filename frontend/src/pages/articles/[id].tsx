
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { articleAPI } from '@/services/api';
import { Article } from '@/types';

const ArticleDetail = () => {
  const router = useRouter();
  const { id } = router.query;
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      articleAPI.getArticleById(Number(id))
        .then(setArticle)
        .catch((error) => {
          console.error(error);
          router.push('/');
        })
        .finally(() => setLoading(false));
    }
  }, [id, router]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-500">文章不存在</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <article className="bg-white rounded-lg shadow-md p-8">
          {article.coverImage && (
            <div className="mb-6">
              <img
                src={article.coverImage}
                alt={article.title}
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          )}
          <header className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{article.title}</h1>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center space-x-4">
                <span>作者: {article.author.username}</span>
                <span>{formatDate(article.createdAt)}</span>
              </div>
              {article.category && (
                <span className="px-2 py-1 text-xs bg-primary-100 text-primary-600 rounded-full">
                  {article.category.name}
                </span>
              )}
            </div>
          </header>
          <div className="flex items-center space-x-6 mb-6 text-sm text-gray-500">
            <span>阅读 {article.views}</span>
            <span>点赞 {article.likes}</span>
          </div>
          <div className="blog-content">
            <p dangerouslySetInnerHTML={{ __html: article.content }} />
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default ArticleDetail;
