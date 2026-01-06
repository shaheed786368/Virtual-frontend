// pages/seller/sellerSupport.js

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiCreditCard,
  FiHome,
  FiSettings,
  FiShield,
  FiHelpCircle,
  FiMessageCircle,
  FiX,
  FiChevronDown,
} from "react-icons/fi";

const categories = [
  {
    icon: <FiUser className="w-7 h-7" />,
    title: "Account & Login",
    desc: "Fix login problems, update your profile, or recover your password.",
    details: [
      "Reset your password using Login → ‘Forgot Password’.",
      "Update name, phone, and email from ‘My Account’.",
      "If you cannot log in, check email spelling or reset your password.",
      "For locked accounts, contact support with your registered ID.",
    ],
  },
  {
    icon: <FiHome className="w-7 h-7" />,
    title: "Room & Property Bookings",
    desc: "Manage bookings, reschedule, cancel, or report property issues.",
    details: [
      "Open ‘My Bookings’ to update or cancel your reservation.",
      "Some properties have strict cancellation rules.",
      "For damaged property or fraud issues, report immediately.",
      "You can request a reschedule if available.",
    ],
  },
  {
    icon: <FiCreditCard className="w-7 h-7" />,
    title: "Payments & Refunds",
    desc: "Resolve payment issues, check refund status, download receipts.",
    details: [
      "Try switching to WiFi or using another payment method.",
      "Refunds take 2–7 business days to reflect.",
      "Download receipts from ‘Billing History’.",
      "If money deducted but not updated, contact support.",
    ],
  },
  {
    icon: <FiHeart className="w-7 h-7" />,
    title: "Wishlist",
    desc: "Items not visible, unable to save rooms, wishlist not syncing.",
    details: [
      "Wishlist auto-syncs across devices.",
      "Expired or removed rooms disappear automatically.",
      "Refresh the page if items don’t load.",
      "You can save unlimited rooms.",
    ],
  },
  {
    icon: <FiSettings className="w-7 h-7" />,
    title: "Technical Issues",
    desc: "App not loading, slow website, errors or broken features.",
    details: [
      "Clear browser cache and cookies.",
      "Use incognito mode if the app is slow.",
      "Update your app to the latest version.",
      "Report errors using the contact form.",
    ],
  },
  {
    icon: <FiShield className="w-7 h-7" />,
    title: "Safety & Security",
    desc: "Report suspicious users, data safety, secure usage guidelines.",
    details: [
      "Never share OTP, passwords, or payment details.",
      "Report suspicious activity immediately.",
      "All payments are encrypted.",
      "We do not store your card details.",
    ],
  },
];

const faqs = [
  {
    q: "How can I modify or cancel my booking?",
    a: "Open My Bookings → Select a booking → Modify or Cancel based on host policy.",
  },
  {
    q: "My payment failed. What should I do?",
    a: "Retry with stable internet or try another method. If deducted, contact support.",
  },
  {
    q: "How do I reset my password?",
    a: "Use Login → ‘Forgot Password’ and follow the instructions.",
  },
  {
    q: "Why is my wishlist empty?",
    a: "Items may be expired or removed. Refresh or re-add the room.",
  },
  {
    q: "How fast does your support reply?",
    a: "Within 2–4 hours on working days and 24 hours otherwise.",
  },
];

export default function SellerSupport() {
  const [modalContent, setModalContent] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);
  const [accordionOpen, setAccordionOpen] = useState(null);

  return (
    <div className="px-5 md:px-20 py-12">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold dark:text-white">
          Help & Support
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2 text-lg">
          Find answers, explore topics, or contact support anytime.
        </p>
      </div>

      {/* Categories */}
      <div className="mt-14">
        <h2 className="text-2xl font-semibold mb-4 dark:text-white">
          Browse Help Topics
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <div
              key={i}
              onClick={() => setModalContent(cat)}
              className="p-6 cursor-pointer rounded-xl border bg-white dark:bg-gray-800 dark:border-gray-700 shadow-sm hover:shadow-lg transition"
            >
              <div className="text-blue-600 dark:text-blue-400">{cat.icon}</div>
              <h3 className="font-semibold text-lg mt-3 dark:text-white">
                {cat.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                {cat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold mb-4 dark:text-white">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              className="border bg-white dark:bg-gray-800 dark:border-gray-700 rounded-lg p-5 cursor-pointer transition"
            >
              <div className="flex justify-between items-center">
                <span className="font-medium text-lg dark:text-white">
                  {faq.q}
                </span>

                <FiChevronDown
                  className={`transition-transform ${
                    activeFaq === i ? "rotate-180" : ""
                  }`}
                />
              </div>

              {activeFaq === i && (
                <p className="mt-3 text-gray-600 dark:text-gray-300 animate-fadeIn">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal Popup – With Dropdown Points */}
      {modalContent && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-[999] px-2"
          onClick={() => setModalContent(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-900 p-8 rounded-2xl max-w-lg w-full shadow-xl border dark:border-gray-700 relative"
          >
            <button
              onClick={() => setModalContent(null)}
              className="absolute right-4 top-4 text-gray-600 dark:text-gray-300 hover:text-black"
            >
              <FiX size={24} />
            </button>

            <h2 className="text-2xl font-semibold dark:text-white">
              {modalContent.title}
            </h2>

            <div className="mt-6 space-y-3">
              {modalContent.details.map((point, i) => (
                <div
                  key={i}
                  onClick={() =>
                    setAccordionOpen(accordionOpen === i ? null : i)
                  }
                  className="border rounded-lg dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 cursor-pointer transition"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium dark:text-white">
                      Step {i + 1}
                    </span>

                    <FiChevronDown
                      className={`transition ${
                        accordionOpen === i ? "rotate-180" : ""
                      }`}
                    />
                  </div>

                  {accordionOpen === i && (
                    <p className="mt-2 text-gray-700 dark:text-gray-300 animate-fadeIn">
                      {point}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Support Cards */}
      <div className="grid md:grid-cols-2 gap-6 mt-16">
        <div className="p-8 rounded-2xl bg-blue-50 dark:bg-blue-900 shadow-md text-center">
          <FiHelpCircle className="w-10 h-10 mx-auto text-blue-600 dark:text-blue-300" />
          <h3 className="text-2xl font-semibold mt-4 dark:text-white">
            Contact Support
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mt-2">
            Need personal help? We’re always here.
          </p>
          <Link
            to="/contact"
            className="mt-5 inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Go to Contact Page
          </Link>
        </div>

        {/* Chat Support */}
        <div className="p-8 rounded-2xl bg-gray-100 dark:bg-gray-800 shadow-md text-center">
          <FiMessageCircle className="w-10 h-10 mx-auto text-gray-700 dark:text-gray-300" />
          <h3 className="text-2xl font-semibold mt-4 dark:text-white">
            Live Chat Support
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mt-2">
            Start a quick chat with our assistant anytime.
          </p>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            Look at the chat bubble at the bottom-right corner.
          </p>
        </div>
      </div>
    </div>
  );
}
