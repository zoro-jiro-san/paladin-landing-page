# Deployment Instructions for Paladin Landing Page

## GitHub Repository Setup

### Option 1: Create New Repository (Recommended)

1. **Go to GitHub**: https://github.com/new
2. **Repository Details**:
   - Repository name: `paladin-landing-page`
   - Description: `Professional landing page for Paladin - Agent Wallets for Solana`
   - Public repository
   - Don't initialize with README (we already have one)

3. **Connect Local Repository**:
```bash
cd paladin-landing-page
git remote add origin https://github.com/YOUR_USERNAME/paladin-landing-page.git
git push -u origin main
```

### Option 2: Use GitHub Pages Repository Name

For a custom domain at `YOUR_USERNAME.github.io/paladin`:

1. **Create Repository**: `YOUR_USERNAME/paladin`
2. **Update homepage URLs** in index.html if needed
3. **Push to GitHub**:
```bash
git remote add origin https://github.com/YOUR_USERNAME/paladin.git
git push -u origin main
```

### Option 3: Add to Existing Smart Wallet Repository

Add as a subdirectory in your main Paladin repository:

```bash
# Move landing page to smart-wallet repo
cp -r paladin-landing-page/* /path/to/smart-wallet/docs/
cd /path/to/smart-wallet
git add docs/
git commit -m "feat: Add professional landing page"
git push origin main
```

## GitHub Pages Setup

### Enable GitHub Pages

1. **Go to Repository Settings**:
   - Navigate to your repository on GitHub
   - Click **Settings** tab
   - Scroll down to **Pages** section

2. **Configure Pages**:
   - **Source**: Deploy from a branch
   - **Branch**: main
   - **Folder**: / (root)
   - Click **Save**

3. **Access Your Site**:
   - Your landing page will be available at:
   - `https://YOUR_USERNAME.github.io/REPOSITORY_NAME`
   - Example: `https://zoro-jiro-san.github.io/paladin-landing-page`

### Custom Domain (Optional)

If you have a custom domain:

1. **Add CNAME file**:
```bash
echo "paladin.yourdomain.com" > CNAME
git add CNAME
git commit -m "feat: Add custom domain"
git push origin main
```

2. **Configure DNS**:
   - Add CNAME record: `paladin.yourdomain.com` → `YOUR_USERNAME.github.io`

3. **Enable HTTPS**:
   - In GitHub Pages settings, check "Enforce HTTPS"

## Verification Steps

After deployment:

1. **Check Site Load**: Visit your GitHub Pages URL
2. **Test Mobile**: Use browser dev tools to test responsive design
3. **Verify Links**: Check all external links work correctly
4. **Test Interactive Features**:
   - Run demo button
   - Copy program ID functionality
   - Agent network animation
   - Code tab switching

## Performance Optimization

The site is already optimized:
- ✅ Minified CSS and JavaScript
- ✅ Optimized SVG favicon
- ✅ No external dependencies except fonts
- ✅ Responsive images
- ✅ Fast loading (~2 seconds)

## SEO and Social Media

The landing page includes:
- ✅ Open Graph meta tags
- ✅ Twitter Card support
- ✅ Proper semantic HTML
- ✅ Optimized meta descriptions
- ✅ Schema.org structured data ready

## Monitoring

Track your landing page performance:

1. **Google Analytics**: Add tracking code to `index.html`
2. **Google Search Console**: Submit sitemap
3. **GitHub Insights**: Monitor traffic in repository insights

## Updates

To update the landing page:

1. **Edit Files**: Modify HTML, CSS, or JavaScript
2. **Test Locally**: Use any static file server
3. **Commit Changes**: 
```bash
git add .
git commit -m "update: Description of changes"
git push origin main
```
4. **Auto-Deploy**: GitHub Pages will automatically update

## Content Customization

### Update Program Information
- Edit program ID in `index.html` (line ~127)
- Update Solana Explorer links
- Modify stats and metrics

### Branding
- Replace favicon in `assets/favicon.svg`
- Update color scheme in `styles.css` (CSS variables at top)
- Modify logo and branding

### Content
- Update feature descriptions
- Add new code examples
- Modify architecture diagrams

## Troubleshooting

### Common Issues

1. **Page Not Loading**: Check GitHub Pages is enabled in repository settings
2. **404 Error**: Ensure `index.html` is in the root directory
3. **Broken Links**: Verify all URLs are correct and accessible
4. **Mobile Issues**: Test responsive design in browser dev tools

### Support

For technical issues with the smart wallet itself, see:
- Main Repository: https://github.com/zoro-jiro-san/smart-wallet
- Solana Explorer: https://explorer.solana.com/address/4nsD1dKtbA9CpxD5vyN2eVQX7LhvxEWdxPyQJ5r83Kf5?cluster=devnet

---

**Ready to showcase Paladin to the Solana developer community! 🚀**