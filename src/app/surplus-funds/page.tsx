import React from 'react';

export default function SurplusFunds() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-6">
          Surplus Funds Recovery
        </p>
        
        <h1 className="text-5xl md:text-7xl font-light text-gray-900 leading-tight mb-8">
          Recover what&apos;s
          <br />
          <span className="font-normal">yours</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 font-light max-w-2xl leading-relaxed mb-12">
          When your property sold at tax auction for more than what was owed, 
          the surplus belongs to you. Most owners never know these funds exist.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href="#contact" 
            className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white text-sm tracking-wider uppercase hover:bg-gray-800 transition-colors"
          >
            Free Consultation
          </a>
          <a 
            href="#how" 
            className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-gray-900 text-sm tracking-wider uppercase hover:border-gray-900 transition-colors"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-gray-100 py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-light text-gray-900 mb-1">$2M+</p>
            <p className="text-xs tracking-widest uppercase text-gray-400">Recovered</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-light text-gray-900 mb-1">500+</p>
            <p className="text-xs tracking-widest uppercase text-gray-400">Claims</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-light text-gray-900 mb-1">98%</p>
            <p className="text-xs tracking-widest uppercase text-gray-400">Success Rate</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-light text-gray-900 mb-1">$0</p>
            <p className="text-xs tracking-widest uppercase text-gray-400">Upfront Fee</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-24 px-6 max-w-5xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-6">
          Process
        </p>
        
        <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-16">
          How it works
        </h2>
        
        <div className="space-y-16">
          <div className="flex gap-8 items-start">
            <span className="text-4xl font-extralight text-gray-200">01</span>
            <div>
              <h3 className="text-xl font-normal text-gray-900 mb-2">Research</h3>
              <p className="text-gray-600 font-light">We identify tax sales where surplus funds remain unclaimed</p>
            </div>
          </div>
          
          <div className="flex gap-8 items-start">
            <span className="text-4xl font-extralight text-gray-200">02</span>
            <div>
              <h3 className="text-xl font-normal text-gray-900 mb-2">Verify</h3>
              <p className="text-gray-600 font-light">We confirm your entitlement and locate your current address</p>
            </div>
          </div>
          
          <div className="flex gap-8 items-start">
            <span className="text-4xl font-extralight text-gray-200">03</span>
            <div>
              <h3 className="text-xl font-normal text-gray-900 mb-2">Claim</h3>
              <p className="text-gray-600 font-light">We handle all paperwork and legal filings with the county</p>
            </div>
          </div>
          
          <div className="flex gap-8 items-start">
            <span className="text-4xl font-extralight text-gray-200">04</span>
            <div>
              <h3 className="text-xl font-normal text-gray-900 mb-2">Recover</h3>
              <p className="text-gray-600 font-light">You receive your funds; we receive our agreed fee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-6">
            Why Us
          </p>
          
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-16">
            Built on trust
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="w-8 h-px bg-gray-900 mb-6"></div>
              <h3 className="text-lg font-normal text-gray-900 mb-3">No Risk</h3>
              <p className="text-gray-600 font-light leading-relaxed">Contingency only. We only succeed when you do.</p>
            </div>
            
            <div>
              <div className="w-8 h-px bg-gray-900 mb-6"></div>
              <h3 className="text-lg font-normal text-gray-900 mb-3">Transparent</h3>
              <p className="text-gray-600 font-light leading-relaxed">Clear communication at every step. No surprises.</p>
            </div>
            
            <div>
              <div className="w-8 h-px bg-gray-900 mb-6"></div>
              <h3 className="text-lg font-normal text-gray-900 mb-3">Experienced</h3>
              <p className="text-gray-600 font-light leading-relaxed">Deep expertise navigating complex county processes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="border-t border-gray-200 pt-24">
          <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-6">
            Contact
          </p>
          
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-8">
            Start your recovery
          </h2>
          
          <p className="text-lg text-gray-600 font-light max-w-xl mb-12">
            Every day without action is another day your money sits with the government. 
            Let&apos;s change that.
          </p>
          
          <div className="space-y-6">
            <div>
              <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Email</p>
              <a href="mailto:contact@jeffersonsurplus.com" className="text-xl text-gray-900 hover:text-gray-600 transition-colors">
                contact@jeffersonsurplus.com
              </a>
            </div>
            
            <div>
              <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">Phone</p>
              <a href="tel:+12272492645" className="text-xl text-gray-900 hover:text-gray-600 transition-colors">
                +1 (227) 249-2645
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">© 2026 Jefferson Surplus Recovery</p>
          <p className="text-xs text-gray-400">All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}
