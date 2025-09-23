"use client"

import type React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BackgroundDoodle1,
  BackgroundDoodle2,
  BackgroundDoodle3,
  BackgroundDoodle4,
  BackgroundDoodle5,
  BackgroundDoodle6,
  BackgroundDoodle7,
  BackgroundDoodle8,
  BackgroundDoodle9,
  BackgroundDoodle10,
  BackgroundDoodle11,
  BackgroundDoodle12,
  MinimalDoodle1,
  MinimalDoodle2,
  MinimalDoodle3,
  MinimalDoodle4,
  DecorativeStar,
  DecorativeArrow,
  DecorativeSpiral,
  DecorativeZigzag,
  FolderIcon,
  ARIcon,
  EditIcon,
  ShareIcon,
  DevicesIcon,
  UIIcon,
  DecorativeCloud,
  DecorativeHeart,
  DecorativeDiamond,
  PeopleIcon,
  DecorativeGear,
  DecorativeCube,
  DecorativeWave,
} from "@/components/doodles"

export default function ArdyaPage() {
  return (
    <div className="min-h-screen bg-background doodle-bg relative overflow-hidden">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-white glitter-text">Ardya</div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-300 hover:text-purple-400 transition-colors">
                Home
              </a>
              <a href="#about" className="text-gray-300 hover:text-purple-400 transition-colors">
                About
              </a>
              <a href="#features" className="text-gray-300 hover:text-purple-400 transition-colors">
                Features
              </a>
              <a href="#demo" className="text-gray-300 hover:text-purple-400 transition-colors">
                Demo
              </a>
              <a href="#technology" className="text-gray-300 hover:text-purple-400 transition-colors">
                Technology
              </a>
              <a href="#services" className="text-gray-300 hover:text-purple-400 transition-colors">
                Services
              </a>
              <a href="#team" className="text-gray-300 hover:text-purple-400 transition-colors">
                Team
              </a>
              <a href="#testimonials" className="text-gray-300 hover:text-purple-400 transition-colors">
                Testimonials
              </a>
              <a href="#contact" className="text-gray-300 hover:text-purple-400 transition-colors">
                Contact
              </a>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-full">
                Start Demo
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="fixed inset-0 pointer-events-none z-0 opacity-40">
        {/* Top section doodles */}
        <div className="absolute top-5 left-10">
          <BackgroundDoodle1 />
        </div>
        <div className="absolute top-12 left-32">
          <BackgroundDoodle2 />
        </div>
        <div className="absolute top-8 left-56">
          <BackgroundDoodle3 />
        </div>
        <div className="absolute top-20 left-80">
          <BackgroundDoodle4 />
        </div>
        <div className="absolute top-3 right-10">
          <BackgroundDoodle5 />
        </div>
        <div className="absolute top-15 right-32">
          <BackgroundDoodle6 />
        </div>
        <div className="absolute top-25 right-56">
          <BackgroundDoodle7 />
        </div>
        <div className="absolute top-35 right-80">
          <BackgroundDoodle8 />
        </div>

        {/* Middle section doodles */}
        <div className="absolute top-40 left-5">
          <BackgroundDoodle9 />
        </div>
        <div className="absolute top-48 left-24">
          <BackgroundDoodle10 />
        </div>
        <div className="absolute top-52 left-48">
          <BackgroundDoodle11 />
        </div>
        <div className="absolute top-44 left-72">
          <BackgroundDoodle12 />
        </div>
        <div className="absolute top-60 left-96">
          <BackgroundDoodle1 />
        </div>
        <div className="absolute top-40 right-5">
          <BackgroundDoodle2 />
        </div>
        <div className="absolute top-48 right-24">
          <BackgroundDoodle3 />
        </div>
        <div className="absolute top-52 right-48">
          <BackgroundDoodle4 />
        </div>
        <div className="absolute top-44 right-72">
          <BackgroundDoodle5 />
        </div>
        <div className="absolute top-60 right-96">
          <BackgroundDoodle6 />
        </div>

        {/* Lower section doodles */}
        <div className="absolute top-80 left-8">
          <BackgroundDoodle7 />
        </div>
        <div className="absolute top-88 left-28">
          <BackgroundDoodle8 />
        </div>
        <div className="absolute top-92 left-52">
          <BackgroundDoodle9 />
        </div>
        <div className="absolute top-84 left-76">
          <BackgroundDoodle10 />
        </div>
        <div className="absolute top-96 left-100">
          <BackgroundDoodle11 />
        </div>
        <div className="absolute top-80 right-8">
          <BackgroundDoodle12 />
        </div>
        <div className="absolute top-88 right-28">
          <BackgroundDoodle1 />
        </div>
        <div className="absolute top-92 right-52">
          <BackgroundDoodle2 />
        </div>
        <div className="absolute top-84 right-76">
          <BackgroundDoodle3 />
        </div>
        <div className="absolute top-96 right-100">
          <BackgroundDoodle4 />
        </div>

        {/* Bottom section doodles */}
        <div className="absolute bottom-5 left-12">
          <BackgroundDoodle5 />
        </div>
        <div className="absolute bottom-15 left-36">
          <BackgroundDoodle6 />
        </div>
        <div className="absolute bottom-8 left-60">
          <BackgroundDoodle7 />
        </div>
        <div className="absolute bottom-20 left-84">
          <BackgroundDoodle8 />
        </div>
        <div className="absolute bottom-12 left-108">
          <BackgroundDoodle9 />
        </div>
        <div className="absolute bottom-5 right-12">
          <BackgroundDoodle10 />
        </div>
        <div className="absolute bottom-15 right-36">
          <BackgroundDoodle11 />
        </div>
        <div className="absolute bottom-8 right-60">
          <BackgroundDoodle12 />
        </div>
        <div className="absolute bottom-20 right-84">
          <BackgroundDoodle1 />
        </div>
        <div className="absolute bottom-12 right-108">
          <BackgroundDoodle2 />
        </div>

        {/* Center scattered doodles */}
        <div className="absolute top-1/4 left-1/4">
          <BackgroundDoodle3 />
        </div>
        <div className="absolute top-1/3 left-1/3">
          <BackgroundDoodle4 />
        </div>
        <div className="absolute top-2/5 left-2/5">
          <BackgroundDoodle5 />
        </div>
        <div className="absolute top-1/2 left-1/2">
          <BackgroundDoodle6 />
        </div>
        <div className="absolute top-3/5 left-3/5">
          <BackgroundDoodle7 />
        </div>
        <div className="absolute top-2/3 left-2/3">
          <BackgroundDoodle8 />
        </div>
        <div className="absolute top-3/4 left-3/4">
          <BackgroundDoodle9 />
        </div>

        <div className="absolute top-1/4 right-1/4">
          <BackgroundDoodle10 />
        </div>
        <div className="absolute top-1/3 right-1/3">
          <BackgroundDoodle11 />
        </div>
        <div className="absolute top-2/5 right-2/5">
          <BackgroundDoodle12 />
        </div>
        <div className="absolute top-1/2 right-1/2">
          <BackgroundDoodle1 />
        </div>
        <div className="absolute top-3/5 right-3/5">
          <BackgroundDoodle2 />
        </div>
        <div className="absolute top-2/3 right-2/3">
          <BackgroundDoodle3 />
        </div>
        <div className="absolute top-3/4 right-3/4">
          <BackgroundDoodle4 />
        </div>

        {/* Additional random scattered doodles */}
        <div className="absolute" style={{ top: "15%", left: "18%" }}>
          <BackgroundDoodle5 />
        </div>
        <div className="absolute" style={{ top: "25%", left: "65%" }}>
          <BackgroundDoodle6 />
        </div>
        <div className="absolute" style={{ top: "35%", left: "12%" }}>
          <BackgroundDoodle7 />
        </div>
        <div className="absolute" style={{ top: "45%", left: "78%" }}>
          <BackgroundDoodle8 />
        </div>
        <div className="absolute" style={{ top: "55%", left: "25%" }}>
          <BackgroundDoodle9 />
        </div>
        <div className="absolute" style={{ top: "65%", left: "85%" }}>
          <BackgroundDoodle10 />
        </div>
        <div className="absolute" style={{ top: "75%", left: "35%" }}>
          <BackgroundDoodle11 />
        </div>
        <div className="absolute" style={{ top: "85%", left: "55%" }}>
          <BackgroundDoodle12 />
        </div>
        <div className="absolute" style={{ top: "95%", left: "15%" }}>
          <BackgroundDoodle1 />
        </div>

        <div className="absolute" style={{ top: "18%", right: "22%" }}>
          <BackgroundDoodle2 />
        </div>
        <div className="absolute" style={{ top: "28%", right: "68%" }}>
          <BackgroundDoodle3 />
        </div>
        <div className="absolute" style={{ top: "38%", right: "15%" }}>
          <BackgroundDoodle4 />
        </div>
        <div className="absolute" style={{ top: "48%", right: "82%" }}>
          <BackgroundDoodle5 />
        </div>
        <div className="absolute" style={{ top: "58%", right: "28%" }}>
          <BackgroundDoodle6 />
        </div>
        <div className="absolute" style={{ top: "68%", right: "88%" }}>
          <BackgroundDoodle7 />
        </div>
        <div className="absolute" style={{ top: "78%", right: "38%" }}>
          <BackgroundDoodle8 />
        </div>
        <div className="absolute" style={{ top: "88%", right: "58%" }}>
          <BackgroundDoodle9 />
        </div>
        <div className="absolute" style={{ top: "98%", right: "18%" }}>
          <BackgroundDoodle10 />
        </div>

        {/* More scattered doodles for black theme */}
        <div className="absolute top-96 left-16 opacity-30">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="2"
            strokeDasharray="3,3"
          >
            <circle cx="12" cy="12" r="8" />
            <path d="M12 8v8M8 12h8" />
          </svg>
        </div>
        <div className="absolute top-[500px] right-20 opacity-25">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="1.5"
            strokeDasharray="2,2"
          >
            <polygon points="10,2 14,8 20,10 14,12 10,18 6,12 0,10 6,8" />
          </svg>
        </div>
        <div className="absolute top-[600px] left-32 opacity-35">
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="#c4b5fd"
            strokeWidth="1"
            strokeDasharray="4,2"
          >
            <path d="M2 9h14M9 2v14" />
          </svg>
        </div>

        {/* Additional pen sketches */}
        <div className="absolute top-1/4 left-1/2 opacity-70 transform -translate-x-1/2">
          <DecorativeSpiral />
        </div>
        <div className="absolute bottom-1/4 left-20 opacity-75">
          <DecorativeArrow />
        </div>
        <div className="absolute top-3/4 right-1/3 opacity-65">
          <DecorativeZigzag />
        </div>
      </div>

      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 py-20 z-10 pt-32">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <h1 className="text-7xl md:text-9xl font-bold text-white mb-6 tracking-tight glitter-text">Ardya</h1>
            <div className="w-32 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-2xl md:text-3xl text-purple-300 mb-4 font-light">India's First AI to AR Studio</p>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Transform your ideas into immersive augmented reality experiences using the power of artificial
              intelligence
            </p>
          </div>

          <div className="relative w-96 h-96 mx-auto mb-12 animate-float">
            <ARStudioIcon />
          </div>

          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-lg rounded-full hover-lift font-medium">
            Start Creating
          </Button>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 opacity-60">
            <MinimalDoodle1 />
          </div>
          <div className="absolute top-40 right-20 opacity-70">
            <MinimalDoodle2 />
          </div>
          <div className="absolute bottom-32 left-1/4 opacity-60">
            <MinimalDoodle3 />
          </div>
          <div className="absolute bottom-20 right-1/4 opacity-75">
            <MinimalDoodle4 />
          </div>
          <div className="absolute top-1/3 left-1/4 opacity-70">
            <MinimalDoodle1 />
          </div>
          <div className="absolute bottom-1/3 right-1/4 opacity-75">
            <MinimalDoodle2 />
          </div>
          <div className="absolute top-40 left-1/3 opacity-70">
            <DecorativeStar />
          </div>
          <div className="absolute bottom-40 right-1/3 opacity-75">
            <DecorativeWave />
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <SectionCard
            title="About Ardya"
            content="Ardya represents the convergence of artificial intelligence and augmented reality, creating India's first comprehensive AI to AR studio. Founded with the vision to democratize AR creation, we empower businesses, educators, and creators to transform their ideas into immersive experiences without requiring extensive technical expertise."
            icon={<PeopleIcon />}
            number="01"
          />
        </div>
        <div className="absolute top-20 left-5 opacity-60">
          <DecorativeCloud />
        </div>
        <div className="absolute bottom-20 right-5 opacity-60">
          <DecorativeHeart />
        </div>
      </section>

      <section id="features" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Features</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">
              Everything you need to create, manage, and share AR experiences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              title="Asset Management"
              description="Upload and organize 3D models, images, videos, and audio assets with our intuitive management system"
              icon={<FolderIcon />}
            />
            <FeatureCard
              title="AR Modes"
              description="Support for both markerless and marker-based AR experiences across all devices"
              icon={<ARIcon />}
            />
            <FeatureCard
              title="Real-Time Editing"
              description="Manipulate assets with precision using position, rotation, and scale tools in our 3D canvas"
              icon={<EditIcon />}
            />
            <FeatureCard
              title="Easy Sharing"
              description="Publish AR experiences instantly and generate QR codes for seamless sharing"
              icon={<ShareIcon />}
            />
            <FeatureCard
              title="Cross-Platform"
              description="Works flawlessly across desktop and mobile devices with responsive design"
              icon={<DevicesIcon />}
            />
            <FeatureCard
              title="Modern Interface"
              description="Clean, intuitive UI designed specifically for creators and professionals"
              icon={<UIIcon />}
            />
          </div>
        </div>
        <div className="absolute top-20 left-5 opacity-60">
          <DecorativeCloud />
        </div>
        <div className="absolute bottom-20 right-5 opacity-60">
          <DecorativeHeart />
        </div>
        <div className="absolute top-1/2 right-10 opacity-60">
          <DecorativeDiamond />
        </div>
      </section>

      <section id="demo" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">See Ardya in Action</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">
              Watch how Ardya transforms ideas into immersive AR experiences
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative bg-gray-900/50 rounded-2xl overflow-hidden border border-purple-500/20 hover-lift">
              <video controls className="w-full h-auto">
                <source src="/demo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="text-center mt-8">
              <p className="text-gray-300 mb-4">Experience the future of AR creation</p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full">
                Try Live Demo
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute top-20 left-5 opacity-60">
          <DecorativeGear />
        </div>
        <div className="absolute bottom-20 right-5 opacity-60">
          <DecorativeCube />
        </div>
      </section>

      <section id="technology" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Technology Stack</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">Powered by cutting-edge AI and AR technologies</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TechCard
              title="AI Platform"
              description="Google Gemini & OpenAI GenAI, Hyper3D & Meshy for intelligent 3D model creation"
              icon={<AIIcon />}
            />
            <TechCard
              title="3D Rendering"
              description="A-Frame, Hiro for marker-based AR, Google Model Viewer for markerless experiences"
              icon={<RenderIcon />}
            />
            <TechCard
              title="Cloud Storage"
              description="Firebase integration for secure storage of models, scenes, and user assets"
              icon={<CloudIcon />}
            />
            <TechCard
              title="Frontend"
              description="NextJS framework with TailwindCSS styling for responsive, modern interfaces"
              icon={<CodeIcon />}
            />
            <TechCard
              title="Animation"
              description="GSAP and Framer Motion for smooth, engaging user interactions"
              icon={<AnimationIcon />}
            />
            <TechCard
              title="Web AR"
              description="8th Wall integration for publishing AR experiences directly on the web"
              icon={<WebARIcon />}
            />
          </div>
        </div>

        <div className="absolute top-20 left-5 opacity-60">
          <DecorativeGear />
        </div>
        <div className="absolute bottom-20 right-5 opacity-60">
          <DecorativeCube />
        </div>
        <div className="absolute top-1/2 left-10 opacity-60">
          <DecorativeWave />
        </div>
      </section>

      <section id="services" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Our Services</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">Comprehensive AR solutions for every industry</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              title="Custom AR Development"
              description="Tailored AR applications for your specific business needs and requirements"
              icon={<EditIcon />}
            />
            <FeatureCard
              title="AR Consulting"
              description="Strategic guidance on implementing AR technology in your organization"
              icon={<UIIcon />}
            />
            <FeatureCard
              title="Training & Support"
              description="Comprehensive training programs and ongoing technical support"
              icon={<FolderIcon />}
            />
            <FeatureCard
              title="3D Asset Creation"
              description="Professional 3D modeling and asset creation services using AI"
              icon={<ARIcon />}
            />
            <FeatureCard
              title="AR Marketing"
              description="Interactive marketing campaigns that engage customers through AR"
              icon={<ShareIcon />}
            />
            <FeatureCard
              title="Enterprise Solutions"
              description="Scalable AR solutions for large organizations and enterprises"
              icon={<DevicesIcon />}
            />
          </div>
        </div>

        <div className="absolute top-20 left-5 opacity-60">
          <DecorativeCloud />
        </div>
        <div className="absolute bottom-20 right-5 opacity-60">
          <DecorativeHeart />
        </div>
        <div className="absolute top-1/2 right-10 opacity-60">
          <DecorativeDiamond />
        </div>
      </section>

      <section id="team" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Meet Our Team</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">
              The innovative minds behind India's first AI to AR studio
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <TeamMemberCard
              name="Arjun Sharma"
              role="CEO & Founder"
              description="AI & AR visionary with 10+ years in immersive tech"
              avatar="AS"
            />
            <TeamMemberCard
              name="Priya Patel"
              role="CTO"
              description="Full-stack developer specializing in 3D rendering"
              avatar="PP"
            />
            <TeamMemberCard
              name="Rahul Kumar"
              role="AI Lead"
              description="Machine learning expert in 3D model generation"
              avatar="RK"
            />
            <TeamMemberCard
              name="Sneha Gupta"
              role="UX Designer"
              description="Creating intuitive experiences for AR creators"
              avatar="SG"
            />
          </div>
        </div>

        <div className="absolute top-20 left-5 opacity-60">
          <DecorativeTeam />
        </div>
        <div className="absolute bottom-20 right-5 opacity-60">
          <DecorativePeople />
        </div>
      </section>

      <section id="testimonials" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">What Our Clients Say</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">
              Hear from businesses transforming their industries with Ardya
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-gray-900/50 border-purple-500/20 p-8 hover-lift">
              <div className="mb-6">
                <div className="flex text-yellow-400 mb-4">{"★".repeat(5)}</div>
                <p className="text-gray-300 italic">
                  "Ardya revolutionized our product demonstrations. Our customers can now visualize furniture in their
                  homes before purchasing."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-semibold">MK</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold">Meera Krishnan</h4>
                  <p className="text-gray-400 text-sm">CEO, FurniSpace</p>
                </div>
              </div>
            </Card>

            <Card className="bg-gray-900/50 border-purple-500/20 p-8 hover-lift">
              <div className="mb-6">
                <div className="flex text-yellow-400 mb-4">{"★".repeat(5)}</div>
                <p className="text-gray-300 italic">
                  "The AR training modules created with Ardya have improved our medical students' learning outcomes by
                  40%."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-semibold">DR</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold">Dr. Rajesh Verma</h4>
                  <p className="text-gray-400 text-sm">Director, MedTech Institute</p>
                </div>
              </div>
            </Card>

            <Card className="bg-gray-900/50 border-purple-500/20 p-8 hover-lift">
              <div className="mb-6">
                <div className="flex text-yellow-400 mb-4">{"★".repeat(5)}</div>
                <p className="text-gray-300 italic">
                  "Ardya's AR marketing campaigns increased our customer engagement by 300%. It's a game-changer!"
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-semibold">AS</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold">Anita Singh</h4>
                  <p className="text-gray-400 text-sm">Marketing Head, TechCorp</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="absolute top-20 left-5 opacity-60">
          <DecorativeEmail />
        </div>
        <div className="absolute bottom-20 right-5 opacity-60">
          <DecorativePhone />
        </div>
      </section>

      <section id="contact" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Contact Us</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">
              Ready to transform your ideas into AR experiences? Get in touch with our team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <EmailIcon />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Email</h3>
                  <p className="text-gray-300">hello@ardya.ai</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <PhoneIcon />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Phone</h3>
                  <p className="text-gray-300">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <LocationIcon />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Location</h3>
                  <p className="text-gray-300">Bangalore, India</p>
                </div>
              </div>
            </div>

            <Card className="bg-gray-900/50 border-purple-500/20 p-8 hover-lift">
              <form className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    rows={4}
                    className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none resize-none"
                  />
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-lg">
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>

        <div className="absolute top-10 left-10 opacity-60">
          <DecorativeEmail />
        </div>
        <div className="absolute bottom-10 right-10 opacity-60">
          <DecorativePhone />
        </div>
      </section>

      <section className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-7xl font-bold text-white mb-8">The Future is AR</h2>
            <div className="w-32 h-1 bg-primary mx-auto mb-12"></div>
            <p className="text-2xl text-purple-200 mb-16 max-w-4xl mx-auto leading-relaxed">
              Join the revolution in immersive technology. Create, share, and experience AR like never before with
              Ardya's innovative platform.
            </p>

            <div className="relative w-80 h-80 mx-auto mb-16">
              <FooterRocket />
            </div>

            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-16 py-8 text-xl rounded-full hover-lift font-medium">
              Start Creating Today
            </Button>
          </div>
        </div>

        <div className="absolute top-20 left-10 opacity-70">
          <BackgroundDoodle1 />
        </div>
        <div className="absolute top-40 right-10 opacity-70">
          <BackgroundDoodle3 />
        </div>
        <div className="absolute top-64 left-60 opacity-60">
          <BackgroundDoodle5 />
        </div>
        <div className="absolute top-80 left-80 opacity-70">
          <BackgroundDoodle7 />
        </div>
        <div className="absolute top-96 left-100 opacity-70">
          <BackgroundDoodle9 />
        </div>
        <div className="absolute top-32 right-20 opacity-60">
          <BackgroundDoodle2 />
        </div>
        <div className="absolute top-48 right-40 opacity-70">
          <BackgroundDoodle4 />
        </div>
        <div className="absolute top-64 right-60 opacity-60">
          <BackgroundDoodle6 />
        </div>
        <div className="absolute top-80 right-80 opacity-70">
          <BackgroundDoodle8 />
        </div>
        <div className="absolute top-96 right-100 opacity-60">
          <BackgroundDoodle10 />
        </div>
        <div className="absolute bottom-32 left-32 opacity-70">
          <BackgroundDoodle11 />
        </div>
        <div className="absolute bottom-48 right-32 opacity-60">
          <BackgroundDoodle12 />
        </div>
      </section>
    </div>
  )
}

