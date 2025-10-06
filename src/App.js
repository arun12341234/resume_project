import React, { useState, useEffect } from 'react';
import './App.css';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Initial resume data structure
const initialResumeData = {
  personal_info: {
    full_name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: ''
  },
  summary: '',
  experience: [],
  education: [],
  skills: []
};

const initialExperience = {
  job_title: '',
  company: '',
  location: '',
  start_date: '',
  end_date: '',
  current: false,
  description: ''
};

const initialEducation = {
  degree: '',
  school: '',
  location: '',
  graduation_date: '',
  gpa: '',
  description: ''
};

function App() {
  const [resumeData, setResumeData] = useState(initialResumeData);
  const [activeSection, setActiveSection] = useState('personal');
  const [savedResumes, setSavedResumes] = useState([]);
  const [currentResumeId, setCurrentResumeId] = useState(null);
  const [showPreview, setShowPreview] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [showTemplates, setShowTemplates] = useState(false);

  // Load saved resumes on component mount
  useEffect(() => {
    loadSavedResumes();
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      const response = await axios.get(`${API}/templates`);
      setTemplates(response.data);
    } catch (error) {
      console.error('Error loading templates:', error);
    }
  };

  const loadSavedResumes = async () => {
    try {
      const response = await axios.get(`${API}/resumes`);
      setSavedResumes(response.data);
    } catch (error) {
      console.error('Error loading resumes:', error);
    }
  };

  const saveResume = async () => {
    setIsSaving(true);
    try {
      if (currentResumeId) {
        // Update existing resume
        await axios.put(`${API}/resumes/${currentResumeId}`, resumeData);
      } else {
        // Create new resume
        const response = await axios.post(`${API}/resumes`, resumeData);
        setCurrentResumeId(response.data.id);
      }
      await loadSavedResumes();
      alert('Resume saved successfully!');
    } catch (error) {
      console.error('Error saving resume:', error);
      alert('Error saving resume. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const loadResume = async (resumeId) => {
    try {
      const response = await axios.get(`${API}/resumes/${resumeId}`);
      setResumeData(response.data);
      setCurrentResumeId(resumeId);
    } catch (error) {
      console.error('Error loading resume:', error);
    }
  };

  const newResume = () => {
    setResumeData(initialResumeData);
    setCurrentResumeId(null);
    setActiveSection('personal');
  };

  const updatePersonalInfo = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personal_info: {
        ...prev.personal_info,
        [field]: value
      }
    }));
  };

  const addExperience = () => {
    const newExp = { ...initialExperience, id: Date.now().toString() };
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, newExp]
    }));
  };

  const updateExperience = (index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const removeExperience = (index) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  const addEducation = () => {
    const newEdu = { ...initialEducation, id: Date.now().toString() };
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const updateEducation = (index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map((edu, i) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (index) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const addSkill = () => {
    const skill = prompt('Enter a skill:');
    if (skill && skill.trim()) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, skill.trim()]
      }));
    }
  };

  const removeSkill = (index) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const printResume = () => {
    window.print();
  };

  const getHeaderStyle = () => {
    switch(selectedTemplate) {
      case 'modern':
        return 'border-b-2 border-blue-600';
      case 'classic':
        return 'border-b-2 border-gray-400';
      case 'creative':
        return 'border-b-4 border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6';
      default:
        return 'border-b-2 border-gray-300';
    }
  };

  const getTitleStyle = () => {
    switch(selectedTemplate) {
      case 'modern':
        return 'text-blue-900';
      case 'classic':
        return 'text-gray-900';
      case 'creative':
        return 'text-purple-900';
      default:
        return 'text-gray-800';
    }
  };

  const getTemplateClass = () => {
    switch(selectedTemplate) {
      case 'modern':
        return 'template-modern';
      case 'classic':
        return 'template-classic';
      case 'creative':
        return 'template-creative';
      default:
        return 'template-modern';
    }
  };

  const getSectionTitleStyle = () => {
    switch(selectedTemplate) {
      case 'modern':
        return 'text-xl font-semibold text-blue-800 mb-3 border-b border-blue-200 pb-1';
      case 'classic':
        return 'text-xl font-semibold text-gray-800 mb-3 border-b border-gray-400 pb-1';
      case 'creative':
        return 'text-xl font-bold text-purple-800 mb-3 border-b-2 border-purple-300 pb-1';
      default:
        return 'text-xl font-semibold text-gray-800 mb-3 border-b border-gray-200 pb-1';
    }
  };

  const renderTemplateSelection = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Choose Template</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`cursor-pointer border-2 rounded-lg overflow-hidden transition-all ${
              selectedTemplate === template.id
                ? 'border-blue-500 ring-2 ring-blue-200'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setSelectedTemplate(template.id)}
          >
            <div className="aspect-[8.5/11] bg-gray-50 flex items-center justify-center relative">
              <div className="w-full h-full p-4 bg-white m-2 rounded shadow-sm">
                <div className={`preview-${template.id} w-full h-full`}>
                  {/* Mini preview content */}
                  <div className="text-center mb-2">
                    <div className="h-3 bg-gray-800 mb-1 rounded"></div>
                    <div className="h-2 bg-gray-400 mb-1 rounded w-3/4 mx-auto"></div>
                    <div className="h-1 bg-gray-400 rounded w-1/2 mx-auto"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-1 bg-blue-600 rounded"></div>
                    <div className="h-1 bg-gray-300 rounded"></div>
                    <div className="h-1 bg-gray-300 rounded w-4/5"></div>
                    <div className="h-1 bg-gray-300 rounded w-3/5"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-3 text-center">
              <h4 className="font-semibold text-gray-800">{template.name}</h4>
              <p className="text-sm text-gray-600 mt-1">{template.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPersonalSection = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Full Name"
          value={resumeData.personal_info.full_name}
          onChange={(e) => updatePersonalInfo('full_name', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Email Address"
          value={resumeData.personal_info.email}
          onChange={(e) => updatePersonalInfo('email', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={resumeData.personal_info.phone}
          onChange={(e) => updatePersonalInfo('phone', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          placeholder="Location"
          value={resumeData.personal_info.location}
          onChange={(e) => updatePersonalInfo('location', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="url"
          placeholder="LinkedIn Profile"
          value={resumeData.personal_info.linkedin}
          onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="url"
          placeholder="Website/Portfolio"
          value={resumeData.personal_info.website}
          onChange={(e) => updatePersonalInfo('website', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );

  const renderSummarySection = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Professional Summary</h3>
      <textarea
        placeholder="Write a brief professional summary..."
        value={resumeData.summary}
        onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
        rows={4}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );

  const renderExperienceSection = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Work Experience</h3>
        <button
          onClick={addExperience}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Experience
        </button>
      </div>
      {resumeData.experience.map((exp, index) => (
        <div key={exp.id || index} className="border border-gray-200 rounded-lg p-4 space-y-3">
          <div className="flex justify-between items-start">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
              <input
                type="text"
                placeholder="Job Title"
                value={exp.job_title}
                onChange={(e) => updateExperience(index, 'job_title', e.target.value)}
                className="border border-gray-300 rounded px-3 py-2"
              />
              <input
                type="text"
                placeholder="Company"
                value={exp.company}
                onChange={(e) => updateExperience(index, 'company', e.target.value)}
                className="border border-gray-300 rounded px-3 py-2"
              />
              <input
                type="text"
                placeholder="Location"
                value={exp.location}
                onChange={(e) => updateExperience(index, 'location', e.target.value)}
                className="border border-gray-300 rounded px-3 py-2"
              />
              <div className="flex space-x-2">
                <input
                  type="month"
                  placeholder="Start Date"
                  value={exp.start_date}
                  onChange={(e) => updateExperience(index, 'start_date', e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 flex-1"
                />
                {!exp.current && (
                  <input
                    type="month"
                    placeholder="End Date"
                    value={exp.end_date}
                    onChange={(e) => updateExperience(index, 'end_date', e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 flex-1"
                  />
                )}
              </div>
            </div>
            <button
              onClick={() => removeExperience(index)}
              className="text-red-500 hover:text-red-700 ml-2"
            >
              ×
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={exp.current}
              onChange={(e) => {
                updateExperience(index, 'current', e.target.checked);
                if (e.target.checked) {
                  updateExperience(index, 'end_date', '');
                }
              }}
              className="rounded"
            />
            <label className="text-sm text-gray-600">Currently working here</label>
          </div>
          <textarea
            placeholder="Describe your responsibilities and achievements..."
            value={exp.description}
            onChange={(e) => updateExperience(index, 'description', e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
      ))}
    </div>
  );

  const renderEducationSection = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Education</h3>
        <button
          onClick={addEducation}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Education
        </button>
      </div>
      {resumeData.education.map((edu, index) => (
        <div key={edu.id || index} className="border border-gray-200 rounded-lg p-4 space-y-3">
          <div className="flex justify-between items-start">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
              <input
                type="text"
                placeholder="Degree"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                className="border border-gray-300 rounded px-3 py-2"
              />
              <input
                type="text"
                placeholder="School/University"
                value={edu.school}
                onChange={(e) => updateEducation(index, 'school', e.target.value)}
                className="border border-gray-300 rounded px-3 py-2"
              />
              <input
                type="text"
                placeholder="Location"
                value={edu.location}
                onChange={(e) => updateEducation(index, 'location', e.target.value)}
                className="border border-gray-300 rounded px-3 py-2"
              />
              <div className="flex space-x-2">
                <input
                  type="month"
                  placeholder="Graduation Date"
                  value={edu.graduation_date}
                  onChange={(e) => updateEducation(index, 'graduation_date', e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 flex-1"
                />
                <input
                  type="text"
                  placeholder="GPA (optional)"
                  value={edu.gpa}
                  onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 flex-1"
                />
              </div>
            </div>
            <button
              onClick={() => removeEducation(index)}
              className="text-red-500 hover:text-red-700 ml-2"
            >
              ×
            </button>
          </div>
          <textarea
            placeholder="Additional details, honors, relevant coursework..."
            value={edu.description}
            onChange={(e) => updateEducation(index, 'description', e.target.value)}
            rows={2}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
      ))}
    </div>
  );

  const renderSkillsSection = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Skills</h3>
        <button
          onClick={addSkill}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Skill
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {resumeData.skills.map((skill, index) => (
          <div key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full flex items-center space-x-2">
            <span>{skill}</span>
            <button
              onClick={() => removeSkill(index)}
              className="text-blue-600 hover:text-blue-800"
            >
              ×
            </button>
          </div>
        ))}
      </div>
      {resumeData.skills.length === 0 && (
        <p className="text-gray-500 text-center py-8">No skills added yet. Click "Add Skill" to get started.</p>
      )}
    </div>
  );

  const renderFormSection = () => {
    if (showTemplates) {
      return renderTemplateSelection();
    }
    switch (activeSection) {
      case 'personal':
        return renderPersonalSection();
      case 'summary':
        return renderSummarySection();
      case 'experience':
        return renderExperienceSection();
      case 'education':
        return renderEducationSection();
      case 'skills':
        return renderSkillsSection();
      default:
        return renderPersonalSection();
    }
  };

  const renderPreview = () => (
    <div id="resume-preview" className={`bg-white p-8 shadow-lg rounded-lg min-h-[800px] print:shadow-none print:rounded-none ${getTemplateClass()}`}>
      {/* Header */}
      <div className={`text-center mb-6 pb-4 ${getHeaderStyle()}`}>
        <h1 className={`text-3xl font-bold mb-2 ${getTitleStyle()}`}>
          {resumeData.personal_info.full_name || 'Your Name'}
        </h1>
        <div className="text-gray-600 space-y-1">
          {resumeData.personal_info.email && <div>{resumeData.personal_info.email}</div>}
          {resumeData.personal_info.phone && <div>{resumeData.personal_info.phone}</div>}
          {resumeData.personal_info.location && <div>{resumeData.personal_info.location}</div>}
          <div className="flex justify-center space-x-4 mt-2">
            {resumeData.personal_info.linkedin && (
              <a href={resumeData.personal_info.linkedin} className="text-blue-600 hover:underline">LinkedIn</a>
            )}
            {resumeData.personal_info.website && (
              <a href={resumeData.personal_info.website} className="text-blue-600 hover:underline">Website</a>
            )}
          </div>
        </div>
      </div>

      {/* Summary */}
      {resumeData.summary && (
        <div className="mb-6">
          <h2 className={getSectionTitleStyle()}>Professional Summary</h2>
          <p className="text-gray-700 leading-relaxed">{resumeData.summary}</p>
        </div>
      )}

      {/* Experience */}
      {resumeData.experience.length > 0 && (
        <div className="mb-6">
          <h2 className={getSectionTitleStyle()}>Work Experience</h2>
          {resumeData.experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-gray-800">{exp.job_title}</h3>
                <span className="text-gray-600 text-sm">
                  {exp.start_date} - {exp.current ? 'Present' : exp.end_date}
                </span>
              </div>
              <div className="text-gray-700 mb-2">
                <span className="font-medium">{exp.company}</span>
                {exp.location && <span> • {exp.location}</span>}
              </div>
              {exp.description && (
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {resumeData.education.length > 0 && (
        <div className="mb-6">
          <h2 className={getSectionTitleStyle()}>Education</h2>
          {resumeData.education.map((edu, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                <span className="text-gray-600 text-sm">{edu.graduation_date}</span>
              </div>
              <div className="text-gray-700 mb-2">
                <span className="font-medium">{edu.school}</span>
                {edu.location && <span> • {edu.location}</span>}
                {edu.gpa && <span> • GPA: {edu.gpa}</span>}
              </div>
              {edu.description && (
                <p className="text-gray-700 leading-relaxed">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {resumeData.skills.length > 0 && (
        <div className="mb-6">
          <h2 className={getSectionTitleStyle()}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {resumeData.skills.map((skill, index) => (
              <span key={index} className="bg-gray-100 text-gray-800 px-3 py-1 rounded">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">Resume Builder</h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowTemplates(!showTemplates)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  showTemplates 
                    ? 'bg-purple-600 text-white' 
                    : 'text-gray-600 hover:text-gray-800 border border-gray-300'
                }`}
              >
                {showTemplates ? 'Back to Editor' : 'Choose Template'}
              </button>
              <button
                onClick={newResume}
                className="text-gray-600 hover:text-gray-800 px-3 py-2 border border-gray-300 rounded-lg"
              >
                New Resume
              </button>
              <button
                onClick={saveResume}
                disabled={isSaving}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Save Resume'}
              </button>
              <button
                onClick={printResume}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Download PDF
              </button>
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="text-gray-600 hover:text-gray-800 px-3 py-2 border border-gray-300 rounded-lg"
              >
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className={`grid gap-8 ${showPreview ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
          {/* Form Section */}
          <div className="space-y-6">
            {/* Saved Resumes */}
            {savedResumes.length > 0 && (
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Your Resumes</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {savedResumes.map((resume) => (
                    <button
                      key={resume.id}
                      onClick={() => loadResume(resume.id)}
                      className={`text-left p-3 border rounded-lg hover:bg-gray-50 transition-colors ${
                        currentResumeId === resume.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                      }`}
                    >
                      <div className="font-medium">
                        {resume.personal_info?.full_name || 'Untitled Resume'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(resume.updated_at).toLocaleDateString()}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Section Navigation */}
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'personal', label: 'Personal Info' },
                  { key: 'summary', label: 'Summary' },
                  { key: 'experience', label: 'Experience' },
                  { key: 'education', label: 'Education' },
                  { key: 'skills', label: 'Skills' }
                ].map((section) => (
                  <button
                    key={section.key}
                    onClick={() => setActiveSection(section.key)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      activeSection === section.key
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Content */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              {renderFormSection()}
            </div>
          </div>

          {/* Preview Section */}
          {showPreview && (
            <div className="space-y-6">
              <div className="sticky top-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Live Preview</h2>
                {renderPreview()}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
