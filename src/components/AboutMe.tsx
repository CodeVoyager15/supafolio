import React from 'react';
import Image from 'next/image';
import heroImage from "@/assets/me.jpg";
import { Twitter,X, GithubIcon, Linkedin } from 'lucide-react';

const AboutMe: React.FC = () => {
  return (
    <div className="bg-[#F8FAFC] dark:bg-[#151B28] rounded-lg p-4 h-full transition-colors">
      <div className="flex flex-col h-full">
        <div className="flex flex-col md:flex-row gap-6 mt-8">
          <div className="flex-shrink-0">
            <Image
              src={heroImage}
              alt="Ahmed's profile picture"
              className="rounded-full w-24 h-24 object-cover ring-2 ring-blue-500/20"
              priority
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col h-full">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  CodeVoyager15
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">@CodeVoyager15</p>
              </div>
              
              <div className="flex-1 bg-gray-50 dark:bg-[#1E2330] rounded-lg p-4 mb-8 mt-4">
                <div className="space-y-3">
                  <p className="text-md text-gray-600 dark:text-gray-300 leading-relaxed">
                  I&apos;m a Senior Full-Stack Engineer with 11+ years of experience delivering scalable 
                  systems across fintech, healthcare, and e-commerce. My recent work combines modern 
                  web stacks like React/Next.js and Go microservices with AI/LLM integration on AWS 
                  and Azure. I specialize in architecting resilient, cloud-native infrastructures, 
                  mentoring teams, and driving products that balance user experience with performance 
                  and security.
                  </p>
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex items-center space-x-4">
                  <a 
                    href="https://x.com/CodeVoyager15" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                    aria-label="Twitter Profile"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://github.com/CodeVoyager15" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://linkedin.com/in/jackansel" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;