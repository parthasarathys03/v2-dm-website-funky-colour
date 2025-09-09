import React from 'react';
import Header from "@/components/Header";
import { FileText } from "lucide-react";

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
            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              Revolutionize your production operations with intelligent monitoring, real-time anomaly detection, and automated incident response. Our AI continuously analyzes system behavior to prevent issues before they impact your users.
            </p>
          </div>
        </div>
      </section>

      {/* Live System Logs Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="border-2 border-blue-200 rounded-3xl p-8 bg-gray-50">
              {/* Header */}
              <div className="flex items-center mb-6">
                <FileText className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-black">Live System Logs</h2>
              </div>

              {/* Log Container */}
              <div className="bg-white rounded-2xl p-6 mb-6 border border-gray-200">
                <div className="space-y-2 font-mono text-sm">
                  <div className="text-gray-400">
                    [2024-01-24 3:23:23 PM] DEBUG - Cleaning up temporary files...
                  </div>
                  <div className="text-red-400">
                    [2024-01-24 3:23:22 PM] ERROR - Authentication failed for user: admin@company.com
                  </div>
                  <div className="text-green-400">
                    [2024-01-24 3:23:20 PM] INFO - Processing payment transaction #TX-789123
                  </div>
                  <div className="text-green-400">
                    [2024-01-24 3:23:19 PM] INFO - Backup process completed successfully
                  </div>
                  <div className="text-gray-400">
                    [2024-01-24 3:23:17 PM] DEBUG - Cleaning up temporary files...
                  </div>
                  <div className="text-red-400">
                    [2024-01-24 3:23:16 PM] ERROR - Authentication failed for user: admin@company.com
                  </div>
                  <div className="text-gray-400">
                    [2024-01-24 3:23:14 PM] DEBUG - Cleaning up temporary files...
                  </div>
                  <div className="text-yellow-500">
                    [2024-01-24 3:23:13 PM] WARN - High memory usage detected: 85%
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Monitoring in real-time</span>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  <span className="text-green-600 font-medium">Live</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}