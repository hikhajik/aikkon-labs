# Deploy Aikkon Labs to the Cloud

Production build verified for **Next.js 15**. Choose one option below.

---

## Option 1: Vercel (Recommended — easiest for Next.js)

**Best for:** Fast deploy, free tier, automatic HTTPS, global CDN.

### Steps

1. Push code to **GitHub** (install [Git](https://git-scm.com/) if needed).
2. Go to [https://vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New Project** → import your `aikkon-labs` repository.
4. Vercel auto-detects Next.js. Click **Deploy**.
5. Your site will be live at `https://your-project.vercel.app`.

### Custom domain (e.g. aikkon.net)

1. Vercel project → **Settings** → **Domains**
2. Add `aikkon.net` and `www.aikkon.net`
3. At your domain registrar, add the DNS records Vercel shows (usually A/CNAME).

### CLI deploy (no GitHub)

```bash
cd C:\Users\karim\neurostack-ai
npm install -g vercel
vercel login
vercel --prod
```

---

## Option 2: Netlify

1. Push to GitHub.
2. [https://app.netlify.com](https://app.netlify.com) → **Add new site** → **Import from Git**.
3. Build settings:
  - **Build command:** `npm run build`
  - **Publish directory:** `.next` (use Netlify Next.js plugin)  
   Or install **@netlify/plugin-nextjs** in the project.

```bash
npm install -D @netlify/plugin-nextjs
```

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

## Option 3: Docker (AWS / Azure / GCP / Railway / Render)

Works on any cloud that runs containers.

### Build & run locally

```bash
cd C:\Users\karim\neurostack-ai
docker build -t aikkon-labs .
docker run -p 3000:3000 aikkon-labs
```

Open `http://localhost:3000`.

### AWS (Elastic Container Service / App Runner)

1. Push image to **Amazon ECR**.
2. Deploy on **App Runner** or **ECS Fargate** (port `3000`).
3. Point Route 53 / your DNS to the load balancer URL.

### Azure Container Apps

```bash
az acr create --resource-group aikkon-rg --name aikkonacr --sku Basic
az acr build --registry aikkonacr --image aikkon-labs:latest .
az containerapp up --name aikkon-labs --resource-group aikkon-rg --image aikkonacr.azurecr.io/aikkon-labs:latest --ingress external --target-port 3000
```

### Google Cloud Run

```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT/aikkon-labs
gcloud run deploy aikkon-labs --image gcr.io/YOUR_PROJECT/aikkon-labs --platform managed --port 3000 --allow-unauthenticated
```

### Railway / Render

1. Connect GitHub repo or upload project.
2. Select **Dockerfile** deploy (included in this project).
3. Set port **3000**.

---

## Option 4: Azure Static Web Apps + Node (alternative)

Use **Azure App Service** (Node 20) if not using Docker:

- **Runtime:** Node 20 LTS  
- **Startup command:** `npm run build && npm start`  
- Or deploy the Docker image to **Web App for Containers**.

---

## Pre-deploy checklist


| Item                            | Status                                  |
| ------------------------------- | --------------------------------------- |
| `npm run build` passes          | Run locally before deploy               |
| Contact email `info@aikkon.net` | In site content                         |
| Custom domain DNS               | Configure at registrar                  |
| Environment variables           | None required for static marketing site |


---

## Environment variables (optional)

Create `.env.production` only if you add analytics or API keys later:

```env
# Example (not required today)
# NEXT_PUBLIC_GA_ID=G-XXXXXXXX
```

On Vercel: **Project Settings → Environment Variables**.

---

## Quick commands

```bash
# Local production test
npm run build
npm start
# → http://localhost:3000

# Vercel production deploy
npx vercel --prod
```

---

## Support

- **Project path:** `C:\Users\karim\neurostack-ai`
- **Stack:** Next.js 15, React 19, Tailwind CSS

For `aikkon.net`, use **Vercel** or **Cloudflare** in front of any host for CDN + SSL.