# Incarceration Restoration Foundation Website

A modern, responsive website for the Incarceration Restoration Foundation (IRF), featuring grant-facing reentry services copy for justice-involved individuals in Pima County, Arizona.

## 🎨 Design Features

### Color Scheme
- **Nickelodeon Orange** (#FF6B35) - Primary brand color
- **Copper** (#CD7F32) - Secondary accent
- **Bronze** (#CD853F) - Warm accent
- **Warm Orange** (#FF8C42) - Highlight color
- **Light Orange** (#FFE4C4) - Background accent
- **Existing Blue** (#1e293b) - Maintained for contrast

### Visual Elements
- **Video Background**: Hero section features a video background with overlay
- **Infographics**: Interactive data visualization with animated progress bars and circular charts
- **Modern UI**: Clean, professional design with smooth animations
- **Responsive Design**: Fully responsive across all devices

## 🚀 Key Features

### 1. Hero Section
- **Tagline**: "From Incarceration to Opportunity"
- **Video Background**: Dynamic video background with fallback gradient
- **Call-to-Action**: Prominent referral and current services buttons

### 2. Mission & Values
- **Formal Mission**: Grant-facing mission language focused on reentry, behavioral health, workforce readiness, case management, and mentorship
- **Visual Icons**: FontAwesome icons with hover effects
- **Clean Layout**: Card-based design with smooth animations

### 3. Programs & Impact
- **Current Services**: Behavioral health coordination, workforce readiness, case management, peer support, life skills, and housing navigation
- **Planned Initiatives**: Clearly labeled future campus, transitional housing, and vocational expansion items
- **Documented Results**: Phase 1 metrics separated from broader program-model evidence

### 4. Infographics Section (NEW)
- **Program Model Evidence**: Links to OJP and SAMHSA resources for CBT, Seeking Safety, and trauma-informed care
- **Phase 1 Stability**: 6 participants housed and stabilized, 100% behavioral health enrollment
- **Peer Mentorship**: 80%+ engagement in Phase 1
- **Community Network**: 50+ partner organizations and estimated avoided reincarceration costs

### 5. Internal Ticket System (NEW)
- **Referral Form**: Comprehensive intake system for ADCRR, probation/parole, court, provider, family, community, and self-referrals
- **Email Integration**: Automatically opens email client with formatted data
- **Voluntary Participation**: Referral copy clarifies that participation is voluntary
- **Form Fields**:
  - Referrer information (name, email, phone, organization)
  - Participant details (name, age, release date, facility)
  - Referral reason and urgency level
  - Additional notes

### 6. Contact & Footer
- **Updated Contact Info**: incarcerationrestoration@gmail.com
- **Phone**: (520) 403-5133
- **Quick Links**: Easy navigation to all sections
- **Stripe Donation Link**: Static-site-safe hosted Stripe Payment Link for customer-selected donation amounts. Use only a live IRF Payment Link before deployment; do not commit Stripe secret keys to the static site. The "Donate Securely" button (`#donate-stripe-link`) gets its link from `deploy.ps1 -DonationLink ...`.

## 🚢 Deploy (Namecheap)

`.\deploy.ps1 -DonationLink https://donate.stripe.com/... -SshUser <cPanel user>` scp's the public files to `~/public_html` on `server123-4.web-hosting.com:21098` with `~/.ssh/id_rsa_irf`, and checks the live page. One-time: import and authorize `id_rsa_irf.pub` in cPanel > SSH Access. It refuses to deploy while the donate button has no live Stripe link.

## 🔧 Technical Features

### JavaScript Functionality
- **Password Protection**: Secure access control
- **Smooth Scrolling**: Navigation with active highlighting
- **Animated Counters**: Number animations on scroll
- **Form Handling**: Ticket system with email integration
- **Video Fallback**: Graceful degradation if video fails to load
- **Infographics Animations**: Progress bars and circular charts

### CSS Features
- **CSS Variables**: Consistent color theming
- **Flexbox/Grid**: Modern layout techniques
- **Animations**: Smooth transitions and hover effects
- **Backdrop Filters**: Modern glass-morphism effects
- **Responsive Breakpoints**: Mobile-first design

## 📱 Responsive Design

The website is fully responsive with:
- **Mobile**: Single-column layouts, optimized touch targets
- **Tablet**: Adaptive grid systems
- **Desktop**: Full-featured layouts with hover effects

## 🎯 Target Audience

- **ADCRR and Community Supervision Personnel**: Referral system for strategic partnerships
- **Nonprofit Organizations**: Partnership opportunities
- **Volunteers**: Engagement and involvement
- **Donors**: Support and funding opportunities
- **Community Members**: Awareness and education

## 🔄 Future Enhancements

### EHR Integration (Planned)
- Electronic Health Records system
- Secure participant data management
- Progress tracking and reporting
- HIPAA compliance features

### Additional Features
- **Newsletter Signup**: Email marketing integration
- **Donation Portal**: Secure online giving
- **Volunteer Portal**: Application and scheduling system
- **Impact Dashboard**: Real-time statistics and reporting

## 📧 Contact Information

- **Email**: incarcerationrestoration@gmail.com
- **Phone**: (520) 403-5133
- **Website**: [Your domain here]

## 🏗️ Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with variables and animations
- **JavaScript**: Vanilla JS for interactivity
- **FontAwesome**: Icon library
- **Google Fonts**: Inter font family

## 📄 File Structure

```
incarcerationrestoration/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
├── logo.png            # Organization logo
├── circle.png          # Hero section graphic
├── favicon.ico         # Browser favicon
└── README.md           # This documentation
```

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open index.html** in a web browser
3. **Enter password**: "hello" (for development)
4. **Navigate** through the sections
5. **Test the referral form** in the ticket system section

## 🔒 Security Notes

- Password protection is client-side only (for demo purposes)
- Form data is sent via email (no server-side processing)
- Consider implementing proper authentication for production

## 📊 Analytics & Tracking

The website is prepared for analytics integration:
- Email link tracking
- Form submission tracking
- Scroll depth monitoring
- User engagement metrics

---

**Built with ❤️ for the Incarceration Restoration Foundation** 
