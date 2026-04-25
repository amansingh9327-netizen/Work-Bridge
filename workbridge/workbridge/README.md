# WorkBridge 🔗
## Connect. Work. Grow.

A full-featured service marketplace platform connecting skilled workers with employers across India.

---

## 📁 Project Structure

```
workbridge/
├── index.html          ← Main file (open this in browser)
├── css/
│   └── style.css       ← All styles & design system
├── js/
│   └── app.js          ← All logic, data & interactions
└── README.md
```

---

## 🚀 How to Run

### Option 1 — Direct Open
Just double-click `index.html` — it works without any server.

### Option 2 — VS Code Live Server (recommended)
1. Open the `workbridge/` folder in VS Code
2. Install the **Live Server** extension (by Ritwick Dey)
3. Right-click `index.html` → **Open with Live Server**
4. Visit `http://localhost:5500`

---

## 🎨 Design System

| Variable | Value |
|---|---|
| Primary Font | Syne (display) |
| Body Font | DM Sans |
| Accent Color | #f5c518 (yellow) |
| Background | #fafaf8 (off-white) |
| Border Style | 2px solid #0a0a0a |
| Shadow | 4px 4px 0px #0a0a0a |

---

## 📄 Pages

| Page | Description |
|---|---|
| **Home** | Hero, service categories, top workers, reviews, CTA |
| **Browse Workers** | Filterable worker listing with booking |
| **How It Works** | Step-by-step guide + FAQ |
| **Register** | Employer / Worker registration form with role toggle |
| **Payment** | Checkout with UPI, card, netbanking, cash |

---

## 🔧 Customization

### Add more workers
In `js/app.js`, add to the `workers` array:
```js
{ emoji:'🌿', name:'Your Name', role:'Gardener', rating:'4.8', reviews:55, exp:'3 yrs', rate:'₹200/hr', badge:'New', city:'Delhi' },
```

### Add more services
In `js/app.js`, add to the `services` array:
```js
{ icon:'🚿', name:'Plumber', sub:'Pipe & Drain', count:'200+' },
```

### Change colors
In `css/style.css`, edit the `:root` variables:
```css
--yellow: #f5c518;   /* Accent color */
--black: #0a0a0a;    /* Dark color */
--white: #fafaf8;    /* Background */
```

---

## 🛠️ Tech Stack
- Pure HTML5, CSS3, Vanilla JavaScript
- No frameworks, no build tools required
- Google Fonts (Syne + DM Sans)
- Works offline after fonts load

---

## 📱 Responsive
- Desktop: Full layout with hero visual
- Tablet: Adapted grid
- Mobile: Single column, hamburger menu

---

Built as a Minor Project | WorkBridge © 2025
