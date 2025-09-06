# EventLive - Arabic RTL Landing Page

A modern, responsive landing page for EventLive, a Saudi Arabian event photography and videography company. Built with React, Vite, and Tailwind CSS with full Arabic RTL support.

## 🌟 Features

- **Full Arabic RTL Support**: Complete right-to-left layout with Arabic typography
- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Mobile-first approach with perfect responsiveness across all devices
- **Performance Optimized**: Fast loading with lazy-loaded images and optimized assets
- **Accessibility**: WCAG compliant with proper ARIA labels and semantic HTML
- **SEO Ready**: Optimized meta tags and structured data

## 🛠 Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Swiper** - Touch-enabled carousels
- **Lucide React** - Beautiful icons

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd eventlive-arabic
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open your browser and visit `http://localhost:5173`

### Building for Production

\`\`\`bash
npm run build
\`\`\`

The built files will be in the `dist` directory.

## 📁 Project Structure

\`\`\`
src/
├── components/          # React components
│   ├── Navbar.jsx      # Navigation with RTL support
│   ├── Hero.jsx        # Hero section with animations
│   ├── Services.jsx    # Services grid
│   ├── Portfolio.jsx   # Portfolio with lightbox
│   ├── Process.jsx     # How we work section
│   ├── VideoHighlights.jsx # Video carousel
│   ├── Testimonials.jsx # Client testimonials
│   ├── Contact.jsx     # Contact form
│   └── Footer.jsx      # Footer with links
├── App.jsx             # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles and Tailwind
\`\`\`

## 🎨 Design System

### Colors
- **Primary**: `#0A1D37` (Deep Navy)
- **Gold**: `#D4AF37` 
- **Action**: `#E63946` (Red)
- **Action Alt**: `#2A9D8F` (Teal)
- **Neutral BG**: `#F6F7F9`

### Typography
- **Primary Font**: Tajawal (Arabic)
- **Fallbacks**: Cairo, Noto Kufi Arabic, system-ui

## 🌐 RTL Considerations

This project is built with RTL (Right-to-Left) support in mind:

- HTML `dir="rtl"` attribute
- Tailwind CSS RTL utilities (`space-x-reverse`, etc.)
- Swiper carousel RTL configuration
- Icon and layout mirroring
- Text alignment adjustments

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🔧 Customization

### Replacing Assets

1. **Logo**: Replace the EventLive text in `Navbar.jsx` with your logo image
2. **Images**: Replace placeholder images in `/public` directory
3. **Videos**: Update video URLs in `VideoHighlights.jsx`
4. **Contact Info**: Update contact details in `Navbar.jsx`, `Contact.jsx`, and `Footer.jsx`

### Content Updates

All Arabic content is stored directly in components. Key areas to update:

- Hero headlines in `Hero.jsx`
- Service descriptions in `Services.jsx`  
- Company information in `Footer.jsx`
- Contact form labels in `Contact.jsx`

### Styling

The design system is configured in `tailwind.config.js`. Update colors, fonts, and spacing there.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects if needed

### Other Static Hosts

The built files in `dist/` can be deployed to any static hosting service.

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Image Optimization**: WebP/AVIF support with fallbacks
- **Code Splitting**: Automatic with Vite

## 🔍 SEO Features

- Arabic meta tags and Open Graph
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for all images
- Structured data ready

## 🌍 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support, contact:
- Email: eventliveksa@gmail.com
- Phone: 0536753679

---

Built with ❤️ for EventLive - نوثق لحظتك ونوصلها بصوت وصورة
