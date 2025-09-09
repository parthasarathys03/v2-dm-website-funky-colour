import { Button } from "@/components/ui/button";
import { Shield, Brain, Zap, CheckCircle, Clock, AlertTriangle, BarChart3, Settings, Monitor, TrendingUp, Server, Database, Cloud, Users, Target, Globe, DollarSign, Award, ChevronDown, ChevronUp } from "lucide-react";
import Header from "@/components/Header";
import { useState } from "react";

export default function AIProductionPage() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto text-center">
            <button 
              onClick={() => scrollToSection('what-we-do')}
              className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-6 hover:bg-blue-200 transition-colors cursor-pointer"
            >
              <Brain className="w-4 h-4 mr-2" />
              AI + Automation Production Support
            </button>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Reimagine Production Support with AI + Automation
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              24×7 coverage, faster resolution, and smarter operations — built for BFSI and high-security industries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => scrollToSection('what-we-do')}
                className="bg-primary text-white px-8 py-4 text-lg hover:bg-blue-700"
              >
                Discover Our Approach
              </Button>
              <Button 
                onClick={() => window.location.href = '/#contact'}
                variant="outline" 
                className="px-8 py-4 text-lg"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section id="what-we-do" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              💡 What We Do
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We deliver AI-enabled production support that blends human expertise with automation, observability, and domain-specific intelligence.
            </p>
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 lg:p-12 border border-blue-100 shadow-lg">
              <div className="text-center mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our solution goes beyond "monitor and respond":</h3>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Proactive Detection</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Detects and resolves incidents proactively before they impact users
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Settings className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Task Automation</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Automates repetitive tasks and operational workflows intelligently
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Predictive Insights</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Provides predictive insights to reduce downtime and optimize performance
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Database className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Seamless Integration</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Integrates seamlessly with your ITSM and core banking stack
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Toolstack We Support */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              🛠️ Toolstack We Support
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We bring deep expertise across legacy and modern ecosystems, ensuring seamless integration with your existing technology stack.
            </p>
          </div>

          <div className="max-w-7xl mx-auto space-y-8">
            {/* Observability & Monitoring */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 lg:p-12 border border-blue-100 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center">
                    <Monitor className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Observability & Monitoring</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Comprehensive monitoring and observability tools for real-time visibility into your production environments.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Datadog</span>
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Dynatrace</span>
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Prometheus</span>
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Grafana</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ITSM & Workflow */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 lg:p-12 border border-purple-100 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
                    <Settings className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">ITSM & Workflow</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Enterprise service management and workflow automation platforms for streamlined operations.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">ServiceNow</span>
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">Jira</span>
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">PagerDuty</span>
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">ITIL Frameworks</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Banking & BFSI */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 lg:p-12 border border-emerald-100 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Core Banking & BFSI</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Specialized expertise in banking and financial services technology platforms and processors.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full font-medium">Fiserv DNA</span>
                    <span className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full font-medium">Jack Henry</span>
                    <span className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full font-medium">Credit Card Processors</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Platforms Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4">
                  <Cloud className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Cloud & Infrastructure</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">Modern cloud platforms and infrastructure tools</p>
                <div className="text-xs text-gray-500">AWS • Azure • Kubernetes • Terraform • Helm</div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Data & Analytics</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">Advanced data platforms and analytics tools</p>
                <div className="text-xs text-gray-500">Snowflake • Databricks • SQL Platforms</div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Enterprise IT</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">Productivity and enterprise IT solutions</p>
                <div className="text-xs text-gray-500">Office 365 • Exchange • Active Directory</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value We Bring */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              🚀 Value We Bring
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Measurable improvements in efficiency, cost savings, and operational excellence for your production environment.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Efficiency Gains</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Achieve up to 40% faster incident resolution through intelligent AI-driven triage systems, automated root cause analysis, and smart response workflows that eliminate manual investigation time and streamline remediation processes.
                </p>
                <div className="text-3xl font-bold text-green-600">40%</div>
                <div className="text-sm text-gray-500">Faster Resolution</div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Savings</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Significantly reduce operational costs by minimizing support headcount requirements while maintaining comprehensive 24×7 coverage through intelligent automation, predictive maintenance, and self-healing systems that handle routine issues without human intervention.
                </p>
                <div className="text-3xl font-bold text-blue-600">24×7</div>
                <div className="text-sm text-gray-500">Coverage</div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Risk Reduction</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Minimize operational risks through automated compliance monitoring, real-time security guardrails, and continuous regulatory adherence checks specifically designed for BFSI and high-security environments with stringent audit requirements.
                </p>
                <div className="text-3xl font-bold text-purple-600">100%</div>
                <div className="text-sm text-gray-500">Compliance</div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 border border-orange-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Scalability</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Enable seamless growth with rapid onboarding capabilities for new systems, applications, and infrastructure components. Our platform supports zero-downtime scaling operations, ensuring business continuity during expansion phases and system upgrades.
                </p>
                <div className="text-3xl font-bold text-orange-600">Zero</div>
                <div className="text-sm text-gray-500">Downtime</div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl p-8 border border-indigo-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Customer Satisfaction</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Drive exceptional customer satisfaction through improved system reliability, faster service restoration, and proactive issue prevention. Our clients report significantly higher customer satisfaction scores due to enhanced service quality and reduced disruptions.
                </p>
                <div className="text-3xl font-bold text-indigo-600">95%</div>
                <div className="text-sm text-gray-500">Satisfaction Score</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Customers Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              📊 Why Customers Choose Us
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Purpose-built expertise and proven track record in serving BFSI and high-security industries.
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-8">
            {/* Industry Focus */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 lg:p-12 border border-blue-100 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Industry Focus</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Purpose-built specifically for Credit Unions, Regional Banks, and BFSI organizations. We possess deep understanding of complex regulatory requirements, compliance frameworks, and unique operational challenges that financial institutions face in today's evolving digital landscape.
                  </p>
                </div>
              </div>
            </div>

            {/* Trusted Partner */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 lg:p-12 border border-emerald-100 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Trusted Partner</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    ISO-27001 certified organization with extensive experience in high-security deployments, compliance-critical environments, and mission-critical infrastructure. Our security-first approach ensures your sensitive data and operations remain protected at all times.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-emerald-200">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-emerald-600 mb-2">ISO</div>
                      <div className="text-sm text-gray-600 font-medium">27001 Certified</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Proven Expertise */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 lg:p-12 border border-purple-100 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Proven Expertise</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Over a decade of specialized experience in data engineering, cloud infrastructure, and AI implementation with a proven track record of successful deployments in mission-critical environments. Our team has delivered complex solutions for Fortune 500 companies and regulated industries worldwide.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-200">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-2">10+</div>
                      <div className="text-sm text-gray-600 font-medium">Years Experience</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Future-Ready */}
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 lg:p-12 border border-orange-100 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Future-Ready</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Advanced AI observability and intelligent automation are fundamentally integrated into our support model, ensuring your operations stay ahead of technological evolution. Our forward-thinking approach prepares your infrastructure for emerging challenges and opportunities in the digital economy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                question: "How does AI-enabled production support differ from traditional monitoring?",
                answer: "Our AI-enabled approach goes beyond reactive monitoring by providing proactive incident detection, automated resolution workflows, and predictive insights. Instead of just alerting when issues occur, our system anticipates problems, automatically resolves common issues, and provides intelligent recommendations to prevent future incidents."
              },
              {
                question: "What security measures are in place for BFSI and high-security environments?",
                answer: "We maintain ISO-27001 certification and implement comprehensive security frameworks including zero-trust data handling, automated compliance checks, and deployment within your secure perimeter. Our solutions support air-gapped environments and include multi-layered safety guardrails specifically designed for regulated industries."
              },
              {
                question: "How quickly can you onboard new systems and integrate with existing toolstacks?",
                answer: "Our platform is designed for rapid onboarding with zero-downtime scaling. We support seamless integration with your existing ITSM, core banking, and observability tools. Most implementations can be completed within 2-4 weeks, depending on the complexity of your environment and specific integration requirements."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:bg-gray-50"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                  <div className="flex-shrink-0">
                    {expandedFAQ === index ? (
                      <ChevronUp className="w-5 h-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    )}
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out ${
                  expandedFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden`}>
                  <div className="px-8 pb-6">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Production Operations?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Discover how AI-enabled production support can reduce downtime, accelerate issue resolution, and optimize your critical business applications.
          </p>
          <div className="flex justify-center">
            <Button 
              onClick={() => window.location.href = '/#contact'}
              className="bg-white text-blue-600 px-8 py-4 text-lg hover:bg-gray-100"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}