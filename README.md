# Next-Exam

> A Next.js shopping-cart project — the step that took me from a state-only cart to a real, API-connected e-commerce flow.

![status](https://img.shields.io/badge/status-completed-brightgreen) ![license](https://img.shields.io/badge/license-MIT-blue) ![nextjs](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white) ![react](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

**English** | [فارسی](#فارسی)

---

## 📖 About

After finishing my Next.js learning path, Vidance (the company providing my training videos) assigned this project as a practical exam. I'd actually built a shopping-cart project once before using TypeScript — but that version worked purely with local state, with no connection to any API at all.

This time, the goal was different: build a shopping cart that actually talks to real data through an API, instead of just managing everything in memory. Putting this project together with everything I'd built before, I feel like it was the last real step toward being able to build a full, working e-commerce website from scratch.

## ✨ Features

- Product listing and individual product detail pages (`[id]`)
- Add product page for creating new listings
- Shopping cart page (`user-cart`) with real API-backed data
- Global cart state management via React Context (`ShopContext`)
- Custom action functions for fetching and posting product/cart data
- Reusable Header and Add-to-Cart button components
- Custom 404 (not-found) page
- Styled with Tailwind CSS v4 and Radix UI Themes

## 🚀 Getting Started

### Prerequisites

- Node.js and npm installed

### Installation

```bash
git clone https://github.com/er4Nxz/Next-Exam.git
cd Next-Exam
npm install
```

### Usage

```bash
# Run JSON Server (serves db.json as the API, on port 3001)
npm run json

# Run the development server
npm run dev
```

## 📁 Project Structure

```
Next-Exam/
├── src/
│   ├── action/
│   │   ├── cartActions.js
│   │   ├── fetchParam.js
│   │   ├── fetchProducts.js
│   │   └── postProducts.js
│   ├── app/
│   │   ├── [id]/
│   │   │   └── page.js
│   │   ├── add-product/
│   │   │   └── page.js
│   │   ├── user-cart/
│   │   │   └── page.js
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── not-found.js
│   │   └── page.js
│   ├── components/
│   │   ├── ButtonAddProduct/
│   │   │   └── ButtonAddProduct.js
│   │   └── Header/
│   │       └── Header.js
│   └── context/
│       └── ShopContext.js
├── db.json
└── package.json
```

## 🛠️ Tech Stack

- Next.js 16 (App Router)
- React 19
- React Context API (`ShopContext`) for cart state
- Tailwind CSS v4
- Radix UI Themes
- JSON Server (API layer, backed by `db.json`)
- ESLint + React Compiler (babel-plugin-react-compiler)

## 💡 What I Learned

- Connecting a Next.js app to a real API instead of relying on local state alone
- Structuring dedicated action functions (`fetchProducts`, `postProducts`, `cartActions`) to separate data logic from UI
- Managing global cart state with React Context across multiple pages
- Building dynamic routes (`[id]`) for individual product pages
- Getting meaningfully closer to being able to build a complete e-commerce website

## 📄 License

This project is licensed under the [MIT License](LICENSE) — free for personal and educational use.

---
---

<a name="فارسی"></a>
## فارسی

**[English](#next-exam)** | فارسی

---

## 📖 درباره پروژه

بعد از تموم شدن مسیر یادگیری Next.js، شرکت ویدانس (همون شرکتی که فیلم‌های آموزشی رو بهم می‌داد) این پروژه رو به‌عنوان یه آزمون عملی بهم پیشنهاد داد. قبل‌تر هم یه پروژه‌ی سبد خرید با TypeScript ساخته بودم، ولی اون نسخه فقط با state محلی کار می‌کرد و هیچ ارتباطی با هیچ API‌ای نداشت.

این بار هدف فرق داشت: ساخت یه سبد خرید که واقعاً با داده‌ی واقعی از طریق API در ارتباط باشه، نه اینکه همه‌چی فقط توی حافظه مدیریت بشه. با کنار هم گذاشتن این پروژه و همه‌ی پروژه‌های قبلیم، حس می‌کنم این آخرین پله‌ای بود که لازم داشتم تا بتونم یه سایت فروشگاهی کامل و واقعی رو از صفر بسازم.

## ✨ ویژگی‌ها

- صفحه‌ی لیست محصولات و صفحه‌ی جزئیات هر محصول (`[id]`)
- صفحه‌ی افزودن محصول جدید
- صفحه‌ی سبد خرید (`user-cart`) با داده‌ی واقعی از API
- مدیریت وضعیت سراسری سبد خرید با React Context (`ShopContext`)
- توابع اختصاصی برای دریافت و ارسال داده‌های محصول و سبد خرید
- کامپوننت‌های قابل استفاده مجدد Header و دکمه‌ی افزودن به سبد
- صفحه‌ی ۴۰۴ اختصاصی (not-found)
- استایل‌دهی با Tailwind CSS v4 و Radix UI Themes

## 🚀 شروع سریع

### پیش‌نیازها

- نصب بودن Node.js و npm

### نصب

```bash
git clone https://github.com/er4Nxz/Next-Exam.git
cd Next-Exam
npm install
```

### اجرا

```bash
# اجرای JSON Server (که db.json رو روی پورت 3001 سرو می‌کنه)
npm run json

# اجرای سرور توسعه
npm run dev
```

## 📁 ساختار پروژه

```
Next-Exam/
├── src/
│   ├── action/
│   │   ├── cartActions.js
│   │   ├── fetchParam.js
│   │   ├── fetchProducts.js
│   │   └── postProducts.js
│   ├── app/
│   │   ├── [id]/
│   │   │   └── page.js
│   │   ├── add-product/
│   │   │   └── page.js
│   │   ├── user-cart/
│   │   │   └── page.js
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── not-found.js
│   │   └── page.js
│   ├── components/
│   │   ├── ButtonAddProduct/
│   │   │   └── ButtonAddProduct.js
│   │   └── Header/
│   │       └── Header.js
│   └── context/
│       └── ShopContext.js
├── db.json
└── package.json
```

## ⚙️ تکنولوژی‌های استفاده‌شده

- Next.js 16 (App Router)
- React 19
- React Context API (`ShopContext`) برای وضعیت سبد خرید
- Tailwind CSS v4
- Radix UI Themes
- JSON Server (لایه‌ی API، بر پایه‌ی `db.json`)
- ESLint + React Compiler (babel-plugin-react-compiler)

## 💡 نکات و تجربیات یادگرفته‌شده

- وصل کردن یه اپلیکیشن Next.js به یه API واقعی، به‌جای تکیه‌ی صرف روی state محلی
- ساختاردهی توابع اختصاصی (`fetchProducts`, `postProducts`, `cartActions`) برای جدا کردن منطق داده از UI
- مدیریت وضعیت سراسری سبد خرید با React Context در چند صفحه
- ساخت مسیرهای داینامیک (`[id]`) برای صفحات جزئیات هر محصول
- نزدیک‌تر شدن واقعی به توانایی ساخت یه سایت فروشگاهی کامل

## 📄 لایسنس

این پروژه تحت لایسنس [MIT](LICENSE) منتشر شده — برای استفاده شخصی و آموزشی آزاده.
