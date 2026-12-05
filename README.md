# پورتفولیوی محمد انجوزاده

سایت شخصی دو زبانه (فارسی با RTL کامل / انگلیسی) با کاراکترهای متحرک، بلاگ، گالری، فرم تماس و بک‌اند.
ساخته‌شده با **Next.js 14 (App Router) + TypeScript + Tailwind CSS**. انیمیشن‌ها همه CSS/SVG هستند و کتابخانه‌ی انیمیشن اضافه‌ای ندارند.

## اجرا

```bash
npm install
npm run dev          # http://localhost:3000  (فایل .env.local آماده است)
```

```bash
npm run build && npm start      # نسخه‌ی production
npm run typecheck               # بررسی تایپ‌ها
npm run check:content           # فهرست جای‌خالی‌هایی که هنوز باید پر کنی
```

نیاز: Node.js 18.18 یا بالاتر.

## چه چیزهایی باید عوض کنی (به ترتیب اهمیت)

از `npm run check:content` استفاده کن؛ همه‌ی جای‌خالی‌ها را با شماره‌ی خط نشان می‌دهد.

| چه چیزی | کجا |
|---|---|
| ایمیل، لینک شبکه‌های اجتماعی، شهر، تعداد دنبال‌کننده‌ی اولیه، اسم همکارها، مسیر شغلی، سطح مهارت‌ها | `content/site.ts` |
| پروژه‌ها (عنوان، توضیح، وضعیت، تکنولوژی‌ها، لینک دمو و سورس) | `content/projects.json` |
| اخبار | `content/news.json` |
| افتخارات | `content/honors.json` |
| مقاله‌ها (یک فایل `.md` برای هر زبان، با اسم یکسان) | `content/posts/en/` و `content/posts/fa/` |
| تصاویر گالری | `content/gallery.json` + فایل‌ها در `public/gallery/` (الان SVG جایگزین است) |
| رزومه | جایگزین کردن `public/resume/Mohammad-Anjouzadeh-Resume.pdf` |
| عکس خودت | `public/images/portrait.jpg` |
| متن‌های رابط (دکمه‌ها، عنوان‌ها) | `src/i18n/en.ts` و `src/i18n/fa.ts` |

نکته‌ها:
- عددهای «پروژه‌های تمام‌شده / در حال کار» در `content/site.ts` (`stats`) دستی هستند. اگر همه‌ی پروژه‌ها را در `projects.json` بنویسی، مقدارشان را `null` بگذار تا خودکار شمرده شوند.
- مقاله‌ی جدید: فایل `content/posts/en/my-post.md` و `content/posts/fa/my-post.md` با این هدر بساز و بیلد کن:
  ```md
  ---
  title: "عنوان"
  date: "2026-12-01"
  excerpt: "یک جمله خلاصه"
  tags: ["وب"]
  cover: "network"   # network | code | bars
  ---
  متن مقاله با Markdown
  ```
- پروژه‌ی جدید: یک آیتم به `projects.json` اضافه کن (`mascot`: `plant` | `calendar` | `browser`).

## بک‌اند (داخل همین پروژه، در `src/app/api`)

| مسیر | کار |
|---|---|
| `POST /api/contact` | فرم تماس. اعتبارسنجی با zod، هانی‌پات ضد اسپم، محدودیت ۵ پیام در ساعت برای هر IP. پیام در `DATA_DIR/messages.json` ذخیره می‌شود و (اگر تنظیم کنی) به ایمیل و/یا تلگرام هم می‌رسد. |
| `GET/POST/DELETE /api/follow` | دکمه‌ی فالو. با کوکی ناشناس هر بازدیدکننده فقط یک بار شمرده می‌شود. شمارنده = `followersBase` + فالوهای واقعی. |
| `GET /api/messages` | خواندن پیام‌ها. فقط با هدر `Authorization: Bearer <ADMIN_TOKEN>`. اگر `ADMIN_TOKEN` خالی باشد غیرفعال است. |
| `GET /api/health` | برای مانیتورینگ. |

