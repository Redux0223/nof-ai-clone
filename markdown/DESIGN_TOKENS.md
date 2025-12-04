# Alpha Arena 设计令牌（Design Tokens）

> 基于 Cursor.com 设计分析的完整设计系统
> 更新日期：2025年10月27日

---

## 🎨 色彩系统（Color System）

### 亮色主题（Light Theme）

#### 主要颜色
```css
/* 背景和前景 - Cursor 启发的温暖色调 */
--background: oklch(0.985 0.005 85);        /* 米白色 #f7f7f4 */
--foreground: oklch(0.12 0.01 280);         /* 深灰黑 #26251e */

/* 卡片 */
--card: oklch(0.995 0.002 85);              /* 更浅的米白 */
--card-foreground: oklch(0.12 0.01 280);

/* 主要色 */
--primary: oklch(0.15 0.015 280);           /* 深色主色调 */
--primary-foreground: oklch(0.98 0.005 85); /* 浅色文字 */

/* 次要色 */
--secondary: oklch(0.94 0.008 85);
--secondary-foreground: oklch(0.15 0.015 280);

/* 静音色 */
--muted: oklch(0.93 0.008 85);
--muted-foreground: oklch(0.48 0.01 280);

/* 强调色 */
--accent: oklch(0.92 0.01 85);
--accent-foreground: oklch(0.15 0.015 280);

/* 边框和输入 */
--border: oklch(0.88 0.008 85);
--input: oklch(0.88 0.008 85);
--ring: oklch(0.65 0.015 280);
```

#### 语义化颜色
```css
/* 成功 - 柔和绿色 */
--success: oklch(0.48 0.14 145);

/* 错误/危险 - 柔和红色 */
--destructive: oklch(0.52 0.2 25);
--destructive-foreground: oklch(0.98 0.005 85);

/* 警告 - 金融黄 */
--warning: oklch(0.75 0.12 80);

/* 信息 - 信任蓝 */
--info: oklch(0.60 0.15 240);
```

#### 8级灰度系统
```css
--gray-50: oklch(0.98 0.005 270);   /* 最浅 - 背景变体 */
--gray-100: oklch(0.95 0.005 270);  /* 很浅 - 悬停背景 */
--gray-200: oklch(0.90 0.008 270);  /* 浅 - 边框 */
--gray-300: oklch(0.80 0.010 270);  /* 中浅 - 禁用文本 */
--gray-400: oklch(0.65 0.012 270);  /* 中 - 辅助文本 */
--gray-500: oklch(0.50 0.015 270);  /* 中深 - 图标 */
--gray-600: oklch(0.40 0.015 270);  /* 深 - 次要文本 */
--gray-700: oklch(0.30 0.015 270);  /* 很深 - 主要文本 */
--gray-800: oklch(0.20 0.012 270);  /* 最深 - 标题 */
--gray-950: oklch(0.12 0.010 270);  /* 近黑 - 强调 */
```

### 暗色主题（Dark Theme）

#### 主要颜色
```css
/* 背景和前景 - 优化的银色主题 */
--background: oklch(0.15 0.01 270);         /* 温暖深灰（而非冷银色） */
--foreground: oklch(0.97 0.005 270);        /* 亮白 */

/* 卡片 */
--card: oklch(0.17 0.01 270);               /* 稍亮的背景 */
--card-foreground: oklch(0.97 0.005 270);

/* 主要色 */
--primary: oklch(0.82 0.02 270);            /* 银色强调 */
--primary-foreground: oklch(0.12 0.01 270); /* 深色文字 */

/* 次要色 */
--secondary: oklch(0.28 0.015 270);
--secondary-foreground: oklch(0.97 0.005 270);

/* 静音色 */
--muted: oklch(0.32 0.02 270);
--muted-foreground: oklch(0.68 0.015 270);

/* 强调色 */
--accent: oklch(0.78 0.025 270);
--accent-foreground: oklch(0.12 0.01 270);

/* 边框和输入 */
--border: oklch(0.28 0.015 270);
--input: oklch(0.28 0.015 270);
--ring: oklch(0.82 0.025 270);
```

