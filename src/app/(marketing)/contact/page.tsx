"use client";

import { useState } from "react";

const projectTypes = [
  "Interior Painting",
  "Exterior Painting",
  "Cabinet Refinishing",
  "Deck / Stain",
  "Commercial",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission will be wired up in a later phase
    alert("Thank you for reaching out! We'll be in touch soon.");
  };

  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-orange font-medium tracking-wide uppercase text-sm mb-4">
            Get In Touch
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            Start a Conversation
          </h1>
          <p className="mt-4 text-gray-300 text-lg max-w-2xl">
            Tell us about your project and we&apos;ll walk you through what it
            needs — the prep, the products, and the process.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold text-navy mb-6">
                Tell Us About Your Project
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="w-full px-4 py-3 border border-grey rounded-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none transition-colors"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full px-4 py-3 border border-grey rounded-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none transition-colors"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-4 py-3 border border-grey rounded-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none transition-colors"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      className="w-full px-4 py-3 border border-grey rounded-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none transition-colors bg-white"
                      value={formData.projectType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          projectType: e.target.value,
                        })
                      }
                    >
                      <option value="">Select a type...</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Tell us about your project
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-grey rounded-sm focus:ring-2 focus:ring-navy focus:border-navy outline-none transition-colors resize-y"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>

                <button
                  type="submit"
                  className="bg-orange hover:bg-orange-dark text-white px-8 py-3 rounded-sm font-medium transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <div className="bg-grey-light rounded-lg p-8">
                <h3 className="text-xl font-bold text-navy mb-6">
                  Contact Info
                </h3>

                <div className="space-y-6">
                  <div>
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">
                      Phone
                    </p>
                    <a
                      href="tel:9896575446"
                      className="text-xl font-semibold text-navy hover:text-orange transition-colors"
                    >
                      (989) 657-5446
                    </a>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">
                      Service Area
                    </p>
                    <p className="text-gray-700">
                      Greater Alpena, MI
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Including Hubbard Lake, Presque Isle, and Long Lake
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">
                      Follow Us
                    </p>
                    <a
                      href="https://www.facebook.com/idealpaintingcompany"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy hover:text-orange transition-colors font-medium"
                    >
                      Facebook
                    </a>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-grey">
                  <p className="text-gray-600 leading-relaxed">
                    We&apos;ll walk you through what your project needs and help
                    you understand the process and options. No pressure — just a
                    conversation with someone who knows the trade.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
