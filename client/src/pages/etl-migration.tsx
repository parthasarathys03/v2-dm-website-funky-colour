import { Button } from "@/components/ui/button";
import { Shield, Brain, Zap, CheckCircle, Clock, AlertTriangle, BarChart3, Settings, Monitor, TrendingUp, Server, Database, Cloud, Users, Target, Globe, DollarSign, Award, ChevronDown, ChevronUp, Workflow, GitBranch, FileCode, Layers } from "lucide-react";
import Header from "@/components/Header";
import { useState } from "react";


export default function ETLMigrationPage() {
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
              <Workflow className="w-4 h-4 mr-2" />
              Legacy ETL Modernization
            </button>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Modernize Legacy ETL into a Cloud-Native Data Platform
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Transform your legacy ETL infrastructure into a modern, cloud-native data platform with our proven automation accelerators. We seamlessly migrate complex workflows from Pentaho, Informatica, Talend, and other traditional platforms to cutting-edge solutions like Databricks, Snowflake, and BigQuery using dbt, PySpark, and modern orchestration frameworks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => scrollToSection('what-we-do')}
                className="bg-primary text-white px-8 py-4 text-lg hover:bg-blue-700"
              >
                Explore Solution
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
              We deliver comprehensive end-to-end modernization solutions that transform your legacy ETL landscape into a cloud-native, governed, and AI-ready data platform. Our systematic approach uses proven automation accelerators to eliminate technical debt while future-proofing your data operations for emerging technologies.
            </p>
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 lg:p-12 border border-blue-100 shadow-lg">
              <div className="text-center mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Comprehensive ETL Modernization Process</h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  Our accelerators automate Pentaho/Kettle KTRs, Informatica mappings, Talend jobs, Oracle ETL, and Hadoop pipelines into PySpark and SQL models, then refactor them into dbt projects and orchestrated workflows.
                </p>
                <div className="inline-flex items-center px-6 py-3 bg-green-100 text-green-800 rounded-full font-semibold">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Result: Faster pipelines, governed transformations, and future-ready architecture
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              ⚙️ How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our proven 5-step methodology ensures comprehensive migration with minimal disruption to your operations. This systematic approach incorporates industry best practices, parallel system execution, and extensive validation protocols to guarantee successful outcomes.
            </p>
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Step 1 */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 lg:p-8 border border-blue-100 shadow-lg">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-lg">1</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Discovery & Assessment</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Comprehensive scanning and cataloging of legacy ETL jobs, dependencies, and dataflows to understand your current architecture and establish migration requirements.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 lg:p-8 border border-purple-100 shadow-lg">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-lg">2</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Automated Parsing & Translation</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Convert ETL logic into optimized PySpark/SQL for Databricks, Snowflake, BigQuery, or Synapse using our proprietary automation accelerators.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 lg:p-8 border border-emerald-100 shadow-lg flex flex-col">
                <div className="flex items-start gap-6 flex-1">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-lg">3</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Refactoring into dbt & Modern Frameworks</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Transform SQL-based transformations into modular, testable, version-controlled dbt projects while maintaining complex dataflow logic in PySpark.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-emerald-200">
                  <div className="flex flex-wrap gap-2 w-full">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">dbt</span>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">PySpark</span>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 lg:p-8 border border-orange-100 shadow-lg">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-lg">4</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Deployment & Orchestration</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Orchestrate pipelines with modern workflow engines, implement comprehensive observability, quality checks, and establish CI/CD governance frameworks.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">Airflow</span>
                      <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">Great Expectations</span>
                      <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">CI/CD</span>
                      <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">RBAC</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 5 */}
              <div className="bg-gradient-to-r from-indigo-50 to-violet-50 rounded-2xl p-6 lg:p-8 border border-indigo-100 shadow-lg lg:col-span-2">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-lg">5</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Validation & Cutover</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Comprehensive side-by-side row-level validation, performance benchmarking, and migration certification to ensure seamless production cutover. Our validation framework ensures complete data integrity through automated testing that verifies every transformation and provides certified migration reports.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Toolstack We Support */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              🛠️ Toolstack We Support
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Comprehensive support for legacy ETL platforms and modern cloud-native targets with complete transformation capabilities. Our extensive compatibility covers traditional on-premises solutions, hybrid configurations, and modern cloud architectures with seamless integration and operational continuity.
            </p>
          </div>

          <div className="max-w-7xl mx-auto space-y-8">
            {/* Legacy & Modern Platforms - 3 Column Layout */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Legacy ETL Sources */}
              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-6 lg:p-8 border border-red-100 shadow-lg flex flex-col">
                <div className="flex items-start gap-6 flex-1">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center">
                      <Database className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Legacy ETL Sources</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Automated migration from traditional ETL platforms to modern cloud-native solutions with seamless transition capabilities.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-red-200">
                  <div className="flex flex-wrap gap-2 w-full">
                    <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">Pentaho</span>
                    <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">Informatica</span>
                    <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">Talend</span>
                  </div>
                </div>
              </div>

              {/* Modern Cloud Targets */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 lg:p-8 border border-blue-100 shadow-lg flex flex-col">
                <div className="flex items-start gap-6 flex-1">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
                      <Cloud className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Modern Cloud Targets</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Deploy to leading cloud data platforms with optimized performance, auto-scaling, and intelligent partitioning capabilities.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-blue-200">
                  <div className="flex flex-wrap gap-2 w-full">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Databricks</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Snowflake</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">BigQuery</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Azure Synapse</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">AWS Glue</span>
                  </div>
                </div>
              </div>

              {/* Modern Orchestration */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100 shadow-lg flex flex-col">
                <div className="flex items-start gap-6 flex-1">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                      <Workflow className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Modern Orchestration</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Sophisticated orchestration and quality frameworks with comprehensive governance and observability.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-green-200">
                  <div className="flex flex-wrap gap-2 w-full">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Apache Airflow</span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">dbt</span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Great Expectations</span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">CI/CD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modern Frameworks Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 flex flex-col">
                <div className="flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4">
                    <FileCode className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Transformation Layer</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">Modern transformation frameworks providing modular, testable, and version-controlled logic with collaborative development and comprehensive data lineage.</p>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex gap-2 w-full">
                    <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">PySpark</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">dbt</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 flex flex-col">
                <div className="flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                    <Workflow className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Orchestration</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">Sophisticated orchestration platforms with intelligent scheduling, dependency management, and fault-tolerant execution of complex data pipelines.</p>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex gap-2 w-full">
                    <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Apache Airflow</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Databricks</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4">
                  <Monitor className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Data Quality & Observability</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">Enterprise monitoring and quality assurance with real-time observability, automated anomaly detection, and comprehensive data profiling.</p>
                <div className="text-xs text-gray-500">Great Expectations • Soda • Monte Carlo</div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Infra & Governance</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">Infrastructure automation and governance frameworks with scalable deployment, security management, and compliance monitoring capabilities.</p>
                <div className="text-xs text-gray-500">Kubernetes • Terraform • Helm • RBAC • CI/CD</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value We Bring */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              🚀 Value We Bring
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Measurable improvements in migration speed, maintainability, and operational efficiency for your data platform transformation. Our value proposition is backed by concrete metrics from successful deployments, delivering reduced costs, improved performance, and enhanced developer productivity.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Speed</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Achieve 50–70% faster migration compared to manual rewrites through proven automation accelerators. Our systematic methodology eliminates time-intensive manual coding while maintaining quality standards and comprehensive testing.
                </p>
                <div className="text-3xl font-bold text-green-600">50-70%</div>
                <div className="text-sm text-gray-500">Faster Migration</div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Maintainability</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  dbt-based transformations with comprehensive testing, data lineage, and documentation automatically generated during migration. This ensures built-in governance, collaborative development, and long-term maintainability.
                </p>
                <div className="text-3xl font-bold text-blue-600">100%</div>
                <div className="text-sm text-gray-500">Documented</div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Accuracy</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Automated test harnesses ensure 1:1 data parity validation between legacy and modernized systems. Our verification framework includes row-level comparisons, statistical analysis, and business logic validation with detailed certification reports.
                </p>
                <div className="text-3xl font-bold text-purple-600">1:1</div>
                <div className="text-sm text-gray-500">Data Parity</div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 border border-orange-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Efficiency</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Retire legacy licenses, reduce infrastructure overhead, and adopt cloud elasticity for optimal cost management. Our approach enables pay-as-you-use pricing and intelligent resource management, typically achieving 60% cost reduction.
                </p>
                <div className="text-3xl font-bold text-orange-600">60%</div>
                <div className="text-sm text-gray-500">Cost Reduction</div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl p-8 border border-indigo-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Future-Proofing</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Modernized pipelines optimized for real-time analytics, AI/ML workflows, and emerging data technologies. Our design incorporates streaming capabilities and flexible frameworks that adapt to evolving requirements.
                </p>
                <div className="text-3xl font-bold text-indigo-600">AI</div>
                <div className="text-sm text-gray-500">Ready</div>
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-8 border border-teal-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Compliance-Ready</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Built-in audit logging, role-based access control (RBAC), and comprehensive governance frameworks designed for compliance. Our architecture includes detailed tracking, automated reporting, and security controls for regulatory requirements.
                </p>
                <div className="text-3xl font-bold text-teal-600">100%</div>
                <div className="text-sm text-gray-500">Compliant</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Customers Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              📊 Why Customers Choose Us
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Proven expertise in ETL modernization with specialized accelerators and comprehensive end-to-end delivery capabilities. Our team combines decades of experience, proprietary migration tools, and deep understanding of both legacy and modern platforms to deliver maximum value and ROI.
            </p>
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Proven Accelerators */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 shadow-lg">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                      <Layers className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Proven Accelerators</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Refined automation tools and methodologies validated across BFSI, Healthcare, and Semiconductor workloads with consistent success patterns across hundreds of projects.
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="bg-white rounded-xl p-4 shadow-lg border border-blue-200">
                      <div className="text-center">
                        <div className="text-xl font-bold text-blue-600 mb-1">95%</div>
                        <div className="text-xs text-gray-600 font-medium">Success Rate</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cloud Expertise */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100 shadow-lg">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                      <Cloud className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Cloud Expertise</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Over a decade of specialized delivery experience across Databricks, Snowflake, and BigQuery with platform-specific optimizations and best practices.
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="bg-white rounded-xl p-4 shadow-lg border border-purple-200">
                      <div className="text-center">
                        <div className="text-xl font-bold text-purple-600 mb-1">10+</div>
                        <div className="text-xs text-gray-600 font-medium">Years Experience</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* End-to-End Partner */}
              <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 border border-orange-100 shadow-lg md:col-span-2">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                      <Workflow className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">End-to-End Partner</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Complete migration lifecycle management from assessment and automated conversion through dbt refactoring, validation, and production cutover. Our approach includes post-migration optimization, knowledge transfer, and ongoing support for sustained success.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                question: "How long does a typical ETL migration take with your accelerators?",
                answer: "Migration timelines vary based on complexity, but our accelerators reduce project duration by 50-70% compared to manual rewrites. A typical migration of 100-200 ETL jobs takes 3-6 months from assessment to production cutover, including comprehensive testing and validation phases."
              },
              {
                question: "Can you guarantee 1:1 data parity between legacy and modernized systems?",
                answer: "Yes, our automated test harnesses perform comprehensive row-level validation and data quality checks to ensure complete data parity. We implement side-by-side comparisons, statistical validation, and performance benchmarking before any production cutover to guarantee data integrity and accuracy."
              },
              {
                question: "What happens to our existing ETL jobs during the migration process?",
                answer: "We follow a parallel migration approach where legacy systems continue running while we build and validate the modernized platform. This ensures zero disruption to your operations. Cutover happens only after comprehensive validation and stakeholder approval, with rollback procedures in place if needed."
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
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Modernize Your ETL Infrastructure?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Transform your legacy ETL landscape into a cloud-native, governed, and AI-ready data platform with our proven accelerators and expertise.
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