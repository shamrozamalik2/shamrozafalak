import {
  Barcode,
  Boxes,
  ChartLine,
  ClipboardList,
  Contact,
  Database,
  Factory,
  Layers,
  LayoutDashboard,
  PackageX,
  ScanBarcode,
  ShieldCheck,
  Smartphone,
  Truck,
  Wallet,
} from "lucide-react";
import dashboard from "../assets/pbc/dashboard.webp";
import pos from "../assets/pbc/pos.webp";
import offlinePos from "../assets/pbc/offline-pos.webp";
import products from "../assets/pbc/products.webp";
import barcodes from "../assets/pbc/barcodes.webp";
import purchases from "../assets/pbc/purchases.webp";
import customers from "../assets/pbc/customers.webp";
import ledger from "../assets/pbc/ledger.webp";
import reports from "../assets/pbc/reports.webp";
import mobileDashboard from "../assets/pbc/mobile-dashboard.webp";
import mobilePos from "../assets/pbc/mobile-pos.webp";
import mobileSales from "../assets/pbc/mobile-sales.webp";
import mobileProducts from "../assets/pbc/mobile-products.webp";
import mobileCustomers from "../assets/pbc/mobile-customers.webp";
import mobileReports from "../assets/pbc/mobile-reports.webp";

// Everything on the ProBusinessCloud page comes from this file. Copy describes only what the
// product brief states or what is visible in the screenshots below. The screenshots are the current
// ones from probusinesscloud.com/screens (demo shop, demo data): 1600x1000 for the desktop, 600x1298
// for the phone.

export const PBC = {
  name: "ProBusinessCloud",
  path: "/work/probusinesscloud/",
  tagline: "One Platform. Complete Business Control.",
  category: "SaaS · POS · Business management",
  role: "Founder & Full-Stack Developer",
  platforms: "Web, Windows, Android and iPhone",
  summary:
    "A POS and business management platform that brings sales, inventory, purchasing, customers, suppliers, staff and reporting into one system.",
  description:
    "ProBusinessCloud is a comprehensive POS and business management platform designed to help businesses streamline their daily operations. It provides tools for sales, inventory, purchasing, customer management, supplier management, employee management, reporting, and business analytics.",
  tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Flutter", "REST APIs"],
  images: { dashboard, reports, mobileDashboard, mobilePos, mobileSales },
};

export const PBC_MODULES = [
  { group: "Today", items: ["Overview", "POS / Billing"] },
  { group: "Inventory", items: ["Products", "Categories & brands", "Stock", "Barcodes & labels"] },
  { group: "Money", items: ["Sales", "Purchases", "Returns", "Expenses", "Ledger"] },
  { group: "People", items: ["Customers", "Suppliers", "HR & Payroll"] },
  { group: "Insights", items: ["Reports", "Audit trail"] },
  { group: "Operations", items: ["Manufacturing", "Users", "Roles", "Settings"] },
];

export const PBC_PROBLEMS = [
  {
    area: "Manual operations",
    problem: "Sales in one notebook, stock in a spreadsheet, payroll somewhere else, and nobody sure which is current.",
    solution: "Sales, stock, purchases, expenses, staff and ledger live in one system, with users and roles deciding who can do what.",
  },
  {
    area: "Inventory tracking",
    problem: "Items run out before anyone notices, and the counter keeps selling what isn't on the shelf.",
    solution: "Products show live stock, total inventory value and low- or out-of-stock counts, and the POS flags them at the counter too.",
  },
  {
    area: "Sales & billing",
    problem: "Slow checkout: hunting for products, retyping prices, losing a half-built cart when the next customer walks up.",
    solution: "A keyboard-first terminal: scan or search (F2), filter by category, hold a cart, add a discount or note, and charge with F9.",
  },
  {
    area: "Purchase management",
    problem: "Stock orders tracked on paper, disconnected from what was actually sold.",
    solution: "Purchases are recorded against suppliers with their status and the amount still due, in the same system as sales.",
  },
  {
    area: "Business reporting",
    problem: "End-of-month guesswork about what sold, what it earned and how today compares.",
    solution: "A Reports module covering sales, inventory, purchases, P&L, staff and FBR/GST, for any date range, with prior-period comparison and CSV export.",
  },
];

