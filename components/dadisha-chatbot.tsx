"use client"

import { useState } from "react"
import { X, Send, Sparkles } from "lucide-react"

const workProfiles = [
  "E commerce",
  "E learning",
  "Risk management products and services",
  "SaaS",
  
]

const suggestedPrompts = [
  "I've bulk planning and packed planning . How can you help",
  "I heard that you reduce downstream distribution cost upto 20% . How do you do that",
  "We already have planning tools. Why should we switch?",
]

export default function DadishaChatbot() {
  const [isOpen, setIsOpen] = useState(true)
  const [activeProfile, setActiveProfile] = useState("Planner")

  return (
    <>
      {/* Floating chatbot button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-[#1a365d] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform z-50"
        >
          <img
            src="/dadisha-robot.jpg"
            alt="Open Dadisha Chat"
            className="w-12 h-12 rounded-full object-cover"
          />
        </button>
      )}

      {/* Modal overlay and chatbot */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Dark overlay */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsOpen(false)}
          />

          {/* Chatbot container with robot */}
          <div className="relative flex items-start z-10">
            {/* Main chatbot card */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-[750px] max-h-[90vh] overflow-hidden">
              {/* Close button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-20"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Content container with scroll */}
              <div className="overflow-y-auto max-h-[90vh] p-8 pr-6">
                {/* Header with curved background */}
                <div className="relative mb-6">
                  {/* Light blue curved shape */}
                  <div className="absolute -top-4 -left-4 w-48 h-24 bg-gradient-to-br from-sky-100 to-sky-50 rounded-[40px] -z-10" />
                  
                  <h1 className="text-4xl font-bold text-[#f5a623] mb-4">
                    Welcome, I'm Dadisha Bot
                  </h1>
                  
                  <p className="text-xl text-gray-900 leading-relaxed">
                    Your GenAI partner to boost your O&G business.
                  </p>
                </div>

                {/* Select Work Profile */}
                <div className="mb-6">
                  <h2 className="text-base font-bold text-gray-900 mb-4">
                    Our Buisness Units
                  </h2>
                  
                  <div className="flex flex-wrap gap-2">
                    {workProfiles.map((profile) => (
                      <button
                        key={profile}
                        onClick={() => setActiveProfile(profile)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                          activeProfile === profile
                            ? "bg-[#e6c84a] text-gray-900"
                            : "bg-white border border-gray-300 text-gray-700 hover:border-gray-400"
                        }`}
                      >
                        {profile}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Suggested Prompts */}
                <div className="mb-6">
                  <div className="flex gap-4 overflow-x-auto pb-2">
                    {suggestedPrompts.map((prompt, index) => (
                      <div
                        key={index}
                        className="flex-shrink-0 w-[240px] bg-[#fff5e6] rounded-xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                      >
                        <Sparkles className="w-5 h-5 text-[#f5a623] mb-2" />
                        <p className="text-sm text-gray-800 leading-relaxed">
                          {prompt}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Input Area */}
                <div className="relative">
                  <div className="relative rounded-2xl border-2 border-[#f5a623]/30 bg-gradient-to-r from-[#fff9f0] to-white shadow-[0_0_20px_rgba(245,166,35,0.15)]">
                    <input
                      type="text"
                      placeholder="Type a new question (e.g. How Teb Solution Help my firm to manage Cylinders ?)"
                      className="w-full px-5 py-4 pr-14 text-sm text-gray-700 placeholder-gray-400 bg-transparent rounded-2xl focus:outline-none"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-[#7c3aed] hover:text-[#6d28d9] transition-colors">
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Robot mascot on the right */}
            <div className="relative -ml-8 mt-12">
              <img
                src=""
                alt="Dadisha Robot"
                className="w-40 h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
