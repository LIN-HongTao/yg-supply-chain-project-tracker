# 部署说明

## 关键配置

- 容器端口：80
- 主机端口：80 或 8080
- 默认数据目录：/app/data
- 镜像内置模板目录：/app/default-data
- 运行数据目录：/app/runtime-data

## 持久卷说明

可以挂载 /app/data。容器启动时会从 /app/default-data 复制缺失的默认文件到 /app/data，但不会覆盖 /app/data 中已有文件。

如果 /app/data 里已有 dashboard-state.json、projects.json、settings.json，且缺少 app-data.json，启动时会自动补齐 app-data.json、project-tracker-data.json、honor-room-data.json 及对应 JS 兜底文件。

如需强制用镜像内置默认数据覆盖 /app/data 里的同名文件，设置环境变量：

OVERWRITE_DEFAULT_DATA=1

## 验证地址

部署后访问：

http://服务器IP:端口/data/app-data.json

应返回 JSON。

## Docker 命令

构建：

docker build -t supply-chain-project-tracker:data-dir .

运行：

docker run -d --name supply-chain-project-tracker -p 8080:80 -v ./data:/app/data -v ./runtime-data:/app/runtime-data supply-chain-project-tracker:data-dir
