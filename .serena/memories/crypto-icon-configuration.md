# 加密货币图标和配置管理

## 中心化配置文件
**文件**: `lib/crypto-config.ts`

这个文件集中管理所有加密货币的配置信息，包括：
- 符号（symbol）
- 名称（name）
- 图标路径（icon）- 指向 public 目录中的实际文件
- 基准价格（basePrice）
- 小数位数（decimals）

## 导出的工具函数

```typescript
getCryptoIcon(symbol: string): string          // 获取图标路径
getCryptoInfo(symbol: string): CryptoInfo      // 获取完整信息
getAllCryptoSymbols(): string[]                 // 获取所有符号
getAllCryptoInfo(): CryptoInfo[]                // 获取所有信息
```

## 使用此配置的文件

1. `components/crypto-ticker.tsx` - 顶部加密货币行情
2. `app/models/[slug]/page.tsx` - 模型详情页
3. `components/model-detail-view.tsx` - 模型详情视图
4. `lib/crypto-data.ts` - 数据生成函数

## 图标文件位置

所有图标文件都在 `public` 目录：
- `/bitcoin-icon.png`
- `/ethereum-icon.png`
- `/solana-icon.jpg`
- `/bnb-icon.jpg`
- `/dogecoin-icon.jpg`
- `/xrp-icon.jpg`

## 常见错误修复

### 问题：404 图标错误
如果看到 `GET /icons/btc.svg 404` 错误，说明引用了不存在的图标路径。

### 解决方案：
始终使用 `getCryptoIcon(symbol)` 函数或直接使用 `CRYPTO_CONFIG` 对象，不要硬编码图标路径。

## 添加新加密货币

只需在 `lib/crypto-config.ts` 的 `CRYPTO_CONFIG` 对象中添加新条目：

```typescript
NEW: {
  symbol: 'NEW',
  name: 'New Coin',
  icon: '/new-coin-icon.png',  // 确保文件存在于 public 目录
  basePrice: 100.0,
  decimals: 2,
}
```
