# 🚀 Panduan Deploy Portfolio ke Hostinger

## Persiapan Sebelum Deploy

### 1. Build Project
Jalankan command berikut untuk build project:

```bash
npm run build
```

Ini akan membuat folder `out` yang berisi static files siap deploy.

### 2. Struktur Folder Setelah Build
```
out/
├── index.html
├── about/
├── projects/
├── contact/
├── _next/
├── images/
└── .htaccess (sudah disiapkan)
```

---

## 📦 Cara Deploy ke Hostinger

### Metode 1: Upload via File Manager (Termudah)

1. **Login ke Hostinger hPanel**
   - Buka https://hpanel.hostinger.com
   - Login dengan akun Anda

2. **Buka File Manager**
   - Di dashboard, pilih website Anda
   - Klik "File Manager" atau "File"

3. **Navigate ke public_html**
   - Masuk ke folder `public_html`
   - **PENTING**: Hapus semua file yang ada di dalamnya (kecuali .htaccess jika ada)

4. **Upload Files**
   - Klik "Upload Files" 
   - Pilih **SEMUA file dan folder** dari folder `out` Anda
   - Upload semua (bisa drag & drop atau select all)
   - Tunggu sampai upload selesai

5. **Copy .htaccess**
   - Dari folder `public` project Anda, copy file `.htaccess`
   - Upload ke root `public_html`

### Metode 2: Upload via FTP (Lebih Cepat untuk File Banyak)

1. **Download FTP Client**
   - Install FileZilla: https://filezilla-project.org/

2. **Get FTP Credentials dari Hostinger**
   - Di hPanel, cari "FTP Accounts"
   - Copy: Host, Username, Password, Port

3. **Connect via FileZilla**
   - Host: `ftp.yourdomain.com`
   - Username: `username@yourdomain.com`
   - Password: `your_password`
   - Port: `21`

4. **Upload Files**
   - Navigasi ke `public_html` di panel kanan
   - Drag & drop semua isi folder `out` ke `public_html`

---

## 🔧 Post-Deploy Configuration

### 1. Test Website
Buka domain Anda di browser:
```
https://yourdomain.com
```

### 2. Troubleshooting Common Issues

**❌ Problem: Images tidak muncul**
- Solution: Check path images di `public_html/images/`
- Pastikan nama file case-sensitive match (Linux hosting)

**❌ Problem: Navigation tidak work**
- Solution: Check `.htaccess` sudah ter-upload
- Pastikan mod_rewrite enabled (biasanya default enable di Hostinger)

**❌ Problem: Blank page**
- Solution: Check browser console (F12)
- Biasanya path issue, check `index.html` di root

**❌ Problem: CSS tidak load**
- Solution: Clear browser cache (Ctrl + Shift + R)
- Check `_next/static/` folder exist

### 3. Enable HTTPS (SSL)
Di hPanel Hostinger:
1. Go to SSL
2. Pilih "Install SSL"
3. Pilih "Free SSL" atau "Let's Encrypt"
4. Tunggu 5-10 menit untuk aktivasi

---

## 🔄 Update Website (Deploy Ulang)

Setiap kali ada perubahan:

```bash
# 1. Build ulang
npm run build

# 2. Upload isi folder 'out' ke public_html
# Bisa langsung overwrite file lama
```

**Tips**: Gunakan FTP untuk update lebih cepat

---

## ⚡ Performance Optimization

### 1. Enable Caching di Hostinger
File `.htaccess` sudah include browser caching

### 2. Optimize Images Before Upload
```bash
# Install sharp (optional)
npm install sharp-cli -g

# Compress images
npx sharp-cli -i ./public/images -o ./public/images-optimized
```

### 3. Check Website Speed
- Google PageSpeed Insights: https://pagespeed.web.dev/
- GTmetrix: https://gtmetrix.com/

---

## 📝 Checklist Sebelum Go Live

- [ ] Build project berhasil (`npm run build`)
- [ ] Test locally (`npm run start`)
- [ ] Upload semua files dari folder `out`
- [ ] Upload `.htaccess` ke root
- [ ] Test domain di browser
- [ ] Check semua menu navigation work
- [ ] Check images load properly
- [ ] Enable SSL/HTTPS
- [ ] Test di mobile browser
- [ ] Update social media links
- [ ] Test contact form (if any)

---

## 🆘 Support

**Hostinger Support:**
- Live Chat: Available 24/7 di hPanel
- Knowledge Base: https://support.hostinger.com

**Issues dengan Code:**
- Check browser console (F12 > Console)
- Check file permissions (644 for files, 755 for folders)

---

## 🎉 Success!

Kalau website sudah live, share link-nya! 
Domain example: `https://luthfafi.com` atau `https://yourdomain.com`

Happy Coding! 🚀

