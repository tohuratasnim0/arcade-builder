# <img src="assets/logo.png" width="40" height="40" valign="middle"> Arcade Builder

[![WordPress Version](https://img.shields.io/badge/WordPress-6.5%2B-blue.svg)](https://wordpress.org/download/)
[![PHP Version](https://img.shields.io/badge/PHP-7.2%2B-8892bf.svg)](https://www.php.net/)
[![License](https://img.shields.io/badge/License-GPL%202.0-orange.svg)](https://www.gnu.org/licenses/gpl-2.0.html)

**Arcade Builder** is a professional Gutenberg block toolkit designed to give you full creative control over your WordPress layouts. Built with a focus on performance, interactivity, and modern standards, it allows you to build stunning, high-end interfaces directly within the WordPress Block Editor.

---

## 🚀 Key Features

- **Built for Modern WordPress**: Optimized for WordPress 6.5+ using the latest Block API v3 and Interactivity API.
- **Interactivity API Support**: Experience smooth, client-side interactions without the bloat of traditional jQuery-heavy plugins.
- **Semantic HTML**: Full control over HTML tags (section, article, aside, etc.) for better SEO and accessibility.
- **Developer-First Architecture**: Clean, modular code-base using modern build tools (`@wordpress/scripts`).
- **Translation Ready**: Fully internationalized and ready to be localized into any language.

---

## 🛠 Included Blocks

Arcade Builder currently features a suite of high-performance blocks:

### 📦 Power Container
The ultimate layout foundation. A versatile container block with advanced layout controls, semantic HTML tag selection, spacing, and full color/gradient support.
- **InnerBlocks Support**: Nest any block inside.
- **Advanced Spacing**: Control padding, margin, and block gap with precision.
- **Custom Tags**: Choose from `div`, `section`, `article`, `aside`, `main`, `header`, or `footer`.

### ✍️ Retro Heading
A striking dual-tone heading designed for maximum visual impact.
- **Animated Gradients**: Optional flowing gradient effects for a futuristic look.
- **Text Stroke**: Add customizable strokes to your titles.
- **Responsive Typography**: Full control over font size, weight, and spacing.

### 🔢 Score Counter
An interactive count-up counter that brings your statistics to life.
- **Scroll-Triggered**: Animations start exactly when they enter the viewport.
- **Health Bar Sync**: Optional progress bar that animates in sync with the counter.
- **Prefix/Suffix**: Support for currency, percentages, and custom labels.

### 📑 Stage Accordion
A sleek, interactive accordion for FAQs and structured content.
- **Grid Transitions**: Smooth, performant opening/closing animations using CSS Grid.
- **Searchable FAQ**: Optional SEO-friendly schema support.

### 🕹️ Joystick Slider
A modern, touch-friendly carousel for galleries and featured content.
- **3D Coverflow**: Stunning 3D transition effects.
- **Touch-Swipe**: Fully optimized for mobile devices.
- **Dot Navigation**: Retro-style pixel-dot indicators.

---

## ⚙️ Requirements

To use Arcade Builder, ensure your environment meets the following:

- **WordPress**: 6.5 or higher
- **PHP**: 7.2 or higher
- **Browser**: Modern browsers (Chrome, Firefox, Safari, Edge)

---

## 📦 Installation

1. Download the latest release.
2. Upload the `arcade-builder` folder to your `/wp-content/plugins/` directory.
3. Activate the plugin through the **Plugins** menu in WordPress.
4. Start building! Find the blocks under the **Arcade Builder** category in the block inserter.

---

## 👨‍💻 Development

If you'd like to contribute or customize the plugin, follow these steps:

### Prerequisites
- Node.js & npm installed.

### Setup
1. Clone the repository into your local WordPress plugins folder.
2. Run `npm install` to install dependencies.

### Available Scripts
- `npm run start`: Starts the build process in watch mode for development.
- `npm run build`: Generates the production-ready build in the `build/` directory.
- `npm run format`: Automatically formats the JS and CSS files.
- `npm run lint:js`: Lints the JavaScript files.
- `npm run lint:css`: Lints the SCSS/CSS files.
- `npm run plugin-zip`: Creates a distributable ZIP file of the plugin.

---

## 📜 License

This project is licensed under the **GPL-2.0-or-later**. See the [LICENSE](https://www.gnu.org/licenses/gpl-2.0.html) for more details.

---

## 👥 Credits

Developed with ❤️ by the **Tohura Tasnim**.
