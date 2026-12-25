# Online Application & Registration Form

A responsive, modern web application built with **HTML5, CSS3, JavaScript, jQuery, and PHP** (no database required).

## Project Structure

- `index.html` — Main registration form page with structured sections (Personal Details, Academic/Course Details, Address & Bio, Agreement).
- `style.css` — Responsive styling for both the form and confirmation receipt, including print/PDF styles (`@media print`).
- `script.js` — jQuery-powered real-time validation, inline error messages, bio character counter, and smooth fade-in animations.
- `submit.php` — PHP POST handler that sanitizes inputs with `htmlspecialchars()` and renders a printable Registration Confirmation card.

---

## Running Locally

### Option 1: PHP Built-in Server (Fastest)
1. Ensure PHP is installed (`php -v`).
2. Open a terminal in the project folder (`d:\project\AI2 PRO`).
3. Start the server:
   ```bash
   php -S localhost:8000
   ```
4. Open your browser and visit `http://localhost:8000`.

### Option 2: XAMPP (Windows / macOS / Linux)
1. Install and open **XAMPP Control Panel**, then start **Apache**.
2. Copy this project folder into `C:\xampp\htdocs\registration-form\` (or your `htdocs` directory).
3. Open your browser and visit `http://localhost/registration-form/`.

---

## Deploying to Free PHP Cloud Hosting

Because this app uses relative paths and pure PHP `POST` handling without a database, you can deploy it directly to any PHP-enabled host:

### Option A: InfinityFree (Classic Free PHP Hosting)
1. Sign up at [infinityfree.com](https://www.infinityfree.com) and create a hosting account.
2. Open the **File Manager** (or connect via FTP) and navigate to the `htdocs/` folder.
3. Upload `index.html`, `style.css`, `script.js`, and `submit.php` directly into `htdocs/`.
4. Visit your assigned `.epizy.com` / `.infinityfreeapp.com` URL to test.

### Option B: Railway or Render (Git-based Deployment)
1. Push this project folder to a GitHub repository.
2. **Railway**: Create a **New Project → Deploy from GitHub repo**. Railway auto-detects PHP or you can add a `Procfile` with `web: php -S 0.0.0.0:$PORT`.
3. **Render**: Create a **New Web Service**, connect your GitHub repo, choose **Docker** (using `php:8.2-apache` copying the files into `/var/www/html/`), and deploy.
