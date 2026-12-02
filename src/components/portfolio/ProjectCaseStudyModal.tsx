'use client';

import React from 'react';
import { ProjectItem } from '@/lib/types';
import { 
  X, 
  ExternalLink, 
  Github, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  Target, 
  Cpu, 
  ArrowUpRight 
} from 'lucide-react';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  // Curated deep-dive case study details for Sriprabanchan's projects
  const caseStudyMap: Record<string, {
    problem: string;
    solution: string;
    architecture: string[];
    contribution: string[];
    outcome: string;
  }> = {
    'skillverse-ai': {
      problem: 'Technical students often experience fragmented learning experiences without continuous gamified reinforcement or personalized curriculum progression based on real-time coding mastery.',
      solution: 'Engineered a full-stack Learning Operating System with Next.js, TypeScript, and Prisma that serves personalized coding modules, tracks progress dynamically, and integrates gamification logic with database persistence.',
      architecture: [
        'Frontend: Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion',
        'Database & ORM: Prisma ORM connected to PostgreSQL / SQLite database',
        'Logic Engine: Adaptive module delivery with interactive practice quizzes and telemetry'
      ],
      contribution: [
        'Designed database schemas with Prisma for user profiles, courses, modules, and completion state.',
        'Built full-stack API route handlers for sub-second progress updates and gamification milestones.',
        'Engineered responsive, accessible dark UI with interactive progress trackers and code sandbox interfaces.'
      ],
      outcome: 'Successfully established an interactive platform supporting comprehensive user progression tracking and responsive full-stack delivery.'
    },
    'resume-screening-ai': {
      problem: 'Recruitment screening processes frequently suffer from unconscious manual bias, high cognitive fatigue, and inefficient keyword matching that misses strong candidates.',
      solution: 'Built an NLP pipeline combining text parsing, TF-IDF vectorization, and cosine similarity scoring to rank candidate resumes objectively against job descriptions.',
      architecture: [
        'Core Language: Python 3.12 with Scikit-Learn and Natural Language Toolkit (NLTK)',
        'Vectorization: Term Frequency-Inverse Document Frequency (TF-IDF) feature matrix',
        'Scoring Metric: Multi-dimensional Cosine Similarity ranking engine'
      ],
      contribution: [
        'Implemented text tokenization, stopword removal, and lemmatization for diverse resume layouts.',
        'Engineered the mathematical cosine similarity calculation across term vectors.',
        'Structured ranked output reports providing hiring managers with explainable similarity metrics.'
      ],
      outcome: 'Delivered an unbiased, high-speed resume matching framework that minimizes manual review overhead.'
    },
    'lecture-notes-generation': {
      problem: 'Students and self-learners spend excessive hours manually transcribing lengthy lecture videos into study notes, often missing key conceptual definitions.',
      solution: 'Developed an automated AI framework that extracts audio, executes speech recognition, applies semantic analysis, and summarizes content using a hybrid LSTM+CNN model achieving 90% accuracy.',
      architecture: [
        'Audio & Speech: Video audio demuxing and speech-to-text acoustic modeling',
        'Deep Learning: Hybrid Convolutional Neural Network (CNN) for spatial feature extraction + Long Short-Term Memory (LSTM) for sequential semantic memory',
        'NLP Processing: Semantic extraction for concise key-point generation'
      ],
      contribution: [
        'Created audio extraction and preprocessing pipeline filtering ambient classroom noise.',
        'Trained and evaluated hybrid LSTM+CNN architecture on lecture transcript datasets.',
        'Achieved 90% evaluation accuracy in condensing long lecture transcripts into concise notes.'
      ],
      outcome: 'Attained 90% accuracy in automated lecture summarization, turning hour-long lectures into structured study materials in minutes.'
    },
    'farm-fresh-platform': {
      problem: 'Local agricultural producers lose substantial profit margins to multi-tier middlemen, while retail consumers pay inflated prices for less fresh produce.',
      solution: 'Constructed a direct-to-consumer digital marketplace connecting regional farmers with nearby consumers to enable transparent pricing, fresh delivery, and local community commerce.',
      architecture: [
        'Backend: Python with Django/Flask REST framework and MySQL relational schema',
        'Frontend: Clean responsive HTML, CSS, JavaScript, and dynamic product catalog',
        'Location Engine: Proximity-based nearby grower discovery'
      ],
      contribution: [
        'Architected normalized MySQL database schemas for growers, listings, inventory, and order flows.',
        'Developed Django backend controllers and authentication for farmer catalog management.',
        'Built direct buyer-seller interaction workflows reducing distribution overhead.'
      ],
      outcome: 'Empowered local agricultural growers to list produce directly, cutting out intermediary brokerage fees.'
    },
    'collab-space': {
      problem: 'Developer teams often face scattered communications across disparate tools, hindering real-time project coordination and module documentation.',
      solution: 'Constructed Collab Space, a real-time collaborative workspace for developer teams to synchronize tasks, organize shared modules, and streamline sprint progress.',
      architecture: [
        'Frontend: Next.js App Router, TypeScript, and Tailwind CSS',
        'Backend & Real-Time: Supabase Realtime and REST APIs',
        'State Management: Synchronized reactive workspace state'
      ],
      contribution: [
        'Implemented shared workspace modules and real-time task board coordination.',
        'Integrated Supabase authentication and database persistence for developer teams.',
        'Engineered responsive interface tailored for fast developer workflows.'
      ],
      outcome: 'Provided developer teams with a unified coordination hub for tracking project modules and sprint tasks.'
    },
    'ai-insurance-system': {
      problem: 'Public insurance verification and claim filing processes frequently endure high latency, manual paperwork errors, and slow validity checks.',
      solution: 'Engineered an AI-driven web platform to automate insurance validity checks, streamline claim submission pipelines, and validate public policy applications.',
      architecture: [
        'Backend Services: Python, Django, and REST APIs',
        'Database: Relational MySQL schema for claimant records and policies',
        'Logic Engine: Automated validation workflows and claim verification pipelines'
      ],
      contribution: [
        'Designed database schemas ensuring policy validity integrity and secure record keeping.',
        'Built backend REST API routes processing claim submissions and eligibility validation.',
        'Integrated automated application verification workflows.'
      ],
      outcome: 'Accelerated public insurance claim workflows with structured verification and database validation.'
    },
    'skin-disease-analyzer-cnn': {
      problem: 'Early clinical assessment of dermatological conditions is often inaccessible in underserved public health settings lacking specialized clinics.',
      solution: 'Developed a deep learning computer vision system utilizing Convolutional Neural Networks (CNN) to analyze dermatological images and provide early screening guidance.',
      architecture: [
        'Core Language: Python with Deep Learning frameworks and Scikit-Learn',
        'Neural Architecture: Convolutional Neural Network (CNN) feature extractor and classifier',
        'Image Pipeline: Normalization, augmentation, and image preprocessing'
      ],
      contribution: [
        'Implemented image preprocessing and augmentation pipelines for dermatological scan datasets.',
        'Trained and validated Convolutional Neural Network (CNN) models for image categorization.',
        'Generated confidence scoring metrics to assist preliminary health assessments.'
      ],
      outcome: 'Delivered an automated computer vision screening tool to assist preliminary public health dermatological evaluations.'
    },
    'brain-tumour-analyzer-mri': {
      problem: 'Interpreting complex MRI neuroimaging slices requires rapid preliminary analysis tools to help healthcare practitioners identify region abnormalities efficiently.',
      solution: 'Trained a deep learning computer vision model to analyze MRI neuroimaging scans, localize tumour patterns, and provide preliminary diagnostic assistance.',
      architecture: [
        'Core Framework: Python, Deep Learning, and Scikit-Learn',
        'Model Pipeline: Trained neural network model optimized for MRI scan evaluation',
        'Neuroimaging Processing: Slicing, normalization, and contrast enhancement'
      ],
      contribution: [
        'Engineered MRI image preprocessing and contrast normalization pipeline.',
        'Trained and evaluated deep learning models on neuroimaging scan datasets.',
        'Structured analytical inference reporting for diagnostic triage assistance.'
      ],
      outcome: 'Constructed an automated deep learning diagnostic support framework for neuroimaging MRI analysis.'
    },
    'ai-real-world-systems': {
      problem: 'Bridging algorithmic intelligence, Generative AI models, and real-time physical systems requires robust asynchronous communication and fault-tolerant backend architectures.',
      solution: 'Engineered an integrated systems architecture exploring generative models, LLM tooling, IoT hardware telemetry, and scalable Python server backends.',
      architecture: [
        'Intelligence Layer: Generative AI, LLMs, and AI-assisted tooling pipelines',
        'Backend Infrastructure: Scalable Python backend with asynchronous task processing',
        'Hardware & Edge: IoT telemetry protocols and sensor data synchronization'
      ],
      contribution: [
        'Prototyped LLM and Generative AI application interfaces with structured prompting.',
        'Architected IoT communication pipelines integrating telemetry with persistent database stores.',
        'Structured modular backend services built for low-latency asynchronous event handling.'
      ],
      outcome: 'Established an extensible framework connecting Generative AI models with real-world IoT sensor networks and scalable backend systems.'
    }
  };

  const currentStudy = caseStudyMap[project.slug] || {
    problem: project.description,
    solution: project.tagline,
    architecture: project.techStack,
    contribution: project.features,
    outcome: project.aiSummary
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0f0f16] border border-white/[0.12] p-6 sm:p-8 shadow-2xl text-left space-y-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20 font-bold">
                {project.category}
              </span>
              <span className="text-[10px] font-mono text-zinc-400">
                Status: {project.status} ({project.progress}% Complete)
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300">
              {project.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-white transition-colors border border-white/[0.08]"
            aria-label="Close Case Study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tech Stack Chips */}
        <div className="space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 font-bold">
            Technologies & Frameworks
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech, i) => (
              <span
                key={i}
                className="text-xs font-mono px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-zinc-200 font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Case Study Sections */}
        <div className="space-y-5 text-xs sm:text-sm">
          
          {/* Problem */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-1.5">
            <h3 className="font-bold text-white flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400" />
              <span>Problem Statement</span>
            </h3>
            <p className="text-zinc-300 leading-relaxed">
              {currentStudy.problem}
            </p>
          </div>

          {/* Solution */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-1.5">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-400" />
              <span>Engineering Solution</span>
            </h3>
            <p className="text-zinc-300 leading-relaxed">
              {currentStudy.solution}
            </p>
          </div>

          {/* Architecture */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-400" />
              <span>System Architecture & Components</span>
            </h3>
            <ul className="space-y-1.5 text-zinc-300 font-mono text-xs">
              {currentStudy.architecture.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-sky-400 mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* My Contribution */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-violet-400" />
              <span>Key Responsibilities & Contribution</span>
            </h3>
            <ul className="space-y-1.5 text-zinc-300">
              {currentStudy.contribution.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Outcome */}
          <div className="p-4 rounded-2xl bg-violet-950/20 border border-violet-500/20 space-y-1.5">
            <h3 className="font-bold text-violet-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span>Measurable Outcome & Impact</span>
            </h3>
            <p className="text-zinc-200 leading-relaxed">
              {currentStudy.outcome}
            </p>
          </div>

        </div>

        {/* Footer CTAs */}
        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white font-semibold text-xs transition-all flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs transition-all shadow-md flex items-center gap-2"
              >
                <span>Live Project Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-zinc-400 hover:text-white text-xs font-mono"
          >
            Close Case Study [ESC]
          </button>
        </div>

      </div>
    </div>
  );
};
