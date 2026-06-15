
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <article className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">关于我</h1>
          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">欢迎来到我的博客</h2>
              <p className="text-gray-600 leading-relaxed">
                这是一个记录技术学习和生活感悟的地方。在这里，我会分享关于编程、技术思考、以及日常的点滴。
              </p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">技术栈</h2>
              <ul className="text-gray-600 space-y-2">
                <li>前端：React, Next.js, TypeScript, Tailwind CSS</li>
                <li>后端：Java, Spring Boot, MySQL</li>
                <li>移动：原生微信小程序</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">联系方式</h2>
              <p className="text-gray-600">
                如果你有任何问题或建议，欢迎通过以下方式联系我：
              </p>
              <ul className="text-gray-600 space-y-2 mt-2">
                <li>Email: contact@myblog.com</li>
                <li>GitHub: @username</li>
              </ul>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default About;
