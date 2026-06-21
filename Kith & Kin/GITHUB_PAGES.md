# GitHub Pages 部署步骤

当前项目已经准备好一个可上传目录：

`github-pages-site`

也准备了压缩包：

`github-pages-site.zip`

## 最简单做法

1. 打开 https://github.com/new
2. 创建一个新仓库，例如 `kith-kin-prototype`
3. 进入新仓库，点击 `Add file` -> `Upload files`
4. 把 `github-pages-site` 文件夹里的所有文件拖进去，不要只上传 zip
5. 点击 `Commit changes`
6. 进入仓库 `Settings` -> `Pages`
7. Source 选择 `Deploy from a branch`
8. Branch 选择 `main`，Folder 选择 `/root`
9. 保存后等待 1-3 分钟

公开网址会像这样：

`https://你的GitHub用户名.github.io/kith-kin-prototype/`

## 注意

GitHub Pages 是公网网址。不要把真实隐私资料、API key、账号 token 放进去。
