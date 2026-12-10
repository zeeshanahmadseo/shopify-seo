# Zeeshan Ahmad — Shopify SEO Expert Website

A responsive, three-page website built for GitHub Pages with Jekyll-powered blog posts.

## Pages
- `index.html` — Home page (long-form Shopify SEO service content)
- `blog.html` — Automatically lists every post in `_posts/`; no categories
- `contact.html` — Contact form and email details

## Publish on GitHub Pages
1. Create a new GitHub repository (for example, `shopify-seo-website`).
2. Upload all files and folders from this project to the repository root. Keep `_config.yml`, `_layouts`, and `_posts` in place.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for the Pages deployment. Your website will be available at `https://YOUR-GITHUB-USERNAME.github.io/shopify-seo-website/`.

## Add a new blog post
Create a new `.md` file inside `_posts`. The filename must start with the publication date in `YYYY-MM-DD` format, for example `2026-12-15-shopify-collection-seo.md`.

Paste this template and replace the sample content:

```markdown
---
layout: post
title: "Your Blog Post Title"
date: 2026-12-15
image: /assets/images/your-image.jpg
image_alt: "Describe the image"
excerpt: "A short summary of your article."
---

Write your article here.

## Your first heading
Your paragraph goes here.
```

Upload your image into `assets/images/` and make sure the `image` path matches its filename. Commit the new file. GitHub Pages will build the site and the post will appear automatically on the Blog page and in the Home page's latest-post section. There are no categories or category filters.

## Contact form setup — important
The contact form uses FormSubmit (`https://formsubmit.co/zeeshanahmed.seo@gmail.com`). On the first real submission, FormSubmit sends an activation/confirmation email to that inbox. Open that email and confirm the address. Until that one-time activation is completed, messages may not be delivered. This is a third-party form service; delivery depends on its availability and spam controls.

The form uses FormSubmit’s default confirmation page after submission, so no repository-specific redirect URL is required. It has required name, email, subject and message fields, plus an optional website field. Test it after activation.

## Notes
- This is a static GitHub Pages site; it does not need a server or database.
- The homepage uses a long-form Shopify SEO service page structure.
- Update text, links and images directly in the repository whenever needed.
