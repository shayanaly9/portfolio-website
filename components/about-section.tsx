"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Brain, Cloud, Code, GraduationCap } from "lucide-react"

export function AboutSection() {
  const highlights = [
    {
      icon: Brain,
      title: "AI/ML Enthusiast",
      description: "Passionate about machine learning, deep learning, and neural networks",
    },
    {
      icon: Cloud,
      title: "Cloud Computing",
      description: "Experience with AWS, Azure, and Google Cloud Platform",
    },
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "Building scalable web applications with modern technologies",
    },
    {
      icon: GraduationCap,
      title: "Continuous Learning",
      description: "Always exploring new technologies and methodologies",
    },
  ]

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            I'm a passionate technologist on a journey to master artificial intelligence and machine learning, with a
            strong foundation in cloud computing and web development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                My fascination with artificial intelligence began during my computer science studies, where I discovered
                the incredible potential of machine learning to solve complex problems.
              </p>
              <p>
                I've been building my expertise through hands-on projects, online courses, and contributing to
                open-source AI initiatives. My goal is to develop intelligent systems that can make a positive impact on
                society.
              </p>
              <p>
                When I'm not coding, you'll find me reading research papers, experimenting with new ML frameworks, or
                sharing my learnings with the developer community.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              <Badge variant="secondary">Python</Badge>
              <Badge variant="secondary">TensorFlow</Badge>
              <Badge variant="secondary">PyTorch</Badge>
              <Badge variant="secondary">React</Badge>
              <Badge variant="secondary">Node.js</Badge>
              <Badge variant="secondary">AWS</Badge>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((highlight, index) => (
              <Card key={index} className="p-4">
                <CardContent className="p-0">
                  <highlight.icon className="h-8 w-8 text-primary mb-3" />
                  <h4 className="font-semibold mb-2 text-sm">{highlight.title}</h4>
                  <p className="text-xs text-muted-foreground">{highlight.description}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
