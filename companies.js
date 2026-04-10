# KAP İflas Araştırma Aracı — Kurulum Rehberi

## Ne Yapacaksınız?
Bu 3 adımda sitenizi ücretsiz yayınlayacaksınız:
1. GitHub'a dosyaları yükleyin
2. Vercel'e bağlayın (1 tık)
3. Anthropic API anahtarını girin

Toplam süre: ~10 dakika

---

## ADIM 1 — GitHub'a Yükleyin

1. **github.com** adresine gidin → "Sign up" ile ücretsiz hesap açın
2. Giriş yaptıktan sonra sağ üstteki **"+"** → **"New repository"** tıklayın
3. Repository name: `kap-iflas`
4. **Public** seçin
5. **"Create repository"** tıklayın
6. **"uploading an existing file"** linkine tıklayın
7. Bu klasördeki **TÜM dosyaları** sürükleyip bırakın (klasör yapısını koruyun)
8. "Commit changes" tıklayın

---

## ADIM 2 — Vercel'e Yayınlayın (ÜCRETSİZ)

1. **vercel.com** adresine gidin → "Sign up" → **"Continue with GitHub"**
2. **"New Project"** tıklayın
3. Az önce oluşturduğunuz `kap-iflas` reposunu seçin → **"Import"**
4. Hiçbir şeyi değiştirmeden **"Deploy"** tıklayın
5. 1 dakika bekleyin → size bir link verilecek (örn: `kap-iflas.vercel.app`)

---

## ADIM 3 — API Anahtarını Ekleyin

Yapay zeka raporları oluşturabilmek için Anthropic API anahtarı gerekiyor.

1. **console.anthropic.com** adresine gidin → hesap açın
2. Sol menüden **"API Keys"** → **"Create Key"** → kopyalayın
3. Vercel paneline dönün → Projenizi açın
4. **Settings → Environment Variables**
5. Name: `ANTHROPIC_API_KEY` | Value: kopyaladığınız anahtarı yapıştırın
6. **"Save"** → **"Redeploy"**

---

## Kullanıma Hazır!

Siteniz artık:
- ✅ Her gün otomatik olarak KAP verilerini günceller
- ✅ Şirket seçince AI raporu oluşturur
- ✅ Arkadaşlarınızla paylaşabileceğiniz canlı bir URL'si var

---

## Sorun mu Var?

**"Function timeout"** hatası → Vercel ücretsiz planda zaman zaman yavaş olabilir, tekrar deneyin.

**API hatası** → ANTHROPIC_API_KEY doğru girildiğini kontrol edin.
