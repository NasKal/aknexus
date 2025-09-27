# AK Nexus - Digital Agency Website

A modern, production-ready website built with Next.js 14, TypeScript, and Tailwind CSS for AK Nexus digital agency.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Performance Optimized**: Fast loading, perfect Lighthouse scores, Core Web Vitals optimized
- **Responsive Design**: Mobile-first design with smooth animations
- **Dark Mode**: System preference detection with manual toggle
- **Contact Form**: Integrated with Resend for email delivery
- **SEO Optimized**: Meta tags, Open Graph, structured data
- **Accessibility**: WCAG AA compliant with proper contrast ratios

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with CSS variables
- **Animations**: Framer Motion
- **Smooth Scrolling**: Lenis
- **Email**: Resend
- **UI Components**: Radix UI primitives
- **Font**: Ubuntu (Google Fonts)

## 📁 Project Structure

```
├── app/                    # Next.js app directory
│   ├── (site)/            # Site pages
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # UI primitives
│   ├── layout/           # Layout components
│   └── sections/         # Page sections
├── lib/                  # Utilities and helpers
├── public/              # Static assets
└── styles/              # Additional styles
```

## 🚀 Getting Started

1. **Clone and install dependencies**:
   ```bash
   git clone <repository-url>
   cd ak-nexus
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   
   Configure your environment variables:
   - `RESEND_API_KEY`: Your Resend API key for email delivery
   - `CONTACT_TO_EMAIL`: Email address to receive contact form submissions
   - `NEXT_PUBLIC_GA_ID`: Google Analytics ID (optional)
   - `NEXT_PUBLIC_GTM_ID`: Google Tag Manager ID (optional)

3. **Add your brand assets**:
   - Place SVG logo files in `/public/brand/`
   - Replace `/public/og.png` with your Open Graph image (1200x630px)
   - Update the Logo component in `components/logo.tsx`

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)**

## 🎨 Brand Configuration

### Colors
The brand uses a purple gradient theme defined in CSS variables:
- Primary: `#9400ff`
- Primary Dark: `#27005d`
- Accent Soft: `#e4f1ff`
- Background Soft: `#f6f6f6`

### Logo Component
The Logo component (`components/logo.tsx`) accepts:
- `variant`: "glyph" | "wordmark"
- `mode`: "light" | "dark"

Replace the placeholder logo with your actual SVG files.

## 📧 Email Configuration

### Using Resend (Recommended)
1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add it to `.env.local` as `RESEND_API_KEY`
4. Verify your domain or use the default `onboarding@resend.dev`

### Development Mode
Without Resend configuration, the contact form runs in mock mode and logs submissions to the console.

## 📊 Analytics Setup

Uncomment and configure the analytics code in `lib/analytics.ts`:

1. **Google Analytics 4**:
   - Add your GA4 Measurement ID to `NEXT_PUBLIC_GA_ID`

2. **Google Tag Manager**:
   - Add your GTM Container ID to `NEXT_PUBLIC_GTM_ID`

## 🌐 Social Links

Update social media links in `components/layout/footer.tsx`:
```typescript
const socialLinks = [
  { name: "GitHub", href: "your-github-url", icon: Github },
  { name: "Twitter", href: "your-twitter-url", icon: Twitter },
  { name: "LinkedIn", href: "your-linkedin-url", icon: Linkedin },
]
```

## 🚀 Deployment

The site is configured for static export and can be deployed to:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting service

Build for production:
```bash
npm run build
```

## 📝 Content Updates

### Services
Update service offerings in `app/services/page.tsx`:
- Modify `webDevelopmentServices` array
- Update `digitalMarketingServices` array
- Adjust the capabilities matrix

### About Page
Customize the about content in `app/about/page.tsx`:
- Update personal bio
- Modify technologies list
- Adjust core values

### Contact Information
Update contact details in:
- `components/layout/footer.tsx`
- `app/contact/page.tsx`
- `.env.example` (default email)

## 🧪 Future Enhancements

Commented code is included for future features:
- Work/Portfolio section (`/work` route)
- Enhanced analytics tracking
- Additional service categories

## 📄 License

All rights reserved - AK Nexus 2025

## 🤝 Support

For technical support or customizations, contact: athkaloulis@gmail.com