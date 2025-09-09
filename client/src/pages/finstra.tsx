import { ArrowLeft, Play, Shield, TrendingUp, Users, BarChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

export default function FinstraPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-primary/10 text-primary mb-6" variant="secondary">
              MEMBER INTELLIGENCE PLATFORM
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
              Finstra
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              AI-powered Member and Customer Intelligence Platform purpose-built for credit unions and forward-thinking financial institutions. It unifies data from core banking, digital channels, and third-party systems to deliver 360° member insights, predictive segmentation, and real-time recommendations that drive growth, retention, and personalized experiences.
            </p>
            <div className="flex justify-center">
              <Button 
                onClick={() => window.location.href = '/#contact'}
                size="lg" 
                className="bg-primary text-white px-8 py-4"
              >
                Contact Us
                <Play className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-6">Core Capabilities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced analytics and intelligence for financial service providers
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">AI Segmentation</h3>
                <p className="text-gray-600 text-sm">
                  Intelligent customer clustering based on behavior and financial patterns.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Predictive Analytics</h3>
                <p className="text-gray-600 text-sm">
                  Forecast customer needs and identify growth opportunities.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-bold mb-2">Risk Assessment</h3>
                <p className="text-gray-600 text-sm">
                  Real-time risk evaluation and compliance monitoring.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold mb-2">Performance Insights</h3>
                <p className="text-gray-600 text-sm">
                  Comprehensive reporting and business intelligence dashboards.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-12 text-center">Built for Financial Institutions</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-primary">Banks & Credit Unions</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600">Member lifecycle management and retention strategies</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600">Cross-selling optimization for financial products</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600">Fraud detection and risk management</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-6 text-primary">Investment Firms</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600">Portfolio performance analytics and insights</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600">Client segmentation for personalized services</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600">Regulatory compliance and reporting automation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Unlock Member Intelligence?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Transform your financial institution with AI-powered customer insights.
          </p>
          <Button 
            onClick={() => window.location.href = '/#contact'}
            size="lg" 
            className="bg-secondary text-white px-8 py-4 hover:bg-secondary/90"
          >
            Contact Us
            <Play className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}