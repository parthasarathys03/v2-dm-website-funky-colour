import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import { 
  Search, 
  Play, 
  Pause, 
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

export default function AIProductionPage() {
  const [logs, setLogs] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [pipelineRunning, setPipelineRunning] = useState(false);
  const [pipelineStage, setPipelineStage] = useState(0);
  const [failureSimulated, setFailureSimulated] = useState(false);

  const analyzeLogs = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setAnalysis({
        errors: ['HTTP 500 Internal Server Error', 'NullPointerException', 'Connection Timeout'],
        warnings: ['Memory usage high', 'Deprecated API usage'],
        exceptions: ['java.lang.NullPointerException', 'java.sql.SQLException'],
        httpCodes: ['500', '404', '503'],
        oraCodes: ['ORA-00001', 'ORA-12545'],
        rootCauses: ['Database connection pool exhausted', 'Memory leak in application', 'Network connectivity issues'],
        severity: { critical: 12, high: 28, medium: 45, low: 15 }
      });
      setIsAnalyzing(false);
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
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{color: '#1e40af'}}>
              DecisionMind AI Production Support
            </h1>
            <p className="text-xl text-black max-w-4xl mx-auto leading-relaxed">
              Intelligent monitoring, automated incident response, and workflow orchestration for mission-critical environments
            </p>
          </div>
        </div>
      </section>

      {/* Auto Identify Errors Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-black text-center mb-12">
            Auto Identify Errors in Logs/Tickets
          </h2>
          
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Log Input */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg">
                  <h3 className="text-xl font-bold text-black mb-4">Live System Logs</h3>
                  <textarea
                    value={logs}
                    onChange={(e) => setLogs(e.target.value)}
                    placeholder="Paste your logs here..."
                    className="w-full h-48 p-4 border border-gray-300 rounded-lg text-black bg-gray-50 resize-none"
                  />
                  <Button 
                    onClick={analyzeLogs}
                    disabled={isAnalyzing || !logs.trim()}
                    className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    {isAnalyzing ? (
                      <>
                        <Clock className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4 mr-2" />
                        Analyze Logs
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* AI Analysis Results */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg h-full">
                  <h3 className="text-xl font-bold text-black mb-4">AI Analysis Results</h3>
                  {analysis ? (
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-black">Top Error Codes:</h4>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {analysis.httpCodes.map((code: string, idx: number) => (
                            <span key={idx} className="px-2 py-1 bg-red-100 text-red-800 rounded text-sm">
                              {code}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-black">Frequent Exceptions:</h4>
                        <ul className="text-sm text-black mt-1 space-y-1">
                          {analysis.exceptions.map((exc: string, idx: number) => (
                            <li key={idx} className="truncate">• {exc}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-black">Likely Root Causes:</h4>
                        <ul className="text-sm text-black mt-1 space-y-1">
                          {analysis.rootCauses.map((cause: string, idx: number) => (
                            <li key={idx}>• {cause}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-black py-12">
                      <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                      <p>Paste logs and click analyze to see results</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Error Severity Distribution */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg h-full">
                  <h3 className="text-xl font-bold text-black mb-4">Error Severity Distribution</h3>
                  {analysis ? (
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-black font-medium">Critical</span>
                          <span className="text-red-600 font-bold">{analysis.severity.critical}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-red-600 h-2 rounded-full transition-all duration-1000"
                            style={{width: `${(analysis.severity.critical / 100) * 100}%`}}
                          ></div>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-black font-medium">High</span>
                          <span className="text-orange-600 font-bold">{analysis.severity.high}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-orange-600 h-2 rounded-full transition-all duration-1000"
                            style={{width: `${(analysis.severity.high / 100) * 100}%`}}
                          ></div>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-black font-medium">Medium</span>
                          <span className="text-yellow-600 font-bold">{analysis.severity.medium}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-yellow-600 h-2 rounded-full transition-all duration-1000"
                            style={{width: `${(analysis.severity.medium / 100) * 100}%`}}
                          ></div>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-black font-medium">Low</span>
                          <span className="text-green-600 font-bold">{analysis.severity.low}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full transition-all duration-1000"
                            style={{width: `${(analysis.severity.low / 100) * 100}%`}}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-black py-12">
                      <BarChart3 className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                      <p>Analysis needed to show distribution</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Orchestration Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-black text-center mb-12">
            Workflow Orchestration
          </h2>
          
          <div className="max-w-6xl mx-auto">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 shadow-lg">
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
                    <span className={`font-medium ${
                      pipelineStage >= index ? 'text-black' : 'text-black'
                    }`}>
                      {stage}
                    </span>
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
                  variant="destructive"
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Simulate Failure
                </Button>
              </div>

              {/* Quality Gates */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-black">Unit Tests</span>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-sm text-black mt-1">98% passed</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-black">Security Scan</span>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-sm text-black mt-1">0 vulnerabilities</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-black">SLO Check</span>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-sm text-black mt-1">99.9% uptime</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reports Dashboard Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-black text-center mb-12">
            Reports Dashboard
          </h2>
          
          <div className="max-w-7xl mx-auto">
            {/* KPI Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-black text-sm">Incidents</p>
                    <p className="text-3xl font-bold text-black">2847</p>
                    <p className="text-green-600 text-sm">+12%</p>
                  </div>
                  <Activity className="w-8 h-8 text-blue-500" />
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-black text-sm">MTTR</p>
                    <p className="text-3xl font-bold text-black">142ms</p>
                    <p className="text-green-600 text-sm">-23%</p>
                  </div>
                  <Clock className="w-8 h-8 text-orange-500" />
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-black text-sm">Error Rate</p>
                    <p className="text-3xl font-bold text-black">99%</p>
                    <p className="text-green-600 text-sm">+5%</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-500" />
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg">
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

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg">
                <h3 className="text-xl font-bold text-black mb-4">Workflow Performance</h3>
                <div className="h-64 flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <p className="text-black">Incidents by Severity Chart</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg">
                <h3 className="text-xl font-bold text-black mb-4">Error Trends</h3>
                <div className="h-64 flex items-center justify-center">
                  <div className="text-center">
                    <TrendingUp className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <p className="text-black">Error Rate Trend Chart</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-black mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-xl text-black mb-8 max-w-2xl mx-auto">
            Experience the power of AI-driven production support and workflow orchestration
          </p>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
            Schedule a Demo
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <p className="text-black">
              © 2024 DecisionMind AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}