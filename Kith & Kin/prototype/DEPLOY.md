# 云端部署说明

这个原型是静态网站，不需要后端服务器。要部署的目录是当前的 `prototype` 文件夹。

## 最快方式：Netlify Drop

适合马上拿到一个公网 URL 给手机或别人看。

1. 打开 https://app.netlify.com/drop
2. 登录或注册 Netlify。
3. 上传 `prototype-cloud-upload.zip`，或直接拖入整个 `prototype` 文件夹。
4. 等几秒后，Netlify 会给你一个 `https://...netlify.app` 网址。

如果之后改了页面，再重新上传新的压缩包即可。

## 更适合长期维护：Vercel

适合以后继续迭代，每次推代码自动更新。

1. 把项目上传到 GitHub。
2. 打开 https://vercel.com/new
3. Import 这个 GitHub 仓库。
4. Project 设置：
   - Framework Preset: `Other`
   - Root Directory: `prototype`
   - Build Command: 留空
   - Output Directory: `.`
5. Deploy 后会得到一个 `https://...vercel.app` 网址。

## GitHub Pages

适合只用 GitHub 托管静态页面。

因为本项目的入口在 `prototype/index.html`，GitHub Pages 需要额外配置 GitHub Actions，或者把 `prototype` 内容复制到仓库根目录/`docs` 目录。当前更推荐先用 Netlify 或 Vercel。

## Google 登录注意

现在页面里的 Google 登录按钮只是跳转到 Google 登录页。真正接入产品账号登录，需要后端或 Firebase/Auth0/Supabase Auth 等 OAuth 流程，并在 Google Cloud Console 配置授权回调地址。