function SectionCard({
  title,
  content,
  icon,
  number,
  reverse = false,
}: {
  title: string
  content: string
  icon: React.ReactNode
  number: string
  reverse?: boolean
}) {
  return (
    <Card className={`p-12 bg-card border border-border hover-lift ${reverse ? "lg:flex-row-reverse" : ""}`}>
      <div className="flex flex-col lg:flex-row items-center space-y-8 lg:space-y-0 lg:space-x-12">
        <div className="flex-shrink-0 w-48 h-48 flex items-center justify-center">{icon}</div>
        <div className="flex-1 text-center lg:text-left">
          <div className="text-6xl font-bold text-primary/20 mb-4">{number}</div>
          <h3 className="text-4xl font-bold text-white mb-6">{title}</h3>
          <p className="text-lg text-purple-200 leading-relaxed">{content}</p>
        </div>
      </div>
    </Card>
  )
}

function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon: React.ReactNode
}) {
  return (
    <Card className="p-8 bg-card border border-border hover-lift group cursor-pointer">
      <div className="text-center">
        <div className="mb-6 flex justify-center group-hover:scale-105 transition-transform duration-200">{icon}</div>
        <h4 className="text-xl font-semibold text-foreground mb-4">{title}</h4>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </Card>
  )
}

const TechCard = ({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) => (
  <Card className="bg-gray-900/50 border-purple-500/20 p-8 hover-lift group">
    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
    <p className="text-gray-300 leading-relaxed">{description}</p>
  </Card>
)

function ProcessStep({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="text-center group cursor-pointer">
      <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-2xl font-bold mb-6 mx-auto group-hover:scale-105 transition-transform duration-200">
        {number}
      </div>
      <h4 className="text-2xl font-semibold text-white mb-3">{title}</h4>
      <p className="text-purple-200 max-w-xs">{description}</p>
    </div>
  )
}

function ProcessArrow() {
  return (
    <div className="hidden lg:block">
      <svg width="80" height="40" viewBox="0 0 80 40" className="text-muted-foreground">
        <path
          d="M10,20 L60,20"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="3,2"
          markerEnd="url(#arrowhead)"
        />
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
          </marker>
        </defs>
      </svg>
    </div>
  )
}

function ARStudioIcon() {
  return (
    <svg viewBox="0 0 300 300" className="w-full h-full">
      {/* AI Brain */}
      <circle
        cx="100"
        cy="100"
        r="40"
        fill="none"
        stroke="#8B5CF6"
        strokeWidth="3"
        strokeDasharray="5,3"
        className="animate-pulse-subtle"
      />
      <circle cx="90" cy="90" r="3" fill="#A78BFA" className="animate-pulse" />
      <circle cx="110" cy="90" r="3" fill="#A78BFA" className="animate-pulse" />
      <circle cx="100" cy="110" r="3" fill="#A78BFA" className="animate-pulse" />
      <text x="100" y="80" textAnchor="middle" fill="#C4B5FD" fontSize="12" fontWeight="bold">
        AI
      </text>

      {/* Arrow pointing to AR */}
      <path
        d="M140,100 L180,100"
        stroke="#6B46C1"
        strokeWidth="3"
        markerEnd="url(#arrowhead)"
        className="animate-pulse-subtle"
      />
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#6B46C1" />
        </marker>
      </defs>

      {/* AR Device */}
      <rect x="180" y="70" width="60" height="60" rx="8" fill="none" stroke="#8B5CF6" strokeWidth="3" />
      <rect x="185" y="80" width="50" height="30" fill="#1F2937" rx="4" />
      <text x="210" y="100" textAnchor="middle" fill="#A78BFA" fontSize="10" fontWeight="bold">
        AR
      </text>

      {/* 3D Objects floating around AR device */}
      <rect
        x="260"
        y="60"
        width="15"
        height="15"
        fill="#C4B5FD"
        opacity="0.8"
        className="animate-float"
        transform="rotate(45 267.5 67.5)"
      />
      <circle cx="270" cy="120" r="8" fill="#A78BFA" opacity="0.8" className="animate-bounce-slow" />
      <polygon points="160,50 170,60 150,60" fill="#8B5CF6" opacity="0.8" className="animate-pulse" />

      {/* Connection lines showing AR generation */}
      <path
        d="M210,130 Q220,150 200,170"
        stroke="#6B46C1"
        strokeWidth="2"
        fill="none"
        strokeDasharray="4,2"
        className="animate-pulse-subtle"
      />

      {/* Generated AR content */}
      <circle cx="200" cy="180" r="25" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="3,2" />
      <text x="200" y="185" textAnchor="middle" fill="#A78BFA" fontSize="8">
        3D AR
      </text>
    </svg>
  )
}

function SimpleRocketIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full">
      {/* Rocket body */}
      <path
        d="M60,20 Q70,30 65,50 L65,80 Q65,85 60,85 Q55,85 55,80 L55,50 Q50,30 60,20"
        fill="#6B46C1"
        stroke="#4C1D95"
        strokeWidth="2"
        className="animate-pulse-subtle"
      />

      {/* Rocket tip */}
      <polygon points="60,10 50,50 70,50" fill="#8B5CF6" />
    </svg>
  )
}

