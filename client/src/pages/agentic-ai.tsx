import { Button } from "@/components/ui/button";
import { ArrowLeft, Settings, Brain, Zap, CheckCircle, Clock, Globe, Workflow, Code, Database, Users, BarChart3 } from "lucide-react";
import Header from "@/components/Header";

export default function AgenticAIPage() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-cyan-100">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <button 
              onClick={() => scrollToSection('features')}
              className="inline-flex items-center px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-semibold mb-6 hover:bg-teal-200 transition-colors cursor-pointer"
            >
              <Settings className="w-4 h-4 mr-2" />
              Agentic AI Workflow Automation
            </button>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Autonomous AI Workflows with n8n Stack
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Revolutionary agentic AI system that autonomously manages cloud infrastructure, automates employee onboarding, and orchestrates complex business processes with zero human intervention.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => scrollToSection('features')}
                className="bg-teal-600 text-white px-8 py-4 text-lg hover:bg-teal-700"
              >
                Explore Capabilities
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Transform Operations with Agentic AI
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our n8n-powered autonomous system handles complex workflows from cloud provisioning to customer onboarding without human intervention
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Zero-Touch Automation</h3>
              <p className="text-gray-600 leading-relaxed">
                Complete autonomous operation from resource provisioning to user onboarding without any manual intervention
              </p>
            </div>
            
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Brain className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Intelligent Decision Making</h3>
              <p className="text-gray-600 leading-relaxed">
                AI agents make contextual decisions, adapt to changing requirements, and optimize workflows in real-time
              </p>
            </div>
            
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Multi-Cloud Orchestration</h3>
              <p className="text-gray-600 leading-relaxed">
                Seamlessly provision and manage resources across AWS, Azure, GCP, and hybrid environments
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Comprehensive Agentic AI Capabilities
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Cloud Infrastructure Automation */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mr-4">
                  <Globe className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Cloud Infrastructure Automation</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Autonomous provisioning and management of cloud compute, network, and storage resources with intelligent optimization and cost control.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Automatic resource scaling based on demand patterns</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Multi-cloud deployment and failover management</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Cost optimization through intelligent workload placement</span>
                </li>
              </ul>
            </div>

            {/* Employee & Customer Onboarding */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-cyan-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Zero-Touch Onboarding</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Complete automation of employee and customer onboarding processes from account creation to system access provisioning.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Automated account creation and credential management</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Dynamic role assignment and permission provisioning</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Intelligent workflow routing based on user profiles</span>
                </li>
              </ul>
            </div>

            {/* n8n Workflow Engine */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                  <Workflow className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">n8n Workflow Engine</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Advanced workflow orchestration using n8n framework with AI-enhanced decision nodes and adaptive execution paths.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Visual workflow design with AI-powered optimization</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Real-time workflow adaptation and error recovery</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Integration with 400+ services and APIs</span>
                </li>
              </ul>
            </div>

            {/* Intelligent Monitoring */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Intelligent Monitoring</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Comprehensive monitoring and analytics with predictive insights and automated issue resolution.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Predictive anomaly detection and prevention</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Real-time performance optimization</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Automated reporting and compliance tracking</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Architecture */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Technical Architecture
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built on proven technologies with enterprise-grade scalability and security
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {/* Core Stack */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="text-teal-600 font-bold text-lg">1</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">n8n Workflow Engine</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Open-source workflow automation platform enhanced with AI decision nodes, providing visual workflow design, extensive integration capabilities, and fault-tolerant execution.
                  </p>
                </div>
              </div>

              {/* AI Layer */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="text-cyan-600 font-bold text-lg">2</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Agentic AI Layer</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Advanced AI agents powered by large language models that understand context, make autonomous decisions, and adapt workflows based on changing business requirements and environmental conditions.
                  </p>
                </div>
              </div>

              {/* Cloud Integration */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="text-blue-600 font-bold text-lg">3</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Multi-Cloud Integration</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Seamless integration with major cloud providers (AWS, Azure, GCP) through unified APIs, enabling cross-cloud resource management, cost optimization, and disaster recovery automation.
                  </p>
                </div>
              </div>

              {/* Security & Compliance */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="text-purple-600 font-bold text-lg">4</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Security & Compliance</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Enterprise-grade security with encrypted communication, role-based access control, audit logging, and automated compliance monitoring for SOC 2, GDPR, and industry-specific requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-teal-600 to-cyan-700">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Automate with Agentic AI?
          </h2>
          <p className="text-xl text-teal-100 mb-8 max-w-3xl mx-auto">
            Transform your operations with autonomous AI workflows that handle everything from cloud provisioning to customer onboarding without human intervention.
          </p>
          <div className="flex justify-center">
            <Button 
              onClick={() => window.location.href = '/#contact'}
              className="bg-white text-teal-600 px-8 py-4 text-lg hover:bg-gray-100"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}