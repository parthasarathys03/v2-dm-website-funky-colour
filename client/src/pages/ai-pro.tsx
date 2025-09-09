import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import { 
  Search, 
  Play, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  BarChart3, 
  TrendingUp,
  Activity,
  Settings,
  Target,
  Zap
} from "lucide-react";

export default function DecisionMindAI() {
  const [logs, setLogs] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [pipelineRunning, setPipelineRunning] = useState(false);
  const [pipelineStage, setPipelineStage] = useState(0);
  const [failureSimulated, setFailureSimulated] = useState(false);

  const analyzeLogs = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      // Analysis complete logic here
    }, 2000);
  };

  const runPipeline = () => {
    setPipelineRunning(true);
    setPipelineStage(0);
    setFailureSimulated(false);
    
    const interval = setInterval(() => {
      setPipelineStage(prev => {
        if (prev >= 3) {
          setPipelineRunning(false);
          clearInterval(interval);
          return 3;
        }
        return prev + 1;
      });
    }, 1500);
  };

  const simulateFailure = () => {
    setFailureSimulated(true);
    setPipelineStage(2);
    setPipelineRunning(false);
  };

  const stages = ['Source', 'Build', 'Deploy', 'Verify'];

  return (
    <div className="bg-white text-black">
      <Header />
      
      <main className="p-8 space-y-12">
        {/* Hero Section */}
        <section className="text-center py-12">
          <h1 className="text-5xl font-bold mb-6" style={{color: '#1e40af'}}>
            DecisionMindAI Production Support
          </h1>
          <p className="text-xl text-black max-w-4xl mx-auto leading-relaxed">
            Intelligent monitoring, automated incident response, and workflow orchestration
          </p>
        </section>

        {/* Auto Identify Errors Section */}
        <section id="logs" className="bg-gray-50 p-8 rounded-2xl">
          <h2 className="text-3xl font-bold text-black mb-8 text-center">Auto Identify Errors in Logs/Tickets</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Log Input */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-black mb-4">Live System Logs</h3>
              <textarea 
                value={logs}
                onChange={(e) => setLogs(e.target.value)}
                className="w-full h-40 p-4 border border-gray-300 rounded-md text-black bg-gray-50 resize-none"
                placeholder="Paste your logs here..."
              />
              <Button 
                onClick={analyzeLogs}
                disabled={isAnalyzing || !logs.trim()}
                className="w-full mt-4 bg-black hover:bg-gray-800 text-white"
              >
                {isAnalyzing ? (
                  <>
                    <Clock className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Analyze
                  </>
                )}
              </Button>
            </div>

            {/* AI Analysis Results */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-black mb-4">AI Analysis Results</h3>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-md">
                  <h4 className="font-semibold text-black mb-2">Detected Issues:</h4>
                  <ul className="text-sm text-black space-y-1">
                    <li>• HTTP 500 Internal Server Error</li>
                    <li>• NullPointerException detected</li>
                    <li>• Database connection timeout</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded-md">
                  <h4 className="font-semibold text-black mb-2">Root Causes:</h4>
                  <ul className="text-sm text-black space-y-1">
                    <li>• Database pool exhausted</li>
                    <li>• Memory leak in application</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Error Severity Distribution */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-black mb-4">Error Severity Distribution</h3>
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-black font-medium">Critical</span>
                    <span className="text-red-600 font-bold">12</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-600 h-2 rounded-full w-3/12"></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-black font-medium">High</span>
                    <span className="text-orange-600 font-bold">28</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-600 h-2 rounded-full w-7/12"></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-black font-medium">Medium</span>
                    <span className="text-yellow-600 font-bold">45</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full w-11/12"></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-black font-medium">Low</span>
                    <span className="text-green-600 font-bold">15</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full w-4/12"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow Orchestration Section */}
        <section id="workflow" className="bg-gray-50 p-8 rounded-2xl">
          <h2 className="text-3xl font-bold text-black mb-8 text-center">Workflow Orchestration</h2>
          
          {/* Pipeline Stages */}
          <div className="flex justify-between items-center mb-8">
            {stages.map((stage, index) => (
              <div key={stage} className="flex flex-col items-center">
                <div className={`
                  w-16 h-16 rounded-full flex items-center justify-center mb-2 transition-all duration-500
                  ${pipelineStage > index ? 'bg-green-500' : 
                    pipelineStage === index && pipelineRunning ? 'bg-blue-500 animate-pulse' :
                    failureSimulated && index === 2 ? 'bg-red-500 animate-bounce' :
                    'bg-gray-300'}
                `}>
                  {pipelineStage > index ? (
                    <CheckCircle className="w-8 h-8 text-white" />
                  ) : pipelineStage === index && pipelineRunning ? (
                    <Clock className="w-8 h-8 text-white animate-spin" />
                  ) : failureSimulated && index === 2 ? (
                    <AlertTriangle className="w-8 h-8 text-white" />
                  ) : (
                    <span className="text-white font-bold">{index + 1}</span>
                  )}
                </div>
                <span className="font-medium text-black">{stage}</span>
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-300 rounded-full h-2 mb-8">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${
                failureSimulated ? 'bg-red-500' : 'bg-blue-500'
              }`}
              style={{width: `${(pipelineStage / 3) * 100}%`}}
            ></div>
          </div>

          {/* Controls */}
          <div className="flex gap-4 justify-center mb-8">
            <Button 
              onClick={runPipeline}
              disabled={pipelineRunning}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Play className="w-4 h-4 mr-2" />
              Run Pipeline
            </Button>
            <Button 
              onClick={simulateFailure}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Simulate Failure
            </Button>
          </div>
        </section>

        {/* Reports Dashboard */}
        <section id="reports" className="bg-gray-50 p-8 rounded-2xl">
          <h2 className="text-3xl font-bold text-black mb-8 text-center">Reports Dashboard</h2>
          
          {/* KPI Cards */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-black text-sm">Incidents</p>
                  <p className="text-3xl font-bold text-black">2847</p>
                  <p className="text-green-600 text-sm">+12%</p>
                </div>
                <Activity className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-black text-sm">MTTR</p>
                  <p className="text-3xl font-bold text-black">142ms</p>
                  <p className="text-green-600 text-sm">-23%</p>
                </div>
                <Clock className="w-8 h-8 text-orange-500" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-black text-sm">Uptime</p>
                  <p className="text-3xl font-bold text-black">99%</p>
                  <p className="text-green-600 text-sm">+5%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-black text-sm">Alerts</p>
                  <p className="text-3xl font-bold text-black">23</p>
                  <p className="text-red-600 text-sm">-18%</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
            </div>
          </div>

          {/* Chart Placeholders */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-black mb-4">Workflow Performance</h3>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-black">Incidents by Severity Chart</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-black mb-4">Error Trends</h3>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <TrendingUp className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-black">Error Rate Trend Chart</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center py-12">
          <h2 className="text-4xl font-bold text-black mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-xl text-black mb-8 max-w-2xl mx-auto">
            Experience the power of AI-driven production support
          </p>
          <Button className="bg-black hover:bg-gray-800 text-white px-8 py-4 text-lg animate-pulse">
            Schedule a Demo
          </Button>
        </section>
      </main>
      
      <footer className="mt-10 p-4 text-center bg-gray-50">
        <p className="text-black">&copy; {new Date().getFullYear()} DecisionMindAI. All rights reserved.</p>
      </footer>
    </div>
  );
}