# Tarneit Fresh Meats - E-commerce Website

A modern, professional e-commerce website for Tarneit Fresh Meats - a halal meat shop. Built with Next.js, PostgreSQL, and Tailwind CSS.

## Features

- 🏪 **Product Catalog** - Browse premium halal meats by category
- 🛒 **Shopping Cart** - Add products, manage quantities, and checkout
- 📱 **Responsive Design** - Optimized for mobile, tablet, and desktop
- 💳 **Order Management** - Place orders for pickup or delivery
- 📧 **Contact Form** - Get in touch with the business
- 📬 **Newsletter Subscription** - Subscribe to updates
- 💬 **WhatsApp Integration** - Quick customer support via WhatsApp
- ✅ **100% Halal Certified** - Clear halal certification messaging

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Drizzle ORM
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **State Management**: React Context API

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database running
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tarneit-fresh-meats
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Create .env file with your database URL
DATABASE_URL=postgresql://user:password@localhost:5432/tarneit_meats
```

4. Push the database schema:
```bash
npx drizzle-kit push
```

5. Seed the database with sample data:
```bash
npx tsx src/db/seed.ts
```

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── about/             # About page
│   ├── api/               # API routes
│   ├── cart/              # Shopping cart page
│   ├── contact/           # Contact page
│   ├── products/          # Products listing page
│   ├── layout.tsx         # Root layout with header/footer
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── common/           # Shared components
│   ├── home/             # Home page components
│   ├── layout/           # Layout components (Header, Footer)
│   └── products/         # Product-related components
├── context/              # React context providers
│   └── CartContext.tsx   # Shopping cart state management
└── db/                   # Database configuration
    ├── index.ts          # Drizzle database client
    ├── schema.ts         # Database schema
    └── seed.ts           # Database seeding script
```

## Key Pages

### Home Page (`/`)
- Hero section with call-to-action
- Feature highlights (Halal Certified, Locally Sourced, etc.)
- Popular products showcase
- Customer testimonials

### Products Page (`/products`)
- Category filter sidebar
- Product grid with search/filter
- Add to cart functionality
- Stock status indicators

### Cart Page (`/cart`)
- View cart items
- Update quantities
- Order checkout form
- Pickup/Delivery options

### About Page (`/about`)
- Company story
- Core values
- Halal certification information

### Contact Page (`/contact`)
- Contact form
- Business information
- Google Maps integration
- Opening hours

## Database Schema

### Categories
- id, name, slug, description, createdAt

### Products
- id, name, slug, categoryId, price, unit, description, image, inStock, featured, createdAt

### Orders
- id, customerName, customerEmail, customerPhone, deliveryAddress, orderType, totalAmount, status, notes, createdAt

### Order Items
- id, orderId, productId, quantity, pricePerUnit, totalPrice

### Contact Submissions
- id, name, email, phone, message, createdAt

### Newsletter Subscriptions
- id, email, createdAt

## API Routes

- `GET /api/products` - Fetch all products (supports filtering)
- `GET /api/categories` - Fetch all categories
- `POST /api/contact` - Submit contact form
- `POST /api/newsletter` - Subscribe to newsletter
- `POST /api/orders` - Create new order

## Color Scheme

- **Primary Red**: #C41E3A (fresh meat theme)
- **Secondary Green**: #2C5F2D (halal certification)
- **Accent Gold**: #D4AF37 (premium quality)
- **Background**: #FFFFFF, #F5F5F5
- **Text**: #333333

## Customization

### Update Business Information

1. Edit contact details in `src/components/layout/Footer.tsx`
2. Update address in `src/app/contact/page.tsx`
3. Change WhatsApp number in `src/components/common/WhatsAppButton.tsx`

### Add More Products

Run the seed script or manually insert via the database:
```bash
npx tsx src/db/seed.ts
```

### Modify Categories

Edit the categories in `src/db/seed.ts` and re-run the seed script.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add `DATABASE_URL` environment variable
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

## Production Checklist

- [ ] Update business contact information
- [ ] Add real product images
- [ ] Configure actual WhatsApp number
- [ ] Set up email service for contact form
- [ ] Add Google Analytics or tracking
- [ ] Set up SSL certificate
- [ ] Configure custom domain
- [ ] Add payment gateway (if needed)
- [ ] Test on multiple devices

## License

Private - All rights reserved to Tarneit Fresh Meats

## Support

For support or inquiries, please contact:
- Email: info@tarneitfreshmeats.com.au
- Phone: (03) 8394 8888
- Address: 123 Tarneit Road, Tarneit VIC 3029

---

Built with ❤️ for quality halal meats
