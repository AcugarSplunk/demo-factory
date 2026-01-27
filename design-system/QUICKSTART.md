# Quick Start Guide

Get started with the Demo Factory Design System in 5 minutes.

## Option 1: Use the All-in-One Bundle (Recommended for Beginners)

### Step 1: Copy the CSS file
Copy `demo-factory.css` to your project.

### Step 2: Link it in your HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portal</title>
  <link rel="stylesheet" href="path/to/demo-factory.css">
</head>
<body class="df-body">
  <div class="df-container">
    <h1 class="df-heading-xl">
      <span class="df-gradient-text">Hello</span> World
    </h1>
  </div>
</body>
</html>
```

### Step 3: Start using components
Use any of the pre-built components:
- `df-btn df-btn-primary` - Primary buttons
- `df-card` - Content cards
- `df-gradient-text` - Gradient text effect
- See the full list in [README.md](README.md)

## Option 2: Use Separate Files (For Advanced Customization)

### Step 1: Copy both CSS files
- `design-tokens.css` - Design variables
- `components.css` - Component styles

### Step 2: Link them in order
```html
<head>
  <!-- Design tokens must be loaded first -->
  <link rel="stylesheet" href="path/to/design-tokens.css">
  <link rel="stylesheet" href="path/to/components.css">
</head>
```

### Step 3: Customize (optional)
Override design tokens in your own CSS:
```css
:root {
  --df-primary: #your-color;
  --df-font-family: 'Your Font', sans-serif;
}
```

## See It in Action

Open `example.html` in your browser to see all components in action.

## Integration Examples

### Plain HTML
```html
<link rel="stylesheet" href="demo-factory.css">
<button class="df-btn df-btn-primary">Click Me</button>
```

### React
```jsx
import 'demo-factory.css';

function App() {
  return <button className="df-btn df-btn-primary">Click Me</button>;
}
```

### Vue
```vue
<template>
  <button class="df-btn df-btn-primary">Click Me</button>
</template>

<style>
@import 'demo-factory.css';
</style>
```

## Next Steps

1. Read the [full documentation](README.md)
2. Browse the [example page](example.html)
3. Check out the available [design tokens](design-tokens.css)
4. Explore [component styles](components.css)

## Need Help?

- Check the README for detailed documentation
- Look at example.html for usage examples
- All components follow the `df-` prefix convention

That's it! You're ready to build beautiful portals with the Demo Factory design system. 🚀
