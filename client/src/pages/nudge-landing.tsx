import {
  ArrowRight,
  Play,
  Brain,
  Shield,
  Database,
  Lightbulb,
  TrendingUp,
  Users,
  CheckCircle,
  ArrowUpDown,
  BookOpen,
  RefreshCw,
  Settings,
  Server,
  Eye,
  Linkedin,
  Facebook,
} from "lucide-react";
import success4Logo from "@assets/success4-logo.png";
import finstraLogo from "@assets/finstra-logo.png";
import dashboardImage from "@assets/image_1764592020526.png";
import gofundmeLogo from "@assets/image_1764591904038.png";
import informaticaLogo from "@assets/image_1764591920259.png";
import metaLogo from "@assets/image_1764591946229.png";
import synapseLogo from "@assets/image_1764593184960.png";
import askiqLogo from "@assets/image_1764593209285.png";
import strataLogo from "@assets/image_1764593589097.png";
import sentraImage from "@assets/image_1764594037292.png";
import databricksImage from "@assets/image_1764594708873.png";
import sentraLogo from "@assets/image_1764594875770.png";
import askiqImage from "@assets/image_1764603005550.png";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";

export default function NudgeLandingPage() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const carouselImages = [
    { src: dashboardImage, alt: "Strata Enterprise AI Translation Platform", label: "Strata" },
    { src: sentraImage, alt: "Sentra Incidents Dashboard", label: "Sentra" },
    { src: databricksImage, alt: "Databricks SQL Converter", label: "Databricks Accelerator" },
    { src: askiqImage, alt: "AskIQ Data Visualization Platform", label: "AskIQ" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [carouselImages.length]);
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-500 bg-clip-text text-transparent">
                AI-First Data
              </span>{" "}
              <span className="text-gray-900 relative">
                Solutions
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></span>
              </span>{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-blue-600 bg-clip-text text-transparent font-extrabold">
                Company
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Deep expertise in Data Cloud, AI, and Digital Engineering. Since
              2013, we've helped Fortune 500 clients modernize their data
              platforms, operationalize AI/ML, and achieve measurable business
              outcomes. We are ISO 27001 certified and trusted for our ability
              to work with highly sensitive, regulated data environments while
              accelerating cloud and AI adoption.
            </p>
            <Button className="bg-black text-white px-8 py-4 text-lg hover:bg-gray-800">
              <a href="#contact">Contact Us</a>
            </Button>
          </div>

          {/* Dashboard Preview Carousel */}
          <div className="mt-16 max-w-7xl mx-auto">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-2xl overflow-hidden relative group border border-gray-200">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
                </div>
                <div className="text-gray-700 text-sm font-semibold">
                  {carouselImages[currentSlide].label}
                </div>
              </div>

              {/* Carousel Images */}
              <div className="relative overflow-hidden rounded-xl">
                {carouselImages.map((image, index) => (
                  <img 
                    key={index}
                    src={image.src} 
                    alt={image.alt}
                    className={`w-full h-auto rounded-xl shadow-lg transition-all duration-700 ${
                      index === currentSlide ? 'opacity-100' : 'opacity-0 absolute top-0 left-0'
                    }`}
                  />
                ))}
                
                {/* Subtle overlay animations */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-[20%] left-[15%] w-2 h-2 bg-blue-500 rounded-full animate-ping opacity-70"></div>
                  <div className="absolute top-[35%] left-[25%] w-2 h-2 bg-green-500 rounded-full animate-ping opacity-70" style={{ animationDelay: "0.7s" }}></div>
                  <div className="absolute top-[30%] right-[20%] w-2 h-2 bg-purple-500 rounded-full animate-ping opacity-70" style={{ animationDelay: "1.4s" }}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-50/20 via-transparent to-purple-50/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>

              {/* Carousel Indicators */}
              <div className="flex justify-center mt-6 space-x-2">
                {carouselImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide ? 'bg-blue-600 w-8' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              {/* Status Bar */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-4 text-xs text-gray-600">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    <span>Analytics Stream</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse" style={{ animationDelay: "0.5s" }}></div>
                    <span>AI Insights Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI-First Data Solutions Section */}
      <section className="py-24 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight text-black">
                Unleashing the Power of{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AI-First Data Innovation
                </span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                At Decision Minds, we merge data cloud, AI, and digital
                engineering to help global enterprises accelerate transformation
                and drive measurable business value. With a proven track record
                of delivering scalable platforms and certified excellence, we
                are your trusted partner in the age of AI.
              </p>
              <h3 className="text-2xl font-bold text-black mb-6">
                Key Highlights
              </h3>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-white backdrop-blur rounded-lg p-4 text-center shadow-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-1">
                    20+
                  </div>
                  <div className="text-sm text-gray-600">Active Clients</div>
                  <div className="text-xs text-gray-500">
                    (including 10+ Fortune 500)
                  </div>
                </div>
                <div className="bg-white backdrop-blur rounded-lg p-4 text-center shadow-lg">
                  <div className="text-3xl font-bold text-purple-600 mb-1">
                    300+
                  </div>
                  <div className="text-sm text-gray-600">
                    Successful Client Engagements
                  </div>
                </div>
                <div className="bg-white backdrop-blur rounded-lg p-4 text-center shadow-lg">
                  <div className="text-3xl font-bold text-green-600 mb-1">
                    400+
                  </div>
                  <div className="text-sm text-gray-600">
                    Skilled Associates
                  </div>
                </div>
                <div className="bg-white backdrop-blur rounded-lg p-4 text-center shadow-lg">
                  <div className="text-3xl font-bold text-orange-600 mb-1">
                    ISO
                  </div>
                  <div className="text-sm text-gray-600">
                    ISO 27001 & SOC 2 Type 2
                  </div>
                  <div className="text-xs text-gray-500">Certified</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm border border-blue-200">
                  Artificial Intelligence
                </span>
                <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm border border-purple-200">
                  Data Cloud
                </span>
                <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm border border-green-200">
                  Digital Engineering
                </span>
              </div>
            </div>

            <div className="relative">
              {/* Innovative AI Visual */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl"></div>
                <div className="relative bg-white/80 backdrop-blur rounded-2xl p-8 border border-gray-200 shadow-xl">
                  {/* AI Neural Network Visualization */}
                  <div className="relative h-80 overflow-hidden">
                    {/* Network Nodes */}
                    <div className="absolute top-8 left-8 w-4 h-4 bg-blue-400 rounded-full animate-pulse"></div>
                    <div
                      className="absolute top-16 left-24 w-3 h-3 bg-purple-400 rounded-full animate-pulse"
                      style={{ animationDelay: "0.5s" }}
                    ></div>
                    <div
                      className="absolute top-12 left-40 w-5 h-5 bg-green-400 rounded-full animate-pulse"
                      style={{ animationDelay: "1s" }}
                    ></div>
                    <div
                      className="absolute top-24 left-56 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"
                      style={{ animationDelay: "1.5s" }}
                    ></div>

                    <div
                      className="absolute top-32 left-12 w-3 h-3 bg-blue-300 rounded-full animate-pulse"
                      style={{ animationDelay: "0.3s" }}
                    ></div>
                    <div
                      className="absolute top-28 left-32 w-4 h-4 bg-purple-300 rounded-full animate-pulse"
                      style={{ animationDelay: "0.8s" }}
                    ></div>
                    <div
                      className="absolute top-36 left-48 w-3 h-3 bg-green-300 rounded-full animate-pulse"
                      style={{ animationDelay: "1.3s" }}
                    ></div>

                    <div
                      className="absolute top-48 left-16 w-5 h-5 bg-blue-500 rounded-full animate-pulse"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="absolute top-44 left-36 w-3 h-3 bg-purple-500 rounded-full animate-pulse"
                      style={{ animationDelay: "0.7s" }}
                    ></div>
                    <div
                      className="absolute top-52 left-52 w-4 h-4 bg-green-500 rounded-full animate-pulse"
                      style={{ animationDelay: "1.2s" }}
                    ></div>

                    {/* Connection Lines */}
                    <svg
                      className="absolute inset-0 w-full h-full"
                      style={{ zIndex: -1 }}
                    >
                      <path
                        d="M32 32 Q80 48 160 48 Q200 52 224 96"
                        stroke="#3b82f6"
                        strokeWidth="1"
                        fill="none"
                        opacity="0.3"
                        className="animate-pulse"
                      />
                      <path
                        d="M48 128 Q120 112 192 112 Q240 116 256 160"
                        stroke="#8b5cf6"
                        strokeWidth="1"
                        fill="none"
                        opacity="0.3"
                        className="animate-pulse"
                        style={{ animationDelay: "0.5s" }}
                      />
                      <path
                        d="M64 192 Q140 176 208 176 Q260 180 280 224"
                        stroke="#10b981"
                        strokeWidth="1"
                        fill="none"
                        opacity="0.3"
                        className="animate-pulse"
                        style={{ animationDelay: "1s" }}
                      />
                    </svg>

                    {/* Data Flow Animation */}
                    <div className="absolute bottom-8 left-8 right-8">
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-gray-800">
                            AI Processing
                          </span>
                          <span className="text-xs text-gray-500">
                            Real-time
                          </span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-ping"></div>
                            <div className="text-xs text-gray-600">
                              Data Ingestion: 2.4TB/hr
                            </div>
                          </div>
                          <div className="flex items-center">
                            <div
                              className="w-2 h-2 bg-purple-500 rounded-full mr-2 animate-ping"
                              style={{ animationDelay: "0.5s" }}
                            ></div>
                            <div className="text-xs text-gray-600">
                              ML Models: 847 active
                            </div>
                          </div>
                          <div className="flex items-center">
                            <div
                              className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-ping"
                              style={{ animationDelay: "1s" }}
                            ></div>
                            <div className="text-xs text-gray-600">
                              Insights Generated: 1.2K/min
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Industries We Serve
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-6 mb-6">
              <div className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300">
                Financial
              </div>
              <div className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300">
                Technology
              </div>
              <div className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300">
                Manufacturing
              </div>
              <div className="px-4 py-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300">
                Semiconductors
              </div>
              <div className="px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300">
                Retail
              </div>
              <div className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300">
                Healthcare
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Feature Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
              From insight to impact— automate every business decision
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Enterprises use Decision Minds to go beyond traditional analytics
              and use AI to personalize customer experiences, accelerate data
              transformation, and drive intelligent automation.
            </p>
          </div>

          {/* Feature 1: Success4 */}
          <div className="max-w-7xl mx-auto mb-32">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-4xl font-bold text-black mb-6">
                  Customer Intelligence
                </h3>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Analyze customer behavior, predict churn risk, and automate
                  engagement workflows with experiences adapted to each
                  individual customer journey.
                </p>
                <Link to="/success4">
                  <Button
                    variant="ghost"
                    className="text-black p-0 text-lg font-semibold hover:bg-transparent"
                  >
                    Learn more →
                  </Button>
                </Link>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 shadow-xl">
                  <div className="bg-white rounded-lg p-6 shadow-lg">
                    <div className="flex items-center mb-4">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-sm font-semibold">
                        Customer Health Score
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="text-xs text-gray-500">Attributes</div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>retention_score</div>
                        <div>engagement_level</div>
                        <div>usage_frequency</div>
                        <div>support_tickets</div>
                        <div>feature_adoption</div>
                        <div>renewal_probability</div>
                      </div>
                      <div className="mt-4 p-3 bg-green-50 rounded-lg">
                        <div className="text-sm font-semibold text-green-800">
                          Success4 Recommendation
                        </div>
                        <div className="text-xs text-green-600 mt-1">
                          Proactive outreach recommended
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Finstra */}
          <div className="max-w-7xl mx-auto mb-32">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="lg:order-2">
                <h3 className="text-4xl font-bold text-black mb-6">
                  Member Intelligence
                </h3>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  AI-powered Member and Customer Intelligence Platform
                  purpose-built for credit unions and forward-thinking financial
                  institutions.
                </p>
                <Link to="/finstra">
                  <Button
                    variant="ghost"
                    className="text-black p-0 text-lg font-semibold hover:bg-transparent"
                  >
                    Learn more →
                  </Button>
                </Link>
              </div>
              <div className="relative lg:order-1">
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-8 shadow-xl">
                  <div className="bg-white rounded-lg p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold">
                        Risk Assessment
                      </span>
                      <div className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded">
                        Medium Risk
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Credit Score</span>
                        <span className="font-semibold">742</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Debt-to-Income</span>
                        <span className="font-semibold">28%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Payment History</span>
                        <span className="font-semibold text-green-600">
                          Excellent
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                      <div className="text-sm font-semibold text-blue-800">
                        Finstra Insight
                      </div>
                      <div className="text-xs text-blue-600 mt-1">
                        Eligible for premium products
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 3: AskIQ */}
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-4xl font-bold text-black mb-6">
                  Data Intelligence
                </h3>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Derive new insights across datasets and uncover hidden
                  patterns to accelerate your strategic decisions with
                  intelligent visualization.
                </p>
                <Button
                  variant="ghost"
                  className="text-black p-0 text-lg font-semibold hover:bg-transparent"
                >
                  Learn more →
                </Button>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 shadow-xl">
                  <div className="bg-white rounded-lg p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold">
                        AskIQ Analytics
                      </span>
                      <div className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                        +22% uplift
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="text-xs text-gray-500">
                        Campaign Performance
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Conversion Rate</span>
                        <span className="font-semibold">18.5%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Engagement Score</span>
                        <span className="font-semibold">94/100</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Revenue Impact</span>
                        <span className="font-semibold text-green-600">
                          +$2.3M
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
              Our Products
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Cutting-edge platforms designed to drive enterprise transformation
              and customer success
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Success4 Product Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="mb-6">
                <img
                  src={success4Logo}
                  alt="Success4"
                  className="h-20 object-contain"
                />
              </div>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Next-gen Customer Success Platform that empowers enterprises to
                drive adoption, retention, and growth with predictive insights
                and engagement automation.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                  Predictive Analytics
                </span>
                <span className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                  Automation
                </span>
                <span className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                  Customer Success
                </span>
              </div>
              <Button
                variant="ghost"
                className="text-black p-0 text-lg font-semibold hover:bg-transparent"
                onClick={() =>
                  window.open("https://demo.success4.us/", "_blank")
                }
              >
                Learn More →
              </Button>
            </div>

            {/* Finstra Product Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="mb-6">
                <img
                  src={finstraLogo}
                  alt="Finstra"
                  className="h-20 object-contain"
                />
              </div>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Member and customer intelligence platform for financial
                institutions. Enables smarter decisions with AI-powered
                segmentation, recommendations, and analytics.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                  Member Intelligence
                </span>
                <span className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                  AI Segmentation
                </span>
                <span className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                  Analytics
                </span>
              </div>
              <Button
                variant="ghost"
                className="text-black p-0 text-lg font-semibold hover:bg-transparent"
                onClick={() =>
                  window.open("https://auth.uat.finstra.ai/", "_blank")
                }
              >
                Learn More →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Accelerators Section */}
      <section id="accelerators" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
              Accelerators
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Powerful frameworks and tools to accelerate your digital
              transformation journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Strata */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-200 to-blue-300 rounded-bl-full opacity-30"></div>
              <div className="flex items-center mb-6 relative z-10">
                <img src={strataLogo} alt="Strata" className="h-12 object-contain" />
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                Automated SQL dialect migration accelerator to seamlessly move
                workloads from Hadoop, Hive, SQL Server, and legacy systems into
                Databricks.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                  SQL Migration
                </span>
                <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                  Databricks
                </span>
              </div>
              <div className="mt-auto">
                <Button
                  variant="ghost"
                  className="text-black p-0 text-lg font-semibold hover:bg-transparent"
                  onClick={() =>
                    window.location.href = "https://strata.decisionminds.com/"
                  }
                >
                  Learn More →
                </Button>
              </div>
            </div>

            {/* Databricks Accelerator */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-green-200 to-green-300 rounded-bl-full opacity-30"></div>
              <div className="flex items-center mb-6 relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center mr-4">
                  <RefreshCw className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-black">Databricks Accelerator</h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                An end-to-end solution for converting legacy ETL tools like
                Pentaho/Kettle to cloud-native Databricks pipelines
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                  ETL Conversion/Migration
                </span>
                <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                  Databricks
                </span>
              </div>
              <div className="mt-auto">
                <Button
                  variant="ghost"
                  className="text-black p-0 text-lg font-semibold hover:bg-transparent"
                  onClick={() => window.location.href = '/etl-migration'}
                >
                  Learn More →
                </Button>
              </div>
            </div>

            {/* Synapse */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-200 to-purple-300 rounded-bl-full opacity-30"></div>
              <div className="flex items-center mb-6 relative z-10">
                <img src={synapseLogo} alt="Synapse" className="h-12 object-contain" />
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                End-to-end platform for ML model optimization, deployment, and
                scalable hosting—similar to Kong for APIs, but purpose-built for
                AI workloads.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                  ML Optimization
                </span>
                <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                  Hosting
                </span>
              </div>
              <div className="mt-auto">
                <Button
                  variant="ghost"
                  className="text-black p-0 text-lg font-semibold hover:bg-transparent"
                  onClick={() => window.location.href = '/model-tuning'}
                >
                  Learn More →
                </Button>
              </div>
            </div>

            {/* AskIQ & Data Visualization */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-orange-200 to-orange-300 rounded-bl-full opacity-30"></div>
              <div className="flex items-center mb-6 relative z-10">
                <img src={askiqLogo} alt="AskIQ" className="h-12 object-contain" />
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                Transform raw data into compelling visual stories with dynamic
                dashboards and interactive pipelines. Deliver real-time
                intelligence that empowers smarter decisions across security and
                financial domains.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                  Dashboards
                </span>
                <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                  Analytics
                </span>
              </div>
              <div className="mt-auto">
                <Button
                  variant="ghost"
                  className="text-black p-0 text-lg font-semibold hover:bg-transparent"
                  onClick={() => window.location.href = 'https://askiq.decisionminds.com'}
                >
                  Learn More →
                </Button>
              </div>
            </div>

            {/* Sentra */}
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-teal-200 to-teal-300 rounded-bl-full opacity-30"></div>
              <div className="flex items-center mb-6 relative z-10">
                <img src={sentraLogo} alt="Sentra" className="h-12 object-contain" />
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">
                Intelligent incident management platform with AI-powered alerting,
                noise reduction, and automated incident response for enterprise
                production environments.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                  Incident Management
                </span>
                <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                  AI Alerting
                </span>
              </div>
              <div className="mt-auto">
                <Button
                  variant="ghost"
                  className="text-black p-0 text-lg font-semibold hover:bg-transparent"
                  onClick={() => window.location.href = 'https://aiops.decisionminds.com/'}
                >
                  Learn More →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Solutions Section */}
      <section id="solutions" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-6">
              Specialized Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Enterprise-grade AI and data solutions designed for
              mission-critical operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* AI-enabled Production Support */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 flex flex-col h-full">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-black">
                  AI-enabled Production Support
                </h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-8 flex-grow">
                Intelligent monitoring and automated incident response for
                mission-critical production environments with AI-powered
                diagnostics and resolution.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-sm font-medium">
                  AI Monitoring
                </span>
                <span className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-sm font-medium">
                  Auto-Resolution
                </span>
                <span className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-sm font-medium">
                  24/7 Support
                </span>
              </div>
              <Button 
                className="bg-blue-600 text-white px-6 py-3 hover:bg-blue-700 transition-colors mt-auto"
                onClick={() => window.location.href = 'https://aiops.decisionminds.com/'}
              >
                <Play className="w-4 h-4 mr-2" />
                Overview
              </Button>
            </div>

            {/* DataOps Platform Solutions */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 flex flex-col h-full">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mr-4">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-black">
                  DataOps Platform Solutions
                </h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-8 flex-grow">
                Empowering enterprises to optimize, automate, and modernize data operations across diverse sectors with scalable DataOps solutions that ensure seamless operations across platforms, pipelines, governance, and analytics.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 bg-orange-200 text-orange-800 rounded-full text-sm font-medium">
                  Data Infrastructure & Cloud
                </span>
                <span className="px-3 py-1 bg-orange-200 text-orange-800 rounded-full text-sm font-medium">
                  Data Pipelines / Integration / ETL
                </span>
                <span className="px-3 py-1 bg-orange-200 text-orange-800 rounded-full text-sm font-medium">
                  Data Visualization & BI
                </span>
              </div>
              <Button 
                className="bg-orange-600 text-white px-6 py-3 hover:bg-orange-700 transition-colors mt-auto"
                onClick={() => window.location.href = 'https://aiops.decisionminds.com/'}
              >
                <Play className="w-4 h-4 mr-2" />
                Overview
              </Button>
            </div>

            {/* DMU – Decision Minds University */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 flex flex-col h-full">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mr-4">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-black">
                  DMU – Decision Minds University
                </h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-8 flex-grow">
                Our training portal for AI, data, and advanced technologies.
                Upskill teams with hands-on labs, curated courses, and
                expert-led sessions.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 bg-purple-200 text-purple-800 rounded-full text-sm font-medium">
                  Training
                </span>
                <span className="px-3 py-1 bg-purple-200 text-purple-800 rounded-full text-sm font-medium">
                  AI Education
                </span>
              </div>
              <Button
                className="bg-purple-600 text-white px-6 py-3 hover:bg-purple-700 transition-colors mt-auto"
                onClick={() => window.location.href = 'https://dmu.decisionminds.com/'}
              >
                <Play className="w-4 h-4 mr-2" />
                Overview
              </Button>
            </div>

            {/* Infosec Awareness and Recertification Portal */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 flex flex-col h-full">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-black">
                  Infosec Awareness and Recertification Portal
                </h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-8 flex-grow">
                A centralized platform designed to ensure all employees remain
                compliant with organizational security standards and evolving
                regulatory requirements.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full text-sm font-medium">
                  Training Modules
                </span>
                <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full text-sm font-medium">
                  Compliance Tracking
                </span>
              </div>
              <Button
                className="bg-green-600 text-white px-6 py-3 hover:bg-green-700 transition-colors mt-auto"
                onClick={() =>
                  window.open("https://infosec.decisionminds.com/", "_blank")
                }
              >
                <Play className="w-4 h-4 mr-2" />
                Overview
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">
              Client Success Stories
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how we've helped Fortune 500 companies transform their data
              capabilities and drive business growth
            </p>
          </div>

          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
            {/* GoFundMe Testimonial */}
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="text-4xl text-blue-500">"</div>
                <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                  GoFundMe
                </div>
              </div>
              <blockquote className="text-gray-700 mb-8 leading-relaxed text-lg italic">
                Strong Partnerships built on Trust & Decision Minds is GFM's
                Trusted Partner to bring exceptional talent, strong domain
                expertise and ability to execute on our data analytics needs.
                Huge thank you to their current team on the ground. Decision
                Minds team continue to earn their trust everyday by great
                execution and thoughtful partnership.
              </blockquote>
              <div className="flex items-center pt-6 border-t border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-full mr-4 flex items-center justify-center text-white font-bold text-lg">
                  GF
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-lg">
                    Senior Director
                  </div>
                  <div className="text-gray-600 text-sm">
                    Head of Global Business Operations
                  </div>
                  <div className="text-green-600 font-semibold text-sm">
                    GoFundMe
                  </div>
                </div>
              </div>
            </div>

            {/* Informatica Testimonial */}
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="text-4xl text-blue-500">"</div>
                <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                  Informatica
                </div>
              </div>
              <blockquote className="text-gray-700 mb-8 leading-relaxed text-lg italic">
                Decision Minds is a genuine partner providing reliable and
                resilient data cloud services for over 5 years. Their DNA is
                Exceptional Problem Solving, Clarity on Goals and Delivering on
                Time. Looking forward for continued collaboration.
              </blockquote>
              <div className="flex items-center pt-6 border-t border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mr-4 flex items-center justify-center text-white font-bold text-lg">
                  IN
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-lg">
                    Head of Cloud Platform
                  </div>
                  <div className="text-gray-600 text-sm">Infra & MLOPS</div>
                  <div className="text-blue-600 font-semibold text-sm">
                    Informatica
                  </div>
                </div>
              </div>
            </div>

            {/* Meta Testimonial */}
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="text-4xl text-blue-500">"</div>
                <div className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                  Meta
                </div>
              </div>
              <blockquote className="text-gray-700 mb-8 leading-relaxed text-lg italic">
                I've had a great experience working with Decision minds for the
                past 2-3 years, as they have consistently provided skilled data
                professionals to support our analytics needs. Their resources
                are knowledgeable, reliable, and have seamlessly integrated with
                our team, helping us drive valuable insights. I highly recommend
                Decision Minds to anyone looking for top-tier data analytics
                talent.
              </blockquote>
              <div className="flex items-center pt-6 border-t border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mr-4 flex items-center justify-center text-white font-bold text-lg">
                  M
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-lg">
                    Head of Client Data Services
                  </div>
                  <div className="text-gray-600 text-sm">
                    Data Analytics Division
                  </div>
                  <div className="text-purple-600 font-semibold text-sm">
                    Meta
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="text-center mt-16">
            <p className="text-gray-600 text-lg mb-8">
              Trusted by leading companies worldwide
            </p>
            <div className="flex justify-center items-center space-x-12">
              <div className="px-6 py-3">
                <img src={gofundmeLogo} alt="GoFundMe" className="h-16 object-contain mix-blend-multiply" />
              </div>
              <div className="px-6 py-3">
                <img src={informaticaLogo} alt="Informatica" className="h-20 object-contain mix-blend-multiply" />
              </div>
              <div className="px-6 py-3">
                <img src={metaLogo} alt="Meta" className="h-16 object-contain mix-blend-multiply" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-black text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-8">
            Give your enterprise that intelligent edge
          </h2>
          <a href="#contact">
            <Button className="bg-white text-black px-8 py-4 text-lg hover:bg-gray-100">
              Contact Us
            </Button>
          </a>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-black mb-6">
                Get in Touch
              </h2>
              <p className="text-xl text-gray-600">
                Ready to transform your enterprise with AI-first data solutions?
                Let's discuss your needs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-black mb-6">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <svg
                        className="w-5 h-5 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-black">Email</div>
                      <div className="text-gray-600">
                        solutions@decisionminds.com
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                      <svg
                        className="w-5 h-5 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-black">Phone</div>
                      <div className="text-gray-600">(408) 940-5734</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                      <svg
                        className="w-5 h-5 text-purple-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-black">Address</div>
                      <div className="text-gray-600">San Jose, CA</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="your.email@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Tell us about your project or requirements..."
                    ></textarea>
                  </div>
                  <Button className="w-full bg-black text-white py-3 hover:bg-gray-800">
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-6 md:mb-0">
              <img
                src="https://www.decisionminds.com/assets/img/decision-minds-logo.png"
                alt="Decision Minds"
                className="h-8"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const fallback = e.currentTarget
                    .nextElementSibling as HTMLElement | null;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              <div
                className="w-8 h-8 bg-black rounded"
                style={{ display: "none" }}
              ></div>
            </div>

            <div className="flex items-center space-x-6">
              <a
                href="https://www.linkedin.com/company/decision-minds"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://www.facebook.com/DecisionMinds"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="https://twitter.com/DecisionMinds"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="border-t border-gray-100 mt-8 pt-8 text-center">
            <p className="text-gray-600">
              © 2025 Decision Minds, Inc. All rights reserved. |
              <a
                href="https://www.decisionminds.com"
                className="hover:text-black transition-colors ml-1"
              >
                Visit our website
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
