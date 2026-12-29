# 2027梯子推荐榜｜DAY 02 域名重定向复核报告（day02-domain-redirect）

- **复核日期**：2026-12-29（UTC+8）
- **核查结论**：**已证实昨日新增的 `docs/public/_redirects` 无法实现域名级（`www` → 非 `www`）跳转**（依据 Cloudflare Pages 官方文档：`_redirects` 仅支持同域路径级重定向，不支持跨 Host 域名级重定向）。今日已删除无效的 `docs/public/_redirects` 避免误导，并实测记录 4 种访问方式的真实 HTTP 状态。

## 一、四种域名访问方式实测结果（带 `?test=1` 检验查询参数保留）

| 测试地址 | 实测 HTTP 状态码 | 响应 `Location` 头 | 最终落点 | 结论 |
|---|---|---|---|---|
| `http://2027tizirank.com/?test=1` | **`301 MovedPermanently`** | `https://2027tizirank.com/?test=1` | `https://2027tizirank.com/?test=1` | ✅ 正常单跳 HTTPS，完整保留查询参数 |
| `http://www.2027tizirank.com/?test=1` | **`301 MovedPermanently`** | `https://www.2027tizirank.com/?test=1` | `https://www.2027tizirank.com/?test=1` | ⚠️ 仅跳了 HTTPS，未规范到非 `www` |
| `https://www.2027tizirank.com/?test=1` | **`200 OK`** | `(none)` | `https://www.2027tizirank.com/?test=1` | ❌ **存在风险**：返回 200 未做 301 跳转 |
| `https://2027tizirank.com/?test=1` | **`200 OK`** | `(none)` | `https://2027tizirank.com/?test=1` | ✅ 规范主域正常返回 200 |

## 二、需用户在 Cloudflare Dashboard 手动配置的 Redirect Rule（本地无 CF 账号权限）

请登录 Cloudflare Dashboard → 进入域名 **`2027tizirank.com`** → 左侧 **`Rules`** → **`Overview`**（或 **`Redirect Rules`**）→ 点击 **`Create rule`** → 选择 **`Redirect Rule`**：

1. **Rule name**：`Canonical non-www 301`
2. **When incoming requests match**：选择 **`Custom filter expression`**，点 **`Edit expression`**，填入：
   ```text
   (http.host eq "www.2027tizirank.com")
   ```
3. **Then → URL redirect**：
   - **Type**：选择 **`Dynamic`**
   - **Expression**：填入：
     ```text
     concat("https://2027tizirank.com", http.request.uri.path)
     ```
   - **Status code**：选择 **`301`**
   - **Preserve query string**：**务必勾选 ✓**（保留 `?` 后查询参数）
4. 点击 **`Deploy`** 立即生效。

### 避免双重跳转与重定向循环检查
- **HTTPS 跳转**：在 `SSL/TLS` → `Edge Certificates` 确认 **`Always Use HTTPS`** 为开启状态。
- **单跳效果**：因为 Cloudflare Redirect Rules 优先于或合并处理 `www` 主机匹配，`http://www.2027tizirank.com/foo?a=1` 与 `https://www.2027tizirank.com/foo?a=1` 均会直接单跳 `301` 至 `https://2027tizirank.com/foo?a=1`；且表达式仅匹配 `http.host eq "www.2027tizirank.com"`，不会匹配 `2027tizirank.com`，**零重定向循环风险**。

### 配置后复测命令（在 PowerShell 一键验收）
```powershell
foreach ($u in @('http://2027tizirank.com/?test=1','http://www.2027tizirank.com/?test=1','https://www.2027tizirank.com/?test=1','https://2027tizirank.com/?test=1')) {
  $h = New-Object System.Net.Http.HttpClientHandler; $h.AllowAutoRedirect = $false
  $c = New-Object System.Net.Http.HttpClient($h)
  $r = $c.GetAsync($u).GetAwaiter().GetResult()
  Write-Output "$u => $([int]$r.StatusCode) | Location=$($r.Headers.Location)"
}
```
预期结果：前 3 个地址全部返回 `301` 且 `Location=https://2027tizirank.com/?test=1`，第 4 个返回 `200`。
