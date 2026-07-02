# 部署说明

## 关键配置

- 容器端口：80
- 主机端口：80 或 8080
- 持久化目录只挂载到：/app/runtime-data
- 不要挂载 /app/data

## 验证地址

部署后先访问：

http://服务器IP:端口/public-data/app-data.json

应返回 JSON。如果这里 200，页面数据包就能加载。

兼容旧路径：

http://服务器IP:端口/data/app-data.json

也应返回 JSON，即使平台把 /app/data 挂成其它目录。

## Docker 命令

构建：

docker build -t supply-chain-project-tracker:fixed .

运行：

docker run -d --name supply-chain-project-tracker -p 8080:80 -v ./runtime-data:/app/runtime-data supply-chain-project-tracker:fixed
