# Finery Finance Dashboard

A state-of-the-art, high-performance financial intelligence dashboard built with React 18, Tailwind CSS v3, and Recharts. Designed with a premium aesthetic and rich micro-interactions for a superior user experience.

## 🚀 Features

- **Dashboard Overview**: Real-time liquidity index, inflow tracking, and resource burn analysis.
- **Interative Visualizations**: Dynamic Area and Pie charts with custom tooltips and smooth animations.
- **Asset Ledger**: Advanced transaction management with complex filtering, sorting, and search.
- **Predictive Insights**: Heuristic analysis of spending clusters and resource retention rates (savings rate).
- **Role-Based UI**: Dedicated 'Viewer' (Read-only) and 'Admin' (Full CRUD) modes.
- **Persistent State**: LocalStorage persistence for transactions, theme preferences, and user role.
- **Premium Aesthetics**: Glassmorphism, smooth gradients, and a responsive dark mode.
- **Data Export**: Export filtered datasets in CSV (Excel) or JSON formats.

## 🛠 Tech Stack

- **Framework**: [React 18](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Date Utilities**: [date-fns](https://date-fns.org/)

## 📂 Project Structure

```text
src/
├── components/
│   ├── layout/       # Navigation and Layout structure
│   ├── dashboard/    # Cards and Charts for overview
│   ├── transactions/ # Table, Filters, and Management Modals
│   ├── insights/     # Advanced data analysis sections
│   └── ui/           # Atomic UI components (Button, Badge, etc.)
├── store/            # Global state using Zustand
├── data/             # Mock data seed
├── utils/            # Financial and formatting helpers
├── hooks/            # Custom filtering and business logic
└── App.jsx           # Main application shell
```

## ⚙️ Setup & Installation

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## 🛡️ Role-Based Access Control

Toggle between roles in the header:
- **Viewer**: Standard read-only access. Ideal for reviewing reports and data.
- **Admin**: Full administrative privileges. Enabled "Initialize Record" (Add), "Adjust Record" (Edit), and "Delete" capabilities, as well as Data Export tools.

---

Built with ❤️ by **Antigravity AI** for **Jasim Mushtaq**.
