# Praneet Singh - Personal Portfolio Website

A clean, responsive, and visually stunning developer portfolio website built using standard HTML5, CSS3, and modern vanilla JavaScript. Specifically designed for a B.Tech student and aspiring software developer to showcase academics, competitive programming skills, frontend projects, and contact info.

---

## 📁 File Structure

```text
personal-portfolio/
├── index.html        # Main markup using semantic HTML5 tags
├── style.css         # Custom layout, styling, and glassmorphic UI variables
├── script.js         # Interactive triggers, scrolling highlighters, and form mock submissions
├── README.md         # This comprehensive documentation and deployment guide
└── assets/
    └── profile.png   # Profile avatar placeholder image
```

---

## 🎨 Design Theme & Aesthetics

This portfolio utilizes:
1. **Dark/Slate Color Scheme**: Emphasizes content readability, modern design styling, and reduced eye strain.
2. **Glassmorphism**: Soft glass-like borders (`rgba` colors) and heavy blurring (`backdrop-filter`) for interactive card layers.
3. **Accent Gradients**: Rich indigo-to-violet linear gradients highlight active elements, hover highlights, progress indicators, and call-to-actions.
4. **Fluid Micro-Animations**: Interactive hover transforms, menu drawer transitions, dynamic progress bar indicators, and element scroll fades.

---

## 📷 Customization Instructions

### 1. Replacing the Profile Image
Currently, the portfolio utilizes a high-quality generated digital illustration (`assets/profile.png`). To use your own photo:
1. Save your photo in the `assets/` folder (we recommend square aspect ratio e.g., `500x500px` pixels, in `.png` or `.jpg` formats).
2. If your photo is named differently, update the `<img src="assets/profile.png" ...>` tags inside your `index.html` (lines 52 and 76) to point to your new file name.

### 2. Updating your Resume
The "Download Resume" CTA button is set to download the avatar image for demonstration purposes:
1. Save your resume PDF file into the `assets/` folder (e.g., `Praneet_Singh_Resume.pdf`).
2. Update the Resume link tag in `index.html` (line 55):
   ```html
   <a href="assets/Praneet_Singh_Resume.pdf" download="Praneet_Singh_Resume.pdf" class="btn btn-tertiary">
       <i class="fa-solid fa-download"></i> Resume
   </a>
   ```

---

## 🚀 Deployment Guides

### Option A: GitHub Pages (Recommended & Free)
GitHub Pages is perfect for hosting static websites (HTML/CSS/JS) directly from your repository:

1. Create a new public repository on GitHub (e.g., named `portfolio`).
2. Initialize Git locally and push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: portfolio files"
   git branch -M main
   git remote add origin https://github.com/YOUR-GITHUB-USERNAME/portfolio.git
   git push -u origin main
   ```
3. On GitHub, navigate to your repository **Settings** tab.
4. Locate the **Pages** section on the left sidebar.
5. Under **Build and deployment**, set the source branch to **main** (and the directory `/root`) and click **Save**.
6. In a minute, GitHub will output your live URL: `https://YOUR-GITHUB-USERNAME.github.io/portfolio/`.

---

### Option B: Netlify (Drag-and-Drop or Git Linked)
Netlify provides instant builds and custom domains:

#### Quick Drag-and-Drop Method:
1. Visit [app.netlify.com](https://app.netlify.com) and create a free account.
2. Open your local system file explorer and select the directory containing your project.
3. Drag and drop the **entire** `personal-portfolio` folder directly into the Netlify "Deploy" drag box.
4. Your site will compile and go live immediately. Netlify will assign a customizable random subdomain (e.g. `yourname.netlify.app`).

#### Continuous Deployment Method:
1. Connect your Github Account to Netlify.
2. Choose your `portfolio` repository.
3. Leave build settings empty (since it's plain HTML/CSS/JS without build steps).
4. Click **Deploy Site**. Every time you commit and push to Github, your live site will update automatically!

---

## 🔮 Future Enhancements (Suggestions)
- **Dark/Light Mode Toggle**: Implement a theme switcher to allow user preferences.
- **Dynamic API Integrations**: Integrate Codeforces / CodeChef API to dynamically display your CP ratings and solved count.
- **Blog Section**: Write markdown articles or code snippets as you learn new B.Tech topics.
- **Interactive Terminal Widget**: A retro style command line widget allowing users to type "help", "skills", or "clear" to print portfolio sections.
