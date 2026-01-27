# Demo Factory

A customizable marketing portal for showcasing Cisco + Splunk demos with a reusable design system.

## 🎨 Design System (NEW!)

**Want to use Demo Factory design guides in your own portal?**

The Demo Factory design system is now available as a standalone, reusable package! Use our design tokens, components, and styles in any web portal or application.

### Quick Start

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <link rel="stylesheet" href="design-system/demo-factory.css">
</head>
<body class="df-body">
  <div class="df-container">
    <h1 class="df-heading-xl">
      <span class="df-gradient-text">Hello</span> World
    </h1>
    <button class="df-btn df-btn-primary">Get Started</button>
  </div>
</body>
</html>
```

### Documentation

- **[Quick Start Guide](design-system/QUICKSTART.md)** - Get started in 5 minutes
- **[Complete Documentation](design-system/README.md)** - Full design system guide
- **[Live Example](design-system/example.html)** - See all components in action

### What's Included

- ✅ **Design Tokens** - Colors, typography, spacing, shadows, and more
- ✅ **Pre-built Components** - Buttons, cards, layouts, typography
- ✅ **Responsive Design** - Mobile-first and fully responsive
- ✅ **Accessibility** - WCAG 2.1 AA compliant
- ✅ **Easy Customization** - Override CSS variables for your brand
- ✅ **Framework Agnostic** - Works with React, Vue, plain HTML, or any framework

### Features

- 🎨 Beautiful gradient text and button effects
- 🌈 Vibrant color palette (orange, pink, violet)
- 📦 Available as single file or modular components
- 🚀 Zero JavaScript dependencies
- 💻 Modern CSS with custom properties
- 📱 Mobile-responsive out of the box

## 📂 Project Structure

```
demo-factory/
├── design-system/          # Reusable design system (NEW!)
│   ├── demo-factory.css   # All-in-one bundle
│   ├── design-tokens.css  # Design variables
│   ├── components.css     # Component styles
│   ├── example.html       # Live examples
│   ├── README.md          # Full documentation
│   ├── QUICKSTART.md      # Quick start guide
│   └── package.json       # NPM package config
├── marketing-portal/       # Interactive demo portal
│   ├── index.html         # Customization UI
│   ├── styles.css         # Portal styles
│   ├── scripts.js         # Portal logic
│   └── demos.json         # Demo database
├── Assets/                 # Images and logos
└── demo.html              # Generated demo page

```

## 🚀 Marketing Portal

The marketing portal allows you to customize branding and select demos to showcase. Visit `marketing-portal/index.html` to:

- Upload custom logos
- Change colors and fonts
- Select and reorder demos
- Generate a customized demo.html file

See [marketing-portal/README.md](marketing-portal/README.md) for details.

## 🛠️ Usage

### Using the Design System in Your Project

**Option 1: Copy Files**
```bash
# Copy the entire design system folder to your project
cp -r design-system/ /path/to/your/project/
```

**Option 2: Direct Link** (for quick prototyping)
```html
<link rel="stylesheet" href="https://raw.githubusercontent.com/AcugarSplunk/demo-factory/main/design-system/demo-factory.css">
```

**Option 3: NPM Package** (coming soon)
```bash
npm install @demo-factory/design-system
```

### Customizing the Design System

Override CSS variables to match your brand:

```css
:root {
  /* Custom colors */
  --df-primary: #0b6efd;
  --df-secondary: #1e293b;
  
  /* Custom font */
  --df-font-family: 'Your Font', sans-serif;
  
  /* Custom spacing */
  --df-spacing-lg: 24px;
}
```

## 📖 Examples

### Basic Page
```html
<body class="df-body">
  <div class="df-container">
    <h1 class="df-heading-xl">
      <span class="df-gradient-text">Demo</span> Factory
    </h1>
    <button class="df-btn df-btn-primary">Explore</button>
  </div>
</body>
```

### Card Grid
```html
<div class="df-grid df-grid-auto">
  <div class="df-card">
    <h3>Card 1</h3>
    <img class="df-thumbnail" src="demo.png" alt="Demo">
  </div>
  <div class="df-card">
    <h3>Card 2</h3>
    <img class="df-thumbnail" src="demo2.png" alt="Demo">
  </div>
</div>
```

See [design-system/example.html](design-system/example.html) for more examples.

## 🎯 Use Cases

The design system is perfect for:

- **Marketing portals** - Showcase products and demos
- **Documentation sites** - Consistent branded documentation
- **Landing pages** - Quick, beautiful landing pages
- **Internal tools** - Consistent UI across internal applications
- **Prototypes** - Rapid prototyping with pre-built components

## 🤝 Contributing

Contributions are welcome! The design system is built with:

- Pure CSS (no preprocessors required)
- CSS custom properties for theming
- Modern CSS features (Grid, Flexbox)
- Mobile-first responsive design

## 📄 License

MIT License - feel free to use in your own projects!

## 🔗 Links

- [Design System Documentation](design-system/README.md)
- [Quick Start Guide](design-system/QUICKSTART.md)
- [Marketing Portal Guide](marketing-portal/README.md)
- [Live Example](design-system/example.html)

---

**Built with ❤️ for the Cisco + Splunk Demo Factory**
