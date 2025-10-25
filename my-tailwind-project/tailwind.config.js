/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",           // اگر فایل‌های html در ریشه هستن
    "./src/**/*.html",    // یا اگر داخل src
    "./public/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        // رنگ‌های پایدار که همیشه می‌خوای در دسترس باشن
        'brand-blue': '#0ea5e9',
        // اگر از CSS variable استفاده می‌کنی:
        'brand-var': 'var(--color-blue-600)'
      },
      borderRadius: {
        'xl': '0.75rem'
      }
    }
  },
  safelist: [
    // اگر کلاس‌ها به‌صورت داینامیک می‌سازیشون
    'bg-red-500',
    'bg-green-500',
    'text-blue-600',
    { pattern: /bg-(red|green|blue)-(50|100|200|500|600)/ },
  ],
  plugins: [],
}
