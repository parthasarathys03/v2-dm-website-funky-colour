import React, { useState } from 'react';
import Header from '@/components/Header';
import { Database, Cloud, BarChart3, Shield, Users, ArrowRight, CheckCircle, Clock, ChevronUp, ChevronDown, FileText, Settings } from 'lucide-react';

const DataOpsPage = () => {
  const [isEngagementOpen, setIsEngagementOpen] = useState(true);
  const [isSupportOpen, setIsSupportOpen] = useState(true);
  const [isOperatingOpen, setIsOperatingOpen] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Transform Your Data Journey with DataOps-as-a-Service
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              From cloud cost savings to AI-ready platforms, Decision Minds helps you optimize, 
              automate, and modernize your enterprise data operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors">
                Get Started
              </button>
              <button className="border-2 border-blue-300 text-blue-100 px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Talk to Our Experts
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive DataOps Support Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Comprehensive DataOps Support for Modern Enterprises
            </h2>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              Our DataOps Support offering ensures seamless operations across platforms, pipelines, 
              governance, and analytics, backed by a robust offshore delivery model.
            </p>
            
            {/* Operating Model Subsection */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Operating Model</h3>
              <div className="w-16 h-1 bg-blue-600 mx-auto mb-8"></div>
              
              {/* Engagement Structure Dropdown */}
              <div className="max-w-4xl mx-auto">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                  {/* Header */}
                  <button
                    onClick={() => setIsEngagementOpen(!isEngagementOpen)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-blue-600 mr-3" />
                      <h4 className="text-lg font-semibold text-gray-900">Engagement Structure</h4>
                    </div>
                    {isEngagementOpen ? (
                      <ChevronUp className="w-5 h-5 text-blue-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-blue-600" />
                    )}
                  </button>
                  
                  {/* Content */}
                  {isEngagementOpen && (
                    <div className="px-6 pb-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* 24x7 Global Coverage */}
                        <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                          <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                          <div>
                            <h5 className="font-medium text-gray-900 mb-1">24x7 Global Coverage</h5>
                          </div>
                        </div>
                        
                        {/* Flexible Engagements */}
                        <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                          <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                          <div>
                            <h5 className="font-medium text-gray-900 mb-1">Flexible Engagements</h5>
                            <p className="text-sm text-gray-600">(L1–L3, shared, or dedicated pods)</p>
                          </div>
                        </div>
                        
                        {/* Seamless Integration */}
                        <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                          <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                          <div>
                            <h5 className="font-medium text-gray-900 mb-1">Seamless Integration</h5>
                            <p className="text-sm text-gray-600">(Slack, Teams, Jira, ServiceNow)</p>
                          </div>
                        </div>
                        
                        {/* Defined SLAs */}
                        <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                          <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                          <div>
                            <h5 className="font-medium text-gray-900 mb-1">Defined SLAs</h5>
                            <p className="text-sm text-gray-600">(uptime, resolution, proactive reporting)</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Support & Ownership Areas Dropdown */}
              <div className="max-w-4xl mx-auto mt-6">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                  {/* Header */}
                  <button
                    onClick={() => setIsSupportOpen(!isSupportOpen)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-blue-600 mr-3" />
                      <h4 className="text-lg font-semibold text-gray-900">Support & Ownership Areas</h4>
                    </div>
                    {isSupportOpen ? (
                      <ChevronUp className="w-5 h-5 text-blue-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-blue-600" />
                    )}
                  </button>
                  
                  {/* Content */}
                  {isSupportOpen && (
                    <div className="px-6 pb-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Left Column */}
                        <div className="space-y-4">
                          {/* Monitoring & Incident Management */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Monitoring & Incident Management</h5>
                            </div>
                          </div>
                          
                          {/* Batch & Workflow Management */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Batch & Workflow Management</h5>
                            </div>
                          </div>
                          
                          {/* Pipeline Reliability & Recovery */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Pipeline Reliability & Recovery</h5>
                            </div>
                          </div>
                          
                          {/* Security & Compliance */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Security & Compliance</h5>
                            </div>
                          </div>
                          
                          {/* Documentation & Reporting */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Documentation & Reporting</h5>
                            </div>
                          </div>
                        </div>
                        
                        {/* Right Column */}
                        <div className="space-y-4">
                          {/* Change Management */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Change Management</h5>
                            </div>
                          </div>
                          
                          {/* Performance & Cost Optimization */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Performance & Cost Optimization</h5>
                            </div>
                          </div>
                          
                          {/* Data Quality & Governance */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Data Quality & Governance</h5>
                            </div>
                          </div>
                          
                          {/* User Support & Training */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">User Support & Training</h5>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Operating Practices Dropdown */}
              <div className="max-w-4xl mx-auto mt-6">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                  {/* Header */}
                  <button
                    onClick={() => setIsOperatingOpen(!isOperatingOpen)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center">
                      <Settings className="w-5 h-5 text-blue-600 mr-3" />
                      <h4 className="text-lg font-semibold text-gray-900">Operating Practices</h4>
                    </div>
                    {isOperatingOpen ? (
                      <ChevronUp className="w-5 h-5 text-blue-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-blue-600" />
                    )}
                  </button>
                  
                  {/* Content */}
                  {isOperatingOpen && (
                    <div className="px-6 pb-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Left Column */}
                        <div className="space-y-4">
                          {/* Follow-the-Sun Support */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Follow-the-Sun Support</h5>
                            </div>
                          </div>
                          
                          {/* Standardized Playbooks */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Standardized Playbooks</h5>
                            </div>
                          </div>
                          
                          {/* Client SLA Dashboards */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Client SLA Dashboards</h5>
                            </div>
                          </div>
                        </div>
                        
                        {/* Right Column */}
                        <div className="space-y-4">
                          {/* Automation-First Monitoring & Healing */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Automation-First Monitoring & Healing</h5>
                            </div>
                          </div>
                          
                          {/* Continuous Training */}
                          <div className="bg-gray-50 rounded-lg p-4 flex items-start">
                            <CheckCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-gray-900">Continuous Training</h5>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DataOps Full-Cycle Approach Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                DataOps by Decision Minds: A Full-Cycle Approach
              </h2>
              <p className="text-lg text-gray-600">
                Delivering scalable and agile DataOps solutions across the entire lifecycle
              </p>
            </div>
            
            {/* DataOps Approach Diagram */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900">DataOps Approach</h3>
              </div>
              
              <div className="relative flex items-center justify-center min-h-[400px]">
                {/* Data Sources - Left Side */}
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 space-y-6">
                  <div className="text-center">
                    <div className="text-xs font-semibold text-gray-700 mb-4">DATA SOURCES</div>
                    <div className="space-y-4">
                      <div className="flex flex-col items-center">
                        <Database className="w-8 h-8 text-gray-700 mb-2" />
                        <span className="text-xs font-medium text-gray-700">BIG DATA</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Database className="w-6 h-6 text-gray-700 mb-2" />
                        <span className="text-xs font-medium text-gray-700">RDBMS</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Cloud className="w-6 h-6 text-gray-700 mb-2" />
                        <span className="text-xs font-medium text-gray-700">CLOUD</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-6 h-6 border-2 border-gray-700 rounded mb-2 flex items-center justify-center">
                          <div className="grid grid-cols-2 gap-0.5">
                            <div className="w-1 h-1 bg-gray-700"></div>
                            <div className="w-1 h-1 bg-gray-700"></div>
                            <div className="w-1 h-1 bg-gray-700"></div>
                            <div className="w-1 h-1 bg-gray-700"></div>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-gray-700">OQL</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Infinity Loop - Center */}
                <div className="relative">
                  {/* Left Circle (Blue) */}
                  <div className="relative w-56 h-56 rounded-full bg-blue-600 flex items-center justify-center overflow-hidden">
                    {/* Inner white circle */}
                    <div className="absolute w-24 h-24 bg-white rounded-full"></div>
                    
                    {/* Text sections */}
                    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm">
                      DEVELOP
                    </div>
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white font-bold text-sm">
                      BUILD
                    </div>
                    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white font-bold text-xs text-center">
                      <div>MANAGE</div>
                      <div>ENVIRONMENTS</div>
                    </div>
                  </div>
                  
                  {/* Right Circle (Orange) overlapping */}
                  <div className="absolute top-0 left-28 w-56 h-56 rounded-full bg-orange-600 flex items-center justify-center overflow-hidden">
                    {/* Inner white circle */}
                    <div className="absolute w-24 h-24 bg-white rounded-full"></div>
                    
                    {/* Text sections */}
                    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm">
                      DEPLOY
                    </div>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white font-bold text-sm">
                      MONITOR
                    </div>
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm">
                      RELEASE
                    </div>
                  </div>
                  
                  {/* Central overlap area - blend */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16">
                    <div className="w-full h-full bg-gradient-to-r from-blue-600 to-orange-600 rounded-full opacity-80"></div>
                  </div>
                  
                  {/* Data Flow Arrows */}
                  <div className="absolute top-1/2 left-8 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-cyan-400" />
                  </div>
                  <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-cyan-400" />
                  </div>
                  
                  {/* Horizontal cyan flow line */}
                  <div className="absolute top-1/2 left-0 right-0 h-2 bg-cyan-400 transform -translate-y-1/2 opacity-80"></div>
                </div>

                {/* Outputs - Right Side */}
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 space-y-6">
                  <div className="text-center">
                    <div className="text-xs font-semibold text-gray-700 mb-4">OUTPUTS</div>
                    <div className="space-y-4">
                      <div className="flex flex-col items-center">
                        <BarChart3 className="w-6 h-6 text-gray-700 mb-2" />
                        <span className="text-xs font-medium text-gray-700">BI/REPORTING</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-6 h-6 text-gray-700 mb-2 flex items-center justify-center">
                          <div className="w-4 h-4 border-2 border-gray-700 rounded-full flex items-center justify-center">
                            <div className="w-1 h-1 bg-gray-700 rounded-full"></div>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-gray-700">DATA</span>
                        <span className="text-xs font-medium text-gray-700">SCIENCE</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-6 h-6 border-2 border-gray-700 rounded mb-2"></div>
                        <span className="text-xs font-medium text-gray-700">BUSINESS</span>
                        <span className="text-xs font-medium text-gray-700">PROCESS</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Database className="w-6 h-6 text-gray-700 mb-2" />
                        <span className="text-xs font-medium text-gray-700">DATA</span>
                        <span className="text-xs font-medium text-gray-700">WAREHOUSE</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
            <p className="text-lg text-gray-600">Delivering specialized DataOps solutions across diverse sectors</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Financial Services */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <BarChart3 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Financial Services</h3>
              <p className="text-gray-600">Risk management, regulatory compliance, and real-time analytics for BFSI organizations.</p>
            </div>

            {/* Healthcare */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Healthcare</h3>
              <p className="text-gray-600">HIPAA-compliant data platforms and patient analytics solutions.</p>
            </div>

            {/* Manufacturing */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <Database className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Manufacturing</h3>
              <p className="text-gray-600">IoT data integration and predictive maintenance analytics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Offerings */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our DataOps Offerings</h2>
            <p className="text-lg text-gray-600">Comprehensive data solutions from infrastructure to insights</p>
          </div>
          
          <div className="space-y-16">
            {/* Data Infrastructure & Cloud */}
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                  <Cloud className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Data Infrastructure & Cloud</h3>
                <p className="text-lg text-gray-600 mb-6">
                  Scalable cloud-native data platforms with automated provisioning, 
                  multi-cloud support, and enterprise-grade security.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    Cloud migration and modernization
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    Infrastructure as Code (IaC)
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    Auto-scaling and cost optimization
                  </li>
                </ul>
              </div>
              <div className="lg:w-1/2">
                <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl p-8 h-80 flex items-center justify-center">
                  <div className="text-center">
                    <Cloud className="w-24 h-24 text-orange-600 mx-auto mb-4" />
                    <p className="text-orange-800 font-semibold">Cloud Infrastructure Visualization</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Data Pipelines / Integration / ETL */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
              <div className="lg:w-1/2">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                  <Database className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Data Pipelines / Integration / ETL</h3>
                <p className="text-lg text-gray-600 mb-6">
                  Real-time and batch data processing with automated orchestration, 
                  monitoring, and error handling capabilities.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    Real-time streaming pipelines
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    Data quality and validation
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    Legacy system integration
                  </li>
                </ul>
              </div>
              <div className="lg:w-1/2">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-8 h-80 flex items-center justify-center">
                  <div className="text-center">
                    <Database className="w-24 h-24 text-blue-600 mx-auto mb-4" />
                    <p className="text-blue-800 font-semibold">Data Pipeline Architecture</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Data Visualization & BI */}
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                  <BarChart3 className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Data Visualization & BI</h3>
                <p className="text-lg text-gray-600 mb-6">
                  Interactive dashboards and self-service analytics with embedded AI 
                  for predictive insights and automated reporting.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    Interactive dashboards
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    Self-service analytics
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    Automated reporting
                  </li>
                </ul>
              </div>
              <div className="lg:w-1/2">
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-8 h-80 flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-24 h-24 text-purple-600 mx-auto mb-4" />
                    <p className="text-purple-800 font-semibold">Analytics Dashboard</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Decision Minds</h2>
            <p className="text-lg text-gray-600">Proven expertise in enterprise data transformation</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">500+</div>
              <div className="text-gray-600">Data Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
              <div className="text-gray-600">Client Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">50+</div>
              <div className="text-gray-600">Enterprise Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-600">Support & Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your DataOps Journey?</h2>
          <p className="text-xl mb-8 text-orange-100">
            Let's discuss how Decision Minds can accelerate your data transformation initiatives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Schedule Consultation
            </button>
            <button className="border-2 border-orange-300 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
              View Case Studies
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Decision Minds</h3>
            <p className="text-gray-400 mb-6">Empowering enterprises with intelligent data solutions</p>
            <div className="flex justify-center space-x-8">
              <a href="/" className="text-gray-400 hover:text-white transition-colors">Home</a>
              <a href="#offerings" className="text-gray-400 hover:text-white transition-colors">Offerings</a>
              <a href="#why-us" className="text-gray-400 hover:text-white transition-colors">Why Us</a>
              <a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800">
              <p className="text-gray-400">&copy; 2025 Decision Minds. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DataOpsPage;