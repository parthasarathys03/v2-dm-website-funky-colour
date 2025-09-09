import { Button } from "@/components/ui/button";
import { Eye, Brain, Zap, CheckCircle, Clock, BarChart3, PieChart, TrendingUp, Database, Users, Globe, Shield } from "lucide-react";
import Header from "@/components/Header";

export default function AskIQPage() {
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
      <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-100">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <button 
              onClick={() => scrollToSection('features')}
              className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-semibold mb-6 hover:bg-orange-200 transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4 mr-2" />
              AskIQ Data Intelligence Platform
            </button>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Transform Data into Visual Intelligence
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Transform raw data into compelling visual stories with dynamic dashboards and interactive pipelines. Deliver real-time intelligence that empowers smarter decisions across security and financial domains.
            </p>
            <div className="flex justify-center">
              <Button 
                onClick={() => scrollToSection('features')}
                className="bg-orange-600 text-white px-8 py-4 text-lg hover:bg-orange-700"
              >
                Explore Platform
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
              Unlock Hidden Insights in Your Data
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Derive new insights across datasets and uncover hidden patterns to accelerate your strategic decisions with intelligent visualization
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Brain className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">AI-Powered Analytics</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced machine learning algorithms automatically identify patterns, anomalies, and correlations in your data
              </p>
            </div>
            
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Real-Time Dashboards</h3>
              <p className="text-gray-600 leading-relaxed">
                Dynamic, interactive dashboards that update in real-time, providing instant visibility into your most critical metrics
              </p>
            </div>
            
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Predictive Intelligence</h3>
              <p className="text-gray-600 leading-relaxed">
                Forecast trends and outcomes with predictive models that help you make proactive, data-driven decisions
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
              Comprehensive Data Visualization Suite
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Interactive Dashboards */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                  <BarChart3 className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Interactive Dashboards</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Create stunning, interactive dashboards with drag-and-drop simplicity. Connect multiple data sources and build custom visualizations in minutes.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Drag-and-drop dashboard builder</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Real-time data streaming and updates</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Custom visualization components</span>
                </li>
              </ul>
            </div>

            {/* Advanced Analytics */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mr-4">
                  <Brain className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">AI-Powered Analytics</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Leverage advanced AI algorithms to automatically discover insights, detect anomalies, and identify patterns that would be impossible to find manually.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Automated pattern recognition and anomaly detection</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Predictive modeling and forecasting</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Natural language query interface</span>
                </li>
              </ul>
            </div>

            {/* Data Integration */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <Database className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Universal Data Integration</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Connect to any data source with our extensive library of connectors. From databases to APIs, files to cloud services, bring all your data together.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">200+ pre-built data connectors</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Real-time and batch data processing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Automated data quality and validation</span>
                </li>
              </ul>
            </div>

            {/* Collaboration Tools */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Team Collaboration</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Share insights across your organization with powerful collaboration features, role-based access controls, and embedded analytics.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Role-based access and permissions</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Embedded dashboards and reports</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Automated report scheduling and alerts</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Applications */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Industry-Specific Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized dashboards and analytics for security, finance, and enterprise operations
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {/* Security Analytics */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <Shield className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Security & Compliance Analytics</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Monitor security events, track compliance metrics, and visualize threat landscapes with specialized security dashboards and real-time alerting systems.
                  </p>
                </div>
              </div>

              {/* Financial Analytics */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Financial Intelligence</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Track financial performance, monitor risk metrics, and visualize market trends with purpose-built financial analytics and forecasting capabilities.
                  </p>
                </div>
              </div>

              {/* Operational Analytics */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Operational Excellence</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Optimize business operations with KPI tracking, performance monitoring, and process analytics that provide actionable insights for continuous improvement.
                  </p>
                </div>
              </div>

              {/* Customer Analytics */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Customer Intelligence</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Understand customer behavior, track engagement metrics, and predict customer lifetime value with advanced analytics and segmentation tools.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-700">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Visualize Your Data Intelligence?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-3xl mx-auto">
            Transform your raw data into compelling visual stories and unlock hidden insights that drive smarter business decisions.
          </p>
          <div className="flex justify-center">
            <Button 
              onClick={() => window.location.href = '/#contact'}
              className="bg-white text-orange-600 px-8 py-4 text-lg hover:bg-gray-100"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}