# Text Filter Pro

A Chrome extension that performs intelligent text replacement on YouTube pages for a cleaner viewing experience.

## Features

- **Real-time text replacement** on all YouTube pages
- **Dynamic content monitoring** using MutationObserver
- **Performance optimized** with debounced processing
- **Smart exclusions** - avoids replacing text in input fields and editable areas
- **YouTube SPA support** - handles single-page app navigation
- **Simple interface** showing extension status

## Text Replacements

The extension performs the following case-sensitive replacements:

- "Private Parts" → "YKW"
- "Private parts" → "YKW"  
- "private parts" → "ykw"

## Installation Instructions

### Method 1: Developer Mode (Recommended for local development)

1. **Download or clone** this extension to your computer
2. **Open Chrome** and navigate to `chrome://extensions/`
3. **Enable Developer Mode** by toggling the switch in the top right corner
4. **Click "Load unpacked"** button
5. **Select the extension folder** (the folder containing `manifest.json`)
6. **The extension is now installed** and will show up in your extensions list

### Method 2: Chrome Web Store (When published)

1. Visit the Chrome Web Store page for Text Filter Pro
2. Click "Add to Chrome"
3. Confirm by clicking "Add extension"

## Usage

1. **Visit YouTube** - The extension automatically activates on `*.youtube.com` domains
2. **Browse normally** - Text replacements happen automatically in real-time
3. **Check status** - Click the extension icon to see that it's active
4. **No configuration needed** - The extension works immediately after installation

## Technical Details

### Performance Features
- **Debounced processing** to prevent excessive DOM manipulation
- **TreeWalker API** for efficient text node traversal  
- **Smart element exclusion** to avoid processing input fields
- **Mutation batching** to handle multiple DOM changes efficiently

### Compatibility
- **Chrome Extensions Manifest V3**
- **Modern Chrome browsers** (version 88+)
- **YouTube's single-page application** architecture

### Permissions
- **No special permissions required**
- **Content script only** runs on YouTube domains
- **No data collection or external requests**

## File Structure

```
├── manifest.json       # Extension configuration
├── content.js         # Main content script with replacement logic
├── popup.html         # Extension popup interface
├── icon16.png         # 16x16 icon
├── icon48.png         # 48x48 icon
├── icon128.png        # 128x128 icon
└── README.md          # This file
```

## Troubleshooting

### Extension Not Working
1. **Check if enabled** in `chrome://extensions/`
2. **Reload YouTube** pages after installation
3. **Check Developer Console** for any error messages

### Replacements Not Appearing
1. **Verify you're on YouTube** (*.youtube.com domains only)
2. **Wait a moment** - some content loads dynamically
3. **Try refreshing** the page

### Performance Issues
1. The extension is optimized for performance with debounced processing
2. If you notice slowdowns, try **disabling other extensions** temporarily
3. **Clear browser cache** if issues persist

## Development

To modify the extension:

1. **Edit the source files** as needed
2. **Go to** `chrome://extensions/`
3. **Click the refresh icon** on the Text Filter Pro card
4. **Reload YouTube** to see changes

## Privacy

This extension:
- ✅ **Runs locally only** - no data sent to external servers
- ✅ **No tracking or analytics**
- ✅ **No data collection**
- ✅ **Open source** - you can inspect all code

## Support

If you encounter any issues:
1. **Check the troubleshooting section** above
2. **Inspect the browser console** for error messages
3. **Try disabling/re-enabling** the extension
4. **Restart Chrome** if problems persist

## License

This project is provided as-is for educational and personal use.