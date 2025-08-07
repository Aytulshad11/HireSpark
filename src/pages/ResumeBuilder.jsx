import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/DashboardLayout';
import Stepper from '../components/Stepper';
import Button from '../components/Button';
import Input from '../components/Input';
import { Save, Download, Eye } from 'lucide-react';

const ResumeBuilder = () => {
  const { id } = useParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    personal: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      linkedin: ''
    },
    summary: '',
    education: [
      {
        school: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        gpa: ''
      }
    ],
    experience: [
      {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      }
    ],
    skills: {
      technical: [],
      soft: []
    },
    projects: [
      {
        name: '',
        description: '',
        technologies: '',
        link: ''
      }
    ]
  });

  const steps = [
    'Personal Info',
    'Summary',
    'Education',
    'Experience', 
    'Skills & Projects',
    'Preview'
  ];

  const handleInputChange = (section, field, value, index = null) => {
    setFormData(prev => {
      if (index !== null && Array.isArray(prev[section])) {
        const newArray = [...prev[section]];
        newArray[index] = { ...newArray[index], [field]: value };
        return { ...prev, [section]: newArray };
      } else if (section === 'personal') {
        return { ...prev, [section]: { ...prev[section], [field]: value } };
      } else {
        return { ...prev, [section]: value };
      }
    });
  };

  const addArrayItem = (section) => {
    const defaultItems = {
      education: { school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '' },
      experience: { company: '', position: '', startDate: '', endDate: '', current: false, description: '' },
      projects: { name: '', description: '', technologies: '', link: '' }
    };

    setFormData(prev => ({
      ...prev,
      [section]: [...prev[section], defaultItems[section]]
    }));
  };

  const removeArrayItem = (section, index) => {
    setFormData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Personal Information
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                value={formData.personal.fullName}
                onChange={(e) => handleInputChange('personal', 'fullName', e.target.value)}
                placeholder="John Doe"
                required
              />
              <Input
                label="Email"
                type="email"
                value={formData.personal.email}
                onChange={(e) => handleInputChange('personal', 'email', e.target.value)}
                placeholder="john@example.com"
                required
              />
              <Input
                label="Phone"
                value={formData.personal.phone}
                onChange={(e) => handleInputChange('personal', 'phone', e.target.value)}
                placeholder="+1 (555) 123-4567"
              />
              <Input
                label="Location"
                value={formData.personal.location}
                onChange={(e) => handleInputChange('personal', 'location', e.target.value)}
                placeholder="New York, NY"
              />
              <Input
                label="Website"
                value={formData.personal.website}
                onChange={(e) => handleInputChange('personal', 'website', e.target.value)}
                placeholder="https://johndoe.com"
              />
              <Input
                label="LinkedIn"
                value={formData.personal.linkedin}
                onChange={(e) => handleInputChange('personal', 'linkedin', e.target.value)}
                placeholder="https://linkedin.com/in/johndoe"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Professional Summary
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Summary
              </label>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
                rows="6"
                value={formData.summary}
                onChange={(e) => handleInputChange('summary', null, e.target.value)}
                placeholder="Write a compelling professional summary that highlights your experience, skills, and career objectives..."
              />
              <p className="text-sm text-gray-500 mt-2">
                2-3 sentences that summarize your professional background and what you bring to the table.
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Education
              </h2>
              <Button onClick={() => addArrayItem('education')} size="sm">
                Add Education
              </Button>
            </div>
            
            {formData.education.map((edu, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    Education #{index + 1}
                  </h3>
                  {formData.education.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeArrayItem('education', index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      Remove
                    </Button>
                  )}
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="School/University"
                    value={edu.school}
                    onChange={(e) => handleInputChange('education', 'school', e.target.value, index)}
                    placeholder="Harvard University"
                  />
                  <Input
                    label="Degree"
                    value={edu.degree}
                    onChange={(e) => handleInputChange('education', 'degree', e.target.value, index)}
                    placeholder="Bachelor of Science"
                  />
                  <Input
                    label="Field of Study"
                    value={edu.field}
                    onChange={(e) => handleInputChange('education', 'field', e.target.value, index)}
                    placeholder="Computer Science"
                  />
                  <Input
                    label="GPA (Optional)"
                    value={edu.gpa}
                    onChange={(e) => handleInputChange('education', 'gpa', e.target.value, index)}
                    placeholder="3.8"
                  />
                  <Input
                    label="Start Date"
                    type="date"
                    value={edu.startDate}
                    onChange={(e) => handleInputChange('education', 'startDate', e.target.value, index)}
                  />
                  <Input
                    label="End Date"
                    type="date"
                    value={edu.endDate}
                    onChange={(e) => handleInputChange('education', 'endDate', e.target.value, index)}
                  />
                </div>
              </div>
            ))}
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Work Experience
              </h2>
              <Button onClick={() => addArrayItem('experience')} size="sm">
                Add Experience
              </Button>
            </div>
            
            {formData.experience.map((exp, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    Experience #{index + 1}
                  </h3>
                  {formData.experience.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeArrayItem('experience', index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      Remove
                    </Button>
                  )}
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="Company"
                    value={exp.company}
                    onChange={(e) => handleInputChange('experience', 'company', e.target.value, index)}
                    placeholder="Google Inc."
                  />
                  <Input
                    label="Position"
                    value={exp.position}
                    onChange={(e) => handleInputChange('experience', 'position', e.target.value, index)}
                    placeholder="Senior Software Engineer"
                  />
                  <Input
                    label="Start Date"
                    type="date"
                    value={exp.startDate}
                    onChange={(e) => handleInputChange('experience', 'startDate', e.target.value, index)}
                  />
                  <Input
                    label="End Date"
                    type="date"
                    value={exp.endDate}
                    onChange={(e) => handleInputChange('experience', 'endDate', e.target.value, index)}
                    disabled={exp.current}
                  />
                </div>
                
                <div className="flex items-center">
                  <input
                    id={`current-${index}`}
                    type="checkbox"
                    checked={exp.current}
                    onChange={(e) => handleInputChange('experience', 'current', e.target.checked, index)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor={`current-${index}`} className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    I currently work here
                  </label>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Job Description
                  </label>
                  <textarea
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
                    rows="4"
                    value={exp.description}
                    onChange={(e) => handleInputChange('experience', 'description', e.target.value, index)}
                    placeholder="• Developed and maintained web applications using React and Node.js&#10;• Led a team of 3 developers on critical projects&#10;• Improved application performance by 40%"
                  />
                </div>
              </div>
            ))}
          </div>
        );

      case 5:
        return (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Skills & Projects
            </h2>
            
            {/* Skills Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">Skills</h3>
              <Input
                label="Technical Skills (comma-separated)"
                value={formData.skills.technical.join(', ')}
                onChange={(e) => handleInputChange('skills', 'technical', e.target.value.split(',').map(s => s.trim()))}
                placeholder="React, Node.js, Python, AWS, Docker"
              />
              <Input
                label="Soft Skills (comma-separated)"
                value={formData.skills.soft.join(', ')}
                onChange={(e) => handleInputChange('skills', 'soft', e.target.value.split(',').map(s => s.trim()))}
                placeholder="Leadership, Communication, Problem-solving, Team collaboration"
              />
            </div>

            {/* Projects Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Projects</h3>
                <Button onClick={() => addArrayItem('projects')} size="sm">
                  Add Project
                </Button>
              </div>
              
              {formData.projects.map((project, index) => (
                <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-md font-medium text-gray-900 dark:text-white">
                      Project #{index + 1}
                    </h4>
                    {formData.projects.length > 1 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeArrayItem('projects', index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Project Name"
                      value={project.name}
                      onChange={(e) => handleInputChange('projects', 'name', e.target.value, index)}
                      placeholder="E-commerce Platform"
                    />
                    <Input
                      label="Project Link (Optional)"
                      value={project.link}
                      onChange={(e) => handleInputChange('projects', 'link', e.target.value, index)}
                      placeholder="https://github.com/username/project"
                    />
                  </div>
                  
                  <Input
                    label="Technologies Used"
                    value={project.technologies}
                    onChange={(e) => handleInputChange('projects', 'technologies', e.target.value, index)}
                    placeholder="React, Node.js, MongoDB, AWS"
                  />
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Project Description
                    </label>
                    <textarea
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
                      rows="3"
                      value={project.description}
                      onChange={(e) => handleInputChange('projects', 'description', e.target.value, index)}
                      placeholder="Built a full-stack e-commerce platform with user authentication, payment processing, and admin dashboard..."
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Resume Preview
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700 max-w-4xl mx-auto">
              {/* Mock Resume Preview */}
              <div className="space-y-6">
                <div className="text-center border-b pb-6">
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {formData.personal.fullName || 'Your Name'}
                  </h1>
                  <div className="flex justify-center space-x-4 mt-2 text-gray-600 dark:text-gray-400">
                    <span>{formData.personal.email}</span>
                    <span>{formData.personal.phone}</span>
                    <span>{formData.personal.location}</span>
                  </div>
                </div>

                {formData.summary && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Professional Summary
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300">{formData.summary}</p>
                  </div>
                )}

                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    Experience
                  </h2>
                  {formData.experience.map((exp, index) => (
                    <div key={index} className="mb-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {exp.position || 'Position'} - {exp.company || 'Company'}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400">
                            {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                          </p>
                        </div>
                      </div>
                      {exp.description && (
                        <p className="text-gray-700 dark:text-gray-300 mt-2 whitespace-pre-line">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {formData.skills.technical.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Skills
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.technical.filter(skill => skill.trim()).map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Resume Builder
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {id ? 'Edit your resume' : 'Create a professional resume in minutes'}
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            {currentStep === 6 && (
              <>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
                <Button size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Stepper */}
        <Stepper
          steps={steps}
          currentStep={currentStep}
          onStepClick={setCurrentStep}
        />

        {/* Form Content */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700 mb-8"
        >
          {renderStepContent()}
        </motion.div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          
          <Button
            onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}
            disabled={currentStep === steps.length}
          >
            {currentStep === steps.length ? 'Complete' : 'Next'}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ResumeBuilder;