// Product showcase: each item is one real screenshot. Items with a `phone` screenshot too are the
// ones in the scrolling showcase on Home.
export const PBC_SHOWCASE = [
  {
    id: "dashboard",
    title: "Business dashboard",
    image: dashboard,
    phone: mobileDashboard,
    tab: "Overview",
    caption: "Overview, Month view · demo data",
    text: "The whole business at a glance: today's goal and revenue, orders, profit, receivables and low stock, for one shop or all of them.",
    points: ["Sales charted against the previous period", "New sale, collect dues and add product, one tap away", "Today, week, month, year or a custom range"],
  },
  {
    id: "pos",
    title: "POS & billing",
    image: pos,
    phone: mobilePos,
    tab: "POS",
    caption: "Point of sale · demo data",
    text: "A full-screen till built for the counter, with the current sale always on the right and the next action on a key.",
    points: ["Scan a barcode or search with F2", "Category filters, sizes and recently sold items", "Hold a sale, discount by amount or percent, charge with F9", "Low-stock and out-of-stock marked on the product"],
  },
  {
    id: "offline",
    title: "Selling without internet",
    image: offlinePos,
    caption: "Point of sale while offline · demo data",
    text: "When the connection drops, the till keeps going. Sales are saved on the device and synced once it is back online.",
    points: ["The same POS screen, online or offline", "Everything saved on the device in the meantime"],
  },
  {
    id: "inventory",
    title: "Inventory management",
    image: products,
    phone: mobileProducts,
    tab: "Stock",
    caption: "Products · demo data",
    text: "Every product with its price, cost, margin and stock, plus the totals that matter: stock value, what's low and what's out.",
    points: ["Search by name, SKU or barcode", "Size and colour variants", "Filter by category, brand and stock level", "List or grid view, with export"],
  },
  {
    id: "barcodes",
    title: "Barcode labels & printing",
    image: barcodes,
    caption: "Barcodes & labels · demo data",
    text: "Pick products or single variants, set how many copies, and print price tags with a preview of the label.",
    points: ["Label templates and paper sizes", "Add one variant or all of them", "Scan the printed label at the POS"],
  },
  {
    id: "purchases",
    title: "Purchase management",
    image: purchases,
    caption: "Purchases, Year view · demo data",
    text: "Incoming stock recorded against suppliers, with each purchase's total, what has been paid and what is still due.",
    points: ["Draft, ordered, received and cancelled purchases", "Total owed to suppliers", "Search by reference, supplier or item"],
  },
  {
    id: "contacts",
    title: "Customers & credit",
    image: customers,
    phone: mobileCustomers,
    tab: "Customers",
    caption: "Customers · demo data",
    text: "Customer records with their group, balance, credit limit and loyalty points, so it's clear who owes what.",
    points: ["Total receivable, and who is over their limit", "Retail, wholesale and VIP groups", "CSV export"],
  },
  {
    id: "ledger",
    title: "Ledger & accounts",
    image: ledger,
    caption: "Ledger & accounts, Month view · demo data",
    text: "Cash position, receivables, payables and net profit, kept in the same system that records the sales.",
    points: ["Cash book, journal and trial balance", "P&L and balance sheet", "Cash in against cash out, by account"],
  },
  {
    id: "reports",
    title: "Reports & analytics",
    image: reports,
    phone: mobileReports,
    tab: "Reports",
    caption: "Reports, Month view · demo data",
    text: "Revenue, gross profit, orders and outstanding amounts, compared with the previous period.",
    points: ["Sales, inventory, purchases, P&L, staff and FBR/GST tabs", "Revenue by payment method", "Print or export to CSV"],
  },
];

export const PBC_FEATURES = [
  { icon: ScanBarcode, title: "Fast checkout", text: "Scan or search (F2), hold a cart, charge with F9, without reaching for the mouse." },
  { icon: LayoutDashboard, title: "Live dashboard", text: "Revenue, profit, orders and stock alerts for today." },
  { icon: PackageX, title: "Stock control", text: "Inventory value, low- and out-of-stock counts, and stock adjustments." },
  { icon: Barcode, title: "Barcode labels", text: "Generate barcodes and print labels on system, Bluetooth or network printers." },
  { icon: Truck, title: "Purchases & returns", text: "Record incoming stock against suppliers, with what's still due." },
  { icon: Contact, title: "Customers & suppliers", text: "Records with balances, groups and CSV import and export." },
  { icon: ChartLine, title: "Reports & FBR/GST", text: "Sales, inventory, purchases, P&L and staff reports, plus FBR/GST." },
  { icon: Factory, title: "Manufacturing", text: "A dedicated module for businesses that make what they sell." },
  { icon: Wallet, title: "HR & payroll", text: "Staff and payroll handled inside the same platform." },
  { icon: ClipboardList, title: "Ledger & expenses", text: "Day-to-day costs and accounts alongside sales." },
  { icon: ShieldCheck, title: "Roles & audit trail", text: "Users, permissions and a record of who changed what." },
  { icon: Smartphone, title: "Mobile app", text: "Sales, POS and printing from a phone, built in Flutter." },
];

export const PBC_ARCHITECTURE = [
  { layer: "Clients", items: [{ name: "Web app", tech: "React.js" }, { name: "Windows app", tech: "Electron" }, { name: "Mobile app", tech: "Flutter" }] },
  { layer: "API", items: [{ name: "REST API", tech: "Node.js · Express.js" }] },
  { layer: "Data", items: [{ name: "Database", tech: "MongoDB" }] },
];

export const PBC_MOBILE_POINTS = [
  "Today's goal, revenue and orders on the first screen",
  "New sale, collect dues and add product as quick actions",
  "A POS with search, a barcode scanner and the cart",
  "Sales, collected and outstanding amounts for any period",
  "One shop or all shops, from the same switch",
];

export const PBC_CONTRIBUTION = [
  { icon: Layers, title: "Full-stack SaaS development", text: "Took the product from idea to a working platform as its founder." },
  { icon: LayoutDashboard, title: "Frontend architecture", text: "The React web app: dashboard, POS terminal and every module screen." },
  { icon: ChartLine, title: "Backend API development", text: "The Node.js and Express REST API that the apps share." },
  { icon: Database, title: "Database integration", text: "MongoDB behind every module, from products and stock to sales, purchases and staff." },
  { icon: Smartphone, title: "Mobile application", text: "The Flutter app for checking the business and selling from a phone." },
  { icon: ClipboardList, title: "Business workflows", text: "Real shop processes, from sale and return to purchase, payroll and audit trail." },
];
