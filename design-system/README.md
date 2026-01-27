# Demo Factory Design System

A reusable design system for creating consistent, beautiful web portals with the Demo Factory brand.

## Overview

This design system provides a complete set of design tokens, component styles, and utilities that can be used in any web portal or application. It's built with CSS custom properties (CSS variables) for easy customization and theming.

## Quick Start

### 1. Basic Usage

Include the CSS files in your HTML:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portal</title>
  
  <!-- Import Design System -->
  <link rel="stylesheet" href="path/to/design-system/design-tokens.css">
  <link rel="stylesheet" href="path/to/design-system/components.css">
</head>
<body class="df-body">
  <div class="df-container">
    <h1 class="df-heading-xl">
      <span class="df-gradient-text">Welcome</span> to My Portal
    </h1>
    <p class="df-text-muted">Built with Demo Factory Design System</p>
  </div>
</body>
</html>
```

### 2. Single File Usage

For simplicity, you can use the all-in-one bundle:

```html
<link rel="stylesheet" href="path/to/design-system/demo-factory.css">
```

## Design Tokens

### Colors

The design system uses a vibrant color palette inspired by Cisco + Splunk branding:

```css
--df-color-orange: #ffb300;   /* Primary brand color */
--df-color-pink: #f72ea7;     /* Secondary brand color */
--df-color-violet: #7e57c2;   /* Accent color */
```

**Usage Example:**
```css
.my-element {
  color: var(--df-primary);
  background: var(--df-gradient-primary);
}
```

### Typography

**Font Family:**
```css
--df-font-family: 'Lexend', Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
```

**Font Sizes:**
- `--df-font-size-sm`: 0.85rem (small text)
- `--df-font-size-md`: 0.95rem (medium text)
- `--df-font-size-lg`: 1.05rem (large text)
- `--df-font-size-xl`: Responsive (16px - 22px)
- `--df-font-size-2xl`: Responsive (36px - 64px)

**Font Weights:**
- `--df-font-weight-normal`: 400
- `--df-font-weight-semibold`: 600
- `--df-font-weight-bold`: 700
- `--df-font-weight-black`: 800

### Spacing

```css
--df-spacing-xs: 4px;
--df-spacing-sm: 8px;
--df-spacing-md: 12px;
--df-spacing-lg: 18px;
--df-spacing-xl: 24px;
--df-spacing-2xl: 36px;
--df-spacing-3xl: 48px;
```

### Border Radius

```css
--df-radius-sm: 6px;
--df-radius-md: 8px;
--df-radius-lg: 12px;
--df-radius-xl: 14px;
```

### Shadows

```css
--df-shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.25);
--df-shadow-md: 0 8px 20px rgba(2, 6, 23, 0.6);
--df-shadow-lg: 0 10px 30px rgba(0, 0, 0, 0.5);
```

## Components

### Typography Components

**Gradient Text:**
```html
<h1 class="df-heading-xl">
  <span class="df-gradient-text">Demo</span> Factory
</h1>
```

**Headings:**
```html
<h1 class="df-heading-xl">Extra Large Heading</h1>
<h2 class="df-heading-lg">Large Heading</h2>
<p class="df-text-muted">Muted text for subtitles</p>
```

### Buttons

**Primary Button:**
```html
<button class="df-btn df-btn-primary">Click Me</button>
```

**Secondary Button:**
```html
<button class="df-btn df-btn-secondary">Learn More</button>
```

### Cards

**Standard Card:**
```html
<div class="df-card">
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</div>
```

**Simple Card:**
```html
<div class="df-card-simple">
  <h3>Simple Card</h3>
  <p>With backdrop blur effect</p>
</div>
```

### Logos

**Logo Display:**
```html
<div class="df-logos">
  <img class="df-logo" src="logo1.png" alt="Logo 1">
  <span class="df-plus-icon">+</span>
  <img class="df-logo df-logo-sm" src="logo2.png" alt="Logo 2">
</div>
```

### Images

**Thumbnail with Hover Effect:**
```html
<img class="df-thumbnail" src="demo.png" alt="Demo">
```

**Small Thumbnail:**
```html
<img class="df-thumbnail-sm" src="preview.png" alt="Preview">
```

### Layout

**Container:**
```html
<div class="df-container">
  <!-- Content centered with max-width -->
</div>
```

**Grid Layout:**
```html
<div class="df-grid df-grid-auto">
  <div class="df-card">Card 1</div>
  <div class="df-card">Card 2</div>
  <div class="df-card">Card 3</div>