function FooterRocket() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full">
      {/* Rocket body */}
      <path
        d="M60,20 Q70,30 65,50 L65,80 Q65,85 60,85 Q55,85 55,80 L55,50 Q50,30 60,20"
        fill="#6B46C1"
        stroke="#4C1D95"
        strokeWidth="2"
        className="animate-pulse-subtle"
      />

      {/* Rocket tip */}
      <polygon points="60,10 50,50 70,50" fill="#8B5CF6" />
    </svg>
  )
}

const EmailIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-purple-400">
    <path
      d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <polyline
      points="22,6 12,13 2,6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const PhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-purple-400">
    <path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const LocationIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-purple-400">
    <path
      d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const TeamMemberCard = ({
  name,
  role,
  description,
  avatar,
}: { name: string; role: string; description: string; avatar: string }) => (
  <Card className="bg-gray-900/50 border-purple-500/20 p-6 text-center hover-lift group cursor-pointer">
    <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 group-hover:scale-110 transition-transform">
      {avatar}
    </div>
    <h3 className="text-xl font-semibold text-white mb-2">{name}</h3>
    <p className="text-purple-400 font-medium mb-3">{role}</p>
    <p className="text-gray-300 text-sm leading-relaxed">{description}</p>
  </Card>
)

const DecorativeEmail = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" className="text-purple-500/60">
    <rect
      x="5"
      y="10"
      width="30"
      height="20"
      rx="2"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeDasharray="3,2"
    />
    <path d="M5 12l15 8 15-8" stroke="currentColor" strokeWidth="2" strokeDasharray="3,2" />
  </svg>
)

