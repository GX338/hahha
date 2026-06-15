
# 博客系统

一个完整的博客网站及小程序系统，包含后端服务、前端网站、后台管理和微信小程序。

## 技术栈

### 后端
- Java 21
- Spring Boot 3.2.0
- MySQL 8.0+
- Spring Security + JWT

### 前端网站
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS 3

### 微信小程序
- 原生微信小程序开发

## 项目结构

```
aigc/
├── backend/                 # 后端服务
│   ├── src/main/java/com/blog/
│   │   ├── controller/      # REST API 控制器
│   │   ├── service/         # 业务逻辑层
│   │   ├── repository/      # 数据访问层
│   │   ├── entity/          # JPA 实体类
│   │   ├── dto/             # 数据传输对象
│   │   ├── config/          # 配置类
│   │   ├── exception/       # 异常处理
│   │   └── BlogApplication.java
│   ├── src/main/resources/
│   │   └── application.yml  # 应用配置
│   └── pom.xml
├── frontend/                # 前端网站
│   ├── src/
│   │   ├── components/      # 公共组件
│   │   ├── pages/           # 页面组件
│   │   │   ├── admin/       # 后台管理页面
│   │   │   └── articles/    # 文章相关页面
│   │   ├── services/        # API 服务
│   │   └── types/           # TypeScript 类型定义
│   └── package.json
├── miniprogram/             # 微信小程序
│   ├── pages/               # 小程序页面
│   │   ├── admin/           # 小程序后台管理
│   │   ├── article/         # 文章详情
│   │   ├── category/        # 分类页面
│   │   └── about/           # 关于页面
│   └── utils/api.js         # API 工具函数
└── README.md
```

## 快速开始

### 1. 配置数据库

创建 MySQL 数据库：

```sql
CREATE DATABASE blog_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'admin'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON blog_db.* TO 'admin'@'localhost';
FLUSH PRIVILEGES;
```

### 2. 启动后端服务

```bash
cd backend
mvn spring-boot:run
```

后端服务将在 `http://localhost:8080` 启动。

### 3. 启动前端网站

```bash
cd frontend
npm install
npm run dev
```

前端网站将在 `http://localhost:3000` 启动。

### 4. 运行微信小程序

使用微信开发者工具打开 `miniprogram` 目录即可运行。

## API 接口

### 认证接口
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户

### 文章接口
- `GET /api/articles/public` - 获取公开文章列表
- `GET /api/articles/public/{id}` - 获取文章详情
- `POST /api/articles` - 创建文章（需要登录）
- `PUT /api/articles/{id}` - 更新文章（需要登录）
- `DELETE /api/articles/{id}` - 删除文章（需要登录）

### 分类接口
- `GET /api/categories/public` - 获取所有分类
- `GET /api/categories/public/{id}` - 获取分类详情
- `POST /api/categories` - 创建分类（需要登录）
- `PUT /api/categories/{id}` - 更新分类（需要登录）
- `DELETE /api/categories/{id}` - 删除分类（需要登录）

## 功能特性

### 前端网站
- 文章列表展示
- 文章详情阅读
- 分类浏览
- 用户注册/登录
- 后台管理（文章管理、分类管理）

### 微信小程序
- 文章列表展示
- 文章详情阅读
- 分类浏览
- 后台管理（文章管理、分类管理）

## 许可证

MIT License
