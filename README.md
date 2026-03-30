# 🔍 The Riddle Hunt

A QR-based riddle hunt game — clean, frontend-only, deployable on Vercel.

---

## 📁 File Structure

```
riddle-hunt/
├── index.html      ← Main HTML shell
├── style.css       ← All styles (parchment/torch aesthetic)
├── riddles.js      ← All riddle sets (edit this to customize)
├── app.js          ← Game logic
├── vercel.json     ← Vercel routing config
└── README.md
```

---

## 🚀 Running Locally

No build step needed — pure HTML/CSS/JS.

**Option 1: VS Code Live Server**
1. Open the folder in VS Code
2. Right-click `index.html` → "Open with Live Server"

**Option 2: Python HTTP Server**
```bash
cd riddle-hunt
python3 -m http.server 8080
# Open http://localhost:8080/?set=1
```

**Option 3: Node http-server**
```bash
npx http-server . -p 8080
# Open http://localhost:8080/?set=1
```

---

## 🌐 Deploying on Vercel

### Method 1: Drag & Drop (Easiest)
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"** → **"Browse"**
3. Drag the `riddle-hunt/` folder into the upload area
4. Click **Deploy** — done!

### Method 2: GitHub (Recommended)
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **"Add New Project"**
3. Import your GitHub repo
4. Vercel auto-detects it as a static site (no settings needed)
5. Click **Deploy**

Your app will be live at something like:  
`https://riddle-hunt-xyz.vercel.app`

---

## 🔗 URL Structure

Each riddle set is selected by a query parameter:

| URL | Set |
|-----|-----|
| `/?set=1` | Quest of the Ancient Scrolls |
| `/?set=2` | The Forest of Riddles |
| `/?set=3` | The Stargazer's Challenge |
| `/?set=4` | Mystic Market Maze |
| `/?set=5` | The Scholar's Trial |
| `/?set=6` | The Final Gauntlet |

---

## 📱 QR Code Generation

To generate a QR code for each set:
1. Go to [qr-code-generator.com](https://www.qr-code-generator.com)
2. Enter your deployed URL with the `?set=N` parameter  
   e.g. `https://your-app.vercel.app/?set=3`
3. Download and print the QR code

---

## ✏️ Customizing Riddles

Open `riddles.js` and edit the `RIDDLE_SETS` object:

```js
1: {
  name: "Your Quest Name",
  congrats: "Custom congratulations message!",
  riddles: [
    {
      question: "Your riddle question here?",
      answer: "answer"   // Case-insensitive, trimmed automatically
    },
    // Add more...
  ]
}
```

**Tips:**
- Answers are checked case-insensitively
- Flexible matching: if the answer *includes* the input or vice versa, it counts
- Add more sets by adding keys `7:`, `8:`, etc.

---

## 🎨 Answer Matching Logic

The app uses flexible matching:
```js
rawValue === correctAnswer           // exact match
|| correctAnswer.includes(rawValue)  // answer contains input
|| rawValue.includes(correctAnswer)  // input contains answer
```

This means "clock" matches "clock", "the clock", or "a clock".

---

## 📦 No Dependencies

- No npm, no build tools, no frameworks
- Google Fonts loaded via CDN (internet required)
- Works on all modern browsers
