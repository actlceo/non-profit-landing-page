import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  Calendar,
  User,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Lightbulb,
  Target,
  Users,
  Building,
  ArrowLeft,
  Clock,
  Heart,
  MessageCircle,
  Share2,
} from "lucide-react";
import { motion } from "motion/react";

interface BlogsPageProps {
  onBack: () => void;
  onOpenForm: () => void;
  onOpenEmail: () => void;
}

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function BlogsPage({ onBack, onOpenForm, onOpenEmail }: BlogsPageProps) {
  const featuredPost = {
    title: "The Future of Entrepreneurial Mentorship: Trends and Predictions for 2025",
    excerpt: "Explore how mentorship is evolving in the digital age and what entrepreneurs can expect in the coming years.",
    author: "Sarah Chen",
    date: "January 15, 2025",
    readTime: "8 min read",
    category: "Industry Insights",
    image: "https://images.unsplash.com/photo-1587119582191-818eab81ce6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9nJTIwd3JpdGluZyUyMHN0YXJ0dXB8ZW58MXx8fHwxNzU4Nzk1NjgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    featured: true
  };

  const blogPosts = [
    {
      title: "10 Essential Questions Every Startup Should Ask Their Mentor",
      excerpt: "Maximize your mentorship relationship by asking the right questions that drive meaningful growth and learning.",
      author: "Michael Rodriguez",
      date: "January 12, 2025",
      readTime: "5 min read",
      category: "Mentorship Tips",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1080",
      likes: 42,
      comments: 8
    },
    {
      title: "From Idea to IPO: Success Stories from Our Mentorship Network",
      excerpt: "Discover how our mentees transformed their startups into industry leaders with strategic guidance and support.",
      author: "Jennifer Park",
      date: "January 10, 2025",
      readTime: "12 min read",
      category: "Success Stories",
      image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=1080",
      likes: 67,
      comments: 15
    },
    {
      title: "The Art of Giving Feedback: A Guide for Entrepreneurs and Mentors",
      excerpt: "Learn effective communication strategies that foster growth, build trust, and drive performance improvements.",
      author: "David Thompson",
      date: "January 8, 2025",
      readTime: "7 min read",
      category: "Leadership",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1080",
      likes: 38,
      comments: 12
    },
    {
      title: "Building Resilience: How Mentorship Helps Entrepreneurs Weather Storms",
      excerpt: "Explore the psychological benefits of mentorship and how it builds emotional resilience in challenging times.",
      author: "Dr. Priya Sharma",
      date: "January 5, 2025",
      readTime: "9 min read",
      category: "Entrepreneurship",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1080",
      likes: 56,
      comments: 9
    },
    {
      title: "Tech Trends 2025: What Every Startup Founder Should Know",
      excerpt: "Stay ahead of the curve with insights into emerging technologies that will shape the startup landscape.",
      author: "Alex Kim",
      date: "January 3, 2025",
      readTime: "6 min read",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1080",
      likes: 73,
      comments: 21
    },
    {
      title: "The Power of Peer Mentoring: Learning from Fellow Entrepreneurs",
      excerpt: "Discover how horizontal mentorship relationships can provide unique insights and collaborative opportunities.",
      author: "Maria Santos",
      date: "December 30, 2024",
      readTime: "8 min read",
      category: "Community",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1080",
      likes: 45,
      comments: 7
    }
  ];

  const categories = [
    { name: "All Posts", count: 50, color: "bg-primary" },
    { name: "Mentorship Tips", count: 12, color: "bg-blue-500" },
    { name: "Success Stories", count: 8, color: "bg-green-500" },
    { name: "Industry Insights", count: 15, color: "bg-purple-500" },
    { name: "Leadership", count: 10, color: "bg-orange-500" },
    { name: "Entrepreneurship", count: 18, color: "bg-red-500" },
    { name: "Technology", count: 7, color: "bg-indigo-500" }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-primary/5 to-blue-500/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1.2, 1, 1.2],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-r from-purple-500/5 to-primary/5 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <section className="pt-20 pb-8 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-8"
          >
            <Button
              onClick={onBack}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="inline-block mb-6"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-blue-600 rounded-full flex items-center justify-center mx-auto">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-medium mb-6 leading-tight bg-gradient-to-r from-foreground via-primary to-blue-600 bg-clip-text text-transparent">
              Insights & Stories
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Discover valuable insights, success stories, and practical advice from our community of entrepreneurs and mentors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Badge
                  variant="outline"
                  className={`${category.color} text-white border-none hover:shadow-lg transition-all duration-300 cursor-pointer px-4 py-2`}
                >
                  {category.name} ({category.count})
                </Badge>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -5 }}
            className="mb-16"
          >
            <Card className="overflow-hidden bg-gradient-to-br from-white/90 to-white/60 backdrop-blur-xl border-white/50 shadow-2xl hover:shadow-3xl transition-all duration-300">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                      Featured
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <Badge variant="outline" className="w-fit mb-4">
                    {featuredPost.category}
                  </Badge>
                  <h2 className="text-2xl md:text-3xl font-medium mb-4 leading-tight">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {featuredPost.author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {featuredPost.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {featuredPost.readTime}
                    </div>
                  </div>
                  <Button className="w-fit bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary transition-all duration-300">
                    Read Article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-medium mb-4 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Latest Articles
            </h2>
            <p className="text-lg text-muted-foreground">
              Stay updated with the latest insights and trends in entrepreneurship and mentorship.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.title}
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full overflow-hidden bg-gradient-to-br from-white/90 to-white/60 backdrop-blur-xl border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="outline" className="bg-white/90 backdrop-blur-sm">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-6 flex flex-col h-full">
                    <h3 className="font-medium mb-3 leading-tight line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {post.likes}
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-3 w-3" />
                          {post.comments}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-primary hover:bg-primary/5"
                      >
                        Read More
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-600 to-blue-600" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-medium mb-6">
              Stay Updated with Our Newsletter
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Get the latest insights, success stories, and mentorship tips delivered directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Button
                onClick={onOpenEmail}
                size="lg"
                className="bg-white text-primary hover:bg-white/90 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Subscribe Now
              </Button>
              <Button
                onClick={onOpenForm}
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 transition-all duration-300"
              >
                Join Our Community
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}