خواندن پیام‌ها:
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" https://your-site.com/api/messages
```

ذخیره‌سازی فایل‌محور است (بدون نصب دیتابیس). توابعش در `src/lib/store.ts` هستند و هر وقت خواستی می‌توانی با Postgres یا SQLite عوضش کنی بدون دست زدن به بقیه‌ی برنامه.
**مهم:** چون روی دیسک می‌نویسد، باید روی سرور/VPS یا Docker با دیسک پایدار اجرا شود، نه روی هاست سرورلس مثل Vercel. اگر می‌خواهی روی Vercel بگذاری، `store.ts` را به یک دیتابیس بیرونی وصل کن.

### تنظیمات `.env`
فایل `.env.example` را ببین. همه‌چیز اختیاری است:
- `NEXT_PUBLIC_SITE_URL` آدرس نهایی سایت (برای sitemap و لینک‌های اشتراک‌گذاری)
- `SMTP_*` و `MAIL_TO` برای ایمیل
- `TELEGRAM_BOT_TOKEN` و `TELEGRAM_CHAT_ID` برای اعلان تلگرام
- `ADMIN_TOKEN` برای `/api/messages`

## دیپلوی

**Docker (پیشنهادی):**
```bash
cp .env.example .env     # مقادیر را پر کن
docker compose up -d --build
```
داده‌ها در volume با اسم `mzdata` می‌مانند.

**VPS بدون Docker:** `npm ci && npm run build && npm start` (پشت nginx یا Caddy و با pm2).

## ساختار

```
content/            متن و داده‌ها (همه‌چیزی که ویرایش می‌کنی)
public/             عکس‌ها، گالری، رزومه
src/i18n/           ترجمه‌ها (en.ts / fa.ts) و تنظیم زبان‌ها
src/middleware.ts   انتخاب خودکار زبان (کوکی یا Accept-Language)
src/app/[locale]/   صفحه‌ها: خانه، about، skills، projects، blog، news، gallery، contact، 404
src/app/api/        بک‌اند
src/components/     characters/ (کاراکترهای SVG)، sections/، pages/، layout/، ui/
src/lib/            store، notify (ایمیل/تلگرام)، rate-limit، محتوا، SEO
src/app/globals.css توکن‌های رنگ (تم تیره/روشن) و همه‌ی keyframeهای انیمیشن
```

## ویژگی‌ها

- فارسی با RTL کامل و عددهای فارسی در شمارنده‌ها، انگلیسی، سوییچ FA/EN که صفحه‌ی فعلی را نگه می‌دارد
- تم تیره و روشن (ذخیره در مرورگر)
- چشم کاراکترها موس را دنبال می‌کند
- شمارنده‌های متحرک، دکمه‌ی فالو واقعی، تب‌های اخبار/مقالات/افتخارات
- SEO: متادیتا، hreflang، sitemap، robots، JSON-LD
- دسترس‌پذیری: لینک «رفتن به محتوا»، فوکوس قابل‌دیدن، `aria` روی تب‌ها و فرم، احترام به `prefers-reduced-motion`
- فونت‌ها از npm نصب می‌شوند (بدون وابستگی به Google Fonts؛ در ایران هم کار می‌کنند)

## محدودیت‌های شناخته‌شده

- تصاویر پروژه‌ها و گالری فعلاً SVG جایگزین هستند؛ تصویر واقعی را در `public/` بگذار.
- ربات چت و صفحه‌ی ادمین برای مدیریت پیام‌ها ندارد (پیام‌ها از طریق API/فایل خوانده می‌شوند).
- فونت‌ها و صفحه‌ها فقط روی Chromium با اسکرین‌شات و تست خودکار بررسی شده‌اند؛ Safari و Firefox را خودت یک بار نگاه کن.
