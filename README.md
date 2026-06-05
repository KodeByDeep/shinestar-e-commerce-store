# ✦ ShineStar — E-Commerce Marketplace

A modern, full-stack e-commerce marketplace for jewellery, hair accessories, and clothing. Built with Next.js 14, MongoDB, and Tailwind CSS — featuring a complete Seller Dashboard, smooth animations, and responsive design.

🔗 **Live:** [shinestar.veloraweb.co.uk](https://shinestar.veloraweb.co.uk)

---

## ✨ Features

### Storefront
- Hero with parallax effects, 3D floating images, smooth scroll animations
- Product catalog with filters (category, price, sort)
- Product detail pages with image gallery, size/colour selection
- Shopping cart with persistent localStorage
- Checkout with address collection
- Order tracking & history
- User authentication (register, login, JWT sessions)

### Seller Dashboard (eBay-style)
- **Dashboard Overview** — Revenue, orders, active listings, sold products
- **Sell an Item** — Full listing form (images, sizes, colours, pricing, SKU)
- **Active Listings** — View, edit, delete, filter by status
- **Orders Management** — Update status, expand details, shipping info
- **Shipping Profiles** — Royal Mail, Evri, DPD, UPS, DHL, Parcelforce
- **Payments** — Balance tracking, bank/PayPal withdrawal
- **Analytics** — Revenue charts, category breakdown, top products
- **Returns & Refunds** — Accept/reject returns, issue refunds
- **Settings** — Store info, payment details

### Admin Panel
- Product CRUD, order management, customer management, role control

### Design & Performance
- Fully responsive (mobile-first)
- Framer Motion animations & Swiper carousels
- SEO optimised with JSON-LD structured data
- Glassmorphism, gradients, micro-interactions
- Secure: JWT httpOnly cookies, rate limiting, bcrypt passwords

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3.4 |
| Animations | Framer Motion 11 |
| Carousels | Swiper.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT + bcryptjs |
| Deployment | Node.js / VPS / Vercel |

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment
cp .env.local.example .env.local
# Edit .env.local with your MongoDB URI and JWT secret

# Run development
npm run dev

# Build for production
npm run build
npm start
```

---

## 🌐 Deployment (shinestar.veloraweb.co.uk)

### Push Code to GitHub

```bash
cd "c:\Users\Admin\Desktop\shinestar ecommerce website\nextjs"
git add .
git commit -m "Update: seller dashboard, responsive design, hosting config"
git push origin main
```

### Option 1: VPS with PM2 + Nginx

```bash
# On your server
git clone https://github.com/Deep4755/shinestar-e-commerce-store.git /var/www/shinestar
cd /var/www/shinestar/nextjs
npm install
npm run build

# Start with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup

# Copy nginx config
sudo cp nginx.conf /etc/nginx/sites-available/shinestar.veloraweb.co.uk
sudo ln -s /etc/nginx/sites-available/shinestar.veloraweb.co.uk /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# SSL with Let's Encrypt
sudo certbot --nginx -d shinestar.veloraweb.co.uk
```

### Option 2: Vercel
1. Go to [vercel.com](https://vercel.com) → Import from GitHub
2. Select `Deep4755/shinestar-e-commerce-store`
3. Set root directory to `nextjs`
4. Add environment variables (MONGODB_URI, JWT_SECRET, NEXT_PUBLIC_APP_URL)
5. Add custom domain: shinestar.veloraweb.co.uk

### Option 3: Docker
```bash
docker build -t shinestar .
docker run -p 3000:3000 --env-file .env.local shinestar
```

---

## 📁 Project Structure

```
nextjs/
├── app/
│   ├── seller/          ← Seller Dashboard
│   │   ├── page.tsx         (Dashboard overview)
│   │   ├── sell/            (List new item)
│   │   ├── listings/        (Active products)
│   │   ├── orders/          (Order management)
│   │   ├── shipping/        (Delivery profiles)
│   │   ├── payments/        (Earnings & withdrawals)
│   │   ├── analytics/       (Charts & stats)
│   │   ├── returns/         (Refund management)
│   │   └── settings/        (Store settings)
│   ├── admin/           ← Admin Panel
│   ├── api/             ← REST API routes
│   ├── products/        ← Product pages
│   ├── cart/            ← Shopping cart
│   ├── checkout/        ← Checkout flow
│   └── ...
├── components/          ← Reusable UI
├── context/             ← Auth & Cart providers
├── lib/                 ← DB, auth, rate limiting
├── types/               ← TypeScript interfaces
├── ecosystem.config.js  ← PM2 config
├── nginx.conf           ← Nginx reverse proxy
├── Dockerfile           ← Docker build
└── vercel.json          ← Vercel config
```

---

## ⚙️ Environment Variables

```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/shinestar
JWT_SECRET=your-secret-key-min-32-characters
NEXT_PUBLIC_APP_URL=https://salon.veloraweb.co.uk
```

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Production server |
| `npm run seed` | Seed sample data |
| `npm run lint` | ESLint check |

---

## 🔒 Security

- JWT with httpOnly cookies
- bcrypt password hashing
- Rate limiting (10 auth/15min, 100 API/min)
- Input validation on all endpoints
- Role-based access control
- HTTPS enforced in production
- Security headers via Nginx/Vercel

---

## 📱 Responsive

Works on all devices — phones, tablets, laptops, desktops.

---

## 👤 Author

**ShineStar** — [shinestar.veloraweb.co.uk](https://shinestar.veloraweb.co.uk)

Made with ✦
"# shinestar-e-commerce-store" 
# Shinestar_ecoomerce-store