</div>
```

**Flex Layout:**
```html
<div class="df-flex df-flex-center">
  <div>Item 1</div>
  <div>Item 2</div>
</div>

<div class="df-flex df-flex-between">
  <div>Left</div>
  <div>Right</div>
</div>
```

## Customization

### Override Colors

You can customize the design system by overriding CSS variables:

```css
:root {
  /* Custom brand colors */
  --df-primary: #0b6efd;
  --df-secondary: #1e293b;
  
  /* Custom background gradient */
  --df-gradient-bg: linear-gradient(135deg, #1e293b 0%, #1e293b 60%, #0b6efd 98%, #0b6efd 100%);
}
```

### Override Typography

```css
:root {
  --df-font-family: 'Your Font', sans-serif;
  --df-font-size-base: 18px;
}
```

## Advanced Usage

### Using with CSS Preprocessors

The design system works great with SCSS/SASS:

```scss
@import 'design-system/design-tokens.css';
@import 'design-system/components.css';

.my-custom-component {
  background: var(--df-gradient-primary);
  padding: var(--df-spacing-lg);
  border-radius: var(--df-radius-lg);
  
  &:hover {
    box-shadow: var(--df-shadow-lg);
  }
}
```

### Using with JavaScript

Access design tokens in JavaScript:

```javascript
// Get computed CSS variable value
const primaryColor = getComputedStyle(document.documentElement)
  .getPropertyValue('--df-primary');

// Set CSS variable dynamically
document.documentElement.style.setProperty('--df-primary', '#ff0000');
```

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- IE11: ⚠️ Requires CSS variable polyfill

## Accessibility

The design system follows WCAG 2.1 AA guidelines:

- Focus states on all interactive elements
- Sufficient color contrast ratios
- Support for `prefers-reduced-motion`
- Semantic HTML structure

## Examples

### Complete Page Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo Portal</title>
  <link rel="stylesheet" href="design-system/design-tokens.css">
  <link rel="stylesheet" href="design-system/components.css">
</head>
<body class="df-body">
  <div class="df-container">
    <!-- Header -->
    <div class="df-logos">
      <img class="df-logo" src="Assets/Cisco logo blue.png" alt="Cisco">
      <span class="df-plus-icon">+</span>
      <img class="df-logo df-logo-sm" src="Assets/Splunklogo.png" alt="Splunk">
    </div>
    
    <!-- Title -->
    <h1 class="df-heading-xl">
      <span class="df-gradient-text">Demo</span> Factory
    </h1>
    <p class="df-text-muted">Explore our curated collection of demonstrations</p>
    
    <!-- Content Grid -->
    <div class="df-grid df-grid-auto">
      <div class="df-card">
        <h3 class="df-heading-lg">Demo 1</h3>
        <img class="df-thumbnail" src="demo1.png" alt="Demo 1">
        <button class="df-btn df-btn-primary">View Demo</button>
      </div>
      
      <div class="df-card">
        <h3 class="df-heading-lg">Demo 2</h3>
        <img class="df-thumbnail" src="demo2.png" alt="Demo 2">
        <button class="df-btn df-btn-primary">View Demo</button>
      </div>
      
      <div class="df-card">
        <h3 class="df-heading-lg">Demo 3</h3>
        <img class="df-thumbnail" src="demo3.png" alt="Demo 3">
        <button class="df-btn df-btn-primary">View Demo</button>
      </div>
    </div>
  </div>
</body>
</html>
```

## Integration with Other Frameworks

### React Example

```jsx
import 'design-system/design-tokens.css';
import 'design-system/components.css';

function MyComponent() {
  return (
    <div className="df-container">
      <h1 className="df-heading-xl">
        <span className="df-gradient-text">Welcome</span> to React
      </h1>
      <button className="df-btn df-btn-primary">
        Get Started
      </button>
    </div>
  );
}
```

### Vue Example

```vue
<template>
  <div class="df-container">
    <h1 class="df-heading-xl">
      <span class="df-gradient-text">Welcome</span> to Vue
    </h1>
    <button class="df-btn df-btn-primary">
      Get Started
    </button>
  </div>
</template>

<style>
@import 'design-system/design-tokens.css';
@import 'design-system/components.css';
</style>
```

## Support

For questions, issues, or contributions:
- Check the examples in this repository
- Review the CSS files for all available tokens and components
- Open an issue on GitHub

## License

This design system is part of the Demo Factory project and follows the same license.

---

**Version:** 1.0.0  
**Last Updated:** January 2026
