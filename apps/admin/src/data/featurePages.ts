import type { FeaturePageProps } from "../pages/FeaturePage";

export interface FeaturePageRoute extends FeaturePageProps {
  path: string;
}

export const featurePages: FeaturePageRoute[] = [
  {
    path: "/admin/products",
    title: "Product & Inventory",
    description:
      "Manage your full product catalog and stock across branches. Create and edit products, organize categories, monitor inventory levels, and get alerts when stock runs low.",
    capabilities: [
      "Create, edit, and remove products",
      "Organize products into categories",
      "Track inventory per branch",
      "Low-stock alerts",
    ],
  },
  {
    path: "/admin/pricing",
    title: "Pricing & Offers",
    description:
      "Control product pricing, discounts, and promotional campaigns. Set prices, create coupons and offers, and schedule seasonal promotions.",
    capabilities: [
      "Set and update product prices",
      "Create coupon codes and discounts",
      "Schedule promotional offers",
      "Track campaign performance",
    ],
  },
  {
    path: "/admin/orders",
    title: "Orders & Delivery",
    description:
      "Track and manage orders end-to-end. View incoming orders, update order status, coordinate delivery, and follow each order through the full delivery lifecycle.",
    capabilities: [
      "View and search orders",
      "Update order status",
      "Assign delivery and manage shipments",
      "Delivery lifecycle tracking",
    ],
  },
  {
    path: "/admin/customers",
    title: "Customer & Return / Refund",
    description:
      "Manage your customer base and after-sales requests. View customer profiles and order history, and process returns and refunds.",
    capabilities: [
      "Customer directory with profiles",
      "Customer order history",
      "Handle return requests",
      "Process refunds",
    ],
  },
  {
    path: "/admin/reviews",
    title: "Reviews & Feedback",
    description:
      "Collect and moderate product ratings and customer feedback. Approve or hide reviews, and respond to customer concerns.",
    capabilities: [
      "Review and rating moderation",
      "Ratings summary per product",
      "Respond to customer feedback",
      "Flag and remove abusive reviews",
    ],
  },
  {
    path: "/admin/ai-messenger",
    title: "AI Messenger / WhatsApp Broadcast",
    description:
      "Send personalized customer communication through AI-assisted messaging and WhatsApp broadcasts. Reach customers with order updates, offers, and announcements.",
    capabilities: [
      "WhatsApp broadcast campaigns",
      "Reusable message templates",
      "AI-personalized messages",
      "Delivery status tracking",
    ],
  },
  {
    path: "/admin/devices",
    title: "Device Integration",
    description:
      "Connect supported physical business devices such as printers, barcode scanners, and payment terminals to your HarGhar workspace.",
    capabilities: [
      "Device pairing and setup",
      "Receipt printer configuration",
      "Barcode scanner support",
      "Payment terminal integration",
    ],
  },
  {
    path: "/admin/staff",
    title: "Staff & Branch Management",
    description:
      "Manage branches, staff accounts, and access control. Add staff members, assign roles, and set permissions per branch.",
    capabilities: [
      "Branch management",
      "Staff accounts and invitations",
      "Roles and permissions",
      "Branch-level access control",
    ],
  },
  {
    path: "/admin/settings",
    title: "Settings",
    description:
      "Configure business and system settings. Update your business profile, taxes, currency, notifications, and admin preferences.",
    capabilities: [
      "Business profile settings",
      "Tax and currency configuration",
      "Notification preferences",
      "System and admin preferences",
    ],
  },
  {
    path: "/admin/ai-bi",
    title: "AI Business Intelligence & Forecasting",
    description:
      "Predict future trends and demand using AI. Get sales forecasts, demand predictions, and business insights to plan smarter.",
    capabilities: [
      "Sales forecasting",
      "Demand prediction",
      "Trend analysis and reports",
      "AI-driven business recommendations",
    ],
  },
];
