# Zaul's Circumcision Invitation 🎮

A Minecraft-themed interactive invitation website for Zaul's special day!

## Features ✨

- 🎨 **Minecraft Theme** - Pixelated design with Minecraft colors and elements
- 🎵 **Background Music** - Toggleable Minecraft-style 8-bit music (Press M)
- ⏰ **Countdown Timer** - Live countdown to the event
- 📊 **Animated Stats** - Counter animations for Zaul's stats
- 🖼️ **Filterable Gallery** - Interactive gallery with category filters
- 💌 **Send a Wish** - Modal to send heartfelt messages
- 🎁 **Gift Options** - Bank transfer, e-wallet, and QR code options
- 📝 **RSVP Form** - Interactive form with celebration animation
- 🎮 **Interactive Elements**:
  - Floating particles
  - Animated Steve character
  - Hover effects on cards
  - Smooth scroll navigation
  - Mobile responsive design

## Technologies Used 🛠️

- HTML5
- CSS3 (with animations and gradients)
- Vanilla JavaScript
- Google Fonts (Press Start 2P, VT323)

## How to Deploy on GitHub Pages 🚀

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name it `zauls-circumcision` (or any name you prefer)
5. Make it **Public** (required for GitHub Pages)
6. Click "Create repository"

### Step 2: Upload Files

**Option A: Upload via GitHub Web Interface**

1. In your new repository, click "uploading an existing file"
2. Drag and drop all files from this project:
   - `index.html`
   - `css/` folder (with `style.css`)
   - `js/` folder (with `script.js`)
3. Click "Commit changes"

**Option B: Upload via Git Command Line**

```bash
# Clone your repository
git clone https://github.com/YOUR_USERNAME/zauls-circumcision.git
cd zauls-circumcision

# Copy all project files here, then:
git add .
git commit -m "Initial commit: Minecraft-themed invitation"
git push origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Scroll down to **Pages** (left sidebar)
4. Under **Source**, select **Deploy from a branch**
5. Under **Branch**, select **main** and **/ (root)**
6. Click **Save**

### Step 4: Access Your Website

After 1-2 minutes, your website will be live at:
```
https://YOUR_USERNAME.github.io/zauls-circumcision/
```

## Customization 🎨

### Update Event Details

Edit `index.html` and update:
- Date in the countdown timer (`js/script.js` line 15)
- Event date, time, and venue in the Event Details section
- Bank/e-wallet details in the Gift Modal

### Add Real Images

Replace the placeholder emojis in the Gallery section with actual images:

```html
<div class="gallery-item" data-category="minecraft">
    <img src="path/to/your/image.jpg" alt="Description">
    <div class="gallery-overlay">
        <span>Your Title</span>
    </div>
</div>
```

### Change Colors

Edit `css/style.css` and modify the CSS variables at the top:

```css
:root {
    --mc-green: #5B8C3E;      /* Main green color */
    --mc-green-light: #7CB342; /* Light green */
    --mc-diamond: #4DD0E1;     /* Diamond blue */
    /* ... more colors ... */
}
```

## File Structure 📁

```
zauls-circumcision/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles and animations
├── js/
│   └── script.js       # All interactive features
└── README.md           # This file
```

## Browser Support 🌐

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Keyboard Shortcuts ⌨️

- **M** - Toggle background music
- **ESC** - Close modals

## Credits 🙏

- Minecraft is a trademark of Mojang Studios
- Fonts: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) & [VT323](https://fonts.google.com/specimen/VT323)
- Built with ❤️ for Zaul's special day

---

**Made for Zaul's Circumcision Celebration** 🎉
