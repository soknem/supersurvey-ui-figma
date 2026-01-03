# Deployment Guide

This guide covers deploying Super Survey to various platforms.

## Table of Contents

- [Vercel (Recommended)](#vercel-recommended)
- [Netlify](#netlify)
- [Docker](#docker)
- [AWS](#aws)
- [Google Cloud](#google-cloud)
- [Self-Hosted](#self-hosted)

---

## Vercel (Recommended)

Vercel is the easiest and recommended way to deploy Next.js applications.

### Prerequisites

- GitHub, GitLab, or Bitbucket account
- Vercel account ([sign up free](https://vercel.com/signup))

### Steps

1. **Push code to Git repository**

\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/super-survey.git
git push -u origin main
\`\`\`

2. **Import to Vercel**

- Go to [vercel.com/new](https://vercel.com/new)
- Click "Import Project"
- Select your repository
- Vercel auto-detects Next.js settings

3. **Configure Environment Variables**

Add these in Vercel dashboard:

\`\`\`env
DATABASE_URL=postgresql://...
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-secret-key
\`\`\`

4. **Deploy**

Click "Deploy" - done in ~2 minutes! 🎉

### Custom Domain

1. Go to Project Settings → Domains
2. Add your domain (e.g., `supersurvey.com`)
3. Update DNS records as instructed
4. SSL certificate auto-generated

### Automatic Deployments

- **Production:** Push to `main` branch
- **Preview:** Push to any other branch
- **Rollback:** One-click in Vercel dashboard

---

## Netlify

Alternative to Vercel with similar features.

### Steps

1. **Build Configuration**

Create `netlify.toml`:

\`\`\`toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
\`\`\`

2. **Deploy**

\`\`\`bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
\`\`\`

Or connect via Netlify dashboard.

---

## Docker

Deploy anywhere with Docker.

### Dockerfile

Already included in project root:

\`\`\`dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
\`\`\`

### Build and Run

\`\`\`bash
# Build image
docker build -t super-survey .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  -e NEXTAUTH_SECRET="..." \
  super-survey
\`\`\`

### Docker Compose

Create `docker-compose.yml`:

\`\`\`yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/supersurvey
      - NEXTAUTH_URL=http://localhost:3000
      - NEXTAUTH_SECRET=your-secret-key
    depends_on:
      - db

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=supersurvey
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  postgres_data:
\`\`\`

Run with:

\`\`\`bash
docker-compose up -d
\`\`\`

---

## AWS

Deploy to AWS using various services.

### Option 1: AWS Amplify

1. **Connect Repository**

- Go to AWS Amplify Console
- Click "New App" → "Host web app"
- Connect GitHub/GitLab
- Select repository

2. **Configure Build**

Amplify auto-detects Next.js. Build settings:

\`\`\`yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
\`\`\`

3. **Add Environment Variables**

In Amplify Console → Environment variables

4. **Deploy**

Automatic on every push!

### Option 2: AWS ECS (Fargate)

1. **Push Docker image to ECR**

\`\`\`bash
aws ecr create-repository --repository-name super-survey
aws ecr get-login-password | docker login --username AWS --password-stdin <account-id>.dkr.ecr.<region>.amazonaws.com
docker tag super-survey:latest <account-id>.dkr.ecr.<region>.amazonaws.com/super-survey:latest
docker push <account-id>.dkr.ecr.<region>.amazonaws.com/super-survey:latest
\`\`\`

2. **Create ECS Task Definition**

\`\`\`json
{
  "family": "super-survey",
  "containerDefinitions": [
    {
      "name": "super-survey",
      "image": "<account-id>.dkr.ecr.<region>.amazonaws.com/super-survey:latest",
      "portMappings": [
        {
          "containerPort": 3000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        {
          "name": "DATABASE_URL",
          "value": "postgresql://..."
        }
      ]
    }
  ]
}
\`\`\`

3. **Create ECS Service**

Use AWS Console or CLI to create service with load balancer.

---

## Google Cloud

Deploy to Google Cloud Platform.

### Option 1: Cloud Run

1. **Build and push to Container Registry**

\`\`\`bash
gcloud builds submit --tag gcr.io/PROJECT-ID/super-survey
\`\`\`

2. **Deploy to Cloud Run**

\`\`\`bash
gcloud run deploy super-survey \
  --image gcr.io/PROJECT-ID/super-survey \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars DATABASE_URL="postgresql://..."
\`\`\`

### Option 2: App Engine

Create `app.yaml`:

\`\`\`yaml
runtime: nodejs18

env_variables:
  DATABASE_URL: "postgresql://..."
  NEXTAUTH_SECRET: "your-secret"

automatic_scaling:
  min_instances: 1
  max_instances: 10
\`\`\`

Deploy:

\`\`\`bash
gcloud app deploy
\`\`\`

---

## Self-Hosted

Deploy on your own server (VPS, dedicated server, etc.).

### Prerequisites

- Ubuntu 20.04+ or similar Linux distribution
- Node.js 18.17+
- PostgreSQL 14+
- Nginx (for reverse proxy)
- SSL certificate (Let's Encrypt)

### Steps

1. **Install Dependencies**

\`\`\`bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Nginx
sudo apt install -y nginx

# Install Certbot for SSL
sudo apt install -y certbot python3-certbot-nginx
\`\`\`

2. **Setup PostgreSQL**

\`\`\`bash
sudo -u postgres psql

CREATE DATABASE supersurvey;
CREATE USER supersurvey_user WITH PASSWORD 'your-password';
GRANT ALL PRIVILEGES ON DATABASE supersurvey TO supersurvey_user;
\q
\`\`\`

3. **Clone and Build**

\`\`\`bash
cd /var/www
sudo git clone https://github.com/yourusername/super-survey.git
cd super-survey
sudo npm install
sudo npm run build
\`\`\`

4. **Create Environment File**

\`\`\`bash
sudo nano .env.local
\`\`\`

Add your environment variables.

5. **Setup PM2 (Process Manager)**

\`\`\`bash
sudo npm install -g pm2

# Start application
pm2 start npm --name "super-survey" -- start

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
\`\`\`

6. **Configure Nginx**

\`\`\`bash
sudo nano /etc/nginx/sites-available/super-survey
\`\`\`

Add configuration:

\`\`\`nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
\`\`\`

Enable site:

\`\`\`bash
sudo ln -s /etc/nginx/sites-available/super-survey /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
\`\`\`

7. **Setup SSL with Let's Encrypt**

\`\`\`bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
\`\`\`

8. **Setup Firewall**

\`\`\`bash
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
\`\`\`

### Maintenance

**Update application:**

\`\`\`bash
cd /var/www/super-survey
git pull
npm install
npm run build
pm2 restart super-survey
\`\`\`

**View logs:**

\`\`\`bash
pm2 logs super-survey
\`\`\`

**Monitor:**

\`\`\`bash
pm2 monit
\`\`\`

---

## Database Setup

### PostgreSQL (Recommended)

**Local Development:**

\`\`\`bash
# Install PostgreSQL
brew install postgresql  # macOS
sudo apt install postgresql  # Ubuntu

# Start service
brew services start postgresql  # macOS
sudo systemctl start postgresql  # Ubuntu

# Create database
createdb supersurvey
\`\`\`

**Production (Managed Services):**

- **Vercel Postgres:** Integrated with Vercel
- **Supabase:** Free tier available
- **Railway:** Easy PostgreSQL hosting
- **AWS RDS:** Scalable managed database
- **Google Cloud SQL:** Managed PostgreSQL

### Prisma Setup

\`\`\`bash
# Install Prisma
npm install prisma @prisma/client

# Initialize Prisma
npx prisma init

# Create migration
npx prisma migrate dev --name init

# Generate client
npx prisma generate
\`\`\`

---

## Environment Variables

### Required

\`\`\`env
DATABASE_URL="postgresql://..."
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
\`\`\`

### Optional

\`\`\`env
# Email
RESEND_API_KEY="re_..."

# Analytics
NEXT_PUBLIC_GA_ID="G-..."

# Storage
AWS_ACCESS_KEY_ID="..."
AWS_SECRET_ACCESS_KEY="..."
\`\`\`

---

## Performance Optimization

### 1. Enable Caching

Add to `next.config.js`:

\`\`\`javascript
module.exports = {
  images: {
    domains: ['cdn.magicpatterns.com'],
  },
  compress: true,
  poweredByHeader: false,
}
\`\`\`

### 2. Database Connection Pooling

Use PgBouncer or Prisma connection pooling.

### 3. CDN

Use Vercel Edge Network or Cloudflare CDN.

### 4. Image Optimization

Use Next.js Image component everywhere.

---

## Monitoring

### Vercel Analytics

Automatically enabled on Vercel.

### Sentry

\`\`\`bash
npm install @sentry/nextjs

npx @sentry/wizard -i nextjs
\`\`\`

### Custom Monitoring

Add to `app/layout.tsx`:

\`\`\`typescript
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
\`\`\`

---

## Troubleshooting

### Build Fails

\`\`\`bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
\`\`\`

### Database Connection Issues

- Check DATABASE_URL format
- Verify database is running
- Check firewall rules
- Test connection: `psql $DATABASE_URL`

### Environment Variables Not Working

- Restart server after changes
- Check variable names (NEXT_PUBLIC_ prefix for client-side)
- Verify .env.local is not in .gitignore

---

## Security Checklist

- [ ] Use HTTPS (SSL certificate)
- [ ] Set strong NEXTAUTH_SECRET
- [ ] Enable CORS properly
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Keep dependencies updated
- [ ] Use Content Security Policy
- [ ] Enable security headers
- [ ] Regular security audits

---

## Support

Need help with deployment?

- 📖 [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- 💬 [Discord Community](https://discord.gg/supersurvey)
- 🐛 [Report Issue](https://github.com/yourusername/super-survey/issues)

---

**Happy Deploying! 🚀**
