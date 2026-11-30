<div align="center">

# 🌴 Sababa Tours — Frontend

**Hand-planned journeys across Bangladesh**

Browse · Plan · Book · Pay — all in one place

<br />

[![Live Site](https://img.shields.io/badge/Live-sababa--tours.vercel.app-0ea5e9?style=for-the-badge&logo=vercel&logoColor=white)](https://sababa-tours.vercel.app/)
![Backend](https://img.shields.io/badge/Backend-Sababa--Tours--Backend-16a34a?style=for-the-badge&logo=express&logoColor=white)

![React](https://img.shields.io/badge/React_18-20232a?style=flat-square&logo=react&logoColor=61dafb)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS_3-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-0055ff?style=flat-square&logo=framer&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase_Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router_6-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![PWA](https://img.shields.io/badge/Installable-PWA-5a0fc8?style=flat-square&logo=pwa&logoColor=white)

<br />

<img src="./src/assets/assets_for_readme/homepage.png" alt="Sababa Tours homepage" width="85%" />

</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Getting Started](#-getting-started)
- [Routes](#-routes)
- [Payment Rules](#-payment-rules)
- [Project Structure](#-project-structure)
- [Trying the Checkout](#-trying-the-checkout)
- [Deployment](#-deployment)
- [Credits](#-credits)

---

## 🌟 Overview

A travel-agency web app for hand-planned journeys across Bangladesh. Visitors browse destinations and packages, plan a trip with a **live price estimate**, send a booking request, and, once the travel desk approves it, pay an **advance and the balance online**. The travel desk manages everything from an **admin dashboard**.

| | |
| --- | --- |
| 🔗 **Live site** | [sababa-tours.vercel.app](https://sababa-tours.vercel.app/) |
| 🔗 **Backend repo** | `Sababa-Tours-Backend` (Express + MongoDB, see its README) |

---

## ✨ Features

### 🧳 For travelers

| | Feature |
| :-: | --- |
| 🏠 | Homepage with a **live trip planner** (destination, style, travelers, days → rough BDT estimate) |
| 🗺️ | Destinations, packages, travel guide, blog (search + category filter) and a "Meet Us" page |
| 🔐 | Sign in with Firebase Authentication (email/password, forgot-password flow) |
| 📅 | Booking request form with trip calendar and instant confirmation modal |
| 🧾 | **My Bookings:** status, edit, cancel (until 5 days before the trip), delete cancelled bookings |
| 💳 | **Billing page** per booking: 30% advance countdown (72 h hold), pay any amount, payment history, printable invoice |
| 🌗 | Day / night theme, installable **PWA** with offline page |

### 💳 Checkout (demo gateway)

- Centered payment modal with progress bar, animated steps and receipt
- **Card:** Motion Brew "Add card" empty state → card form with live card preview, brand detection, Luhn check, expiry/CVC validation, **random test-card button**, and an optional saved card (brand, last 4, name, expiry only, **never the number or CVC**)
- **bKash / Nagad:** account number → SMS code → wallet PIN
- Bank-style 6-digit verification code, processing steps, success receipt with transaction ID, and a failure/retry state

> [!WARNING]
> This is a **demo**: no real money moves and no card data leaves the browser.

### 🛡️ For the travel desk (admin)

- Dashboard with totals, status split, popular packages and upcoming confirmed trips
- Booking modal: customer details, WhatsApp link, payment summary, confirm / cancel / move back to pending, edit details, invoice, hold-to-delete
- Confirming a booking on a free date automatically starts the **30% advance window**
- Package (service) management

---

## 🛠️ Tech Stack

| Technology | Purpose |
| --- | --- |
| **React 18** (Create React App / `react-scripts` 5) | UI framework |
| **Tailwind CSS 3** | Styling with day/night colour tokens |
| **`motion`** (`motion/react`) | Animations, Motion Brew components |
| **React Router 6** | Routing and protected routes |
| **Firebase Authentication** | Login, registration, ID tokens sent to the API |
| **`react-hot-toast`** | Notifications |
| **`react-icons`** | Icons |
| **Service worker + manifest** | PWA / offline support |

---

## 🚀 Getting Started

### 1️⃣ Prerequisites

- Node.js **18+** and npm
- A Firebase project with **Email/Password** sign-in enabled
- The backend running locally (port `5000`) or the deployed one

### 2️⃣ Install

```bash
git clone <your-frontend-repo-url>
cd Sababa-Tours-main
npm install
```

### 3️⃣ Environment variables

Create a `.env` file in the project root:

```env
REACT_APP_apiKey=your_firebase_api_key
REACT_APP_authDomain=your_project.firebaseapp.com
REACT_APP_projectId=your_project_id
REACT_APP_storageBucket=your_project.appspot.com
REACT_APP_messagingSenderId=your_sender_id
REACT_APP_appId=your_app_id
```

> [!WARNING]
> Never commit real keys to a public repo. `.env` is listed in `.gitignore`.

### 4️⃣ API address

`src/config.js` picks the backend automatically:

| Mode | API base URL |
| --- | --- |
| `npm start` (development) | `http://localhost:5000` |
| `npm run build` (production) | `https://sababa-tours-backend.onrender.com` |

> [!TIP]
> Change the production URL in `src/config.js` if you deploy your own backend.

### 5️⃣ Run

```bash
npm start        # dev server on http://localhost:3000
npm run build    # production build in /build
```

---

## 🧭 Routes

| Path | Page | Access |
| --- | --- | :-: |
| `/` | Home | 🌐 public |
| `/services` | Packages | 🌐 public |
| `/destinations` | Destinations | 🌐 public |
| `/guide` | Travel guide | 🌐 public |
| `/blogs` | Travel blog | 🌐 public |
| `/meet-us` | About + contact | 🌐 public |
| `/login`, `/register`, `/forgot-password` | Auth | 🌐 public |
| `/booking/:bookingId` | Book a package | 🔐 signed in |
| `/my-bookings` | My bookings | 🔐 signed in |
| `/my-bookings/:bookingId/billing` | Billing, pay, invoice | 🔐 signed in |
| `/admin` | Admin dashboard | 🛡️ admin only |

`/about` and `/contact` redirect to `/meet-us`.

---

## 💰 Payment Rules

```mermaid
flowchart TD
    A([Customer sends request]) --> B[pending]
    B -- "Admin presses Confirm" --> C{Trip date free?}
    C -- "Yes" --> D["awaiting payment<br/>30% advance due in 72 h"]
    C -- "No, already taken" --> E([confirmed immediately<br/>no advance])
    D -- "Total paid reaches 30%" --> F([confirmed])
    D -- "Advance not paid in 72 h" --> G([cancelled automatically])
```

1. Customer sends a request → status **pending**.
2. Admin presses **Confirm**:
   - trip date is free → **awaiting payment**: 30% advance due within **72 hours**
   - date already taken → **confirmed** immediately, no advance
3. Customer pays any whole amount up to the balance. Once the total paid reaches the 30% advance, the booking becomes **confirmed** automatically.
4. Advance not paid in 72 h → booking is **cancelled** automatically.
5. Customers can edit or cancel only until **5 days** before the trip; the admin is never limited.

> [!NOTE]
> The numbers live in `src/Components/Utilities/payment.js` and `bookingRules.js`. The **server is the authority**; these files only decide what the screens show. More detail is in `docs/BACKEND_PAYMENT_RULES.md` and `docs/BACKEND_BOOKING_RULES.md`.

---

## 📂 Project Structure

```text
Sababa-Tours-main/
├── public/                     # index.html, manifest, service worker, icons, offline page
├── docs/                       # backend rules the UI mirrors
└── src/
    ├── App.js                  # routes
    ├── config.js               # API base URL
    ├── Firebase.init.js        # Firebase setup (reads REACT_APP_* vars)
    ├── theme.js, App.css       # day / night tokens
    ├── data/travel.js          # destinations, trip-planner data
    ├── assets/                 # logos, reviews, README screenshots
    └── Components/
        ├── Admin/              # AdminDashboard (booking modal, stats, packages)
        ├── Auth/               # Login, Registration, ForgotPassword, RequireAuth
        ├── Billing/            # BillingPage, PayModal, Invoice, HoldBanner
        ├── Booking/            # Booking form, success modal, edit modal
        ├── MyBookings/         # customer bookings list
        ├── Home/ Pages/ Services/ Footer/ Navbar/
        ├── Utilities/          # payment.js, cards.js, bookingRules.js, authFetch.js
        └── ui/                 # shared UI + brew/ (Motion Brew ports, AddCard)
```

---

## 🧪 Trying the Checkout

**1. Register or sign in**, then send a booking request.

**2. Confirm it as admin.** In `/admin`, sign in with an admin account and **Confirm** the booking.

**3. Open billing.** Go to **My Bookings → Billing → Pay**.

**4. Pay by card.** Choose **Card** → *Add card* → **Use test card (random)** → Pay. Enter the code shown in the demo SMS banner (tap it to autofill).

**5. Or pay by wallet.** For **bKash / Nagad** use **Fill demo number**, the demo code, then any PIN.

---

## 🌍 Deployment

| Part | Where | Notes |
| --- | --- | --- |
| **Frontend** | Vercel | `vercel.json` handles SPA rewrites; `public/_redirects` for Netlify-style hosts. Add the `REACT_APP_*` variables in the host's environment settings. |
| **Backend** | Render | See the backend README. |

> [!IMPORTANT]
> Make sure the frontend's domain is allowed in the backend `CORS_ORIGINS`.

---

## 🤝 Credits

- Animated components adapted from [Motion Brew](https://motion-brew.com) (MIT License)
- Icons by React Icons, fonts: Poppins and Hind Siliguri

<div align="center">

<br />

Built with ❤️ by **Hafiz Sakib** · [Portfolio](https://hafizsakib.vercel.app/)

</div>
