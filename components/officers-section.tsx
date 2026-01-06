import { Card } from "@/components/ui/card"

const officers = [
  {
    name: "Venkat Kutti",
    role: "President",
    emoji: "🚀",
    personality: "Visionary leader with a passion for innovation and community building",
    color: "from-primary/20 to-primary/5",
  },
  {
    name: "Harshith Chemudugunta",
    role: "President",
    emoji: "⚡",
    personality: "Strategic thinker who loves organizing events and bringing ideas to life",
    color: "from-secondary/20 to-secondary/5",
  },
  {
    name: "Jai Sathya",
    role: "Lead Developer",
    emoji: "💻",
    personality: "Code wizard and problem solver, always ready for a technical challenge",
    color: "from-accent/30 to-accent/10",
  },
]

export function OfficersSection() {
  return (
    <section id="officers" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 text-balance"
            style={{ fontFamily: "var(--font-heading), var(--font-sans)" }}
          >
            Meet the Officers!
          </h2>
          <p className="text-muted-foreground text-lg">The team making it all happen</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {officers.map((officer, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer bg-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${officer.color} opacity-50`} />

              <div className="relative p-8">
                <div className="text-5xl mb-4">{officer.emoji}</div>

                <h3
                  className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {officer.name}
                </h3>

                <div className="inline-block px-3 py-1 bg-primary/10 rounded-full mb-4">
                  <p className="text-sm font-semibold text-primary" style={{ fontFamily: "var(--font-sans)" }}>{officer.role}</p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed text-pretty" style={{ fontFamily: "var(--font-sans)" }}>{officer.personality}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
