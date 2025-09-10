"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Calendar, Clock, ArrowRight } from "lucide-react"

export function BlogSection() {
  const posts = [
    {
      title: "Getting Started with Neural Networks",
      description: "A beginner's guide to understanding the fundamentals of neural networks and deep learning",
      date: "2024-01-15",
      readTime: "8 min read",
      tags: ["AI/ML", "Deep Learning", "Tutorial"],
      slug: "getting-started-neural-networks",
    },
    {
      title: "Building Scalable ML Pipelines on AWS",
      description: "Best practices for deploying machine learning models in production using AWS services",
      date: "2024-01-08",
      readTime: "12 min read",
      tags: ["AWS", "MLOps", "Cloud"],
      slug: "scalable-ml-pipelines-aws",
    },
    {
      title: "The Future of AI in Web Development",
      description: "Exploring how artificial intelligence is transforming the way we build web applications",
      date: "2024-01-01",
      readTime: "6 min read",
      tags: ["AI", "Web Development", "Future Tech"],
      slug: "ai-future-web-development",
    },
  ]

  return (
    <section id="blog" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Blog & Notes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Sharing my learnings, insights, and thoughts on AI, machine learning, and technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full group hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </div>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{post.title}</CardTitle>
                  <CardDescription>{post.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" className="p-0 h-auto group-hover:text-primary">
                    Read more
                    <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button variant="outline" size="lg">
            View All Posts
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
