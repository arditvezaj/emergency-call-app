import { IoniconsIconType } from "./types";

interface CategoryProps {
  id: string;
  title: string;
  icon: IoniconsIconType;
  color: string;
  bgColor: string;
}

interface FAQItem {
  question: string;
  answer: string;
  categoryId: string;
}

export const categories: CategoryProps[] = [
  {
    id: "1",
    title: "Getting Started",
    icon: "rocket-outline",
    color: "#007AFF",
    bgColor: "#E8F1FF",
  },
  {
    id: "2",
    title: "Emergency SOS",
    icon: "alert-circle-outline",
    color: "#FF3B30",
    bgColor: "#FFEBEA",
  },
  {
    id: "3",
    title: "Medical ID",
    icon: "medical-outline",
    color: "#FF9500",
    bgColor: "#FFF4E6",
  },
  {
    id: "4",
    title: "Location Privacy",
    icon: "location-outline",
    color: "#34C759",
    bgColor: "#E8F5E9",
  },
];

export const faqs: FAQItem[] = [
  {
    question: "How do I add a contact?",
    answer:
      "Go to Settings → Emergency Contacts, tap 'Add New Contact', fill in the name and phone number, then tap Save Contact.",
    categoryId: "1",
  },
  {
    question: "How do I update my Medical ID?",
    answer:
      "Go to Settings → Medical ID or open Edit Profile. You can update your blood type, allergies, medications, and medical conditions.",
    categoryId: "1",
  },
  {
    question: "How to trigger SOS silently?",
    answer:
      "Press and hold the SOS button for 3 seconds. The alert will be sent silently to your emergency contacts and dispatch without triggering any sound.",
    categoryId: "2",
  },
  {
    question: "How does real-time tracking work?",
    answer:
      "When an SOS is triggered, your GPS location is continuously shared with dispatch and your emergency contacts until the emergency report is resolved or closed.",
    categoryId: "2",
  },
  {
    question: "Is my data shared with police?",
    answer:
      "Your data is only shared with verified emergency dispatch centers (911/112). We do not share data with law enforcement or any third party unless legally required.",
    categoryId: "4",
  },
  {
    question: "Is my location always being tracked?",
    answer:
      "No. Location tracking is only active during an open SOS report. It stops automatically as soon as the report is closed.",
    categoryId: "4",
  },
  {
    question: "What data is stored in my Medical ID?",
    answer:
      "Your Medical ID stores your blood type, allergies, current medications, and medical conditions. This data is encrypted on your device and only transmitted to dispatched personnel during an active emergency.",
    categoryId: "3",
  },
  {
    question: "Can responders see my Medical ID?",
    answer:
      "Yes. When you trigger an emergency alert, your Medical ID is transmitted to the dispatched personnel so they can provide appropriate care.",
    categoryId: "3",
  },
];
