# 部署说明

## 关键配置

- 容器端口：80
- 数据目录：/app/data
- 镜像内置模板目录：/app/default-data

## 持久卷说明

可以挂载 /app/data。容器启动时会从 /app/default-data 复制缺失的默认文件到 /app/data，但不会覆盖已有文件。

如果需要覆盖同名默认文件，设置：

OVERWRITE_DEFAULT_DATA=1

## 验证地址

http://服务器IP:端口/data/app-data.json

应返回 JSON。

## Docker 命令

导入镜像：

docker load -i supply-chain-project-tracker-image.tar

运行：

docker run -d --name supply-chain-project-tracker -p 8080:80 -v ./data:/app/data supply-chain-project-tracker:data-dir
