import React from 'react';
import Header from "@/components/Header";

export default function AIProPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-8" style={{color: '#3b82f6'}}>
              AI-enabled Production Support
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Revolutionize your production operations with intelligent monitoring, real-time anomaly detection, and automated incident response. Our AI continuously analyzes system behavior to prevent issues before they impact your users.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}