#### 语义化颜色（暗色主题）
```css
--success: oklch(0.72 0.12 160);            /* 柔和绿（暗色版） */
--destructive: oklch(0.52 0.2 25);
--destructive-foreground: oklch(0.97 0.005 270);
--warning: oklch(0.70 0.14 80);             /* 金融黄（暗色版） */
--info: oklch(0.65 0.17 240);               /* 信任蓝（暗色版） */
```

### 品牌强调色
```css
/* 金融黄 - 主要强调色 */
--accent-gold: oklch(0.75 0.12 80);
--accent-gold-hover: oklch(0.70 0.14 80);
--accent-gold-active: oklch(0.65 0.16 80);

/* 信任蓝 - 次要强调色 */
--accent-blue: oklch(0.60 0.15 240);
--accent-blue-hover: oklch(0.55 0.17 240);
--accent-blue-active: oklch(0.50 0.19 240);
```

---

## 🔤 字体系统（Typography）

### 字体家族
```css
--font-sans: var(--font-space-grotesk), system-ui, -apple-system, sans-serif;
--font-mono: var(--font-jetbrains-mono), "Courier New", monospace;
--font-serif: var(--font-playfair), Georgia, serif;
```

### 字号层级
```css
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.5rem;     /* 24px */
--text-2xl: 2rem;      /* 32px */
--text-3xl: 3rem;      /* 48px */
--text-4xl: 4rem;      /* 64px */
```

### 行高系统
```css
--leading-none: 1;
--leading-tight: 1.2;
--leading-snug: 1.375;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
--leading-loose: 2;
```

### 字重标准
```css
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

---

## 📐 间距系统（Spacing）

### 标准间距（基于 4px）
```css
--space-1: 0.25rem;    /* 4px */
--space-2: 0.5rem;     /* 8px */
--space-3: 0.75rem;    /* 12px */
--space-4: 1rem;       /* 16px */
--space-5: 1.25rem;    /* 20px */
--space-6: 1.5rem;     /* 24px */
--space-8: 2rem;       /* 32px */
--space-10: 2.5rem;    /* 40px */
--space-12: 3rem;      /* 48px */
--space-16: 4rem;      /* 64px */
--space-20: 5rem;      /* 80px */
--space-24: 6rem;      /* 96px */
```

### 组件内边距指南
```
小组件（按钮、标签）：    8-12px  (space-2 to space-3)
中等组件（卡片、表单）：  16-24px (space-4 to space-6)
大组件（容器、区块）：    32-48px (space-8 to space-12)
```

### 元素间距指南
```
紧密元素：    4-8px   (space-1 to space-2)
常规元素：    12-16px (space-3 to space-4)
松散元素：    24-32px (space-6 to space-8)
区块间距：    48-96px (space-12 to space-24)
```

---

## 🔘 圆角系统（Border Radius）

### 标准圆角
```css
--radius-sm: 0.25rem;  /* 4px - 输入框、小标签 */
--radius-md: 0.375rem; /* 6px - 按钮（保持当前） */
--radius-lg: 0.5rem;   /* 8px - 卡片 */
--radius-xl: 0.75rem;  /* 12px - 面板 */
--radius-2xl: 1rem;    /* 16px - 模态框 */
--radius-full: 9999px; /* 完全圆角 - 头像、徽章 */
```

### 应用指南
```
按钮：           6px (radius-md) - 保持当前设计 ✅
输入框/小标签：  4px (radius-sm)
卡片：           8px (radius-lg)
面板：           12px (radius-xl)
模态框：         16px (radius-2xl)
头像/徽章：      999px (radius-full)
```

---

## 🌑 阴影系统（Shadow）

### 标准阴影
```css
/* 微妙阴影 - 卡片 */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);

/* 中等阴影 - 悬停状态 */
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
             0 2px 4px -1px rgba(0, 0, 0, 0.06);

/* 大阴影 - 模态框 */
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
             0 4px 6px -2px rgba(0, 0, 0, 0.05);

