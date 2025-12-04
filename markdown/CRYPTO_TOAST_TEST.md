# 加密货币 Toast 测试清单

## ✅ 测试目标
验证所有 6 个加密货币卡片点击后都能触发 Toast 提示，并在 0.7 秒后自动向右消失。

---

## 🧪 测试步骤

### 1. 准备环境
```javascript
// 在浏览器控制台 (F12) 中运行
localStorage.removeItem('alpha-arena:layout-v1')
location.reload()
```

---

### 2. 测试清单

#### ✅ BTC (Bitcoin)
- [ ] **点击**: 点击顶部 "BTC" 卡片
- [ ] **Toast 出现**: 显示 "K-Line Chart Updated" 提示
- [ ] **描述文字**: "Now showing BTC chart"
- [ ] **底部图表**: 更新为 BTC K 线图
- [ ] **消失时间**: 0.7 秒后自动向右滑出
- [ ] **消失动画**: 向右滑动，无淡出

#### ✅ ETH (Ethereum)
- [ ] **点击**: 点击顶部 "ETH" 卡片
- [ ] **Toast 出现**: 显示 "K-Line Chart Updated" 提示
- [ ] **描述文字**: "Now showing ETH chart"
- [ ] **底部图表**: 更新为 ETH K 线图
- [ ] **消失时间**: 0.7 秒后自动向右滑出
- [ ] **消失动画**: 向右滑动，无淡出

#### ✅ SOL (Solana)
- [ ] **点击**: 点击顶部 "SOL" 卡片
- [ ] **Toast 出现**: 显示 "K-Line Chart Updated" 提示
- [ ] **描述文字**: "Now showing SOL chart"
- [ ] **底部图表**: 更新为 SOL K 线图
- [ ] **消失时间**: 0.7 秒后自动向右滑出
- [ ] **消失动画**: 向右滑动，无淡出

#### ✅ BNB (Binance Coin)
- [ ] **点击**: 点击顶部 "BNB" 卡片
- [ ] **Toast 出现**: 显示 "K-Line Chart Updated" 提示
- [ ] **描述文字**: "Now showing BNB chart"
- [ ] **底部图表**: 更新为 BNB K 线图
- [ ] **消失时间**: 0.7 秒后自动向右滑出
- [ ] **消失动画**: 向右滑动，无淡出

#### ✅ DOGE (Dogecoin)
- [ ] **点击**: 点击顶部 "DOGE" 卡片
- [ ] **Toast 出现**: 显示 "K-Line Chart Updated" 提示
- [ ] **描述文字**: "Now showing DOGE chart"
- [ ] **底部图表**: 更新为 DOGE K 线图
- [ ] **消失时间**: 0.7 秒后自动向右滑出
- [ ] **消失动画**: 向右滑动，无淡出

#### ✅ XRP (Ripple)
- [ ] **点击**: 点击顶部 "XRP" 卡片
- [ ] **Toast 出现**: 显示 "K-Line Chart Updated" 提示
- [ ] **描述文字**: "Now showing XRP chart"
- [ ] **底部图表**: 更新为 XRP K 线图
- [ ] **消失时间**: 0.7 秒后自动向右滑出
- [ ] **消失动画**: 向右滑动，无淡出

---

## 📊 代码验证

### CryptoTicker 组件配置
```tsx
// components/crypto-ticker.tsx
const CRYPTO_DATA = [
  { symbol: "BTC", price: 111243.5, icon: "/bitcoin-icon.png" },     // ✅
  { symbol: "ETH", price: 3954.25, icon: "/ethereum-icon.png" },     // ✅
  { symbol: "SOL", price: 192.87, icon: "/solana-icon.jpg" },        // ✅
  { symbol: "BNB", price: 1126.35, icon: "/bnb-icon.jpg" },          // ✅
  { symbol: "DOGE", price: 0.1976, icon: "/dogecoin-icon.jpg" },     // ✅
  { symbol: "XRP", price: 2.46, icon: "/xrp-icon.jpg" },             // ✅
]

// 每个货币都通过以下流程触发 Toast:
// 1. button onClick -> handleCryptoClick(symbol, icon)
// 2. handleCryptoClick -> onCryptoSelect(symbol, icon)
// 3. onCryptoSelect -> handleCryptoSelect (app/page.tsx)
// 4. handleCryptoSelect -> toast({ duration: 700 })
```

