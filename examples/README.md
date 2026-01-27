# Integration Examples

This directory contains practical examples showing how to integrate the Demo Factory Design System into your own portals.

## Available Examples

### simple-portal.html
A complete example showing how to build a portal using the Demo Factory Design System. This demonstrates:
- Importing the design system CSS
- Using logo components
- Creating hero sections with gradient text
- Building card grids
- Adding call-to-action sections
- Implementing buttons and layouts

## How to View Examples

### Option 1: Open directly in browser
Simply open any HTML file in your web browser (double-click or drag-and-drop).

### Option 2: Use a local server
```bash
# From the repository root
python3 -m http.server 8000

# Then visit: http://localhost:8000/examples/simple-portal.html
```

## Creating Your Own Portal

1. **Copy the structure** from `simple-portal.html`
2. **Import the design system CSS**:
   ```html
   <link rel="stylesheet" href="../design-system/demo-factory.css">
   ```
3. **Use the pre-built classes** (all start with `df-` prefix)
4. **Customize as needed** by overriding CSS variables

See the [Design System Documentation](../design-system/README.md) for complete component reference.
