import DadishaChatbot from "@/components/dadisha-chatbot"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1a2744]">
      {/* Background content to simulate the Dadisha website */}
      <div className="p-8">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">T</span>
          </div>
          <span className="text-white text-xl font-semibold tracking-wide">Dadisha</span>
        </div>
        
        <div className="text-white/80 text-5xl font-light leading-tight max-w-md">
          <span className="text-amber-400">Fr</span>
          <br />
          <span className="text-amber-400">To</span>
          <br />
          <span className="text-white/60">En</span>
          <br />
          <span className="text-white/60">Wo</span>
        </div>
      </div>

      {/* Dadisha Chatbot */}
      <DadishaChatbot />
    </main>
  )
}
