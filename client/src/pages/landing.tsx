import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Zap, Download, Palette } from "lucide-react";
import { useLocation } from "wouter";

export default function Landing() {
  const [, setLocation] = useLocation();

  const handleStartClick = () => {
    setLocation("/editor");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">AI CV Generator</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Create Professional CVs with AI-Powered Enhancement
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Build stunning resumes with our intuitive editor and let AI improve your content 
            to make you stand out to employers.
          </p>
          <Button 
            onClick={handleStartClick}
            size="lg"
            className="bg-primary hover:bg-blue-700 text-white px-8 py-4 text-lg"
            data-testid="button-start"
          >
            Start Creating Your CV
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Everything You Need to Create the Perfect CV
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">AI-Powered Enhancement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Let AI improve your professional summaries, work descriptions, and project details
                  for maximum impact.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-lg">Live Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  See your CV update in real-time as you type, with a professional layout 
                  that's ready for any industry.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Palette className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg">Multiple Templates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Choose from professional templates including classic and modern designs 
                  to match your industry.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Download className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle className="text-lg">PDF Export</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Download your completed CV as a high-quality PDF ready for job applications 
                  and printing.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Build Your Perfect CV?
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of professionals who have created stunning CVs with our AI-powered tools.
          </p>
          <Button 
            onClick={handleStartClick}
            size="lg"
            className="bg-primary hover:bg-blue-700 text-white px-8 py-4 text-lg"
            data-testid="button-start-cta"
          >
            Get Started Now - It's Free
          </Button>
        </div>
      </section>
    </div>
  );
}
