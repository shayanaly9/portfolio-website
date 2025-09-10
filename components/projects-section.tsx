"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Neural Style Transfer",
      description: "Deep learning model that applies artistic styles to images using convolutional neural networks",
      image: "/neural-style-transfer-artistic-image.jpg",
      tags: ["Python", "TensorFlow", "CNN", "Computer Vision"],
      github: "https://github.com/shayanali/neural-style-transfer",
      demo: "https://neural-style-demo.vercel.app",
      category: "AI/ML",
    },
    {
      title: "Cloud ML Pipeline",
      description: "Scalable machine learning pipeline on AWS for real-time data processing and model inference",
      image: "/cloud-computing-pipeline-architecture.jpg",
      tags: ["AWS", "Docker", "Python", "MLOps"],
      github: "https://github.com/shayanali/cloud-ml-pipeline",
      demo: null,
      category: "Cloud",
    },
    {
      title: "AI Chat Assistant",
      description: "Intelligent chatbot built with natural language processing and deployed as a web application",
      image: "/ai-chatbot-interface.png",
      tags: ["React", "Node.js", "OpenAI", "NLP"],
      github: "https://github.com/shayanali/ai-chat-assistant",
      demo: "https://ai-chat-assistant.vercel.app",
      category: "Web App",
    },
    {
      title: "Predictive Analytics Dashboard",
      description: "Interactive dashboard for visualizing machine learning predictions and model performance metrics",
      image: "/analytics-dashboard.png",
      tags: ["Python", "Streamlit", "Pandas", "Plotly"],
      github: "https://github.com/shayanali/predictive-dashboard",
      demo: "https://predictive-dashboard.streamlit.app",
      category: "AI/ML",
    },
    {
      title: "Serverless API Gateway",
      description: "High-performance API built with serverless architecture for handling ML model requests",
      image: "/serverless-architecture-diagram.jpg",
      tags: ["AWS Lambda", "API Gateway", "Python", "DynamoDB"],
      github: "https://github.com/shayanali/serverless-ml-api",
      demo: null,
      category: "Cloud",
    },
    {
      title: "Portfolio Website",
      description: "Modern, responsive portfolio website built with Next.js and deployed on Vercel",
      image: "/modern-portfolio-website.png",
      tags: ["Next.js", "React", "Tailwind CSS", "Vercel"],
      github: "https://github.com/shayanali/portfolio",
      demo: "https://shayanali.dev",
      category: "Web App",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A showcase of my work in AI/ML, cloud computing, and web development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full group hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {project.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription className="text-sm">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-3 w-3 mr-1" />
                        Code
                      </a>
                    </Button>
                    {project.demo && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3 w-3 mr-1" />
                          Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