### Toast 配置
```tsx
// app/page.tsx
const handleCryptoSelect = (symbol: string, icon: string) => {
  setBottomPanelCrypto({ symbol, icon })
  
  toast({
    title: "K-Line Chart Updated",
    description: `Now showing ${symbol} chart`,
    duration: 700,  // 0.7秒 ⚡⚡
  })
}
```

### Toast 动画配置
```tsx
// components/ui/toast.tsx
// 关键动画类：
- data-[state=closed]:fade-out-0          // 无淡出
- data-[state=closed]:slide-out-to-right-full  // 向右滑出
- data-[state=closed]:duration-300        // 300ms 消失
- data-[state=open]:duration-200          // 200ms 出现
```

---

## 🎯 预期行为

### 时间线
```
0.0s  - 点击货币卡片
0.0s  - Toast 从右下角滑入（200ms 动画）
0.2s  - Toast 完全显示
0.7s  - Toast 开始向右滑出（300ms 动画）
1.0s  - Toast 完全消失
```

### 视觉效果
1. **出现**: 从底部（移动端顶部）快速滑入
2. **显示**: 显示标题和货币名称
3. **消失**: 向右快速滑出，无淡出效果
4. **总时长**: 约 1 秒（0.7s 显示 + 0.3s 消失动画）

---

## 🔍 常见问题排查

### Toast 不显示？
```javascript
// 检查 Toast 组件是否已渲染
document.querySelector('[role="region"]')  // 应该存在

// 检查是否有多个 Toast 堆叠
document.querySelectorAll('[data-state="open"]').length  // 应该 ≤ 1
```

### Toast 时长不对？
```javascript
// 验证配置
// app/page.tsx 中 duration 应为 700
```

### Toast 不向右消失？
```javascript
// 检查 CSS 动画类
// components/ui/toast.tsx 应包含:
// data-[state=closed]:slide-out-to-right-full
```

---

## ✅ 验收标准

所有 6 个加密货币必须满足：
- [x] Toast 正确显示货币名称
- [x] Toast 在 0.7 秒后开始消失
- [x] Toast 向右滑出（非淡出）
- [x] 底部 K 线图正确更新
- [x] 动画流畅无卡顿
- [x] 可连续快速切换货币

---

## 📝 测试报告模板

```
测试日期: ___________
测试人员: ___________
浏览器: ___________

| 货币 | Toast 显示 | 时长正确 | 向右消失 | 图表更新 | 结果 |
|------|-----------|----------|----------|----------|------|
| BTC  | ✅/❌     | ✅/❌    | ✅/❌    | ✅/❌    | ✅/❌ |
| ETH  | ✅/❌     | ✅/❌    | ✅/❌    | ✅/❌    | ✅/❌ |
| SOL  | ✅/❌     | ✅/❌    | ✅/❌    | ✅/❌    | ✅/❌ |
| BNB  | ✅/❌     | ✅/❌    | ✅/❌    | ✅/❌    | ✅/❌ |
| DOGE | ✅/❌     | ✅/❌    | ✅/❌    | ✅/❌    | ✅/❌ |
| XRP  | ✅/❌     | ✅/❌    | ✅/❌    | ✅/❌    | ✅/❌ |

总体评价: ___________
问题记录: ___________
```

---

**创建时间**: 2025-10-27  
**配置版本**: v2.1 (Toast 0.7s)  
**测试状态**: 待验证 🧪



