---
title: GitHub 双账号 SSH 自动认证验收报告
description: 2027tizirank.com（msuozb-cristyc）与 airportrank.blog（Cristyc-JJ）双 GitHub 账号独立 Ed25519 SSH Key 自动认证配置与实测验收报告。
updatedAt: 2026-12-29
---

# GitHub 双账号 SSH 自动认证验收报告（GITHUB-DUAL-ACCOUNT-AUTH）

- **配置与验收时间**：`2026-12-29 16:06 (+08:00)`
- **操作系统与工具**：Windows 11 (`10.0.26100.0`)｜`OpenSSH_for_Windows_9.5p1`｜`Git 2.54.0.windows.1`
- **SSH 配置文件**：`C:\Users\Administrator\.ssh\config`（已启用独立 `IdentityFile` + `IdentitiesOnly yes`，原有 `id_ed25519` 完整保留未覆盖）
- **安全说明**：两把私钥仅保存在本机 `C:\Users\Administrator\.ssh\`，未写入仓库、未输出到日志或聊天记录。

---

## 一、项目 A：`2027tizirank.com`

| 验收项 | 实测结果 |
|---|---|
| **本地目录** | `C:\Users\Administrator\Desktop\2027tizirank.com` |
| **GitHub 账号** | `msuozb-cristyc` |
| **仓库地址 (origin)** | `git@github-2027tizirank:msuozb-cristyc/2027tizirank.com.git` |
| **SSH Host 别名** | `github-2027tizirank` |
| **SSH Key 文件名** | `~/.ssh/id_ed25519_2027tizirank`（Ed25519） |
| **当前分支** | `main` |
| **SSH 身份认证测试** | **PASS**（`Hi msuozb-cristyc! You've successfully authenticated, but GitHub does not provide shell access.`） |
| **仓库读取测试 (`git ls-remote`)** | **PASS**（`f1e3607e8ae7364f9d94614b670a3aa4e75e7bb0 HEAD`） |
| **Push 写入权限测试 (`git push --dry-run`)** | **PASS**（`Everything up-to-date`，无认证弹窗、无权限报错） |

---

## 二、项目 B：`airportrank.blog`

| 验收项 | 实测结果 |
|---|---|
| **本地目录** | `C:\Users\Administrator\Desktop\总博客\airportrank.blog` |
| **GitHub 账号** | `Cristyc-JJ` |
| **仓库地址 (origin)** | `git@github-airportrank:Cristyc-JJ/airportrank.blog.git` |
| **SSH Host 别名** | `github-airportrank` |
| **SSH Key 文件名** | `~/.ssh/id_ed25519_airportrank`（Ed25519） |
| **当前分支** | `main` |
| **SSH 身份认证测试** | **PASS**（`Hi Cristyc-JJ! You've successfully authenticated, but GitHub does not provide shell access.`） |
| **仓库读取测试 (`git ls-remote`)** | **PASS**（`f69c5d1709cba8853e50ae01d6b898026f586b95 HEAD`） |
| **Push 写入权限测试 (`git push --dry-run`)** | **PASS**（`Everything up-to-date`，无认证弹窗、无权限报错） |

---

## 三、SSH 配置摘要与日常自动推送说明

```sshconfig
Host github-2027tizirank
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_2027tizirank
    IdentitiesOnly yes

Host github-airportrank
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_airportrank
    IdentitiesOnly yes
```

- 打开 `2027tizirank.com` 执行 `git push` 时，自动通过 `github-2027tizirank` 使用 `msuozb-cristyc` 身份推送。
- 打开 `airportrank.blog` 执行 `git push` 时，自动通过 `github-airportrank` 使用 `Cristyc-JJ` 身份推送。
- 无需再切换 PAT、无需再更换 SSH Key、无需修改 GitHub 登录态或 Remote。
- 本文件已通过 `docs/.vitepress/config.ts` 的 `srcExclude` 排除出生产网站构建与 Sitemap，不会对外公开展示。
