# Images Directory

## Structure

```
images/
├── projects/       # Project screenshots and thumbnails
└── README.md       # This file
```

## Usage

### Project Images

Place project screenshots in the `projects/` directory with the following naming convention:

- **Format**: `{project-id}.{extension}`
- **Recommended size**: 1200x630px (2:1 ratio for optimal display)
- **Supported formats**: `.png`, `.jpg`, `.webp`

**Examples**:
- `ai-1.png` - Screenshot for project with id "ai-1"
- `fs-1.jpg` - Screenshot for project with id "fs-1"
- `ml-sentiment-analyzer.webp` - Screenshot for ML sentiment analyzer project

### Referencing in JSON

Update your project entries in `src/app/data/projects.json`:

```json
{
  "id": "ai-1",
  "title": "AI Project",
  "image": "assets/images/projects/ai-1.png",
  ...
}
```

### Best Practices

1. **Optimize images** before adding them:
   - Use tools like TinyPNG, ImageOptim, or Squoosh
   - Aim for < 200KB per image

2. **Use WebP format** when possible for better compression

3. **Provide fallbacks** in your project data if image might be missing

4. **Naming**: Use lowercase with hyphens (kebab-case)
