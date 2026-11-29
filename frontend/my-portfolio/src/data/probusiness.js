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
import dashboardMonth from "../assets/pbc/dashboard-month.webp";
import inventoryProducts from "../assets/pbc/inventory-products.webp";
import purchases from "../assets/pbc/purchases.webp";
import customers from "../assets/pbc/customers.webp";
import reports from "../assets/pbc/reports.webp";
import barcodes from "../assets/pbc/barcodes.webp";
import posTerminal from "../assets/pbc/pos-terminal.webp";
import mobileHome from "../assets/pbc/mobile-home.webp";

// Everything on the ProBusinessCloud page comes from this file. Copy describes only what the
// product brief states or what is visible in the real screenshots below. Screenshots show demo data,
// and real customers' names and phone numbers are blurred in customers.webp.
// To add a real screenshot for a placeholder section: import it above and set `image` on that item.

export const PBC = {
  name: "ProBusinessCloud",
  path: "/work/probusinesscloud/",
  tagline: "One Platform. Complete Business Control.",
  category: "SaaS · POS · Business management",
  role: "Founder & Full-Stack Developer",
  platforms: "Web app & Flutter mobile app",
  summary:
    "A POS and business management platform that brings sales, inventory, purchasing, customers, suppliers, staff and reporting into one system.",
  description:
    "ProBusinessCloud is a comprehensive POS and business management platform designed to help businesses streamline their daily operations. It provides tools for sales, inventory, purchasing, customer management, supplier management, employee management, reporting, and business analytics.",
  tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Flutter", "REST APIs"],
  images: { dashboardMonth, posTerminal, mobileHome },
};

// The module groups exactly as they appear in the app's sidebar.
export const PBC_MODULES = [
  { group: "Inventory", items: ["Products", "Categories", "Brands", "Stock Adjust", "Product Barcode"] },
  { group: "Transactions", items: ["POS / Billing", "Sales", "Purchases", "Expenses", "Returns"] },
  { group: "Contacts", items: ["Customers", "Suppliers"] },
  { group: "Analytics", items: ["Reports"] },
  { group: "Operations", items: ["Manufacturing", "HR & Payroll", "Ledger", "Audit Trail"] },
  { group: "System", items: ["Users", "Settings", "Roles"] },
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

// Product showcase. `image` is a real screenshot; items without one render a labelled placeholder.
export const PBC_SHOWCASE = [
  {
    id: "dashboard",
    title: "Business dashboard",
    image: dashboardMonth,
    caption: "Dashboard, This Month view · demo data",
    text: "The day at a glance: today's revenue, profit and orders, items low on stock, a month-to-date summary, and a sales chart you can switch between ranges.",
    points: ["New Sale, Add Product and New Purchase from the top bar", "Top products and payment-method breakdown", "A daily revenue goal with progress"],
  },
  {
    id: "pos",
    title: "POS & billing",
    image: posTerminal,
    caption: "POS terminal · demo data",
    text: "A full-screen terminal built for the counter, with the cart always on the right and the next action on a key.",
    points: ["Scan a barcode or search with F2", "Category filters and recently sold items", "Hold carts, add discounts and notes, charge with F9", "Out-of-stock and low-stock badges on products"],
  },
  {
    id: "inventory",
    title: "Inventory management",
    image: inventoryProducts,
    caption: "Products · demo data",
    text: "Every product with its price, cost, margin and stock, plus the totals that matter: product count, inventory value, and what's low or out of stock.",
    points: ["Search by name, SKU or barcode", "Filter by category, brand, stock level and status", "List or grid view, with a column picker", "Import, export and bulk price changes"],
  },
  {
    id: "barcodes",
    title: "Barcode labels & printing",
    image: barcodes,
    caption: "Product barcodes · demo data",
    text: "Generate a barcode for any product, save it to the product, and print as many labels as you need.",
    points: ["Generate and save barcodes per product", "Set the label count, or bulk-print for many products", "System, Bluetooth or network printers, with a test print"],
  },
  {
    id: "purchases",
    title: "Purchase management",
    image: purchases,
    caption: "Purchases · demo data",
    text: "Incoming stock recorded against suppliers, with each purchase's total, the amount still due and its status.",
    points: ["Totals for received, ordered and returned purchases", "Search by reference or supplier", "Filter by supplier and status, then export"],
  },
  {
    id: "contacts",
    title: "Customer & supplier management",
    image: customers,
    caption: "Customers · demo data, names and phone numbers blurred",
    text: "Customers and suppliers as proper records: groups, sales and purchase counts, and outstanding balances.",
    points: ["Active, inactive and with-balance totals", "CSV import and export", "Walk-in or saved customer chosen at checkout"],
  },
  {
    id: "reports",
    title: "Reports & analytics",
    image: reports,
    caption: "Reports & Analytics, This Year view · demo data",
    text: "Business performance across every operation: revenue, gross profit and margin, orders and outstanding amounts, with daily sales charted against what was collected.",
    points: ["Overview, Sales, Inventory, Purchases, P&L, Staff and FBR/GST tabs", "Preset ranges or exact dates, compared with the prior period", "Revenue by payment method, inventory health, CSV export"],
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
  { layer: "Clients", items: [{ name: "Web app", tech: "React.js" }, { name: "Mobile app", tech: "Flutter" }] },
  { layer: "API", items: [{ name: "REST API", tech: "Node.js · Express.js" }] },
  { layer: "Data", items: [{ name: "Database", tech: "MongoDB" }] },
];

export const PBC_MOBILE_POINTS = [
  "Today's revenue, profit and pending amount, marked Live",
  "Orders, profit and low-stock count as quick cards",
  "Sales analysis for today, 7 days, month, year or a custom range",
  "A scanner one tap away on the home screen",
  "Tabs for Home, Sales, POS, Printer and Settings",
];

export const PBC_CONTRIBUTION = [
  { icon: Layers, title: "Full-stack SaaS development", text: "Took the product from idea to a working platform as its founder." },
  { icon: LayoutDashboard, title: "Frontend architecture", text: "The React web app: dashboard, POS terminal and every module screen." },
  { icon: ChartLine, title: "Backend API development", text: "The Node.js and Express REST API that both the web and mobile apps use." },
  { icon: Database, title: "Database integration", text: "MongoDB behind every module, from products and stock to sales, purchases and staff." },
  { icon: Smartphone, title: "Mobile application", text: "The Flutter app for checking the business and selling from a phone." },
  { icon: ClipboardList, title: "Business workflows", text: "Real shop processes, from sale and return to purchase, payroll and audit trail." },
];
