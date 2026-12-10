<!-- Animated Header Banner -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:1a1a2e,50:e94560,100:ff9a3c&height=230&section=header&text=Restaurant%20OS&fontSize=65&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=All-in-One%20CardGrid%20Restaurant%20Management%20%26%20POS%20Suite&descAlignY=60&descSize=18" width="100%" />
</p>

<!-- Animated Typing SVG -->
<p align="center">
  <a href="https://git.io/typing-svg">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=3000&pause=1000&color=E94560&center=true&vCenter=true&multiline=false&repeat=true&width=750&lines=Point+of+Sale+(POS)+%26+Live+Order+Tracking;Kitchen+Display+System+(KDS)+%26+Smart+Billing;Multi-Branch+Operations+%26+Inventory+Control;70%2B+Custom+Vector+SVG+Menu+%26+Bakery+Assets;Zero-Dependency+Vanilla+HTML%2C+CSS+%26+JavaScript" alt="Typing SVG" />
  </a>
</p>

<!-- Badges -->
<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/SVG_Assets-70%2B-FF9A3C?style=for-the-badge&logo=svg&logoColor=white" />
  <img src="https://img.shields.io/badge/Storage-LocalStorage-1A1A2E?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Print-Invoice_Ready-2ECC71?style=for-the-badge" />
</p>

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" />
</p>

## 🚀 Overview

**Restaurant OS** is a lightweight, zero-dependency, browser-based **Restaurant Management & POS System** built with a modern **CardGrid** interface. Designed for cafes, artisanal bakeries, and multi-branch eateries, it unifies front-of-house POS, kitchen workflows, inventory, billing, CRM, staff, and analytics in a single responsive web application.

---

## ✨ Core Modules

| Module | File | Capabilities |
| :--- | :--- | :--- |
| **📊 Executive Dashboard** | `js/dashboard.js` | Real-time KPIs, revenue snapshots, and quick operational insights |
| **🛒 Point of Sale (POS)** | `js/pos.js` | Fast card-grid item selection, cart controls, and checkout flow |
| **📖 Menu Management** | `js/menu.js` | Full catalog management across 7+ food, bakery, and beverage categories |
| **🧾 Orders & Kitchen (KDS)** | `js/orders.js`, `js/kitchen.js` | Live order queue, preparation status tracking, and kitchen ticket routing |
| **💳 Billing & Invoices** | `js/billing.js`, `js/invoices.js` | Automated bill calculation, invoice history, and print-ready receipts (`print.css`) |
| **📦 Inventory Control** | `js/inventory.js` | Stock tracking for raw ingredients (e.g., Turkish hazelnuts, Belgian couverture, Arabica beans) |
| **👥 Customers & Subscriptions** | `js/customers.js`, `js/subscriptions.js` | Customer profiles, loyalty/CRM records, and recurring subscription plans |
| **🏢 Multi-Branch & Staff** | `js/branches.js`, `js/employees.js` | Manage multiple outlets, employee rosters, and role access |
| **📈 Reports & Settings** | `js/reports.js`, `js/settings.js` | Sales analytics, performance summaries, and system configuration |
| **🔐 Auth & Persistence** | `js/auth.js`, `js/storage.js` | Session handling, client-side data persistence, and state management |

---

## 🍽️ Built-in SVG Menu & Asset Library

Includes **70+ custom, lightweight SVG illustrations** (`images/`) organized by category for instant offline rendering:

- **Breakfast & Toasties (`100s`):** Greek Yogurt Bowls, Pancakes, Banana Nutella Crepes, Avocado Toasties, Hummus Trio
- **Signature Bowls (`200s`):** Chilli Paneer Noodles, Teriyaki Broccoli Rice, Burrito & Chickpea Buddha Bowls
- **Rolls & Sandwiches (`300s`):** Paneer Tikka & Falafel Rolls, Kathi Rolls, Grilled Cheese & BBQ Cottage Cheese Sandwiches
- **Pastas & Pizzas (`400s`):** Alfredo, Pink Sauce, Aglio e Olio, Arrabbiata, Mac 'n' Cheese, 12" Thin-Crust Farm Fresh Pizza
- **Bakery, Pastries & Cakes (`500s`):** Muffins, Dry Cakes, Brownies, Dutch Truffle & Black Forest Pastries, Whole Eggless Cakes
- **Cookies & Biscotti (`600s`):** Honey Oat, Pista Kaju, No-Added-Sugar Oats, Italian Pistachio & Roasted Hazelnut Biscotti
- **Artisanal Mithai & Beverages (`700s`):** Signature Labon, Hand-Layered Baklava, Mocktails, Biscoff & Hazelnut Shakes, Specialty Espresso

---

## 🔄 System Architecture

```mermaid
flowchart LR
    A[🔐 Auth & Navigation] --> B[📊 Dashboard]
    A --> C[🛒 POS Terminal]
    C --> D[🧾 Orders Queue]
    D --> E[👨‍🍳 Kitchen Display]
    C --> F[💳 Billing & Invoices]
    F --> G[🖨️ Print Layout]
    B --> H[📈 Reports & Analytics]
    I[(💾 LocalStorage Engine)] <--> B & C & D & E & F & J[📦 Inventory & Menu]
