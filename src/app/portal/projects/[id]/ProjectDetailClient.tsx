"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MessageSquare,
  Palette,
  Send,
  Shield,
  FileText,
} from "lucide-react";

// Mock data — will be replaced with API calls to /api/portal/projects/[id]
const mockProject = {
  id: "proj_001",
  name: "Kitchen & Dining Room Repaint",
  address: "123 Lakeshore Drive, Hubbard Lake, MI 49747",
  status: "in_progress" as const,
  quality_tier: "QT4",
  start_date: "2026-03-15",
  end_date: "2026-03-28",
  notes: "Semi-gloss on all trim. Client prefers SW Emerald line.",
};

const mockScope = [
  {
    phase: "Preparation",
    tasks: [
      "Surface cleaning and decontamination",
      "Sanding and scuffing for adhesion",
      "Filling holes and patching imperfections",
      "Masking and surface protection",
    ],
  },
  {
    phase: "Priming",
    tasks: [
      "Stain-blocking primer on water-damaged ceiling area",
      "Adhesion-promoting primer on cabinet surfaces",
    ],
  },
  {
    phase: "Finish Coating",
    tasks: [
      "Rolling walls — two coats, Sherwin-Williams Emerald Interior, Eggshell",
      "Brush-cutting trim and edges — SW Emerald, Semi-Gloss",
      "Spray finishing cabinet doors — SW Emerald Urethane, Satin",
    ],
  },
];

const mockColors = [
  {
    id: 1,
    surface_area: "Walls",
    color_name: "Accessible Beige",
    color_code: "SW 7036",
    sheen: "Eggshell",
    status: "approved",
    hex: "#d1c4a9",
  },
  {
    id: 2,
    surface_area: "Trim & Crown",
    color_name: "Extra White",
    color_code: "SW 7006",
    sheen: "Semi-Gloss",
    status: "approved",
    hex: "#f1f0ec",
  },
  {
    id: 3,
    surface_area: "Cabinets",
    color_name: "Iron Ore",
    color_code: "SW 7069",
    sheen: "Satin",
    status: "proposed",
    hex: "#434242",
  },
];

const mockSchedule = [
  {
    id: 1,
    event_type: "milestone",
    title: "Project Start — Prep & Protection",
    scheduled_date: "2026-03-15",
    completed_date: "2026-03-15",
  },
  {
    id: 2,
    event_type: "milestone",
    title: "Priming Complete",
    scheduled_date: "2026-03-17",
    completed_date: "2026-03-17",
  },
  {
    id: 3,
    event_type: "milestone",
    title: "Walls — First Coat Complete",
    scheduled_date: "2026-03-19",
    completed_date: "2026-03-20",
  },
  {
    id: 4,
    event_type: "update",
    title: "Walls — Second Coat & Trim",
    scheduled_date: "2026-03-22",
    completed_date: null,
  },
  {
    id: 5,
    event_type: "milestone",
    title: "Cabinets — Spray Day",
    scheduled_date: "2026-03-25",
    completed_date: null,
  },
  {
    id: 6,
    event_type: "complete",
    title: "Final Inspection & Cleanup",
    scheduled_date: "2026-03-28",
    completed_date: null,
  },
];

const mockMessages = [
  {
    id: 1,
    sender_type: "painter",
    message:
      "Project is underway — prep and protection are set up. We masked off all cabinets and countertops before starting any work.",
    created_at: "2026-03-15T16:00:00Z",
  },
  {
    id: 2,
    sender_type: "client",
    message:
      "Looks great! Quick question — will the primer smell linger overnight?",
    created_at: "2026-03-15T18:30:00Z",
  },
  {
    id: 3,
    sender_type: "painter",
    message:
      "The shellac primer has a strong odor during application but dissipates within a few hours. We recommend opening windows for cross-ventilation. By morning it should be completely clear.",
    created_at: "2026-03-15T19:00:00Z",
  },
  {
    id: 4,
    sender_type: "painter",
    message:
      "First coat on the walls is complete. Color is looking excellent — the Accessible Beige reads warm and clean with the natural light coming in. We'll apply the second coat tomorrow morning.",
    created_at: "2026-03-20T17:45:00Z",
  },
];

