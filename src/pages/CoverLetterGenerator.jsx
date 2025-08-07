import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/DashboardLayout';
import Button from '../components/Button';
import { Upload, Wand2, Copy, Download, RefreshCw } from 'lucide-react';

const CoverLetterGenerator = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    resume: null,
    jobDescription: '',
    companyName: '',
    position: ''
  });
  const [generatedLetter, setGeneratedLetter] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    
    // Mock AI generation - in real app this would call an AI API
    setTimeout(() => {
      const mockLetter = `Dear Hiring Manager,

I am writing to express my strong interest in the ${formData.position || 'Software Engineer'} position at ${formData.companyName || 'your company'}. With my background in software development and passion for innovative technology solutions, I am excited about the opportunity to contribute to your team.

Based on the job description you provided, I believe my experience aligns perfectly with your requirements. My technical expertise includes:

• Full-stack web development with modern frameworks
• Experience with cloud technologies and DevOps practices  
• Strong problem-solving and analytical skills
• Proven track record of delivering high-quality software solutions

In my previous role as a Software Engineer at TechCorp, I successfully:
- Led the development of a customer-facing web application that increased user engagement by 40%
- Implemented automated testing procedures that reduced bugs in production by 60%
- Collaborated with cross-functional teams to deliver projects on time and within budget

I am particularly drawn to ${formData.companyName || 'your company'} because of your commitment to innovation and excellence in technology. I am eager to bring my technical skills and passion for problem-solving to your development team.

Thank you for considering my application. I would welcome the opportunity to discuss how my experience and enthusiasm can contribute to your team's success. I look forward to hearing from you soon.

Sincerely,
John Doe`;

      setGeneratedLetter(mockLetter);
      setLoading(false);
      setStep(2);
    }, 3000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLetter);
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            AI Cover Letter Generator
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Generate personalized cover letters tailored to specific job descriptions
          </p>
        </div>

        {step === 1 ? (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  Step 1: Upload Resume (Optional)
                </h2>
                
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Upload your resume to personalize the cover letter
                  </p>
                  <Button variant="outline">
                    Choose Resume File
                  </Button>
                  <p className="text-sm text-gray-500 mt-2">
                    PDF, DOC, or DOCX files only
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  Step 2: Job Details
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      value={formData.companyName}
                      onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                      placeholder="Enter company name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Position Title
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      value={formData.position}
                      onChange={(e) => setFormData({...formData, position: e.target.value})}
                      placeholder="e.g. Senior Software Engineer"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  Step 3: Job Description
                </h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Paste the job description here *
                  </label>
                  <textarea
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                    rows="10"
                    value={formData.jobDescription}
                    onChange={(e) => setFormData({...formData, jobDescription: e.target.value})}
                    placeholder="Paste the complete job description here. The AI will analyze the requirements and tailor your cover letter accordingly..."
                    required
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Include the full job posting for best results
                  </p>
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!formData.jobDescription.trim() || loading}
                loading={loading}
                className="w-full"
                size="lg"
              >
                <Wand2 className="h-5 w-5 mr-2" />
                Generate Cover Letter
              </Button>
            </motion.div>

            {/* Preview/Instructions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  How it works
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3 mt-0.5">
                      1
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Upload Resume</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Upload your resume for personalized content (optional)
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3 mt-0.5">
                      2
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Add Job Details</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Enter the company name and position title
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3 mt-0.5">
                      3
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Paste Job Description</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Our AI analyzes requirements and creates a tailored letter
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Tips for best results
                </h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Include the complete job posting, not just requirements
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Make sure your resume is up-to-date before uploading
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Review and edit the generated letter before sending
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Personalize with specific examples from your experience
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Generated Cover Letter */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Generated Cover Letter
                  </h2>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" onClick={copyToClipboard}>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                    <Button size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                  <textarea
                    className="w-full h-96 bg-transparent border-none resize-none focus:outline-none text-gray-900 dark:text-white"
                    value={generatedLetter}
                    onChange={(e) => setGeneratedLetter(e.target.value)}
                  />
                </div>

                <div className="mt-6 flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Generate New
                  </Button>
                  <Button>
                    Save Cover Letter
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Edit Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Editing Tips
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700">
                    <h4 className="font-medium text-green-800 dark:text-green-400 mb-2">
                      ✅ What's Good
                    </h4>
                    <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                      <li>• Tailored to job requirements</li>
                      <li>• Professional tone and structure</li>
                      <li>• Relevant skills highlighted</li>
                      <li>• Proper formatting</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-700">
                    <h4 className="font-medium text-yellow-800 dark:text-yellow-400 mb-2">
                      ⚠️ Consider Adding
                    </h4>
                    <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                      <li>• Specific achievements with numbers</li>
                      <li>• Company research insights</li>
                      <li>• Personal connection to company mission</li>
                      <li>• Call to action</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Job Requirements Match
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Technical Skills</span>
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-2">
                        <div className="bg-green-600 h-2 rounded-full w-20"></div>
                      </div>
                      <span className="text-sm font-medium text-green-600">85%</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Experience Level</span>
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-2">
                        <div className="bg-blue-600 h-2 rounded-full w-16"></div>
                      </div>
                      <span className="text-sm font-medium text-blue-600">70%</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Industry Knowledge</span>
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-2">
                        <div className="bg-purple-600 h-2 rounded-full w-18"></div>
                      </div>
                      <span className="text-sm font-medium text-purple-600">75%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default CoverLetterGenerator;