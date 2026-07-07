import React from 'react';
import Navbar from '../components/Navbar';
import { loginWithGoogle } from '../firebase';

export default function Pricing({ user }) {
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await loginWithGoogle();
      window.location.href = '/dashboard';
    } catch (err) {
      console.error("Login failed:", err);
    }
  };
  return (
    <div className="bg-gray-50 text-gray-900 font-sans min-h-screen">
      <Navbar user={user} />

      <div className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                  <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                      Simple, transparent pricing
                  </h2>
                  <p className="mt-4 text-xl text-gray-500">
                      Priced to scale with your team.
                  </p>
              </div>

              <div className="mt-16 flex justify-center gap-6 max-w-4xl mx-auto flex-col md:flex-row">
                  {/* Starter Tier */}
                  <div className="border border-gray-200 rounded-lg shadow-sm divide-y divide-gray-200 bg-white w-full">
                      <div className="p-6">
                          <h3 className="text-lg leading-6 font-medium text-gray-900">Starter</h3>
                          <p className="mt-4 text-sm text-gray-500">Perfect for founder-led sales teams.</p>
                          <p className="mt-8">
                              <span className="text-4xl font-extrabold text-gray-900">$49</span>
                              <span className="text-base font-medium text-gray-500">/mo</span>
                          </p>
                           <button onClick={handleLogin} className="mt-8 block w-full bg-blue-50 border border-blue-200 text-blue-700 rounded-md py-2 text-sm font-semibold text-center hover:bg-blue-100">Get started</button>
                      </div>
                      <div className="pt-6 pb-8 px-6">
                          <h4 className="text-sm font-medium text-gray-900 tracking-wide uppercase">What's included</h4>
                          <ul className="mt-4 space-y-3">
                              <li className="flex space-x-3 text-sm text-gray-500">- Up to 50 meetings / month</li>
                              <li className="flex space-x-3 text-sm text-gray-500">- Fathom Integration</li>
                              <li className="flex space-x-3 text-sm text-gray-500">- AI Product Signal Extraction</li>
                              <li className="flex space-x-3 text-sm text-gray-500">- Basic Revenue Attribution</li>
                          </ul>
                      </div>
                  </div>

                  {/* Team Tier */}
                  <div className="border border-blue-500 rounded-lg shadow-lg divide-y divide-gray-200 bg-white relative w-full">
                      <div className="absolute top-0 right-0 -mr-2 -mt-2">
                          <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              Most Popular
                          </span>
                      </div>
                      <div className="p-6">
                          <h3 className="text-lg leading-6 font-medium text-gray-900">Team</h3>
                          <p className="mt-4 text-sm text-gray-500">For growing teams tracking large backlogs.</p>
                          <p className="mt-8">
                              <span className="text-4xl font-extrabold text-gray-900">$99</span>
                              <span className="text-base font-medium text-gray-500">/mo per user</span>
                          </p>
                           <button onClick={handleLogin} className="mt-8 block w-full bg-black border border-transparent rounded-md py-2 text-sm font-semibold text-white text-center hover:bg-gray-800">Start 14-day free trial</button>
                      </div>
                      <div className="pt-6 pb-8 px-6">
                          <h4 className="text-sm font-medium text-gray-900 tracking-wide uppercase">What's included</h4>
                          <ul className="mt-4 space-y-3">
                              <li className="flex space-x-3 text-sm font-bold text-gray-900">- Unlimited meetings / month</li>
                              <li className="flex space-x-3 text-sm text-gray-500">- Unlimited team seats</li>
                              <li className="flex space-x-3 text-sm text-gray-500">- Advanced Feature Clustering</li>
                              <li className="flex space-x-3 text-sm text-gray-500">- Priority support</li>
                          </ul>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
}
