import React from 'react';
import Navbar from '../components/Navbar';

export default function Landing({ user }) {
  return (
    <div className="bg-white text-gray-900 font-sans antialiased min-h-screen">
      <Navbar user={user} />

      {/* Hero Section */}
      <main className="bg-gradient-to-br from-indigo-900 via-gray-900 to-black pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pb-40 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">
                  Turn customer conversations into <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">product work backed by revenue.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-xl text-gray-300 mx-auto mb-10 leading-relaxed">
                  Saproe analyzes your sales calls, detects the features customers are waiting for, and shows exactly how much revenue those missing features are blocking.
              </p>
              <div className="flex justify-center space-x-4">
                  <a href={`${import.meta.env.VITE_API_URL || ""}/login/google`} className="bg-white text-black px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all">Start Free Trial</a>
              </div>
              <p className="mt-4 text-sm text-gray-400 font-medium">Built for product teams. Integrated with Fathom Video.</p>

              {/* Mock Dashboard Container */}
              <div className="mt-16 relative max-w-5xl mx-auto">
                  <div className="rounded-xl shadow-2xl overflow-hidden border border-gray-800 bg-gray-900 transform transition hover:scale-105 duration-500">
                      <div className="bg-gray-800 border-b border-gray-700 p-4 flex items-center space-x-2">
                          <div className="w-3 h-3 rounded-full bg-red-500"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="p-8 text-left">
                          <h3 className="text-white font-bold text-2xl mb-6">Product Priorities</h3>
                          <div className="bg-gray-800 rounded-lg p-6 flex justify-between items-center border border-gray-700">
                              <div>
                                  <h4 className="text-white font-bold text-xl">Enterprise SSO</h4>
                                  <p className="text-gray-400 text-sm mt-1">Last mentioned: Today</p>
                              </div>
                              <div className="text-right">
                                  <p className="text-gray-400 text-sm font-medium">Blocked ARR</p>
                                  <p className="text-blue-400 font-bold text-2xl">$84,000</p>
                              </div>
                          </div>
                          <div className="bg-gray-800 rounded-lg p-6 flex justify-between items-center border border-gray-700 mt-4 opacity-75">
                              <div>
                                  <h4 className="text-white font-bold text-xl">Audit Logs</h4>
                                  <p className="text-gray-400 text-sm mt-1">Last mentioned: Yesterday</p>
                              </div>
                              <div className="text-right">
                                  <p className="text-gray-400 text-sm font-medium">Blocked ARR</p>
                                  <p className="text-blue-400 font-bold text-2xl">$42,000</p>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </main>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">How Saproe Works</h2>
            <p className="text-xl text-gray-500 mb-16 max-w-3xl mx-auto">From raw customer conversations to prioritized product roadmap in three steps.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
                {/* Decorative Line */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -z-10 transform -translate-y-1/2"></div>

                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 z-10 relative">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-2xl font-bold text-blue-600">1</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Connect Sources</h3>
                    <p className="text-gray-600">Integrate with Fathom or upload transcripts. Saproe automatically ingests your customer calls.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 z-10 relative">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-2xl font-bold text-blue-600">2</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">AI Analysis</h3>
                    <p className="text-gray-600">Our models extract feature requests, cluster similar needs, and identify blocked revenue.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 z-10 relative">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-2xl font-bold text-blue-600">3</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Prioritize & Build</h3>
                    <p className="text-gray-600">View a clean dashboard of product priorities ranked by exact dollar amount of blocked ARR.</p>
                </div>
            </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-extrabold text-gray-900">Everything you need to bridge the gap</h2>
                <p className="mt-4 text-xl text-gray-500">Stop guessing what to build next. Use hard data.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Intelligent Feature Clustering</h3>
                    <p className="text-lg text-gray-600 mb-6">"SSO", "SAML", and "Okta integration" all mean the same thing. Saproe's AI understands context and groups similar requests into single product initiatives automatically.</p>
                    <ul className="space-y-3">
                        <li className="flex items-center text-gray-700">
                            <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            Semantic understanding of feature requests
                        </li>
                        <li className="flex items-center text-gray-700">
                            <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            Auto-merging of duplicates
                        </li>
                    </ul>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <p className="text-sm text-gray-500 mb-1">Transcript Snippet</p>
                            <p className="text-gray-800 font-medium">"Yeah we'd love to use it but IT requires Okta."</p>
                        </div>
                        <div className="flex justify-center">
                            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                            <p className="text-sm text-blue-600 font-bold mb-1">Clustered Initiative</p>
                            <p className="text-blue-900 font-bold text-lg">Enterprise SSO</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 bg-white rounded-xl shadow-lg border border-gray-100 p-8">
                    <div className="space-y-6">
                        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                            <span className="font-bold text-gray-900">Audit Logs</span>
                            <span className="text-green-600 font-bold">$120,000</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                            <span className="font-bold text-gray-900">Salesforce Sync</span>
                            <span className="text-green-600 font-bold">$85,000</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-gray-900">Custom Domains</span>
                            <span className="text-green-600 font-bold">$42,000</span>
                        </div>
                    </div>
                </div>
                <div className="order-1 md:order-2">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Direct Revenue Attribution</h3>
                    <p className="text-lg text-gray-600 mb-6">Stop prioritizing based on who shouts the loudest. Saproe ties every feature request directly to the deal size of the prospect who asked for it.</p>
                    <ul className="space-y-3">
                        <li className="flex items-center text-gray-700">
                            <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            Rank by Blocked ARR
                        </li>
                        <li className="flex items-center text-gray-700">
                            <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            Track feature urgency over time
                        </li>
                    </ul>
                </div>
            </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                  <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                      Simple, transparent pricing
                  </h2>
                  <p className="mt-4 text-xl text-gray-500">
                      Priced based on meeting volume, not seats.
                  </p>
              </div>

              <div className="mt-16 flex justify-center gap-6 max-w-4xl mx-auto flex-col md:flex-row">
                  {/* Starter Tier */}
                  <div className="border border-gray-200 rounded-xl shadow-sm divide-y divide-gray-200 bg-white w-full">
                      <div className="p-8">
                          <h3 className="text-xl font-bold text-gray-900">Starter</h3>
                          <p className="mt-4 text-sm text-gray-500">Perfect for founder-led sales teams.</p>
                          <p className="mt-8">
                              <span className="text-5xl font-extrabold text-gray-900">$29</span>
                              <span className="text-lg font-medium text-gray-500">/mo</span>
                          </p>
                          <a href={`${import.meta.env.VITE_API_URL || ""}/login/google`} className="mt-8 block w-full bg-blue-50 text-blue-700 rounded-lg py-3 text-sm font-bold text-center hover:bg-blue-100 transition-colors">Get started</a>
                      </div>
                      <div className="pt-6 pb-8 px-8">
                          <h4 className="text-sm font-bold text-gray-900 tracking-wide uppercase">What's included</h4>
                          <ul className="mt-4 space-y-4">
                              <li className="flex space-x-3 text-sm text-gray-600">
                                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span>Up to 50 meetings / month</span>
                              </li>
                              <li className="flex space-x-3 text-sm text-gray-600">
                                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span>Fathom Integration</span>
                              </li>
                              <li className="flex space-x-3 text-sm text-gray-600">
                                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span>AI Product Signal Extraction</span>
                              </li>
                          </ul>
                      </div>
                  </div>

                  {/* Team Tier */}
                  <div className="border-2 border-blue-600 rounded-xl shadow-xl divide-y divide-gray-200 bg-white relative w-full transform md:-translate-y-4">
                      <div className="absolute top-0 inset-x-0 transform -translate-y-1/2 flex justify-center">
                          <span className="inline-flex items-center px-4 py-1 rounded-full text-xs font-bold bg-blue-600 text-white tracking-wider uppercase">
                              Most Popular
                          </span>
                      </div>
                      <div className="p-8">
                          <h3 className="text-xl font-bold text-gray-900">Team</h3>
                          <p className="mt-4 text-sm text-gray-500">For growing teams tracking large backlogs.</p>
                          <p className="mt-8">
                              <span className="text-5xl font-extrabold text-gray-900">$99</span>
                              <span className="text-lg font-medium text-gray-500">/mo</span>
                          </p>
                          <a href={`${import.meta.env.VITE_API_URL || ""}/login/google`} className="mt-8 block w-full bg-blue-600 rounded-lg py-3 text-sm font-bold text-white text-center hover:bg-blue-700 shadow-md transition-all">Start 14-day free trial</a>
                      </div>
                      <div className="pt-6 pb-8 px-8 bg-gray-50 rounded-b-xl">
                          <h4 className="text-sm font-bold text-gray-900 tracking-wide uppercase">What's included</h4>
                          <ul className="mt-4 space-y-4">
                              <li className="flex space-x-3 text-sm font-bold text-gray-900">
                                <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span>Unlimited meetings / month</span>
                              </li>
                              <li className="flex space-x-3 text-sm text-gray-600">
                                <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span>Unlimited team seats</span>
                              </li>
                              <li className="flex space-x-3 text-sm text-gray-600">
                                <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span>Advanced Feature Clustering</span>
                              </li>
                          </ul>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold mb-8">Why we built Saproe</h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
                As former product managers and sales leaders, we experienced the constant friction between what sales needs to close deals and what product decides to build. Spreadsheets, Jira tickets, and anecdotal Slack messages weren't enough.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed">
                We built Saproe to provide undeniable truth: tying product requests directly to the revenue they block, straight from the customer's mouth.
            </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
                <svg className="w-6 h-6 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                  <rect width="100" height="100" rx="20" fill="#FFFFFF"/>
                  <path d="M28 70 L28 50 M50 70 L50 35 M72 70 L72 20" stroke="#000000" strokeWidth="12" strokeLinecap="round"/>
                </svg>
                <span className="text-xl font-bold text-white">Saproe</span>
            </div>
            <div className="text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} Saproe Inc. All rights reserved.
            </div>
        </div>
      </footer>
    </div>
  );
}
