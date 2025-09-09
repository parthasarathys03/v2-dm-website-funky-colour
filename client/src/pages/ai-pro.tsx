import React, { useState, useEffect } from 'react';
import Header from "@/components/Header";
import { FileText, Triangle, Bot, BarChart3, PieChart, GitBranch, Wrench, Rocket, CheckCircle, Play, AlertTriangle, ArrowRight, TrendingUp, Clock, Shield, AlertCircle } from "lucide-react";
import { Doughnut } from 'react-chartjs-2';
import Lottie from 'lottie-react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title
} from 'chart.js';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title);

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
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null);
  const [showChartDetails, setShowChartDetails] = useState(false);
  const [pipelineRunning, setPipelineRunning] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);
  const [pipelineStatus, setPipelineStatus] = useState('idle'); // idle, running, success, failed
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [chartsLoaded, setChartsLoaded] = useState(true);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  // AI Analysis Typewriter Animation States
  const [aiFindings] = useState([
    {
      text: "🔍 Anomaly detected: CPU utilization spike 89% at 2:47 PM - investigating root cause...",
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      iconPath: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",
      severity: "CRITICAL",
      severityColor: "bg-red-100 text-red-800",
      impact: "Performance Degradation"
    },
    {
      text: "🛠️ Memory leak identified in payment processing module - automatic cleanup initiated",
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      iconPath: "M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",
      severity: "HIGH",
      severityColor: "bg-yellow-100 text-yellow-800",
      impact: "Transaction Delays"
    },
    {
      text: "✅ Database connection pool optimized - response time improved by 34%",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      severity: "RESOLVED",
      severityColor: "bg-green-100 text-green-800",
      impact: "Performance Improvement"
    },
    {
      text: "🔐 Security scan completed - 0 vulnerabilities found, all systems secure",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      iconPath: "M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z",
      severity: "INFO",
      severityColor: "bg-blue-100 text-blue-800",
      impact: "Security Compliance"
    },
    {
      text: "📊 Pattern analysis complete - identified optimal scaling triggers for peak hours",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      iconPath: "M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884zM18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z",
      severity: "OPTIMIZATION",
      severityColor: "bg-purple-100 text-purple-800",
      impact: "Cost Reduction"
    }
  ]);
  
  const [currentFindingIndex, setCurrentFindingIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [chartAnimated, setChartAnimated] = useState(false);

  // Chart.js Doughnut Configuration
  const doughnutData = {
    labels: ['Critical', 'High', 'Medium', 'Low'],
    datasets: [{
      data: [25, 35, 30, 10],
      backgroundColor: [
        '#ef4444', // Red for Critical
        '#f97316', // Orange for High  
        '#3b82f6', // Blue for Medium
        '#22c55e'  // Green for Low
      ],
      borderColor: [
        '#dc2626',
        '#ea580c', 
        '#2563eb',
        '#16a34a'
      ],
      borderWidth: 2,
      hoverBackgroundColor: [
        '#fca5a5',
        '#fdba74',
        '#93c5fd',
        '#86efac'
      ],
      cutout: '60%',
    }]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value} errors (${percentage}%)`;
          }
        }
      }
    },
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 2000,
      easing: 'easeOutQuart' as const,
      onComplete: () => {
        setChartAnimated(true);
      }
    },
    elements: {
      arc: {
        borderAlign: 'inner' as const
      }
    }
  };

  // Simple error detection animation JSON (inline)
  const errorDetectionAnimation = {
    v: "5.7.4",
    fr: 30,
    ip: 0,
    op: 60,
    w: 100,
    h: 100,
    nm: "Error Detection",
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 1,
        nm: "Pulse",
        sr: 1,
        ks: {
          o: { a: 1, k: [
            { i: { x: [0.833], y: [0.833] }, o: { x: [0.167], y: [0.167] }, t: 0, s: [100] },
            { i: { x: [0.833], y: [0.833] }, o: { x: [0.167], y: [0.167] }, t: 15, s: [50] },
            { i: { x: [0.833], y: [0.833] }, o: { x: [0.167], y: [0.167] }, t: 30, s: [100] },
            { i: { x: [0.833], y: [0.833] }, o: { x: [0.167], y: [0.167] }, t: 45, s: [30] },
            { t: 59, s: [100] }
          ] },
          r: { a: 0, k: 0 },
          p: { a: 0, k: [50, 50, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: { a: 1, k: [
            { i: { x: [0.833, 0.833, 0.833], y: [0.833, 0.833, 0.833] }, o: { x: [0.167, 0.167, 0.167], y: [0.167, 0.167, 0.167] }, t: 0, s: [80, 80, 100] },
            { i: { x: [0.833, 0.833, 0.833], y: [0.833, 0.833, 0.833] }, o: { x: [0.167, 0.167, 0.167], y: [0.167, 0.167, 0.167] }, t: 30, s: [120, 120, 100] },
            { t: 59, s: [80, 80, 100] }
          ] }
        },
        ao: 0,
        sw: 100,
        sh: 100,
        sc: "#ef4444",
        ip: 0,
        op: 60,
        st: 0,
        bm: 0
      }
    ],
    markers: []
  };

  const workflowData = [
    { month: 'Jan', value: 120, height: '60%' },
    { month: 'Feb', value: 135, height: '67.5%' },
    { month: 'Mar', value: 145, height: '72.5%' },
    { month: 'Apr', value: 130, height: '65%' },
    { month: 'May', value: 160, height: '80%' },
    { month: 'Jun', value: 165, height: '82.5%' }
  ];

  const errorTrendData = [
    { week: 'Week 1', value: 44, x: '8.33%' },
    { week: 'Week 2', value: 38, x: '25%' },
    { week: 'Week 3', value: 28, x: '41.67%' },
    { week: 'Week 4', value: 32, x: '58.33%' },
    { week: 'Week 5', value: 25, x: '75%' },
    { week: 'Week 6', value: 18, x: '91.67%' }
  ];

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

  useEffect(() => {
    // Trigger chart animations after a delay
    const timer = setTimeout(() => {
      setChartsLoaded(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Typewriter Animation Effects
  useEffect(() => {
    if (currentFindingIndex >= aiFindings.length) {
      setAnalysisComplete(true);
      return;
    }

    const currentText = aiFindings[currentFindingIndex].text;
    
    if (charIndex < currentText.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + currentText[charIndex]);
        setCharIndex(prev => prev + 1);
      }, 50); // Typing speed - 50ms per character

      return () => clearTimeout(timer);
    } else {
      // Current finding complete, move to next after delay
      const nextTimer = setTimeout(() => {
        setCurrentFindingIndex(prev => prev + 1);
        setDisplayedText('');
        setCharIndex(0);
      }, 1500); // Pause before next finding

      return () => clearTimeout(nextTimer);
    }
  }, [currentFindingIndex, charIndex, aiFindings]);

  // Auto-start animation
  useEffect(() => {
    const startTimer = setTimeout(() => {
      setCurrentFindingIndex(0);
      setDisplayedText('');
      setCharIndex(0);
    }, 2000); // Start after 2 seconds

    return () => clearTimeout(startTimer);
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

      {/* AI Analysis Results and Error Severity Distribution Section */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* AI Analysis Results */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">AI Analysis Results</h3>
                  <div className="w-3 h-3 bg-blue-500 rounded-full ml-2 animate-pulse"></div>
                </div>
                
                <div className="space-y-4 min-h-[280px]">
                  {aiFindings.map((finding, index) => (
                    <div 
                      key={index}
                      className={`flex items-start transition-all duration-500 ${
                        currentFindingIndex >= index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                      }`}
                      style={{
                        transitionDelay: `${index * 200}ms`
                      }}
                    >
                      <div className={`w-5 h-5 ${finding.iconBg} rounded flex items-center justify-center mr-3 mt-1 flex-shrink-0`}>
                        <svg className={`w-3 h-3 ${finding.iconColor}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d={finding.iconPath} />
                        </svg>
                      </div>
                      <div className="flex-1 min-h-[20px]">
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {currentFindingIndex === index ? (
                            <>
                              {displayedText}
                              <span className="animate-pulse ml-1 text-blue-500 font-bold">|</span>
                            </>
                          ) : currentFindingIndex > index ? (
                            finding.text
                          ) : (
                            ""
                          )}
                        </p>
                        {finding.severity && currentFindingIndex > index && (
                          <div className="flex items-center mt-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${finding.severityColor}`}>
                              {finding.severity}
                            </span>
                            {finding.impact && (
                              <span className="ml-2 text-xs text-gray-500">
                                Impact: {finding.impact}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {/* Analyzing Status */}
                  {currentFindingIndex < aiFindings.length && (
                    <div className="flex items-center justify-center py-4">
                      <div className="flex items-center space-x-2 text-blue-600">
                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-sm font-medium">Analyzing system patterns...</span>
                      </div>
                    </div>
                  )}
                  
                  {/* Analysis Complete Status */}
                  {currentFindingIndex >= aiFindings.length && analysisComplete && (
                    <div className="flex items-center justify-center py-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center space-x-2 text-green-600">
                        <CheckCircle className="w-5 h-5" />
                        <span className="text-sm font-medium">Analysis Complete - {aiFindings.length} findings identified</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Error Severity Distribution */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Error Severity Distribution</h3>
                  </div>
                  
                  {/* Lottie Animation for Error Detection */}
                  <div className="w-8 h-8">
                    <Lottie 
                      animationData={errorDetectionAnimation}
                      loop={true}
                      className="w-full h-full"
                    />
                  </div>
                </div>
                
                {/* Chart.js Doughnut Chart */}
                <div className="relative">
                  <div className="w-full h-80 flex items-center justify-center">
                    <div className="w-72 h-72 relative">
                      <Doughnut 
                        data={doughnutData} 
                        options={doughnutOptions}
                        className="transition-all duration-1000"
                      />
                      
                      {/* Center Statistics */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gray-800 mb-1">100</div>
                          <div className="text-sm text-gray-600">Total Errors</div>
                          <div className="w-16 h-0.5 bg-blue-500 mx-auto mt-2"></div>
                          {chartAnimated && (
                            <div className="text-xs text-green-600 mt-2 animate-fade-in">
                              ✓ Analysis Complete
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Real-time Error Stats */}
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-2xl font-bold text-red-800">25</div>
                          <div className="text-sm text-red-600">Critical Issues</div>
                        </div>
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-2xl font-bold text-orange-800">35</div>
                          <div className="text-sm text-orange-600">High Priority</div>
                        </div>
                        <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse delay-100"></div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-2xl font-bold text-blue-800">30</div>
                          <div className="text-sm text-blue-600">Medium Issues</div>
                        </div>
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse delay-200"></div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-2xl font-bold text-green-800">10</div>
                          <div className="text-sm text-green-600">Low Priority</div>
                        </div>
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse delay-300"></div>
                      </div>
                    </div>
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

              {/* Progress Bar */}
              {pipelineRunning && (
                <div className="mb-8">
                  <div className="text-center mb-4">
                    <div className="text-sm font-medium text-gray-700 mb-2">Pipeline Progress</div>
                    <div className="w-full max-w-2xl mx-auto bg-gray-200 rounded-full h-3 relative overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000 relative"
                        style={{ width: `${((currentStage + 1) / pipelineStages.length) * 100}%` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse"></div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Step {currentStage + 1} of {pipelineStages.length}
                    </div>
                  </div>
                </div>
              )}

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
                        bg-white rounded-2xl p-6 border-2 transition-all duration-500 min-w-[140px] relative overflow-hidden
                        ${isActive ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-200 animate-glow' : 'border-gray-200'}
                        ${isCompleted ? 'border-green-500 bg-green-50 shadow-lg shadow-green-200' : ''}
                        ${isFailed ? 'border-red-500 bg-red-50 shadow-lg shadow-red-200 animate-shake-glow' : ''}
                      `}>
                        {/* Glowing Background Effect */}
                        {isActive && (
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-blue-500/10 to-blue-400/20 animate-pulse"></div>
                        )}
                        {isFailed && (
                          <div className="absolute inset-0 bg-gradient-to-r from-red-400/30 via-red-500/20 to-red-400/30 animate-pulse"></div>
                        )}
                        
                        <div className="text-center relative z-10">
                          <IconComponent className={`
                            w-8 h-8 mx-auto mb-3 transition-all duration-500
                            ${isActive ? 'text-blue-600 animate-spin-slow' : ''}
                            ${isCompleted ? 'text-green-600 animate-bounce-once' : ''}
                            ${isFailed ? 'text-red-600 animate-shake' : stage.color}
                            ${stage.name === 'Deploy' && isActive ? 'animate-float' : ''}
                            ${stage.name === 'Build' && isActive ? 'animate-spin' : ''}
                          `} />
                          <div className="font-semibold text-gray-800 mb-1">{stage.name}</div>
                          <div className="text-sm text-gray-600">{stage.subtitle}</div>
                          
                          {/* Enhanced Status Indicators */}
                          {isActive && (
                            <div className="mt-2 flex justify-center">
                              <div className="flex space-x-1">
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-100"></div>
                                <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse delay-200"></div>
                              </div>
                            </div>
                          )}
                          {isCompleted && !isFailed && (
                            <div className="mt-2">
                              <CheckCircle className="w-4 h-4 text-green-500 mx-auto animate-bounce-once" />
                            </div>
                          )}
                          {isFailed && (
                            <div className="mt-2">
                              <AlertTriangle className="w-4 h-4 text-red-500 mx-auto animate-pulse" />
                            </div>
                          )}
                        </div>

                        {/* Sparkle Effects for Active Stage */}
                        {isActive && (
                          <>
                            <div className="absolute top-2 right-2 w-1 h-1 bg-blue-400 rounded-full animate-ping"></div>
                            <div className="absolute bottom-2 left-2 w-1 h-1 bg-blue-300 rounded-full animate-ping delay-300"></div>
                          </>
                        )}
                      </div>
                      
                      {/* Enhanced Arrow with Animation */}
                      {index < pipelineStages.length - 1 && (
                        <div className="relative">
                          <ArrowRight className={`
                            w-6 h-6 mx-4 transition-all duration-500
                            ${currentStage > index ? 'text-green-500 animate-pulse' : 'text-gray-400'}
                            ${pipelineRunning && currentStage === index ? 'animate-bounce' : ''}
                          `} />
                          {/* Flowing Line Effect */}
                          {pipelineRunning && currentStage === index && (
                            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-flow"></div>
                          )}
                        </div>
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

      {/* Charts Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Workflow Performance Chart */}
              <div className="border border-gray-200 rounded-2xl p-6 bg-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <BarChart3 className="w-5 h-5 text-blue-600 mr-2" />
                    <h3 className="text-lg font-semibold text-gray-800">Workflow Performance</h3>
                  </div>
                </div>
                
                <div className="mb-4">
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Successful Workflows
                  </span>
                </div>
                
                <div className="relative h-72 bg-white">
                  
                  {/* Grid background */}
                  <div className="absolute inset-0 mt-6 mb-6 ml-10 mr-4">
                    <div className="h-full w-full grid grid-rows-9 grid-cols-6 border border-gray-200">
                      {Array.from({ length: 54 }).map((_, i) => (
                        <div key={i} className="border-r border-b border-gray-100"></div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Y-axis labels */}
                  <div className="absolute left-0 top-6 bottom-6 flex flex-col justify-between text-xs text-gray-500">
                    <span>180</span>
                    <span>160</span>
                    <span>140</span>
                    <span>120</span>
                    <span>100</span>
                    <span>80</span>
                    <span>60</span>
                    <span>40</span>
                    <span>20</span>
                    <span>0</span>
                  </div>
                  
                  {/* Chart bars */}
                  <div className="absolute top-6 bottom-10 left-10 right-4 flex items-end justify-between px-4">
                    {workflowData.map((item, index) => {
                      const barHeight = (item.value / 180) * 100;
                      return (
                        <div key={item.month} className="flex flex-col items-center w-12 h-full justify-end">
                          <div 
                            className={`w-8 bg-blue-600 border border-blue-700 transition-all duration-1000 ease-out hover:bg-blue-700 cursor-pointer rounded-t-sm shadow-sm ${
                              chartsLoaded ? 'opacity-100' : 'opacity-0'
                            }`}
                            style={{
                              height: chartsLoaded ? `${Math.max(barHeight, 10)}%` : '0%',
                              transitionDelay: `${index * 200}ms`,
                              minHeight: '20px'
                            }}
                            onMouseEnter={(e) => {
                              setHoveredBar(index);
                              const rect = e.currentTarget.getBoundingClientRect();
                              setTooltipPosition({ 
                                x: rect.left + rect.width / 2, 
                                y: rect.top 
                              });
                            }}
                            onMouseLeave={() => setHoveredBar(null)}
                          ></div>
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* X-axis labels */}
                  <div className="absolute bottom-0 left-10 right-4 flex justify-between px-4">
                    {workflowData.map((item) => (
                      <span key={item.month} className="text-xs text-gray-600 w-12 text-center">{item.month}</span>
                    ))}
                  </div>
                  
                  {/* Bar Chart Tooltip */}
                  {hoveredBar !== null && workflowData[hoveredBar] && (
                    <div 
                      className="fixed bg-gray-800 text-white px-3 py-2 rounded-lg text-sm font-medium z-50 pointer-events-none transform -translate-x-1/2 -translate-y-full"
                      style={{
                        left: tooltipPosition.x,
                        top: tooltipPosition.y - 10
                      }}
                    >
                      <div className="text-center">
                        <div className="font-semibold">{workflowData[hoveredBar].month}</div>
                        <div>{workflowData[hoveredBar].value} workflows</div>
                      </div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
                    </div>
                  )}
                </div>
              </div>

              {/* Error Trends Chart */}
              <div className="border border-gray-200 rounded-2xl p-6 bg-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
                    <h3 className="text-lg font-semibold text-gray-800">Error Trends</h3>
                  </div>
                </div>
                
                <div className="mb-4">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Error Count
                  </span>
                </div>
                
                <div className="relative h-72 bg-white">
                  
                  {/* Grid background */}
                  <div className="absolute inset-0 mt-6 mb-6 ml-10 mr-4">
                    <div className="h-full w-full grid grid-rows-9 grid-cols-6 border border-gray-200">
                      {Array.from({ length: 54 }).map((_, i) => (
                        <div key={i} className="border-r border-b border-gray-100"></div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Y-axis labels */}
                  <div className="absolute left-0 top-6 bottom-6 flex flex-col justify-between text-xs text-gray-500">
                    <span>45</span>
                    <span>40</span>
                    <span>35</span>
                    <span>30</span>
                    <span>25</span>
                    <span>20</span>
                    <span>15</span>
                    <span>10</span>
                    <span>5</span>
                    <span>0</span>
                  </div>
                  
                  {/* Chart area */}
                  <div className="absolute top-6 bottom-10 left-10 right-4">
                    {/* Line chart */}
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="errorGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                        </linearGradient>
                      </defs>
                      
                      {/* Filled area */}
                      <path
                        d="M 8.33,2.22 L 25,15.56 L 41.67,37.78 L 58.33,28.89 L 75,44.44 L 91.67,60 L 91.67,100 L 8.33,100 Z"
                        fill="url(#errorGradient)"
                        className={`transition-all duration-2000 ease-out ${
                          chartsLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                      
                      {/* Line */}
                      <path
                        d="M 8.33,2.22 L 25,15.56 L 41.67,37.78 L 58.33,28.89 L 75,44.44 L 91.67,60"
                        stroke="#10b981"
                        strokeWidth="3"
                        fill="none"
                        className={`transition-all duration-2000 ease-out ${
                          chartsLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{
                          strokeDasharray: chartsLoaded ? 'none' : '300',
                          strokeDashoffset: chartsLoaded ? '0' : '300'
                        }}
                      />
                      
                      {/* Data points */}
                      {errorTrendData.map((point, index) => (
                        <circle
                          key={point.week}
                          cx={point.x}
                          cy={100 - ((point.value / 45) * 100)}
                          r="3"
                          fill="#10b981"
                          className={`transition-all duration-1000 ease-out cursor-pointer ${
                            chartsLoaded ? 'opacity-100' : 'opacity-0'
                          }`}
                          style={{ transitionDelay: `${index * 300 + 1000}ms` }}
                          onMouseEnter={(e) => {
                            setHoveredPoint(index);
                            const relativeEl = e.currentTarget.closest('.relative') as HTMLElement;
                            const svgEl = e.currentTarget.closest('svg') as SVGElement;
                            if (relativeEl && svgEl) {
                              const rect = relativeEl.getBoundingClientRect();
                              const svgRect = svgEl.getBoundingClientRect();
                              setTooltipPosition({ 
                                x: svgRect.left + (parseFloat(point.x) / 100) * svgRect.width, 
                                y: svgRect.top + ((100 - (point.value / 45) * 100) / 100) * svgRect.height 
                              });
                            }
                          }}
                          onMouseLeave={() => setHoveredPoint(null)}
                        />
                      ))}
                      
                      {/* Invisible larger circles for easier hovering */}
                      {errorTrendData.map((point, index) => (
                        <circle
                          key={`hover-${point.week}`}
                          cx={point.x}
                          cy={100 - ((point.value / 45) * 100)}
                          r="10"
                          fill="transparent"
                          className="cursor-pointer"
                          onMouseEnter={(e) => {
                            setHoveredPoint(index);
                            const relativeEl = e.currentTarget.closest('.relative') as HTMLElement;
                            const svgEl = e.currentTarget.closest('svg') as SVGElement;
                            if (relativeEl && svgEl) {
                              const rect = relativeEl.getBoundingClientRect();
                              const svgRect = svgEl.getBoundingClientRect();
                              setTooltipPosition({ 
                                x: svgRect.left + (parseFloat(point.x) / 100) * svgRect.width, 
                                y: svgRect.top + ((100 - (point.value / 45) * 100) / 100) * svgRect.height 
                              });
                            }
                          }}
                          onMouseLeave={() => setHoveredPoint(null)}
                        />
                      ))}
                    </svg>
                  </div>
                  
                  {/* X-axis labels */}
                  <div className="absolute bottom-0 left-10 right-4 flex justify-between px-4">
                    {errorTrendData.map((item) => (
                      <span key={item.week} className="text-xs text-gray-600 w-12 text-center">{item.week}</span>
                    ))}
                  </div>
                  
                  {/* Line Chart Tooltip */}
                  {hoveredPoint !== null && errorTrendData[hoveredPoint] && (
                    <div 
                      className="fixed bg-gray-800 text-white px-3 py-2 rounded-lg text-sm font-medium z-50 pointer-events-none transform -translate-x-1/2 -translate-y-full"
                      style={{
                        left: tooltipPosition.x,
                        top: tooltipPosition.y - 10
                      }}
                    >
                      <div className="text-center">
                        <div className="font-semibold">{errorTrendData[hoveredPoint].week}</div>
                        <div>{errorTrendData[hoveredPoint].value} errors</div>
                      </div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive KPI Metrics Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-blue-600 mb-4">Comprehensive KPI Metrics</h2>
              <p className="text-xl text-gray-600">Explore detailed performance indicators across all operational areas</p>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Incident and Issue Management */}
              <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
                <div className="flex items-start mb-6">
                  <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Incident and Issue Management</h3>
                    <p className="text-gray-600 text-sm">Key performance indicators for tracking and optimizing incident and issue management.</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">MTTA (Mean Time to Acknowledge)</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">MTTR (Mean Time to Resolve)</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">First Contact Resolution Rate</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Incident Reopen Rate</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-500 border border-gray-200">+1 more metrics</span>
                  </div>
                </div>
              </div>

              {/* SLA Adherence and Availability */}
              <div className="bg-purple-50 rounded-2xl p-8 border border-purple-100">
                <div className="flex items-start mb-6">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">SLA Adherence and Availability</h3>
                    <p className="text-gray-600 text-sm">Key performance indicators for tracking and optimizing sla adherence and availability.</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">SLA Compliance Rate</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Service Uptime / Availability</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Proactive Incident Detection Rate</span>
                  </div>
                </div>
              </div>

              {/* AI and Automation Effectiveness */}
              <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
                <div className="flex items-start mb-6">
                  <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">AI and Automation Effectiveness</h3>
                    <p className="text-gray-600 text-sm">Key performance indicators for tracking and optimizing ai and automation effectiveness.</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Automation Coverage</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Bot Accuracy / Confidence Score</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Model Drift / Deviation Metrics</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Self-Healing Events Triggered</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-500 border border-gray-200">+1 more metrics</span>
                  </div>
                </div>
              </div>

              {/* Observability & Monitoring KPIs */}
              <div className="bg-purple-50 rounded-2xl p-8 border border-purple-100">
                <div className="flex items-start mb-6">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm2 2a1 1 0 000 2h.01a1 1 0 100-2H5z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Observability & Monitoring KPIs</h3>
                    <p className="text-gray-600 text-sm">Key performance indicators for tracking and optimizing observability & monitoring.</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Alert Noise Reduction Rate</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Root Cause Analysis Time</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Critical Event Correlation Accuracy</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Additional KPI Categories */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
              
              {/* Team and Workflow Productivity */}
              <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
                <div className="flex items-start mb-6">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Team and Workflow Productivity</h3>
                    <p className="text-gray-600 text-sm">Key performance indicators for tracking and optimizing team and workflow productivity.</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Tickets Handled Per Engineer</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Shift-wise Handoff Efficiency</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Escalation Rate</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Training Coverage</span>
                  </div>
                </div>
              </div>

              {/* Customer & Stakeholder Satisfaction */}
              <div className="bg-yellow-50 rounded-2xl p-8 border border-yellow-100">
                <div className="flex items-start mb-6">
                  <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Customer & Stakeholder Satisfaction</h3>
                    <p className="text-gray-600 text-sm">Key performance indicators for tracking and optimizing customer & stakeholder satisfaction.</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">User Satisfaction Score (CSAT)</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">NPS (Net Promoter Score)</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Business Impact Reduction Index</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Final Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
              
              {/* Compliance & Security Monitoring */}
              <div className="bg-red-50 rounded-2xl p-8 border border-red-100">
                <div className="flex items-start mb-6">
                  <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Compliance & Security Monitoring</h3>
                    <p className="text-gray-600 text-sm">Key performance indicators for tracking and optimizing compliance & security monitoring.</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Audit Readiness Score</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Access Violation Incidents</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Regulatory SLA Alignment</span>
                  </div>
                </div>
              </div>

              {/* Financial and Cost Metrics */}
              <div className="bg-indigo-50 rounded-2xl p-8 border border-indigo-100">
                <div className="flex items-start mb-6">
                  <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Financial and Cost Metrics</h3>
                    <p className="text-gray-600 text-sm">Key performance indicators for tracking and optimizing financial and cost metrics.</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Cost per Ticket (Pre vs. Post AI)</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Ops Headcount Reduction Ratio</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">ROI on AI Investment</span>
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-200">Toolstack License Optimization</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Business Impact Reduction Index Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-blue-600 mb-4">Business Impact Reduction Index</h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto">Quantify how effectively your AI-enabled production support reduces operational or financial disruption to your business</p>
            </div>

            {/* Step-by-Step Breakdown */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">Step-by-Step Breakdown</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Baseline Impact */}
                <div className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
                  <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">Baseline Impact</h4>
                  <p className="text-gray-600 text-sm">Historical average impact before AI implementation</p>
                </div>

                {/* AI-era Impact */}
                <div className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">AI-era Impact</h4>
                  <p className="text-gray-600 text-sm">Measured impact after AI tools deployment</p>
                </div>

                {/* Reduction */}
                <div className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1V9a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586 3.707 5.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">Reduction</h4>
                  <p className="text-gray-600 text-sm">Calculated delta between baseline and AI-era</p>
                </div>

                {/* Normalized % */}
                <div className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm1 2a1 1 0 000 2h6a1 1 0 100-2H7zm6 7a1 1 0 011 1v3a1 1 0 11-2 0v-3a1 1 0 011-1zm-3 3a1 1 0 100 2h.01a1 1 0 100-2H10zm-4 1a1 1 0 011-1h.01a1 1 0 110 2H7a1 1 0 01-1-1zm1-4a1 1 0 100 2h.01a1 1 0 100-2H7zm2 1a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1zm4-4a1 1 0 100 2h.01a1 1 0 100-2H13zM9 9a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1zM7 8a1 1 0 000 2h.01a1 1 0 000-2H7z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">Normalized %</h4>
                  <p className="text-gray-600 text-sm">Expressed as percentage improvement</p>
                </div>

              </div>
            </div>

            {/* Why BIRI Matters Section */}
            <div className="bg-blue-50 rounded-3xl p-8 mt-8 border border-blue-100">
              <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">Why BIRI Matters</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Show Business Value */}
                <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1V9a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586 3.707 5.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">Show Business Value</h4>
                  <p className="text-gray-600 text-sm">Demonstrate tangible ROI to CXOs and Board members</p>
                </div>

                {/* Quantify AI Investment */}
                <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">Quantify AI Investment</h4>
                  <p className="text-gray-600 text-sm">Measure concrete returns on AI support tool investments</p>
                </div>

                {/* Performance Benchmarking */}
                <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-3">Performance Benchmarking</h4>
                  <p className="text-gray-600 text-sm">Compare performance across time, vendors, or support models</p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Value We Bring Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                  </svg>
                </div>
                <h2 className="text-4xl font-bold text-gray-800">Value We Bring</h2>
              </div>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto">Measurable improvements in efficiency, cost savings, and operational excellence for your production environment.</p>
            </div>

            {/* Value Propositions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {/* Efficiency Gains */}
              <div className="bg-green-50 rounded-3xl p-8 border border-green-100">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1V9a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586 3.707 5.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Efficiency Gains</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">Achieve up to 40% faster incident resolution through intelligent AI-driven triage systems, automated root cause analysis, and smart response workflows that eliminate manual investigation time and streamline remediation processes.</p>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-1">40%</div>
                  <div className="text-gray-700 font-medium">Faster Resolution</div>
                </div>
              </div>

              {/* Cost Savings */}
              <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Cost Savings</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">Significantly reduce operational costs by minimizing support headcount requirements while maintaining comprehensive 24×7 coverage through intelligent automation, predictive maintenance, and self-healing systems that handle routine issues without human intervention.</p>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-1">24×7</div>
                  <div className="text-gray-700 font-medium">Coverage</div>
                </div>
              </div>

              {/* Risk Reduction */}
              <div className="bg-purple-50 rounded-3xl p-8 border border-purple-100">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Risk Reduction</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">Minimize operational risks through automated compliance monitoring, real-time security guardrails, and continuous regulatory adherence checks specifically designed for BFSI and high-security environments with stringent audit requirements.</p>
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-1">100%</div>
                  <div className="text-gray-700 font-medium">Compliance</div>
                </div>
              </div>

              {/* Scalability */}
              <div className="bg-orange-50 rounded-3xl p-8 border border-orange-100">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 01-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 010-2h4a1 1 0 011 1v4a1 1 0 01-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L13.586 5H12zm-9 7a1 1 0 012 0v1.586l2.293-2.293a1 1 0 111.414 1.414L6.414 15H8a1 1 0 010 2H4a1 1 0 01-1-1v-4zm13-1a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 010-2h1.586l-2.293-2.293a1 1 0 111.414-1.414L15 13.586V12a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Scalability</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">Enable seamless growth with rapid onboarding capabilities for new systems, applications, and infrastructure components. Our platform supports zero-downtime scaling operations, ensuring business continuity during expansion phases and system upgrades.</p>
                <div className="text-center">
                  <div className="text-4xl font-bold text-orange-600 mb-1">Zero</div>
                  <div className="text-gray-700 font-medium">Downtime</div>
                </div>
              </div>

              {/* Customer Satisfaction */}
              <div className="bg-pink-50 rounded-3xl p-8 border border-pink-100 md:col-span-2 lg:col-span-1">
                <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-pink-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Customer Satisfaction</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">Drive exceptional customer satisfaction through improved system reliability, faster service restoration, and proactive issue prevention. Our clients report significantly higher customer satisfaction scores due to enhanced service quality and reduced disruptions.</p>
                <div className="text-center">
                  <div className="text-4xl font-bold text-pink-600 mb-1">95%</div>
                  <div className="text-gray-700 font-medium">Satisfaction Score</div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Why Customers Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
                    <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
                  </svg>
                </div>
                <h2 className="text-4xl font-bold text-gray-800">Why Customers Choose Us</h2>
              </div>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto">Purpose-built expertise and proven track record in serving BFSI and high-security industries.</p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Industry Focus */}
              <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100">
                <div className="flex items-start">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
                    <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6z" clipRule="evenodd" />
                      <path d="M6 8h8v2H6V8zM6 12h8v2H6v-2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Industry Focus</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Purpose-built specifically for Credit Unions, Regional Banks, and BFSI organizations. We possess deep understanding of complex regulatory requirements, compliance frameworks, and unique operational challenges that financial institutions face in today's evolving digital landscape.</p>
                  </div>
                </div>
              </div>

              {/* Trusted Partner */}
              <div className="bg-green-50 rounded-3xl p-8 border border-green-100">
                <div className="flex items-start">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
                    <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-gray-800">Trusted Partner</h3>
                      <div className="bg-white rounded-xl px-4 py-2 shadow-sm border border-green-200">
                        <div className="text-lg font-bold text-green-600">ISO</div>
                        <div className="text-xs text-gray-600">27001 Certified</div>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">ISO-27001 certified organization with extensive experience in high-security deployments, compliance-critical environments, and mission-critical infrastructure. Our security-first approach ensures your sensitive data and operations remain protected at all times.</p>
                  </div>
                </div>
              </div>

              {/* Proven Expertise */}
              <div className="bg-purple-50 rounded-3xl p-8 border border-purple-100">
                <div className="flex items-start">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
                    <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm4-3a1 1 0 00-1 1v1h2V4a1 1 0 00-1-1zM7.707 14.707a1 1 0 01-1.414-1.414L8.586 11H7a1 1 0 110-2h4a1 1 0 011 1v4a1 1 0 11-2 0v-1.586l-2.293 2.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-gray-800">Proven Expertise</h3>
                      <div className="bg-white rounded-xl px-4 py-2 shadow-sm border border-purple-200">
                        <div className="text-lg font-bold text-purple-600">10+</div>
                        <div className="text-xs text-gray-600">Years Experience</div>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Over a decade of specialized experience in data engineering, cloud infrastructure, and AI implementation with a proven track record of successful deployments in mission-critical environments. Our team has delivered complex solutions for Fortune 500 companies and regulated industries worldwide.</p>
                  </div>
                </div>
              </div>

              {/* Future-Ready */}
              <div className="bg-orange-50 rounded-3xl p-8 border border-orange-100">
                <div className="flex items-start">
                  <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
                    <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Future-Ready</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Advanced AI observability and intelligent automation are fundamentally integrated into our support model, ensuring your operations stay ahead of technological evolution. Our forward-thinking approach prepares your infrastructure for emerging challenges and opportunities in the digital economy.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-white py-16 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            
            {/* Main Footer Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
              
              {/* Left Side - Logo and Description */}
              <div>
                <div className="mb-6 flex items-center">
                  <img
                    src="https://www.decisionminds.com/assets/img/decision-minds-logo.png"
                    alt="Decision Minds"
                    className="h-10"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
                      if (fallback) fallback.style.display = "flex";
                    }}
                  />
                  <div
                    className="text-2xl font-bold text-gray-800"
                    style={{ display: "none" }}
                  >
                    Decision Minds
                  </div>
                </div>
                <p className="text-gray-600 text-base leading-relaxed max-w-md">Revolutionary AI-powered platform for intelligent decision making.</p>
              </div>

              {/* Right Side - Navigation Links */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Product Links */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-6">Product</h4>
                  <ul className="space-y-4">
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Features</a></li>
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Workflows</a></li>
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Analytics</a></li>
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Security</a></li>
                  </ul>
                </div>

                {/* Company Links */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-6">Company</h4>
                  <ul className="space-y-4">
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">About</a></li>
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Careers</a></li>
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Contact</a></li>
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Blog</a></li>
                  </ul>
                </div>

                {/* Support Links */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-6">Support</h4>
                  <ul className="space-y-4">
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Documentation</a></li>
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Help Center</a></li>
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Community</a></li>
                    <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Status</a></li>
                  </ul>
                </div>

              </div>

            </div>

            {/* Bottom Section - Copyright and Social */}
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100">
              <p className="text-gray-600 text-sm mb-4 md:mb-0">© 2024 DecisionMinds. All rights reserved.</p>
              
              {/* Social Icons */}
              <div className="flex space-x-4">
                <a href="#" className="w-6 h-6 text-gray-400 hover:text-gray-600 transition-colors">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-6 h-6 text-gray-400 hover:text-gray-600 transition-colors">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="w-6 h-6 text-gray-400 hover:text-gray-600 transition-colors">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.222.085.343-.09.375-.293 1.199-.334 1.363-.053.225-.174.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.758-1.378l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </footer>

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