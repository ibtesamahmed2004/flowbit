import React from 'react';

const HomePage = ({ setCurrentPage }) => {
  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]"></div>
      </div>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-6xl lg:text-7xl font-bold text-gray-900">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Flowbit
                  </span>
                </h1>
                <p className="text-2xl lg:text-3xl text-gray-700 font-medium">
                  Simplify your tasks. Amplify your productivity.
                </p>
                <p className="text-lg text-gray-600 max-w-lg">
                  The most beautiful and intuitive task management app designed for modern productivity.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setCurrentPage('app')}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25"
                >
                  Get Started
                </button>
                <button 
                  onClick={() => setCurrentPage('about')}
                  className="bg-white/80 backdrop-blur-sm hover:bg-white text-gray-700 font-semibold px-8 py-4 rounded-xl text-lg border border-gray-200 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                >
                  Learn More
                </button>
              </div>
            </div>

            {/* App Preview */}
            <div className="relative">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-200/50">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-gray-900">Your Tasks</h3>
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="space-y-3">
                    {[
                      { text: "Design new landing page", completed: true },
                      { text: "Review team proposals", completed: false },
                      { text: "Update project documentation", completed: false }
                    ].map((task, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-gray-50/80 rounded-lg">
                        <div className={`w-4 h-4 rounded-full ${task.completed ? 'bg-green-500' : 'border-2 border-gray-300'}`}></div>
                        <span className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                          {task.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Flowbit?</h2>
            <p className="text-lg text-gray-600">Built for productivity, designed for simplicity</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "💾", title: "Local Storage", desc: "Your data stays private and secure on your device" },
              { icon: "📱", title: "Responsive Design", desc: "Perfect experience across all devices and screens" },
              { icon: "🧠", title: "Smart Management", desc: "Intuitive task organization with powerful filtering" },
              { icon: "🎨", title: "SaaS-Grade UI", desc: "Beautiful, modern interface that motivates daily use" }
            ].map((feature, i) => (
              <div key={i} className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-gray-200/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Choose Flowbit?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "⚡", title: "Lightning Fast", desc: "Instant performance with zero lag" },
              { icon: "🎨", title: "Beautiful Design", desc: "Psychologically attractive interface" },
              { icon: "🔒", title: "Privacy First", desc: "Your data never leaves your device" }
            ].map((item, i) => (
              <div key={i} className="space-y-4">
                <div className="text-4xl">{item.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Start Organizing Today</h2>
          <p className="text-lg text-gray-600 mb-8">Join thousands who've transformed their productivity with Flowbit</p>
          <button 
            onClick={() => setCurrentPage('app')}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-12 py-4 rounded-xl text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25"
          >
            Get Started Free
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;