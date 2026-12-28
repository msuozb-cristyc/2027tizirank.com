@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==================================================
echo   2027梯子推荐榜 (2027 TiziRank) 自动化构建脚本
echo ==================================================

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] 未检测到 Node.js，请先安装 Node.js 20+。
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [INFO] 正在安装项目依赖...
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] 依赖安装失败！
    pause
    exit /b 1
  )
)

echo [1/4] 执行数据校验、SEO 与内链审计...
call npm.cmd run check
if errorlevel 1 (
  echo [ERROR] 质量审计未通过，已终止构建！
  pause
  exit /b 1
)

echo [2/4] 执行 VitePress 静态构建...
call npm.cmd run build
if errorlevel 1 (
  echo [ERROR] VitePress 构建失败！
  pause
  exit /b 1
)

echo [3/4] 生成 Pagefind 全文搜索索引...
call npm.cmd run search
if errorlevel 1 (
  echo [ERROR] Pagefind 索引生成失败！
  pause
  exit /b 1
)

echo [4/4] 检查构建产物...
if not exist "docs\.vitepress\dist\index.html" (
  echo [ERROR] 未找到 docs\.vitepress\dist\index.html，构建产物异常！
  pause
  exit /b 1
)

echo ==================================================
echo   构建成功！输出目录：docs\.vitepress\dist\
echo ==================================================
pause