const statusMap = {
  draft: { label: "Draft", bg: "bg-gray-200", text: "text-gray-700" },
  scheduled: { label: "Scheduled", bg: "bg-sage/20", text: "text-sage-dark" },
  in_progress: {
    label: "In Progress",
    bg: "bg-orange/20",
    text: "text-orange-dark",
  },
  complete: { label: "Complete", bg: "bg-sage", text: "text-white" },
  archived: { label: "Archived", bg: "bg-gray-300", text: "text-gray-600" },
};

const qualityTierMap: Record<string, { name: string; description: string }> = {
  QT2: {
    name: "Standard",
    description: "Clean, professional finish with standard preparation",
  },
  QT3: {
    name: "Enhanced",
    description: "Additional prep steps and attention to surface quality",
  },
  QT4: {
    name: "Premium",
    description:
      "Full surface preparation, sanding between coats, premium products",
  },
  QT5: {
    name: "Fine Finish",
    description:
      "Raking light inspection, meticulous sanding, flawless coverage",
  },
  QT6: {
    name: "Showroom",
    description:
      "Museum-quality preparation and application, zero visible imperfections",
  },
};

type Tab = "scope" | "colors" | "schedule" | "photos" | "messages";

export default function ProjectDetailPage() {
  const [activeTab, setActiveTab] = useState<Tab>("scope");
  const [newMessage, setNewMessage] = useState("");

  const project = mockProject;
  const status = statusMap[project.status];
  const qualityTier = qualityTierMap[project.quality_tier];

  const completedMilestones = mockSchedule.filter(
    (e) => e.completed_date
  ).length;
  const totalMilestones = mockSchedule.length;
  const progress = Math.round((completedMilestones / totalMilestones) * 100);

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "scope", label: "Scope of Work", icon: <FileText size={18} /> },
    { id: "colors", label: "Colors", icon: <Palette size={18} /> },
    { id: "schedule", label: "Schedule", icon: <Calendar size={18} /> },
    { id: "photos", label: "Photos", icon: <Shield size={18} /> },
    { id: "messages", label: "Messages", icon: <MessageSquare size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Link */}
        <Link
          href="/portal/projects"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-navy mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          <span className="text-sm">Back to Projects</span>
        </Link>

        {/* Project Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-navy">
                {project.name}
              </h1>
              <p className="text-gray-500 mt-1">{project.address}</p>
            </div>
            <span
              className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold ${status.bg} ${status.text}`}
            >
              {status.label}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-600">
                Progress — {completedMilestones} of {totalMilestones} milestones
              </p>
              <p className="text-sm font-bold text-navy">{progress}%</p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-orange rounded-full h-2.5 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Quick Info Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Start Date</p>
              <p className="font-semibold text-navy">
                {new Date(project.start_date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-gray-500">End Date</p>
              <p className="font-semibold text-navy">
                {new Date(project.end_date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-gray-500">Quality Level</p>
              <p className="font-semibold text-navy">
                {qualityTier?.name ?? project.quality_tier}
              </p>
            </div>
            <div>
              <p className="text-gray-500">Quality Spec</p>
              <p className="text-gray-600 text-xs leading-snug">
                {qualityTier?.description ?? ""}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="border-b border-gray-200 overflow-x-auto">
            <nav className="flex min-w-max">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-navy text-navy"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6 sm:p-8">
            {/* Scope of Work Tab */}
            {activeTab === "scope" && (
              <div className="space-y-8">
                <p className="text-gray-600 leading-relaxed">
                  Below is the full scope of work for your project. Each phase
                  is completed in order to ensure proper adhesion, coverage, and
                  a lasting finish.
                </p>
                {mockScope.map((phase) => (
                  <div key={phase.phase}>
                    <h3 className="text-lg font-bold text-navy mb-3 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-orange" />
                      {phase.phase}
                    </h3>
                    <ul className="space-y-2 ml-4">
                      {phase.tasks.map((task, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-gray-700"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-sage mt-0.5 shrink-0"
                          />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                {project.notes && (
                  <div className="bg-gray-50 rounded-lg p-4 mt-6">
                    <p className="text-sm font-medium text-gray-500 mb-1">
                      Project Notes
                    </p>
                    <p className="text-gray-700">{project.notes}</p>
                  </div>
                )}
              </div>
            )}

            {/* Colors Tab */}
            {activeTab === "colors" && (
              <div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Your selected colors for this project. Each surface gets its
                  own color and sheen specification.
                </p>
                <div className="grid gap-4">
                  {mockColors.map((color) => (
                    <div
                      key={color.id}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
                    >
                      <div
                        className="w-16 h-16 rounded-lg shadow-inner border border-gray-200 shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-bold text-navy">
                            {color.surface_area}
                          </p>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                              color.status === "approved"
                                ? "bg-sage/20 text-sage-dark"
                                : "bg-orange/20 text-orange-dark"
                            }`}
                          >
                            {color.status === "approved"
                              ? "Approved"
                              : "Proposed"}
                          </span>
                        </div>
                        <p className="text-gray-700">
                          {color.color_name}{" "}
                          <span className="text-gray-400">
                            ({color.color_code})
                          </span>
                        </p>
                        <p className="text-sm text-gray-500">{color.sheen}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Schedule Tab */}
            {activeTab === "schedule" && (
              <div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Project timeline with milestones. Completed milestones are
                  marked with a checkmark.
                </p>
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gray-200" />

                  <div className="space-y-6">
                    {mockSchedule.map((event) => {
                      const isComplete = !!event.completed_date;
                      return (
                        <div key={event.id} className="flex gap-4">
                          <div className="relative z-10 mt-1">
                            {isComplete ? (
                              <CheckCircle2
                                size={22}
                                className="text-sage bg-white"
                              />
                            ) : (
                              <Clock
                                size={22}
                                className="text-orange bg-white"
                              />
                            )}
                          </div>
                          <div className="flex-1 pb-2">
                            <p
                              className={`font-semibold ${
                                isComplete ? "text-gray-500" : "text-navy"
                              }`}
                            >
                              {event.title}
                            </p>
                            <p className="text-sm text-gray-400">
                              {isComplete
                                ? `Completed ${new Date(
                                    event.completed_date!
                                  ).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                  })}`
                                : `Scheduled ${new Date(
                                    event.scheduled_date!
                                  ).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                  })}`}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Photos Tab */}
            {activeTab === "photos" && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield size={28} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">
                  Project Photos
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Before, during, and after photos will appear here as the
                  project progresses. You can also upload reference photos for
                  your painter.
                </p>
                <button className="mt-6 bg-navy hover:bg-navy-light text-white px-6 py-2.5 rounded-sm font-medium transition-colors text-sm">
                  Upload Photos
                </button>
              </div>
            )}

            {/* Messages Tab */}
            {activeTab === "messages" && (
              <div>
                <div className="space-y-4 mb-6 max-h-[500px] overflow-y-auto">
                  {mockMessages.map((msg) => {
                    const isPainter = msg.sender_type === "painter";
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${
                          isPainter ? "justify-start" : "justify-end"
                        }`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-4 ${
                            isPainter
                              ? "bg-gray-100 text-gray-800"
                              : "bg-navy text-white"
                          }`}
                        >
                          <p className="text-xs font-medium mb-1 opacity-60">
                            {isPainter ? "Ideal Painting" : "You"}
                          </p>
                          <p className="text-sm leading-relaxed">
                            {msg.message}
                          </p>
                          <p className="text-xs mt-2 opacity-40">
                            {new Date(msg.created_at).toLocaleString("en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "numeric",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Message Input */}
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy focus:border-navy outline-none text-sm"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                  <button className="bg-orange hover:bg-orange-dark text-white px-5 py-3 rounded-lg font-medium transition-colors flex items-center gap-2">
                    <Send size={16} />
                    <span className="hidden sm:inline">Send</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
