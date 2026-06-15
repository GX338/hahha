
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { authAPI, articleAPI } from '@/services/api';
import { User, Article } from '@/types';

const Admin = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    authAPI.getCurrentUser()
      .then(setUser)
      .catch(() => {
        localStorage.removeItem('token');
        router.push('/login');
      });

    articleAPI.getPublishedArticles(0, 10)
      .then((data) => setArticles(data.content))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [router]);

  const handleDelete = (id: number) => {
    if (confirm('确定要删除这篇文章吗？')) {
      articleAPI.deleteArticle(id)
        .then(() => {
          setArticles(articles.filter(article => article.id !== id));
          alert('删除成功');
        })
        .catch(() => {
          alert('删除失败');
        });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">欢迎回来</h3>
            <div className="space-y-2">
              <p className="text-gray-600">用户名: {user.username}</p>
              <p className="text-gray-600">邮箱: {user.email}</p>
              <p className="text-gray-600">角色: {user.role}</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">快速操作</h3>
            <div className="space-y-2">
              <button
                onClick={() => router.push('/admin/articles/create')}
                className="w-full py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors"
              >
                新建文章
              </button>
              <button
                onClick={() => router.push('/admin/categories')}
                className="w-full py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
              >
                管理分类
              </button>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">统计信息</h3>
            <div className="space-y-2">
              <p className="text-gray-600">文章总数: {articles.length}</p>
              <p className="text-gray-600">今日发布: 0</p>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">最近文章</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-4 text-gray-600">标题</th>
                  <th className="text-left py-2 px-4 text-gray-600">分类</th>
                  <th className="text-left py-2 px-4 text-gray-600">阅读量</th>
                  <th className="text-left py-2 px-4 text-gray-600">状态</th>
                  <th className="text-left py-2 px-4 text-gray-600">操作</th>
                </tr>
              </thead>
              <tbody>
                {articles.slice(0, 5).map((article) => (
                  <tr key={article.id} className="border-b hover:bg-gray-50">
                    <td className="py-2 px-4">
                      <a href={`/articles/${article.id}`} className="text-primary-600 hover:underline">
                        {article.title}
                      </a>
                    </td>
                    <td className="py-2 px-4">{article.category?.name || '未分类'}</td>
                    <td className="py-2 px-4">{article.views}</td>
                    <td className="py-2 px-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        article.published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {article.published ? '已发布' : '草稿'}
                      </span>
                    </td>
                    <td className="py-2 px-4">
                      <button
                        onClick={() => router.push(`/admin/articles/edit/${article.id}`)}
                        className="text-primary-600 hover:text-primary-700 mr-2"
                      >
                        编辑
                      </button>
                      <button
                        onClick={() => handleDelete(article.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Admin;