/* 超大阴影 - 浮层 */
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
             0 10px 10px -5px rgba(0, 0, 0, 0.04);

/* 内阴影 */
--shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);
```

### 暗色主题阴影
```css
/* 暗色主题使用更深的阴影 */
--shadow-sm-dark: 0 1px 2px 0 rgba(0, 0, 0, 0.3);
--shadow-md-dark: 0 4px 6px -1px rgba(0, 0, 0, 0.4);
--shadow-lg-dark: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
--shadow-xl-dark: 0 20px 25px -5px rgba(0, 0, 0, 0.6);
```

---

## ⏱️ 动画系统（Animation & Transition）

### 过渡时长
```css
--transition-fast: 0.15s;    /* 快速交互 */
--transition-normal: 0.3s;   /* 常规交互 ✨ 主要使用 */
--transition-slow: 0.5s;     /* 慢速交互 */
```

### 缓动函数
```css
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease: ease;  /* 默认 */
```

### 标准过渡
```css
/* 最常用的过渡组合 */
--transition-all: all 0.3s ease;
--transition-colors: color, background-color, border-color 0.3s ease;
--transition-opacity: opacity 0.3s ease;
--transition-transform: transform 0.3s ease;
```

---

## 📊 图表配色（Chart Colors）

### 保留现有模型颜色
```css
/* AI 模型品牌颜色 - 保持不变 */
--chart-1: oklch(0.5 0.18 265);   /* GPT - 紫色 */
--chart-2: oklch(0.6 0.16 200);   /* Claude - 青色 */
--chart-3: oklch(0.7 0.13 85);    /* Gemini - 金色 */
--chart-4: oklch(0.55 0.2 305);   /* Grok - 粉紫 */
--chart-5: oklch(0.58 0.18 25);   /* DeepSeek - 橙红 */
--chart-6: oklch(0.45 0.16 340);  /* Qwen - 深紫红 */
```

### 图表辅助颜色
```css
/* 网格和坐标轴 */
--chart-grid: oklch(0.90 0.005 270);          /* 浅灰网格 */
--chart-axis: oklch(0.70 0.010 270);          /* 中灰坐标轴 */
--chart-axis-text: oklch(0.50 0.015 270);     /* 坐标轴文字 */

/* 暗色主题 */
--chart-grid-dark: oklch(0.25 0.010 270);
--chart-axis-dark: oklch(0.40 0.015 270);
--chart-axis-text-dark: oklch(0.60 0.015 270);
```

---

## 🎯 使用指南

### 优先级

1. **必须使用设计令牌**：
   - 所有颜色值
   - 所有间距值
   - 所有过渡动画

2. **推荐使用设计令牌**：
   - 字体大小和行高
   - 圆角大小
   - 阴影效果

3. **可以硬编码**（仅在特殊情况）：
   - 特定组件的微调值
   - 一次性使用的样式

### 应用原则

✅ **DO**：
- 从设计令牌中选择值
- 使用语义化的变量名
- 保持一致性
- 考虑暗色主题

❌ **DON'T**：
- 硬编码颜色值（除非有特殊原因）
- 使用非标准间距
- 创建一次性的动画时长
- 忽略可访问性

---

## 📝 实施检查清单

在使用设计令牌时，确保：

- [ ] 颜色使用 CSS 变量而非硬编码
- [ ] 间距遵循 4px 倍数
- [ ] 圆角从标准选项中选择
- [ ] 过渡统一为 0.3s ease
- [ ] 阴影从 4 级系统中选择
- [ ] 字体大小从层级中选择
- [ ] 考虑了暗色主题
- [ ] 通过了 WCAG AA 对比度测试

---

## 🔗 参考

- Cursor 设计分析：`cursor-design-style-guide.md`
- OKLCH 颜色工具：https://oklch.com/
- WCAG 对比度检查：https://webaim.org/resources/contrastchecker/
- Tailwind CSS 文档：https://tailwindcss.com/docs/customizing-colors

---

**版本**：1.0.0
**最后更新**：2025年10月27日
**维护者**：Alpha Arena 设计团队

