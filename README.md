# SPA 农业｜中国菌菇 · 山野之鲜

SPA 农业的中英双语品牌展示网站，介绍食用菌的种植、加工与供应。访客可以浏览香菇、平菇和羊肚菌，查看产品详情，并发起采购咨询。

## 页面截图

**首页 · 桌面端**

![SPA 农业桌面端首页](docs/screenshots/home-desktop.webp)

**产品中心 · 桌面端**

![产品中心的菌菇卡片列表](docs/screenshots/products-desktop.webp)

**首页 · 移动端**

<img src="docs/screenshots/home-mobile.webp" alt="SPA 农业移动端首页" width="390">

## 网站功能

- **首页 `/`**：菌菇主题轮播，支持手动切换和暂停。
- **关于我们 `/about`、新闻动态 `/news`**：介绍品牌与种植理念，展示新闻内容。
- **产品中心 `/products`**：点击产品卡片查看详情，可跳转到对应产品的采购咨询。
- **联系我们 `/contact`**：从产品页进入时会预填咨询内容；提交表单会打开设备的默认邮件应用，不会通过网站直接发送邮件。项目不包含后端。
- **中英切换**：在导航栏切换语言，偏好保存在当前浏览器。

## 本地运行

使用 Node.js 20.19+（20.x）或 22.12+，以及 npm。

```bash
npm ci
npm run dev
```

默认访问 <http://localhost:5173>，如端口被占用，以终端输出为准。

| 命令 | 用途 |
| --- | --- |
| `npm run lint` | 运行 ESLint |
| `npm run build` | 生成生产文件到 `dist/` |
| `npm run preview` | 在本地预览已构建的 `dist/` |

## 代码与部署

项目使用 React 19、React Router 7、Vite 8 和原生 CSS。页面位于 `src/pages/`，通用组件位于 `src/components/`，产品数据和全局样式分别位于 `src/products.js` 和 `src/index.css`。

部署时，将 `dist/` 发布到站点根路径，并把不对应静态文件的页面请求回退到 `index.html`。这样直接访问或刷新 `/products`、`/contact` 等路径时也能正常加载。

摄影素材的来源、署名和许可见 [`public/credits.txt`](public/credits.txt)。
