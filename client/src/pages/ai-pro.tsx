import React, { useState, useEffect } from 'react';
import Header from "@/components/Header";
import { FileText, Triangle, Bot, BarChart3, PieChart, GitBranch, Wrench, Rocket, CheckCircle, Play, AlertTriangle, ArrowRight, TrendingUp, Clock, Shield, AlertCircle } from "lucide-react";
// Removed recharts import due to component issues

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
  const [selectedSegment, setSelectedSegment] = useState(null);
  const [showChartDetails, setShowChartDetails] = useState(false);
  const [pipelineRunning, setPipelineRunning] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);
  const [pipelineStatus, setPipelineStatus] = useState('idle'); // idle, running, success, failed
  const [simulateFailure, setSimulateFailure] = useState(false);

  const pipelineStages = [
    { name: 'Source', subtitle: 'Git Checkout', icon: GitBranch, color: 'text-blue-600' },
    { name: 'Build', subtitle: 'Compile & Test', icon: Wrench, color: 'text-orange-600' },
    { name: 'Deploy', subtitle: 'Production', icon: Rocket, color: 'text-purple-600' },
    { name: 'Verify', subtitle: 'Health Check', icon: CheckCircle, color: 'text-green-600' }
  ];

  const chartData = [
    { name: 'Critical', value: 15, percentage: '12.5%', stage: 'Immediate Action Required', color: '#ef4444', count: 15 },
    { name: 'High', value: 35, percentage: '29.2%', stage: 'Priority Resolution', color: '#f59e0b', count: 35 },
    { name: 'Medium', value: 40, percentage: '33.3%', stage: 'Scheduled Maintenance', color: '#3b82f6', count: 40 },
    { name: 'Low', value: 30, percentage: '25%', stage: 'Monitoring Phase', color: '#10b981', count: 30 }
  ];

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
    // Add new logs every 1 second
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
    }, 1000);

    // Add new analysis results every 1 second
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
    }, 1000);

    return () => {
      clearInterval(logInterval);
      clearInterval(analysisInterval);
    };
  }, []);

  const runPipeline = () => {
    setPipelineRunning(true);
    setCurrentStage(0);
    setPipelineStatus('running');
    
    const stageInterval = setInterval(() => {
      setCurrentStage(prev => {
        if (prev >= pipelineStages.length - 1) {
          clearInterval(stageInterval);
          setPipelineRunning(false);
          if (simulateFailure) {
            setPipelineStatus('failed');
            setSimulateFailure(false);
          } else {
            setPipelineStatus('success');
          }
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
  };

  const handleSimulateFailure = () => {
    setPipelineRunning(false);
    setCurrentStage(Math.floor(Math.random() * pipelineStages.length)); // Random failure stage
    setPipelineStatus('failed');
  };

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

      {/* Error Severity Distribution Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="border-2 border-blue-200 rounded-3xl p-8 bg-gray-50">
              {/* Header */}
              <div className="flex items-center mb-8">
                <PieChart className="w-8 h-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-black">Error Severity Distribution</h2>
              </div>

              {/* Chart Container */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <div className="h-96 w-full flex items-center justify-center">
                  <div className="relative w-80 h-80">
                    {/* CSS Donut Chart */}
                    <div className="donut-chart">
                      <div 
                        className="slice critical cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setSelectedSegment(selectedSegment === 'Critical' ? null : 'Critical')}
                      ></div>
                      <div 
                        className="slice high cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setSelectedSegment(selectedSegment === 'High' ? null : 'High')}
                      ></div>
                      <div 
                        className="slice medium cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setSelectedSegment(selectedSegment === 'Medium' ? null : 'Medium')}
                      ></div>
                      <div 
                        className="slice low cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setSelectedSegment(selectedSegment === 'Low' ? null : 'Low')}
                      ></div>
                      
                      {/* Center Text */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-800">120</div>
                          <div className="text-sm text-gray-600">Total Errors</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Individual Segment Details */}
                {selectedSegment && (
                  <div className="mt-6 bg-gray-50 rounded-xl p-6 border border-gray-200">
                    {(() => {
                      const item = chartData.find(data => data.name === selectedSegment);
                      return (
                        <div>
                          <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center">
                              <div 
                                className="w-6 h-6 rounded-full mr-3"
                                style={{ backgroundColor: item.color }}
                              ></div>
                              <h3 className="text-xl font-bold text-gray-800">{item.name} Errors</h3>
                            </div>
                            <button 
                              onClick={() => setSelectedSegment(null)}
                              className="text-gray-500 hover:text-gray-700 text-xl"
                            >
                              ×
                            </button>
                          </div>
                          <div className="bg-white rounded-lg p-6 border border-gray-200">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <div className="text-center">
                                <div className="text-3xl font-bold mb-2" style={{ color: item.color }}>
                                  {item.count}
                                </div>
                                <div className="text-gray-600">Error Count</div>
                              </div>
                              <div className="text-center">
                                <div className="text-3xl font-bold mb-2" style={{ color: item.color }}>
                                  {item.percentage}
                                </div>
                                <div className="text-gray-600">Of Total</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-semibold mb-2 text-gray-800">
                                  {item.stage}
                                </div>
                                <div className="text-gray-600">Current Stage</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}
                
                {/* Legend */}
                <div className="flex justify-center items-center space-x-6 mt-6">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-red-500 rounded-full mr-2"></div>
                    <span className="text-gray-600">Critical</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full mr-2"></div>
                    <span className="text-gray-600">High</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-blue-500 rounded-full mr-2"></div>
                    <span className="text-gray-600">Medium</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-gray-600">Low</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Orchestration Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="border-2 border-blue-200 rounded-3xl p-8 bg-gray-50">
              {/* Header */}
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-blue-600 mb-4">Workflow Orchestration</h2>
                <p className="text-lg text-gray-600">Pipeline automation with intelligent monitoring</p>
              </div>

              {/* Pipeline Stages */}
              <div className="flex items-center justify-center mb-12 space-x-8">
                {pipelineStages.map((stage, index) => {
                  const IconComponent = stage.icon;
                  const isActive = pipelineRunning && currentStage >= index;
                  const isCompleted = pipelineStatus === 'success' || (pipelineRunning && currentStage > index);
                  const isFailed = pipelineStatus === 'failed' && currentStage === index;
                  
                  return (
                    <div key={stage.name} className="flex items-center">
                      {/* Stage Box */}
                      <div className={`
                        bg-white rounded-2xl p-6 border-2 transition-all duration-500 min-w-[140px]
                        ${isActive ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}
                        ${isCompleted ? 'border-green-500 bg-green-50' : ''}
                        ${isFailed ? 'border-red-500 bg-red-50' : ''}
                      `}>
                        <div className="text-center">
                          <IconComponent className={`
                            w-8 h-8 mx-auto mb-3 transition-colors duration-500
                            ${isActive ? 'text-blue-600 animate-pulse' : ''}
                            ${isCompleted ? 'text-green-600' : ''}
                            ${isFailed ? 'text-red-600' : stage.color}
                          `} />
                          <div className="font-semibold text-gray-800 mb-1">{stage.name}</div>
                          <div className="text-sm text-gray-600">{stage.subtitle}</div>
                          
                          {/* Status Indicator */}
                          {isActive && (
                            <div className="mt-2">
                              <div className="w-2 h-2 bg-blue-500 rounded-full mx-auto animate-pulse"></div>
                            </div>
                          )}
                          {isCompleted && !isFailed && (
                            <div className="mt-2">
                              <CheckCircle className="w-4 h-4 text-green-500 mx-auto" />
                            </div>
                          )}
                          {isFailed && (
                            <div className="mt-2">
                              <AlertTriangle className="w-4 h-4 text-red-500 mx-auto" />
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Arrow */}
                      {index < pipelineStages.length - 1 && (
                        <ArrowRight className={`
                          w-6 h-6 mx-4 transition-colors duration-500
                          ${currentStage > index ? 'text-green-500' : 'text-gray-400'}
                        `} />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Status Message */}
              {pipelineStatus !== 'idle' && (
                <div className="text-center mb-8">
                  {pipelineStatus === 'running' && (
                    <div className="text-blue-600 font-semibold">
                      🔄 Pipeline running... Currently at {pipelineStages[currentStage]?.name} stage
                    </div>
                  )}
                  {pipelineStatus === 'success' && (
                    <div className="text-green-600 font-semibold">
                      ✅ Pipeline completed successfully!
                    </div>
                  )}
                  {pipelineStatus === 'failed' && (
                    <div className="text-red-600 font-semibold">
                      ❌ Pipeline failed at {pipelineStages[currentStage]?.name} stage
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-center space-x-4">
                <button
                  onClick={runPipeline}
                  disabled={pipelineRunning}
                  className={`
                    flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-200
                    ${pipelineRunning 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-700 transform hover:scale-105'
                    } text-white
                  `}
                >
                  <Play className="w-5 h-5 mr-2" />
                  {pipelineRunning ? 'Running...' : 'Run Pipeline'}
                </button>
                
                <button
                  onClick={handleSimulateFailure}
                  disabled={pipelineRunning}
                  className={`
                    flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-200
                    ${pipelineRunning 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-red-600 hover:bg-red-700 transform hover:scale-105'
                    } text-white
                  `}
                >
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Simulate Failure
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Analytics Dashboard Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="border-2 border-blue-200 rounded-3xl p-8 bg-gray-50">
              {/* Header */}
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-blue-600 mb-4">Analytics Dashboard</h2>
                <p className="text-lg text-gray-600">Real-time insights and performance metrics</p>
              </div>

              {/* Metrics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Total Workflows */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 relative">
                  <div className="flex items-start justify-between mb-4">
                    <TrendingUp className="w-8 h-8 text-green-600" />
                    <span className="text-green-600 text-sm font-semibold bg-green-50 px-2 py-1 rounded">+12%</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">2847</div>
                  <div className="text-gray-600 text-sm">Total Workflows</div>
                </div>

                {/* Avg Response Time */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 relative">
                  <div className="flex items-start justify-between mb-4">
                    <Clock className="w-8 h-8 text-blue-600" />
                    <span className="text-red-600 text-sm font-semibold bg-red-50 px-2 py-1 rounded">-23%</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">142ms</div>
                  <div className="text-gray-600 text-sm">Avg Response Time (ms)</div>
                </div>

                {/* Success Rate */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 relative">
                  <div className="flex items-start justify-between mb-4">
                    <Shield className="w-8 h-8 text-blue-600" />
                    <span className="text-green-600 text-sm font-semibold bg-green-50 px-2 py-1 rounded">+5%</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">99%</div>
                  <div className="text-gray-600 text-sm">Success Rate (%)</div>
                </div>

                {/* Active Errors */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 relative">
                  <div className="flex items-start justify-between mb-4">
                    <AlertTriangle className="w-8 h-8 text-purple-600" />
                    <span className="text-red-600 text-sm font-semibold bg-red-50 px-2 py-1 rounded">-18%</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">23</div>
                  <div className="text-gray-600 text-sm">Active Errors</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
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

        .donut-chart {
          position: relative;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: conic-gradient(
            #ef4444 0deg 45deg,
            #f59e0b 45deg 150deg,
            #3b82f6 150deg 270deg,
            #10b981 270deg 360deg
          );
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .donut-chart::after {
          content: '';
          position: absolute;
          width: 160px;
          height: 160px;
          background: white;
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 1;
        }
        
        .slice {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          z-index: 2;
        }
        
        .slice:hover {
          filter: brightness(1.1);
        }
      `}</style>
    </div>
  );
}