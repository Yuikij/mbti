# MBTI 人格测试网站

一个专业的 MBTI 人格测试网站，提供三种测试模式，帮助用户深入了解自己的性格类型。

## 功能特点

### 三种测试模式

1. **Step I 标准版**（93题）
   - 经典的MBTI测试
   - 测试4个主维度（E/I, S/N, T/F, J/P）
   - 约15分钟完成

2. **Step II 进阶版**（144题）
   - 深度分析版本
   - 测试20个子维度
   - 提供详细的雷达图分析
   - 约25分钟完成

3. **娱乐版**（50题）
   - 快速测试版本
   - 精选题目
   - 约8分钟完成

### 核心功能

- ✅ 完整的测试流程（题目展示、进度保存、自动计算）
- ✅ 详细的结果展示（条形图、雷达图、人格描述）
- ✅ 历史记录管理（查看、删除、统计）
- ✅ 进度自动保存（可中途退出并恢复）
- ✅ 结果分享和下载
- ✅ 响应式设计（支持手机、平板、电脑）
- ✅ 现代化 UI（渐变色、圆角、阴影效果）

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **路由**: React Router v6
- **样式**: Tailwind CSS
- **图表**: Recharts
- **数据存储**: LocalStorage

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看网站

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
mbti/
├── src/
│   ├── components/          # React 组件
│   │   ├── HomePage.jsx     # 首页
│   │   ├── TestPage.jsx     # 测试页面
│   │   ├── ResultPage.jsx   # 结果页面
│   │   └── HistoryPage.jsx  # 历史记录页面
│   ├── data/                # 数据文件
│   │   ├── questions.js     # 题库（三个版本）
│   │   └── personalities.js # 16种人格描述
│   ├── utils/               # 工具函数
│   │   ├── calculateResult.js  # 结果计算逻辑
│   │   └── storage.js          # LocalStorage 操作
│   ├── App.jsx              # 主应用组件
│   ├── main.jsx             # 入口文件
│   └── index.css            # 全局样式
├── index.html               # HTML 模板
├── tailwind.config.js       # Tailwind 配置
├── postcss.config.js        # PostCSS 配置
└── package.json             # 项目依赖
```

## MBTI 16种人格类型

### 分析师（NT）
- **INTJ** - 建筑师
- **INTP** - 逻辑学家
- **ENTJ** - 指挥官
- **ENTP** - 辩论家

### 外交官（NF）
- **INFJ** - 提倡者
- **INFP** - 调停者
- **ENFJ** - 主人公
- **ENFP** - 竞选者

### 守护者（SJ）
- **ISTJ** - 物流师
- **ISFJ** - 守卫者
- **ESTJ** - 总经理
- **ESFJ** - 执政官

### 探险家（SP）
- **ISTP** - 鉴赏家
- **ISFP** - 探险家
- **ESTP** - 企业家
- **ESFP** - 表演者

## 测试说明

### Step I 测试
- 测试四个维度：
  - **E/I**：外向 vs 内向（能量来源）
  - **S/N**：实感 vs 直觉（信息接收）
  - **T/F**：思考 vs 情感（决策方式）
  - **J/P**：判断 vs 知觉（生活方式）

### Step II 测试
- 在 Step I 基础上，增加20个子维度的详细分析
- 每个主维度包含5个子维度
- 提供更精准的性格画像

## 数据存储

所有数据存储在浏览器的 LocalStorage 中，包括：
- 测试进度（可恢复未完成的测试）
- 测试历史记录（查看所有测试结果）

**注意**：清除浏览器数据会导致所有记录丢失。

## 浏览器兼容性

- Chrome/Edge (推荐)
- Firefox
- Safari
- 其他现代浏览器

## 许可证

本项目仅供学习和参考使用。

## 致谢

- MBTI® 是 Myers-Briggs Type Indicator 的注册商标
- 题库参考了标准 MBTI 测试的理论框架
- UI 设计参考了 16personalities.com 等成熟网站

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系方式

如有问题或建议，请通过 GitHub Issues 联系。
