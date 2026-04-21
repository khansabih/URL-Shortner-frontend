# URL Shortener : Frontend

React frontend for the URL Shortener service. Provides a UI to shorten URLs, copy short links, and view click analytics with interactive charts.

## Tech Stack

- **Framework:** React 19 (Vite)
- **HTTP Client:** Axios
- **Routing:** React Router
- **Charts:** Recharts
- **Hosting:** AWS S3 + CloudFront

## Features

**Home Page**
- Paste a long URL, get a short one instantly
- Copy-to-clipboard with visual feedback
- Direct link to analytics for each shortened URL

**Analytics Dashboard**
- Total click count
- Clicks over time — line chart (last 7 days)
- Device breakdown — donut chart (desktop, mobile, tablet, bot)

## Local Development

### Prerequisites

- Node.js 22+
- Backend API running on `http://localhost:8080`

### Setup

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

### Configuration

The API base URL is configured in `src/api/urlApi.js`:

```javascript
const API_BASE = 'http://localhost:8080/api';
```

For production, update this to your ALB or domain URL before building.

## Project Structure

```
src/
├── api/
│   └── urlApi.js            # API client (shorten, analytics)
├── components/
│   ├── ShortenForm.jsx       # URL input form
│   ├── ShortenResult.jsx     # Short URL display + copy button
│   └── AnalyticsDashboard.jsx # Charts and stats
├── pages/
│   ├── HomePage.jsx
│   └── AnalyticsPage.jsx
├── App.jsx                   # Router setup
├── App.css                   # Global styles
└── main.jsx                  # Entry point
```

## Build for Production

```bash
npm run build
```

Creates a `dist/` folder with static files ready for deployment.

## AWS Deployment

The frontend is hosted on S3 with CloudFront as a CDN.

1. Build the production bundle:

```bash
npm run build
```

2. Upload `dist/` contents to your S3 bucket:

```bash
aws s3 sync dist/ s3://your-frontend-bucket/
```

3. CloudFront serves the files over HTTPS with edge caching.

Custom error responses are configured for 403 and 404 → `/index.html` (status 200) to support client-side routing with React Router.
