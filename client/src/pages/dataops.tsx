import React, { useState } from 'react';
import Header from '@/components/Header';
import { Database, Cloud, BarChart3, Shield, Users, ArrowRight, CheckCircle, Clock, ChevronUp, ChevronDown, FileText, Settings, Eye, Search, ShieldCheck, Lock } from 'lucide-react';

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

      {/* Multi-Layered Cybersecurity Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                A Multi-Layered Approach to Cybersecurity for DataOps as a Service
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                Think of your security not as a single wall, but as a series of protective layers. If one layer is breached, the next is there to stop the attack.
              </p>
            </div>
            
            {/* Security Layers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Layer 1: Platform & Infrastructure Security */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mr-4">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full text-sm font-bold">
                    1
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Platform & Infrastructure Security
                </h3>
                <p className="text-gray-600">
                  Protects the cloud foundation with secure configurations and firewalls.
                </p>
              </div>

              {/* Layer 2: Data Security & Governance */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mr-4">
                    <Database className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full text-sm font-bold">
                    2
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Data Security & Governance
                </h3>
                <p className="text-gray-600">
                  Keeps your data safe with encryption, masking, and strict access controls.
                </p>
              </div>

              {/* Layer 3: Application & Pipeline Security */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mr-4">
                    <Lock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full text-sm font-bold">
                    3
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Application & Pipeline Security
                </h3>
                <p className="text-gray-600">
                  Ensures your workflows are safe through secure coding and pipeline monitoring.
                </p>
              </div>

              {/* Layer 4: Identity & Access Management */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mr-4">
                    <Eye className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full text-sm font-bold">
                    4
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Identity & Access Management
                </h3>
                <p className="text-gray-600">
                  Only the right people and systems get access, secured with MFA and SSO.
                </p>
              </div>

              {/* Layer 5: Monitoring & Response */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mr-4">
                    <Search className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full text-sm font-bold">
                    5
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Monitoring & Response
                </h3>
                <p className="text-gray-600">
                  Detects suspicious activity and responds instantly to threats.
                </p>
              </div>

              {/* Layer 6: Compliance & Trust */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mr-4">
                    <ShieldCheck className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full text-sm font-bold">
                    6
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Compliance & Trust
                </h3>
                <p className="text-gray-600">
                  Independent certifications and audits that prove your systems are secure.
                </p>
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
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our DataOps solutions are tailored for diverse industry needs, ensuring scalability and compliance across sectors.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Financial</h3>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Database className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Technology</h3>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Settings className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Manufacturing</h3>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Healthcare</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Transform Your Data Operations?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Let's discuss how our DataOps-as-a-Service can drive your business forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors">
                Schedule a Consultation
              </button>
              <button className="border-2 border-blue-300 text-blue-100 px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Download Our Brochure
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DataOpsPage;