# lskczs

一个无需安装依赖的静态 Hello World 网页。

## 获取仓库

```bash
git clone https://github.com/caochangsheng1989-boop/lskczs.git
cd lskczs
git status
```

在已检出仓库的 Codex 云环境中，可直接进入 `/workspace/lskczs` 运行以下命令。

## 启动网页

在仓库根目录使用 Python 3 启动开发服务器。

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

在运行服务的机器上访问 http://127.0.0.1:8000/ 即可看到 Hello World!。按 Ctrl+C 停止服务。
