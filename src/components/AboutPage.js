import React from 'react';

const AboutPage = ({ setCurrentPage }) => {
  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div className="absolute top-0 z-[-2] h-screen w-screen bg-white bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]"></div>

      {/* About Hero */}
      <section className="pt-20 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            About Flowbit
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Flowbit was built to make task management effortless, beautiful, and accessible to everyone.
          </p>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-xl">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600">
              Helping individuals and teams stay productive with a psychologically attractive, simple, and efficient tool.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600">The principles that guide everything we build</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🚀",
                title: "Simplicity",
                desc: "We believe the best tools are the ones that get out of your way and let you focus on what matters."
              },
              {
                icon: "🎨",
                title: "Design-Focused",
                desc: "Beautiful, intuitive interfaces that make productivity feel effortless and enjoyable."
              },
              {
                icon: "🔒",
                title: "Privacy-First",
                desc: "Your data belongs to you. Everything stays local on your device, always."
              },
              {
                icon: "⚡",
                title: "Performance",
                desc: "Lightning-fast responses and smooth interactions that never slow you down."
              }
            ].map((value, i) => (
              <div key={i} className="bg-white/80 backdrop-blur-sm p-8 rounded-xl border border-gray-200/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-4xl mb-6 text-center">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">{value.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Roadmap */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What's Next?</h2>
            <p className="text-lg text-gray-600">Our roadmap for the future of productivity</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "AI Task Suggestions",
                desc: "Smart recommendations based on your productivity patterns and goals.",
                status: "Coming Soon"
              },
              {
                title: "Team Collaboration",
                desc: "Share projects and collaborate seamlessly with your team members.",
                status: "In Development"
              },
              {
                title: "Cross-Platform Apps",
                desc: "Native mobile and desktop apps for productivity on every device.",
                status: "Planned"
              },
              {
                title: "Advanced Analytics",
                desc: "Insights into your productivity trends and optimization opportunities.",
                status: "Research Phase"
              }
            ].map((item, i) => (
              <div key={i} className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-gray-200/50">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                    {item.status}
                  </span>
                </div>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Built with Passion</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Flowbit is crafted by a team passionate about productivity, design, and creating tools that genuinely improve people's lives.
          </p>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 shadow-xl">
            <div className="flex justify-center space-x-8 mb-6">
              {["🎯", "💡", "🔧", "❤️"].map((emoji, i) => (
                <div key={i} className="text-3xl">{emoji}</div>
              ))}
            </div>
            <p className="text-gray-700 italic">
              "We're not just building software – we're crafting experiences that help people achieve their goals and feel great doing it."
            </p>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            We're Just Getting Started
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join us today and experience productivity redefined.
          </p>
          <div className="space-y-4">
            <button 
              onClick={() => setCurrentPage('app')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-12 py-4 rounded-xl text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 block mx-auto"
            >
              Start Your Journey
            </button>
            <p className="text-sm text-gray-500">Free forever. No signup required.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;