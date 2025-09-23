"use client"

import { useState } from "react"

export default function MobileARInterface() {
  const [activeTab, setActiveTab] = useState("home")

  const arExperiences = [
    {
      id: 1,
      title: "AI Dragon",
      subtitle: "AR Creatures",
      image: "/purple-dragon-in-city-skyline.jpg",
      borderColor: "border-purple-400",
      glowColor: "shadow-purple-400/50",
    },
    {
      id: 2,
      title: "Smart Building",
      subtitle: "Architecture AR",
      image: "/futuristic-building-hologram.jpg",
      borderColor: "border-cyan-400",
      glowColor: "shadow-cyan-400/50",
    },
    {
      id: 3,
      title: "Nature Walk",
      subtitle: "AR Guides",
      image: "/forest-path-with-ar-elements.jpg",
      borderColor: "border-green-400",
      glowColor: "shadow-green-400/50",
    },
    {
      id: 4,
      title: "Tech Showcase",
      subtitle: "Product Demo",
      image: "/holographic-tech-display.jpg",
      borderColor: "border-blue-400",
      glowColor: "shadow-blue-400/50",
    },
    {
      id: 5,
      title: "City Explorer",
      subtitle: "Urban AR",
      image: "/city-street-with-ar-overlays.jpg",
      borderColor: "border-pink-400",
      glowColor: "shadow-pink-400/50",
    },
    {
      id: 6,
      title: "Learning Lab",
      subtitle: "Education AR",
      image: "/educational-ar-molecules.jpg",
      borderColor: "border-yellow-400",
      glowColor: "shadow-yellow-400/50",
    },
    {
      id: 7,
      title: "Art Gallery",
      subtitle: "Creative AR",
      image: "/virtual-art-exhibition.jpg",
      borderColor: "border-indigo-400",
      glowColor: "shadow-indigo-400/50",
    },
    {
      id: 8,
      title: "Sports Arena",
      subtitle: "AR Training",
      image: "/sports-training-with-ar.jpg",
      borderColor: "border-red-400",
      glowColor: "shadow-red-400/50",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white max-w-sm mx-auto relative overflow-hidden">
      {/* Status Bar */}
      <div className="flex justify-between items-center px-6 py-2 text-sm font-medium">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-white rounded-full"></div>
            <div className="w-1 h-3 bg-white rounded-full"></div>
            <div className="w-1 h-3 bg-white rounded-full"></div>
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
          <svg className="w-4 h-4 ml-1" fill="white" viewBox="0 0 24 24">
            <path d="M2 17h20v2H2zm1.15-4.05L4 11.47l.85 1.48L3 14.42l-.85-1.47zm2.83-2.83L6.83 9.2l1.06 1.06-1.06 1.06-.85-.85zm8.02.02l1.48.85-1.48.85-.85-1.48.85-1.22zm4.83 2.83L20.17 14l-1.06-1.06 1.06-1.06.85.85zM12 9c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z" />
          </svg>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-4 h-full bg-white rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <h1 className="text-xl font-bold">Ardya</h1>
        <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>
      </div>

      {/* Featured Feed */}
      <div className="px-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Featured AR Experiences</h2>

        <div className="grid grid-cols-2 gap-4">
          {arExperiences.map((experience, index) => (
            <div
              key={experience.id}
              className={`relative rounded-2xl overflow-hidden ${experience.borderColor} border-2 ${experience.glowColor} shadow-lg hover:scale-105 transition-all duration-300 ${
                index === 1 || index === 4 ? "col-span-1 row-span-2" : ""
              }`}
            >
              <div className="aspect-square relative">
                <img
                  src={experience.image || "/placeholder.svg"}
                  alt={experience.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-bold text-white text-sm mb-1">{experience.title}</h3>
                  <p className="text-gray-300 text-xs">{experience.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm bg-gray-800/95 backdrop-blur-sm border-t border-gray-700">
        <div className="flex justify-around py-3">
          {[
            {
              id: "home",
              icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
              label: "Home",
            },
            { id: "explore", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z", label: "Explore" },
            { id: "create", icon: "M12 4v16m8-8H4", label: "Create", hasNotification: true },
            {
              id: "profile",
              icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
              label: "Profile",
            },
            { id: "search", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z", label: "Search" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 relative ${
                activeTab === item.id ? "text-cyan-400" : "text-gray-400"
              }`}
            >
              <div className="relative">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
                {item.hasNotification && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                )}
              </div>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-20 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-lg shadow-purple-500/25 flex items-center justify-center hover:scale-110 transition-transform">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>

      {/* Background Glow Effects */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 right-10 w-24 h-24 bg-cyan-600/10 rounded-full blur-2xl"></div>
    </div>
  )
}
