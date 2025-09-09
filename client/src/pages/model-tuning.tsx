import { Button } from "@/components/ui/button";
import { Server, Brain, Zap, CheckCircle, Clock, Settings, BarChart3, Shield, Code, Database, Users, Globe, DollarSign, Target, Lock, ChevronDown, ChevronUp } from "lucide-react";
import Header from "@/components/Header";
import { useState } from "react";

export default function ModelTuningPage() {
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
      <section className="py-20 bg-gradient-to-br from-purple-50 to-indigo-100">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <button 
              onClick={() => scrollToSection('highlights')}
              className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold mb-6 hover:bg-purple-200 transition-colors cursor-pointer"
            >
              <Server className="w-4 h-4 mr-2" />
              Open-Source Model Tuning
            </button>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Enterprise-Grade Open-Source Model Optimization
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We deliver sophisticated fine-tuning solutions for open-source large language models utilizing advanced QLoRA (Quantized Low-Rank Adaptation) and Unsloth optimization frameworks. Our methodology ensures cost-effective GPU utilization, superior task-specific performance, and uncompromising security standards. We prioritize measurable outcomes and enterprise reliability over experimental approaches.
            </p>
            <div className="flex justify-center">
              <Button 
                onClick={() => scrollToSection('highlights')}
                className="bg-purple-600 text-white px-8 py-4 text-lg hover:bg-purple-700"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Technical Capabilities */}
      <section id="highlights" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Advanced Technical Capabilities
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our platform combines cutting-edge quantization techniques with enterprise-grade security and operational excellence to deliver superior model performance at reduced computational costs.
            </p>
          </div>

          <div className="max-w-7xl mx-auto space-y-8">
            {/* QLoRA Quantization */}
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-3xl p-8 lg:p-12 border border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-3xl flex items-center justify-center shadow-lg">
                    <Zap className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">Advanced QLoRA Quantization</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Implement sophisticated 4-bit and 8-bit quantized low-rank adaptation techniques that dramatically reduce memory footprint while maintaining model fidelity. Our approach enables fine-tuning on consumer-grade hardware without compromising performance metrics or accuracy standards.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">4-bit Quantization</span>
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">8-bit Quantization</span>
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">Memory Optimization</span>
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">Consumer Hardware</span>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-200">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600 mb-2">70%</div>
                      <div className="text-sm text-gray-600 font-medium">Memory Reduction</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Optimized Training */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl p-8 lg:p-12 border border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl flex items-center justify-center shadow-lg">
                    <Clock className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">Optimized Training Infrastructure</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Leverage state-of-the-art Unsloth optimization frameworks to achieve 2-5x acceleration in training velocities. Our proprietary pipeline optimizations include advanced memory management, gradient accumulation strategies, and computational graph optimizations that significantly reduce training time while maintaining numerical stability.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Unsloth Framework</span>
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Memory Management</span>
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Gradient Accumulation</span>
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Graph Optimization</span>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-200">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">5x</div>
                      <div className="text-sm text-gray-600 font-medium">Training Speed</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enterprise Security */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl p-8 lg:p-12 border border-emerald-100 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-3xl flex items-center justify-center shadow-lg">
                    <Shield className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">Enterprise Security Architecture</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Deploy within your secure perimeter through on-premises installations or private cloud environments. Our comprehensive security framework includes automated evaluation harnesses, multi-layered safety guardrails, continuous drift monitoring, and zero-trust data handling protocols to ensure complete data sovereignty and compliance.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full font-medium">Zero-Trust</span>
                    <span className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full font-medium">On-Premise</span>
                    <span className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full font-medium">Safety Guardrails</span>
                    <span className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full font-medium">Drift Monitoring</span>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-emerald-200">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-emerald-600 mb-2">100%</div>
                      <div className="text-sm text-gray-600 font-medium">Data Sovereignty</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Supporting Capabilities Grid */}
          <div className="mt-20 max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Core Platform Features</h3>
              <p className="text-lg text-gray-600">Comprehensive capabilities that power our advanced model optimization solutions</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Instruction Tuning</h4>
                <p className="text-gray-600 text-sm leading-relaxed">Systematic task prompt engineering and behavioral optimization</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Preference Tuning</h4>
                <p className="text-gray-600 text-sm leading-relaxed">DPO and KTO optimization for alignment and compliance</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">RAG Alignment</h4>
                <p className="text-gray-600 text-sm leading-relaxed">End-to-end retrieval pipeline optimization and tuning</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Multi-Environment</h4>
                <p className="text-gray-600 text-sm leading-relaxed">On-premise, private VPC, and air-gapped deployments</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Measurable Business Value
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Our solutions deliver quantifiable improvements across operational efficiency, cost optimization, and performance metrics, backed by comprehensive evaluation frameworks and continuous monitoring systems.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Optimized Resource Utilization</h3>
              <p className="text-gray-600 leading-relaxed">
                Achieve substantial cost reductions through our advanced QLoRA methodology, which dramatically reduces memory requirements and enables deployment on cost-effective hardware configurations. Organizations typically realize 30-70% reduction in inference costs while maintaining or exceeding baseline performance metrics across diverse workloads.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Domain-Specific Performance Enhancement</h3>
              <p className="text-gray-600 leading-relaxed">
                Transform foundational models into specialized domain experts through systematic fine-tuning on your proprietary datasets. Our methodology ensures models adapt to your specific vocabulary, business logic, and communication patterns while maintaining 95% or superior task stability across iterative releases and continuous integration cycles.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Comprehensive Evaluation Framework</h3>
              <p className="text-gray-600 leading-relaxed">
                Implement rigorous validation protocols through curated task-specific golden datasets, automated regression testing suites, and multi-dimensional performance analytics. Our evaluation methodology provides transparent, reproducible assessments across accuracy, latency, and safety metrics, ensuring production readiness before deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Systematic Implementation Methodology
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Our proven four-phase approach combines rigorous requirements analysis, data engineering excellence, advanced optimization techniques, and comprehensive validation protocols to deliver enterprise-grade model solutions with measurable performance improvements and operational reliability.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {/* Step 1 */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="text-purple-600 font-bold text-lg">1</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Requirements Analysis & Strategic Planning</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Conduct comprehensive stakeholder analysis to identify specific use cases, establish quantitative performance metrics, define latency requirements, implement safety protocols, and establish measurable success criteria. This foundational phase ensures alignment between technical capabilities and business objectives while establishing clear ROI expectations and risk mitigation strategies.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="text-indigo-600 font-bold text-lg">2</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Data Engineering & Preparation</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Execute sophisticated data curation workflows including automated quality assessment, systematic cleaning protocols, and comprehensive annotation strategies. Our data preparation encompasses instruction dataset creation, preference pair generation, and retrieval-augmented generation alignment. This phase ensures high-quality training data through statistical validation, bias detection, and systematic quality control processes.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="text-blue-600 font-bold text-lg">3</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Advanced Model Optimization</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Deploy sophisticated QLoRA adapter architectures integrated with Unsloth acceleration frameworks to achieve optimal training efficiency. Our methodology incorporates deterministic seeding protocols, comprehensive experiment tracking, and systematic hyperparameter optimization. Version control systems ensure complete reproducibility while distributed training capabilities enable scalable optimization across diverse hardware configurations.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="text-green-600 font-bold text-lg">4</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Validation & Production Readiness</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Implement comprehensive validation protocols through curated golden standard datasets, systematic adversarial testing (red teaming), automated toxicity detection, personally identifiable information screening, and continuous performance drift monitoring. Our validation framework includes A/B testing capabilities, statistical significance analysis, and automated regression detection to ensure consistent production performance and compliance with enterprise security standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Models */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Supported Model Architectures</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our platform provides comprehensive fine-tuning capabilities across leading open-source language model families, ensuring compatibility with diverse architectural approaches and optimization strategies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">Llama 3.1 Family</h4>
                  <p className="text-sm text-blue-600 font-medium">Meta AI</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Latest Meta open-source models with advanced reasoning capabilities and extended context length support.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">8B</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">70B</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">405B</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mr-4">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">Mistral & Mixtral</h4>
                  <p className="text-sm text-purple-600 font-medium">Mistral AI</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Efficient European AI models with excellent performance-to-size ratio and multilingual capabilities.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">7B</span>
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">8x7B</span>
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">8x22B</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">Qwen Series</h4>
                  <p className="text-sm text-green-600 font-medium">Alibaba Cloud</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Alibaba's powerful language models with strong multilingual support and code generation capabilities.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">7B</span>
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">14B</span>
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">72B</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mr-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">Phi-3 Models</h4>
                  <p className="text-sm text-orange-600 font-medium">Microsoft</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Microsoft's efficient small language models optimized for edge deployment and resource-constrained environments.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-sm font-medium">3.8B</span>
                <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-sm font-medium">7B</span>
                <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-sm font-medium">14B</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center mr-4">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">Code-First Small LMs</h4>
                  <p className="text-sm text-indigo-600 font-medium">Specialized</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Specialized coding models optimized for software development, code completion, and technical documentation.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium">CodeLlama</span>
                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium">StarCoder</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center mr-4">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">DeepSeek Instruct</h4>
                  <p className="text-sm text-teal-600 font-medium">DeepSeek AI</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Instruction-following models with strong reasoning capabilities and specialized domain expertise.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-medium">7B</span>
                <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-medium">33B</span>
                <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-medium">67B</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optimization Methodologies */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Specialized Optimization Methodologies</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We employ sophisticated fine-tuning approaches tailored to specific use cases and performance requirements, ensuring optimal model behavior and alignment with enterprise objectives.
            </p>
          </div>

          <div className="max-w-7xl mx-auto space-y-8">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 lg:p-12 border border-blue-100 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Supervised Fine-Tuning (SFT) & Instruction Following</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Implement sophisticated instruction-following capabilities through systematic task prompt engineering, behavioral policy optimization, and safety-aligned completion patterns. Our methodology ensures models reliably interpret complex instructions while maintaining appropriate boundaries and ethical guidelines across diverse operational contexts.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Task Prompting</span>
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Policy Shaping</span>
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Safety Alignment</span>
                    <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">Completion Patterns</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 lg:p-12 border border-purple-100 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Human Preference Optimization</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Deploy advanced Direct Preference Optimization (DPO) and Kahneman-Tversky Optimization (KTO) techniques on carefully curated preference pairs to fine-tune communication style, response brevity, and regulatory compliance. This approach ensures model outputs align precisely with organizational standards, brand voice, and stakeholder expectations while maintaining consistency across diverse interaction patterns.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">DPO</span>
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">KTO</span>
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">Preference Pairs</span>
                    <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-medium">Brand Alignment</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 lg:p-12 border border-green-100 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                    <Database className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Retrieval-Augmented Generation Optimization</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Optimize the complete RAG pipeline through systematic enhancement of retrieval mechanisms, intelligent document chunking strategies, and contextual response generation. Our holistic approach fine-tunes retriever accuracy, optimizes embedding representations, and aligns answer synthesis patterns to maximize relevance, factual accuracy, and contextual coherence across enterprise knowledge bases.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-medium">Retrieval Enhancement</span>
                    <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-medium">Document Chunking</span>
                    <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-medium">Embedding Optimization</span>
                    <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-medium">Answer Synthesis</span>
                  </div>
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
                question: "What are the hardware requirements for optimal performance?",
                answer: "Our QLoRA methodology significantly reduces hardware requirements through advanced quantization and adapter techniques. Most fine-tuning operations can be executed on consumer-grade GPUs while maintaining enterprise-level performance. We conduct thorough resource planning based on your specific dataset characteristics, model complexity, and latency requirements to recommend optimal hardware configurations that balance cost-effectiveness with performance objectives."
              },
              {
                question: "What deployment options are available for high-security environments?",
                answer: "We provide comprehensive offline deployment capabilities including air-gapped installation packages, containerized environments, and complete build automation scripts. Our solutions are designed for the most restrictive security environments, ensuring that all training data, model artifacts, and inference operations remain within your designated security perimeter. We provide complete documentation and support for offline deployment scenarios without any external dependencies."
              },
              {
                question: "What evaluation methodologies ensure model quality and reliability?",
                answer: "Our comprehensive evaluation framework employs task-specific golden standard datasets, statistically rigorous A/B testing protocols, automated regression detection systems, and multi-dimensional performance analytics. We implement transparent measurement methodologies that provide clear visibility into model performance across accuracy, latency, safety, and consistency metrics. All evaluation results are documented and reproducible, ensuring stakeholders have complete confidence in model capabilities and limitations."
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

      {/* Security and Ops */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Security and Operations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Enterprise-grade security with zero trust leaks and comprehensive MLOps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <Lock className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Enterprise Security Architecture</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Deploy within your secure infrastructure through private cloud environments, on-premises installations, or air-gapped configurations. Our zero-trust security model ensures complete data sovereignty with comprehensive encryption, access controls, and audit trails.
              </p>
              <p className="text-sm text-gray-500 font-semibold">
                Zero data exfiltration tolerance - Complete security boundary protection
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Settings className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Comprehensive MLOps Framework</h3>
              <p className="text-gray-600 leading-relaxed">
                Implement enterprise-grade model lifecycle management through centralized artifact registries, automated CI/CD pipelines, comprehensive version control, and systematic deployment orchestration. Our platform provides complete traceability, automated rollback capabilities, and systematic performance monitoring to ensure operational excellence across development and production environments.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <Code className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Enterprise Integration Capabilities</h3>
              <p className="text-gray-600 leading-relaxed">
                Provide comprehensive integration solutions through RESTful APIs, language-specific SDKs, and enterprise connectors for business intelligence platforms, retrieval-augmented generation systems, and autonomous agent frameworks. Our integration architecture ensures seamless connectivity with existing enterprise systems while maintaining scalability, performance, and security standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-700">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Transform Your AI Capabilities with Enterprise-Grade Solutions
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-4xl mx-auto">
            Partner with Decision Minds to implement sophisticated model optimization strategies that prioritize operational excellence and measurable outcomes. Our proven methodology delivers cost-effective solutions with uncompromising security standards and comprehensive validation frameworks, ensuring your AI initiatives achieve sustainable business value.
          </p>
          <div className="flex justify-center">
            <Button 
              onClick={() => window.location.href = '/#contact'}
              className="bg-white text-purple-600 px-8 py-4 text-lg hover:bg-gray-100"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}