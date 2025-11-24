# Livenza Automation Website

A modern, responsive website for Livenza Automation - Smart Home Solutions.

## Features

- ✨ Beautiful teal-themed design matching your brand
- 🎨 Smooth animations and transitions
- 📱 Fully responsive (mobile, tablet, desktop)
- 🚀 Fast and optimized
- 💫 Interactive product cards
- 📧 Contact form section

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Extract the folder
2. Open terminal/command prompt in the project folder
3. Run these commands:

```bash
npm install
```

### Running the Website

```bash
npm start
```

The website will open automatically at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
livenza-website/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main website component
│   ├── index.js        # Entry point
│   └── index.css       # Styles with Tailwind
├── package.json        # Dependencies
├── tailwind.config.js  # Tailwind configuration
└── README.md          # This file
```

## Customization

### Updating Products
Edit the `products` object in `src/App.js` (around line 40)

### Changing Colors
Edit `tailwind.config.js` to modify the teal color scheme

### Contact Information
Update contact details in `src/App.js` (search for "Contact Information")

## Technologies Used

- React 18
- Tailwind CSS 3
- Lucide React (icons)
- Modern CSS animations

## Support

For issues or questions, contact:
- Ritesh Kanakia: +91 81693 36355
- Email: ritesh@vijtech.com

---

Built with ❤️ for Livenza Automation
