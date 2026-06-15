# 部署指南

## 部署架构

```
┌─────────────────┐     API 请求      ┌─────────────────┐
│   Vercel 前端    │ ───────────────▶ │  Render 后端     │
│ (your-app.vercel.app) │              │ (your-api.onrender.com) │
└─────────────────┘                   └─────────────────┘
                                          │
                                          ▼
                                   ┌─────────────────┐
                                   │  MySQL 数据库   │
                                   └─────────────────┘
```

## 1. 后端部署到 Render

### 方式一：使用 Render 免费服务（推荐）

1. 注册/登录 [Render](https://render.com)
2. 点击 **New +** → **Web Service**
3. 连接你的 GitHub 仓库
4. 配置：
   - **Name**: blog-backend
   - **Runtime**: Docker
   - **Build Command**: `docker build -t blog-backend .`
   - **Start Command**: `docker run -p 8080:8080 blog-backend`
   - **Plan**: Free

5. 设置环境变量：
   ```
   SPRING_DATASOURCE_URL=jdbc:mysql://your-mysql-host:3306/blog_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
   SPRING_DATASOURCE_USERNAME=root
   SPRING_DATASOURCE_PASSWORD=your_password
   JWT_SECRET=your_random_jwt_secret_at_least_32_chars
   ```

6. 点击 **Deploy**

### 方式二：使用云服务器（阿里云/腾讯云）

1. 购买云服务器（推荐 Ubuntu）
2. 安装 Docker：
   ```bash
   sudo apt update
   sudo apt install docker.io -y
   sudo systemctl start docker
   sudo systemctl enable docker
   ```
3. 上传项目到服务器：
   ```bash
   git clone <your-repo>
   cd backend
   ```
4. 构建并运行：
   ```bash
   sudo docker build -t blog-backend .
   sudo docker run -d -p 8080:8080 \
     -e SPRING_DATASOURCE_URL=jdbc:mysql://your-mysql-host:3306/blog_db \
     -e SPRING_DATASOURCE_USERNAME=root \
     -e SPRING_DATASOURCE_PASSWORD=your_password \
     -e JWT_SECRET=your_random_secret \
     blog-backend
   ```

## 2. 数据库部署

### 方式一：使用云数据库（推荐）
- 阿里云 RDS MySQL
- 腾讯云云数据库 MySQL
- AWS RDS

### 方式二：使用免费数据库
- [PlanetScale](https://planetscale.com) - 免费的 MySQL 兼容数据库
- [Aiven](https://aiven.io) - 免费 MySQL 服务

### 方式三：服务器自建
```bash
sudo apt install mysql-server -y
sudo mysql -e "CREATE DATABASE blog_db;"
sudo mysql -e "CREATE USER 'root'@'%' IDENTIFIED BY 'your_password';"
sudo mysql -e "GRANT ALL PRIVILEGES ON blog_db.* TO 'root'@'%';"
sudo mysql -e "FLUSH PRIVILEGES;"
```

## 3. 前端部署到 Vercel

### 步骤一：准备工作

1. 修改后端地址：
   - 打开 `frontend/.env.production`
   - 将 `https://your-backend-url.onrender.com` 替换为你的实际后端地址

2. 修改 Vercel 配置：
   - 打开 `frontend/vercel.json`
   - 将 `https://blog-backend.onrender.com` 替换为你的实际后端地址

### 步骤二：部署到 Vercel

1. 注册/登录 [Vercel](https://vercel.com)
2. 点击 **Add New Project**
3. 导入你的 GitHub 仓库
4. 配置项目：
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
5. 添加环境变量：
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com/api
   API_URL=https://your-backend-url.onrender.com
   ```
6. 点击 **Deploy**

### 步骤三：使用 Vercel CLI（可选）

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
cd frontend
vercel --prod
```

## 4. 配置说明

### 前端配置
- `frontend/.env.local` - 开发环境配置（已配置）
- `frontend/.env.production` - 生产环境配置（需要修改为你的后端地址）
- `frontend/vercel.json` - Vercel 部署配置（需要修改为你的后端地址）
- `frontend/next.config.js` - Next.js 配置（已配置支持环境变量）

### 后端配置
- `backend/Dockerfile` - Docker 构建配置（已创建）
- `backend/render.yaml` - Render 部署配置（已创建）
- `backend/src/main/resources/application.yml` - Spring Boot 配置

### 跨域配置
后端已配置 CORS，允许所有来源访问，无需额外配置。

## 5. 验证部署

部署完成后：
1. 访问前端地址：`https://your-app.vercel.app`
2. 测试登录功能
3. 测试文章列表加载
4. 测试文章详情查看

## 6. 常见问题

### Q: 前端无法连接后端？
A: 检查：
1. 后端服务是否正常运行
2. 环境变量 `NEXT_PUBLIC_API_URL` 是否正确配置
3. 后端是否允许跨域（已配置）

### Q: 数据库连接失败？
A: 检查：
1. 数据库地址、端口、用户名、密码是否正确
2. 数据库是否允许远程连接
3. 防火墙是否开放 3306 端口

### Q: 图片无法加载？
A: 当前项目未使用图片，所有内容使用文本和图标，无需图片资源。

## 7. 部署完成后

部署完成后，你可以将以下地址分享给其他人：
- **前端地址**: `https://your-app.vercel.app`
- **后端地址**: `https://your-api.onrender.com`

测试账号：
- 用户名：demo
- 密码：123456
