# BBQ House 19 - Restaurant Website

A modern, cinematic restaurant website for BBQ House 19 featuring authentic food photography and bold design elements.

## Features

- **Responsive Design**: Mobile-first approach with full responsiveness
- **Interactive Menu**: Dynamic menu with category filtering, search, and quantity selection
- **Order System**: Add items to cart, track quantities, and place orders via phone
- **Food Photography**: Showcases authentic BBQ House 19 dishes
- **Smooth Animations**: Professional animations and transitions
- **Gallery Lightbox**: Interactive image gallery with lightbox functionality
- **Contact Form**: Working contact form with validation
- **Social Integration**: Links to Instagram, Facebook, and TikTok
- **Location Services**: Google Maps integration
- **Modern UI**: Bold, smoky BBQ aesthetic with fire-inspired colors

## Project Structure

```
bbq-house-19/
├── index.html          # Main HTML file
├── css/
│   ├── styles.css      # Main styles and design system
│   └── animations.css  # Animation effects and transitions
├── js/
│   ├── main.js         # Core JavaScript functionality
│   └── menu.js         # Menu system and data
├── images/             # Food photography and assets
│   └── gallery/        # Additional gallery images
├── server.js           # Node.js Express server (optional)
├── package.json        # NPM dependencies
└── start-server.bat    # Windows batch file to start server
```

## Getting Started

### Option 1: Direct Browser Opening (Recommended)
Simply double-click `index.html` or run:
```bash
explorer index.html
```

### Option 2: Local Server
If you have Node.js installed:

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Visit `http://localhost:8000`

### Option 3: Python Server
If you have Python installed:
```bash
python -m http.server 8000
```

## Design Elements

### Color Palette
- **Deep Charcoal**: `#1a1a1a` (backgrounds)
- **Dark Wood Brown**: `#3d2914` (accents)
- **Fire Red**: `#e63946` (highlights)
- **Flame Orange**: `#f77f00` (buttons)
- **Warm White**: `#f8f9fa` (text)

### Typography
- **Headlines**: Montserrat (bold, modern)
- **Body Text**: Open Sans (clean, readable)

### Key Sections
1. **Hero Section**: Full-screen food slideshow with overlay text
2. **About**: Brand story with feature cards
3. **Menu**: Interactive categorized menu with pricing
4. **Gallery**: Masonry grid with lightbox
5. **Contact**: Location, hours, and contact form
6. **Footer**: Navigation and social links

## Customization

### Menu Items
Edit the menu data in `js/menu.js` to update prices and items.

### Images
Replace images in the `images/` folder with your own food photography.

### Colors
Modify CSS custom properties in `css/styles.css`:
```css
:root {
    --fire-red: #e63946;
    --flame-orange: #f77f00;
    /* ... */
}
```

### Content
Update text content directly in `index.html`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance Features

- Lazy loading for images
- Optimized CSS and JavaScript
- Responsive images
- Efficient animations
- Mobile-first design

## License

This project is proprietary to BBQ House 19.

## Support

For technical support or customization requests, please contact the development team.