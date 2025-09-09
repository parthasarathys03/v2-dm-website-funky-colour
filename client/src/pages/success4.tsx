import { ArrowLeft, Play, CheckCircle, BarChart3, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

export default function Success4Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-primary/10 text-primary mb-6" variant="secondary">
              CUSTOMER SUCCESS PLATFORM
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
              Success4
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Next-generation Customer Success Platform that empowers enterprises to drive adoption, retention, and growth with predictive insights and engagement automation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => window.location.href = '/#contact'}
                size="lg" 
                className="bg-primary text-white px-8 py-4"
              >
                Contact Us
                <Play className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary px-8 py-4">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-6">Key Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive tools to transform your customer success operations
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BarChart3 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">Predictive Analytics</h3>
                <p className="text-gray-600">
                  AI-powered insights to predict customer behavior and identify at-risk accounts before churn occurs.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-4">Engagement Automation</h3>
                <p className="text-gray-600">
                  Automated workflows and personalized touchpoints to drive customer adoption and satisfaction.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-4">Growth Intelligence</h3>
                <p className="text-gray-600">
                  Identify expansion opportunities and optimize customer lifetime value through data-driven insights.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-12 text-center">Why Success4?</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-green-500 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Reduce Churn by 40%</h3>
                  <p className="text-gray-600">Proactive identification of at-risk customers with automated intervention workflows.</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-green-500 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Increase Expansion Revenue by 60%</h3>
                  <p className="text-gray-600">AI-driven insights to identify upsell and cross-sell opportunities at the right time.</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-green-500 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Improve Team Efficiency by 50%</h3>
                  <p className="text-gray-600">Automated workflows and intelligent prioritization help teams focus on high-impact activities.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Customer Success?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join leading companies using Success4 to drive growth and retention.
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