const DecorativePhone = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" className="text-purple-500/60">
    <rect
      x="12"
      y="5"
      width="16"
      height="30"
      rx="3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeDasharray="3,2"
    />
    <circle cx="20" cy="30" r="2" fill="currentColor" />
  </svg>
)

const DecorativeTeam = () => (
  <svg width="50" height="50" viewBox="0 0 50 50" className="text-purple-500/60">
    <circle cx="15" cy="15" r="8" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3,2" />
    <circle cx="35" cy="15" r="8" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3,2" />
    <path d="M5 40c0-8 4-12 10-12s10 4 10 12" stroke="currentColor" strokeWidth="2" strokeDasharray="3,2" />
    <path d="M25 40c0-8 4-12 10-12s10 4 10 12" stroke="currentColor" strokeWidth="2" strokeDasharray="3,2" />
  </svg>
)

const DecorativePeople = () => (
  <svg width="50" height="50" viewBox="0 0 50 50" className="text-purple-500/60">
    <circle cx="25" cy="15" r="10" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3,2" />
    <path d="M10 45c0-10 6-15 15-15s15 5 15 15" stroke="currentColor" strokeWidth="2" strokeDasharray="3,2" />
    <circle cx="10" cy="20" r="5" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,1" />
    <circle cx="40" cy="20" r="5" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,1" />
  </svg>
)

const AIIcon = () => (
  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    />
  </svg>
)

const RenderIcon = () => (
  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
)

const CloudIcon = () => (
  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
    />
  </svg>
)

const CodeIcon = () => (
  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
)

const AnimationIcon = () => (
  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
)

const WebARIcon = () => (
  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9"
    />
  </svg>
)
