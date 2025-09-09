import React, { useState, useEffect } from 'react';
import Header from "@/components/Header";
import { FileText, Triangle, Bot, BarChart3 } from "lucide-react";

export default function AIProPage() {
  const [logs, setLogs] = useState([
    { id: 1, timestamp: '[2024-01-24 3:23:23 PM]', level: 'DEBUG', message: 'Cleaning up temporary files...', color: 'text-gray-400' },
    { id: 2, timestamp: '[2024-01-24 3:23:22 PM]', level: 'ERROR', message: 'Authentication failed for user: admin@company.com', color: 'text-red-400' },
    { id: 3, timestamp: '[2024-01-24 3:23:20 PM]', level: 'INFO', message: 'Processing payment transaction #TX-789123', color: 'text-green-400' },
    { id: 4, timestamp: '[2024-01-24 3:23:19 PM]', level: 'INFO', message: 'Backup process completed successfully', color: 'text-green-400' },
    { id: 5, timestamp: '[2024-01-24 3:23:17 PM]', level: 'DEBUG', message: 'Cleaning up temporary files...', color: 'text-gray-400' },
    { id: 6, timestamp: '[2024-01-24 3:23:16 PM]', level: 'ERROR', message: 'Authentication failed for user: admin@company.com', color: 'text-red-400' },
    { id: 7, timestamp: '[2024-01-24 3:23:14 PM]', level: 'DEBUG', message: 'Cleaning up temporary files...', color: 'text-gray-400' },
    { id: 8, timestamp: '[2024-01-24 3:23:13 PM]', level: 'WARN', message: 'High memory usage detected: 85%', color: 'text-yellow-500' }
  ]);

  const [analysisResults, setAnalysisResults] = useState([
    { id: 1, icon: BarChart3, color: 'text-blue-600', emoji: '📊', message: 'Performance baseline established - monitoring for anomalies' },
    { id: 2, icon: BarChart3, color: 'text-blue-600', emoji: '📊', message: 'Performance baseline established - monitoring for anomalies' },
    { id: 3, icon: Bot, color: 'text-purple-600', emoji: '🤖', message: 'AI monitoring system active - analyzing system behavior patterns' },
    { id: 4, icon: Bot, color: 'text-purple-600', emoji: '🤖', message: 'AI monitoring system active - analyzing system behavior patterns' },
    { id: 5, icon: Bot, color: 'text-purple-600', emoji: '🤖', message: 'AI monitoring system active - analyzing system behavior patterns' }
  ]);

  const [newLogAnimation, setNewLogAnimation] = useState('');
  const [newAnalysisAnimation, setNewAnalysisAnimation] = useState('');

  // Sample new logs and analysis data
  const sampleLogs = [
    { level: 'INFO', message: 'User session started successfully', color: 'text-green-400' },
    { level: 'DEBUG', message: 'Cache refresh completed', color: 'text-gray-400' },
    { level: 'WARN', message: 'Disk space running low: 15% remaining', color: 'text-yellow-500' },
    { level: 'ERROR', message: 'Database query timeout exceeded', color: 'text-red-400' },
    { level: 'INFO', message: 'Scheduled backup initiated', color: 'text-green-400' },
    { level: 'DEBUG', message: 'Memory garbage collection performed', color: 'text-gray-400' }
  ];

  const sampleAnalysis = [
    { icon: Bot, color: 'text-purple-600', emoji: '🤖', message: 'Anomaly detected in response times - investigating' },
    { icon: BarChart3, color: 'text-blue-600', emoji: '📊', message: 'System performance optimized - 15% improvement detected' },
    { icon: Bot, color: 'text-purple-600', emoji: '🤖', message: 'Predictive model updated with latest patterns' },
    { icon: BarChart3, color: 'text-blue-600', emoji: '📊', message: 'Resource utilization balanced across instances' }
  ];

  useEffect(() => {
    // Add new logs every 3 seconds
    const logInterval = setInterval(() => {
      const randomLog = sampleLogs[Math.floor(Math.random() * sampleLogs.length)];
      const now = new Date();
      const timestamp = `[${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${now.toLocaleTimeString()}]`;
      
      const newLog = {
        id: Date.now(),
        timestamp,
        level: randomLog.level,
        message: randomLog.message,
        color: randomLog.color
      };

      setNewLogAnimation('animate-pulse');
      setLogs(prevLogs => [newLog, ...prevLogs.slice(0, 7)]);
      
      setTimeout(() => setNewLogAnimation(''), 1000);
    }, 3000);

    // Add new analysis results every 5 seconds
    const analysisInterval = setInterval(() => {
      const randomAnalysis = sampleAnalysis[Math.floor(Math.random() * sampleAnalysis.length)];
      
      const newAnalysis = {
        id: Date.now(),
        icon: randomAnalysis.icon,
        color: randomAnalysis.color,
        emoji: randomAnalysis.emoji,
        message: randomAnalysis.message
      };

      setNewAnalysisAnimation('animate-bounce');
      setAnalysisResults(prevAnalysis => [newAnalysis, ...prevAnalysis.slice(0, 4)]);
      
      setTimeout(() => setNewAnalysisAnimation(''), 1000);
    }, 5000);

    return () => {
      clearInterval(logInterval);
      clearInterval(analysisInterval);
    };
  }, []);

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString();
  };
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
              <div className="bg-white rounded-2xl p-6 mb-6 border border-gray-200 max-h-64 overflow-hidden">
                <div className="space-y-2 font-mono text-sm">
                  {logs.map((log, index) => (
                    <div 
                      key={log.id} 
                      className={`${log.color} transition-all duration-500 transform ${
                        index === 0 ? `${newLogAnimation} translate-x-0` : 'translate-x-0'
                      } ${index === 0 ? 'opacity-100' : 'opacity-100'}`}
                      style={{
                        animation: index === 0 ? 'slideInLeft 0.5s ease-out' : 'none'
                      }}
                    >
                      {log.timestamp} {log.level} - {log.message}
                    </div>
                  ))}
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

      {/* AI Analysis Results Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="border-2 border-blue-200 rounded-3xl p-8 bg-gray-50">
              {/* Header */}
              <div className="flex items-center mb-6">
                <Triangle className="w-8 h-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-black">AI Analysis Results</h2>
              </div>

              {/* Analysis Items */}
              <div className="space-y-4">
                {analysisResults.map((result, index) => {
                  const IconComponent = result.icon;
                  return (
                    <div 
                      key={result.id}
                      className={`bg-white rounded-xl p-4 border border-gray-200 flex items-center transition-all duration-500 transform ${
                        index === 0 ? `${newAnalysisAnimation} scale-100` : 'scale-100'
                      }`}
                      style={{
                        animation: index === 0 ? 'slideInRight 0.5s ease-out' : 'none'
                      }}
                    >
                      <IconComponent className={`w-6 h-6 ${result.color} mr-3 animate-pulse`} />
                      <span className="text-gray-700">{result.emoji} {result.message}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}