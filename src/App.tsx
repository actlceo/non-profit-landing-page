import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { ProgramsPage } from "./components/ProgramsPage";
import { BlogsPage } from "./components/BlogsPage";
import { GoogleFormModal } from "./components/GoogleFormModal";
import {
  Lightbulb,
  Users,
  Target,
  Heart,
  Handshake,
  Building,
  UserPlus,
  ArrowRight,
  Sparkles,
  Zap,
  TrendingUp,
  BookOpen,
  Clipboard,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import mentorshipImage from "figma:asset/24339c3ce987a2ada5acda67aba9464ef7023455.png";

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

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "programs" | "blogs">(
    "home"
  );
  const [isFormOpen, setIsFormOpen] = useState(false);

  const openGoogleForm = () => {
    // Open Google Form in a modal/iframe
    setIsFormOpen(true);
  };

  const closeGoogleForm = () => {
    setIsFormOpen(false);
  };

  const navigateToPage = (page: "home" | "programs" | "blogs") => {
    setCurrentPage(page);
  };

  const navigateToHome = () => {
    setCurrentPage("home");
  };

  // Conditional rendering based on current page
  if (currentPage === "programs") {
    return (
      <>
        <ProgramsPage
          onBack={navigateToHome}
          onOpenForm={openGoogleForm}
          onOpenEmail={openGoogleForm}
        />
        <GoogleFormModal isOpen={isFormOpen} onClose={closeGoogleForm} />
      </>
    );
  }

  if (currentPage === "blogs") {
    return (
      <>
        <BlogsPage
          onBack={navigateToHome}
          onOpenForm={openGoogleForm}
          onOpenEmail={openGoogleForm}
        />
        <GoogleFormModal isOpen={isFormOpen} onClose={closeGoogleForm} />
      </>
    );
  }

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
        <motion.div
          animate={{
            y: [-20, 20, -20],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-r from-orange-500/3 to-pink-500/3 rounded-full blur-2xl"
        />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 w-full bg-background/80 backdrop-blur-xl border-b border-border/50 z-50"
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <motion.button
            onClick={navigateToHome}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Lightbulb className="h-8 w-8 text-primary" />
            </motion.div>
            <span className="text-lg font-medium bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              mentorhub.net
            </span>
          </motion.button>
          <div className="hidden md:flex items-center gap-6">
            {currentPage === "home" ? (
              <>
                <motion.a
                  whileHover={{ y: -2 }}
                  href="#about"
                  className="text-foreground hover:text-primary transition-all duration-300"
                >
                  About Us
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  href="#vision"
                  className="text-foreground hover:text-primary transition-all duration-300"
                >
                  Our Vision
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  href="#commitment"
                  className="text-foreground hover:text-primary transition-all duration-300"
                >
                  Our Commitment
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  href="#approach"
                  className="text-foreground hover:text-primary transition-all duration-300"
                >
                  Our Approach
                </motion.a>
                {/**
                <motion.button
                  whileHover={{ y: -2 }}
                  onClick={() => navigateToPage('programs')}
                  className="text-foreground hover:text-primary transition-all duration-300"
                >
                  Programs
                </motion.button>
                <motion.button
                  whileHover={{ y: -2 }}
                  onClick={() => navigateToPage('blogs')}
                  className="text-foreground hover:text-primary transition-all duration-300"
                >
                  Blog
                </motion.button>
                */}
              </>
            ) : (
              <>
                <motion.button
                  whileHover={{ y: -2 }}
                  onClick={() => navigateToPage("home")}
                  className="text-foreground hover:text-primary transition-all duration-300"
                >
                  Home
                </motion.button>
                {/**
                <motion.button
                  whileHover={{ y: -2 }}
                  onClick={() => navigateToPage('programs')}
                  className={`transition-all duration-300 ${currentPage === 'programs' ? 'text-primary' : 'text-foreground hover:text-primary'}`}
                >
                  Programs
                </motion.button>
                <motion.button
                  whileHover={{ y: -2 }}
                  onClick={() => navigateToPage('blogs')}
                  className={`transition-all duration-300 ${currentPage === 'blogs' ? 'text-primary' : 'text-foreground hover:text-primary'}`}
                >
                  Blog
                </motion.button>
                */}
              </>
            )}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={openGoogleForm}
                className="bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary transition-all duration-300"
              >
                Join Us
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section - Introduction */}
      <section className="pt-20 pb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-blue-500/5" />
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-blue-500/10 px-4 py-2 rounded-full mb-6"
              >
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm text-primary font-medium">
                  Transforming Entrepreneurship
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-4xl md:text-6xl font-medium mb-6 leading-tight bg-gradient-to-r from-foreground via-primary to-blue-600 bg-clip-text text-transparent"
              >
                Empowering Entrepreneurs Through
                <motion.span
                  animate={{
                    backgroundPosition: ["0%", "100%", "0%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="bg-gradient-to-r from-primary via-blue-600 to-purple-600 bg-clip-text text-transparent"
                  style={{ backgroundSize: "200% auto" }}
                >
                  {" "}
                  Mentorship
                </motion.span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-lg text-muted-foreground mb-8 leading-relaxed"
              >
                We are a dedicated group of passionate individuals who firmly
                believe in the transformative power of mentorship as a means of
                giving back to the entrepreneurial community.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={openGoogleForm}
                    size="lg"
                    className="bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Zap className="mr-2 h-4 w-4" />
                    Become a Mentor
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={openGoogleForm}
                    variant="outline"
                    size="lg"
                    className="border-2 hover:bg-gradient-to-r hover:from-primary/5 hover:to-blue-500/5 transition-all duration-300"
                  >
                    Find a Mentor
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <ImageWithFallback
                  src={mentorshipImage}
                  alt="Mentor and mentee in professional office discussion"
                  className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl" />
              </motion.div>

              {/* Floating Stats Cards */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -top-6 -right-6"
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50"
                >
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        1000+
                      </div>
                      <div className="text-xs text-gray-600">Mentorships</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute -bottom-6 -left-6"
              >
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50"
                >
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        500+
                      </div>
                      <div className="text-xs text-gray-600">Mentors</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="inline-block mb-4"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-blue-600 rounded-full flex items-center justify-center mx-auto">
                <Heart className="h-8 w-8 text-white" />
              </div>
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-medium mb-4 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              About Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              United by a shared commitment to fostering growth, innovation, and
              success, we have come together to create a platform that empowers
              startups and growth-stage companies.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.div className="space-y-6">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-lg leading-relaxed"
                >
                  We are a dedicated group of passionate individuals who firmly
                  believe in the transformative power of mentorship as a means
                  of giving back to the entrepreneurial community. United by a
                  shared commitment to fostering growth, innovation, and
                  success, we have come together to create a platform that
                  empowers startups and growth-stage companies to overcome
                  challenges, achieve milestones, and realize their full
                  potential.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-lg leading-relaxed"
                >
                  As a non-profit organization, our mission is rooted in the
                  principle of paying it forward. Each of us has walked the path
                  of entrepreneurship, experiencing the highs and lows, learning
                  invaluable lessons along the way. That is what we have to
                  give. We recognize the pivotal role mentorship played in
                  shaping our journeys, and we are committed to extending the
                  same support to the next generation of entrepreneurs.
                </motion.p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1642957323739-5632d8a2ff3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRyZXByZW5ldXJzJTIwd29ya2luZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc1NjcyMDMyN3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Entrepreneurs working together"
                  className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-3xl" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section id="vision" className="py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/50 to-accent/50" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-block mb-4"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full flex items-center justify-center mx-auto">
                <Target className="h-8 w-8 text-white" />
              </div>
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-medium mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Our Vision
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50"
            >
              <p className="text-xl leading-relaxed text-center">
                We envision a thriving entrepreneurial ecosystem where
                knowledge, experience, and networks are shared freely to empower
                businesses, drive innovation, and create sustainable impact.
                Through structured mentorship, we aim to build a community where
                entrepreneurs can navigate challenges with confidence, supported
                by the wisdom and guidance of those who have been in their
                shoes.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Commitment Section */}
      <section id="commitment" className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative order-2 lg:order-1"
            >
              <motion.div
                whileHover={{ scale: 1.02, rotateY: 5 }}
                transition={{ duration: 0.3 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1662469567531-9ae8356d3788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwdGVhbSUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzU2NjYwNzgzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Startup team collaboration"
                  className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-blue-500/20 rounded-3xl" />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-4xl font-medium mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent"
              >
                Our Commitment
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg leading-relaxed mb-8"
              >
                We are committed to creating meaningful connections that drive
                entrepreneurial success and foster a culture of giving back to
                the community.
              </motion.p>

              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="space-y-6"
              >
                {[
                  {
                    icon: Heart,
                    title: "Giving Back",
                    desc: "Sharing our time, knowledge, and networks to help businesses grow and succeed.",
                  },
                  {
                    icon: Users,
                    title: "Empowering Entrepreneurs",
                    desc: "Providing tailored guidance that addresses real challenges faced by startups and growth-stage companies.",
                  },
                  {
                    icon: Handshake,
                    title: "Fostering Collaboration",
                    desc: "Building meaningful mentor-mentee relationships that go beyond advice to create lasting impact.",
                  },
                  {
                    icon: Target,
                    title: "Upholding Accessibility",
                    desc: "Ensuring that our mentorship program remains inclusive and accessible, especially to those who need it the most.",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="flex gap-4 p-4 rounded-2xl hover:bg-gradient-to-r hover:from-primary/5 hover:to-blue-500/5 transition-all duration-300 cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-12 h-12 bg-gradient-to-r from-primary to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg"
                    >
                      <item.icon className="h-5 w-5 text-white" />
                    </motion.div>
                    <div>
                      <h4 className="font-medium mb-2">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section id="approach" className="py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-primary/5" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "linear",
              }}
              className="inline-block mb-4"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto">
                <Lightbulb className="h-8 w-8 text-white" />
              </div>
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-medium mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Our Approach
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our mentorship program is designed to be more than just
              guidance—it's a partnership rooted in trust, collaboration, and
              mutual growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/60"
            >
              <p className="text-lg leading-relaxed text-center">
                We work closely with mentees to understand their unique needs,
                match them with the right mentors, and provide ongoing support
                to ensure success. Our focus is not only on immediate
                problem-solving but also on enabling mentees to develop the
                skills, strategies, and confidence needed for long-term growth.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why We Do What We Do Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-medium mb-8 bg-gradient-to-r from-primary via-purple-600 to-blue-600 bg-clip-text text-transparent">
              Why We Do What We Do
            </h2>
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="space-y-8"
            >
              {[
                "At the heart of our work is a deep respect for the entrepreneurial journey and the belief that mentorship can be a catalyst for change. For us, this is not just an initiative; it's a way of life—an opportunity to contribute to a larger purpose, one mentee at a time.",
                "By giving back, we honor the community that supported us and create a legacy of shared success and opportunity.",
                "Together, we are building a future where mentorship becomes the cornerstone of entrepreneurial growth, fostering a culture of learning, collaboration, and achievement. We invite you to join us in this journey—whether as a mentor, mentee, or supporter of our mission. Let's empower the entrepreneurial community, one connection at a time.",
              ].map((text, index) => (
                <motion.p
                  key={index}
                  variants={fadeInUp}
                  className="text-lg leading-relaxed"
                >
                  {text}
                </motion.p>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/** Programs Preview Section - commented out as requested */}
      {false && (
        <section className="py-16 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-primary/5" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block mb-4"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
                  <Clipboard className="h-8 w-8 text-white" />
                </div>
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-medium mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Our Mentorship Programs
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Comprehensive programs designed to accelerate entrepreneurial
                growth at every stage of your journey.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: "1-on-1 Mentorship",
                  description:
                    "Personalized guidance from experienced entrepreneurs tailored to your specific business needs.",
                  icon: Users,
                  duration: "3-6 months",
                  color: "from-blue-500 to-purple-600",
                },
                {
                  title: "Startup Accelerator",
                  description:
                    "Intensive 12-week program for early-stage startups focusing on validation and scaling.",
                  icon: TrendingUp,
                  duration: "12 weeks",
                  color: "from-green-500 to-blue-600",
                },
                {
                  title: "Growth Mentorship",
                  description:
                    "Strategic guidance for scaling businesses during rapid growth phases.",
                  icon: Target,
                  duration: "6-12 months",
                  color: "from-purple-500 to-pink-600",
                },
              ].map((program, index) => (
                <motion.div
                  key={program.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <Card className="h-full bg-white/80 backdrop-blur-xl border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <div
                        className={`w-12 h-12 bg-gradient-to-r ${program.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}
                      >
                        <program.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-medium mb-3">{program.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {program.description}
                      </p>
                      <div className="text-xs text-primary font-medium">
                        {program.duration}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-center"
            >
              <Button
                onClick={() => navigateToPage("programs")}
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-blue-500 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Explore All Programs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </section>
      )}

      {/* Blog Preview Section - commented out as requested */}
      {false && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="inline-block mb-4"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-medium mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Latest Insights & Stories
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Discover valuable insights, success stories, and practical
                advice from our community of entrepreneurs and mentors.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: "The Future of Entrepreneurial Mentorship",
                  excerpt:
                    "Explore how mentorship is evolving in the digital age and what entrepreneurs can expect in 2025.",
                  category: "Industry Insights",
                  readTime: "8 min read",
                  image:
                    "https://images.unsplash.com/photo-1587119582191-818eab81ce6c?w=1080",
                },
                {
                  title: "10 Essential Questions for Your Mentor",
                  excerpt:
                    "Maximize your mentorship relationship by asking the right questions that drive meaningful growth.",
                  category: "Mentorship Tips",
                  readTime: "5 min read",
                  image:
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1080",
                },
                {
                  title: "From Idea to IPO: Success Stories",
                  excerpt:
                    "Discover how our mentees transformed their startups into industry leaders with strategic guidance.",
                  category: "Success Stories",
                  readTime: "12 min read",
                  image:
                    "https://images.unsplash.com/photo-1553484771-371a605b060b?w=1080",
                },
              ].map((post, index) => (
                <motion.div
                  key={post.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <Card className="h-full overflow-hidden bg-white/80 backdrop-blur-xl border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <div className="relative overflow-hidden">
                      <ImageWithFallback
                        src={post.image}
                        alt={post.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-medium mb-3 leading-tight line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{post.readTime}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-primary p-0 h-auto"
                        >
                          Read More <ArrowRight className="ml-1 h-3 w-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-center"
            >
              <Button
                onClick={() => navigateToPage("blogs")}
                size="lg"
                variant="outline"
                className="border-2 hover:bg-gradient-to-r hover:from-orange-500/5 hover:to-red-500/5 transition-all duration-300"
              >
                Read All Articles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </section>
      )}

      {/* * For Mentors / For Institutions CTA - commented out as requested */}
      {false && (
        <section className="py-16 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-blue-500/5" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* For Mentors */}
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <Card className="h-full bg-gradient-to-br from-white/90 to-white/60 backdrop-blur-xl border-white/50 shadow-2xl hover:shadow-3xl transition-all duration-300">
                    <CardContent className="p-8 h-full flex flex-col">
                      <div className="text-center mb-6">
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="inline-block mb-4"
                        >
                          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                            <UserPlus className="h-8 w-8 text-white" />
                          </div>
                        </motion.div>
                        <h3 className="text-2xl font-medium mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                          For Mentors
                        </h3>
                      </div>
                      <div className="flex-1">
                        <p className="text-lg leading-relaxed mb-6">
                          Are you a seasoned entrepreneur or professional who
                          believes in the power of mentorship to transform
                          lives? Join us in our mission to give back to the
                          entrepreneurial community and help the next generation
                          of businesses succeed.
                        </p>
                        <div className="space-y-4 mb-6">
                          {[
                            "The satisfaction of giving back to the community that once supported you.",
                            "Opportunities to stay connected with emerging trends and fresh ideas.",
                            "A chance to build lasting relationships with driven entrepreneurs.",
                          ].map((benefit, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                              }}
                              className="flex items-start gap-3"
                            >
                              <ArrowRight className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                              <p className="text-muted-foreground">{benefit}</p>
                            </motion.div>
                          ))}
                        </div>
                        <p className="text-lg leading-relaxed mb-6">
                          Your experience could be the key to unlocking someone
                          else's potential. Come, be the guiding light for those
                          navigating the entrepreneurial journey.
                        </p>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          onClick={openGoogleForm}
                          className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-blue-600 hover:to-green-500 shadow-lg hover:shadow-xl transition-all duration-300"
                          size="lg"
                        >
                          Become a Mentor
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>

              {/* For Institutions */}
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <Card className="h-full bg-gradient-to-br from-white/90 to-white/60 backdrop-blur-xl border-white/50 shadow-2xl hover:shadow-3xl transition-all duration-300">
                    <CardContent className="p-8 h-full flex flex-col">
                      <div className="text-center mb-6">
                        <motion.div
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="inline-block mb-4"
                        >
                          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                            <Building className="h-8 w-8 text-white" />
                          </div>
                        </motion.div>
                        <h3 className="text-2xl font-medium mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                          For Institutions
                        </h3>
                      </div>
                      <div className="flex-1">
                        <p className="text-lg leading-relaxed mb-6">
                          We believe that mentorship can drive excellence,
                          innovation, and growth within organizations and
                          communities. Our team collaborates with
                          institutions—universities, incubators, corporates, and
                          industry associations—to establish robust mentorship
                          programs.
                        </p>
                        <div className="space-y-4 mb-6">
                          {[
                            "Set up structured mentorship frameworks to empower their members or participants.",
                            "Access a pool of experienced mentors from diverse industries.",
                            "Leverage our expertise in creating impactful mentor-mentee relationships and measuring success.",
                          ].map((benefit, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                              }}
                              className="flex items-start gap-3"
                            >
                              <ArrowRight className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                              <p className="text-muted-foreground">{benefit}</p>
                            </motion.div>
                          ))}
                        </div>
                        <p className="text-lg leading-relaxed mb-6">
                          Whether you're a university looking to support student
                          entrepreneurs, a corporate aiming to nurture
                          intrapreneurs, or an incubator seeking to enhance your
                          offerings, we're here to help.
                        </p>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          onClick={openEmail}
                          className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-pink-600 hover:to-purple-500 shadow-lg hover:shadow-xl transition-all duration-300"
                          size="lg"
                        >
                          Partner With Us
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Join Us Today Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-600 to-blue-600" />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-radial from-white/10 via-transparent to-transparent bg-[length:60px_60px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <motion.h2
              animate={{
                backgroundPosition: ["0%", "100%", "0%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-3xl md:text-4xl font-medium mb-6 bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent"
              style={{ backgroundSize: "200% auto" }}
            >
              Join Us Today!
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-white/90 mb-8"
            >
              Together, we can build a thriving entrepreneurial ecosystem where
              mentorship becomes the cornerstone of success. Let's inspire,
              guide, and empower the leaders of tomorrow!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
                className="bg-white/20 backdrop-blur-xl border border-white/30 p-8 rounded-3xl"
              >
                <h3 className="text-xl font-medium mb-4">Mentors</h3>
                <p className="mb-6 text-white/80">
                  Contact us to become part of our growing network of
                  changemakers.
                </p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={openGoogleForm}
                    variant="secondary"
                    size="lg"
                    className="w-full bg-white text-primary hover:bg-white/90 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Contact Us
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
                className="bg-white/20 backdrop-blur-xl border border-white/30 p-8 rounded-3xl"
              >
                <h3 className="text-xl font-medium mb-4">Institutions</h3>
                <p className="mb-6 text-white/80">
                  Reach out to discuss how we can help you design and implement
                  a successful mentorship program.
                </p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={openGoogleForm}
                    size="lg"
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:from-orange-500 hover:to-yellow-400 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Get in Touch
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-black text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-radial from-white/20 via-transparent to-transparent bg-[length:40px_40px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <Lightbulb className="h-6 w-6 text-yellow-400" />
                </motion.div>
                <span className="text-lg font-medium bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  mentorhub.net
                </span>
              </div>
              <p className="text-white/70 mb-4">
                Empowering entrepreneurs through meaningful mentorship
                connections and fostering a thriving ecosystem of growth and
                innovation.
              </p>
            </motion.div>

            {[
              {
                title: "Quick Links",
                links: [
                  { text: "About Us", href: "#about" },
                  { text: "Our Vision", href: "#vision" },
                  {
                    text: "Our Commitment",
                    href: "#commitment",
                  },
                  { text: "Our Approach", href: "#approach" },
                ],
              },
              {
                title: "Get Involved",
                links: [
                  { text: "Become a Mentor", href: "#" },
                  { text: "Find a Mentor", href: "#" },
                  { text: "Partner With Us", href: "#" },
                  { text: "Support Our Mission", href: "#" },
                ],
              },
              {
                title: "Contact",
                links: [
                  {
                    text: "actl.ceo@gmail.com",
                    href: "mailto:actl.ceo@gmail.com",
                  },
                ],
              },
            ].map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: sectionIndex * 0.1,
                }}
              >
                <h4 className="font-medium mb-4">{section.title}</h4>
                <ul className="space-y-2 text-white/70">
                  {section.links.map((link, linkIndex) => {
                    const isMailto =
                      typeof link.href === "string" &&
                      link.href.startsWith("mailto:");
                    return (
                      <li key={linkIndex}>
                        <motion.a
                          whileHover={{ x: 5, color: "#ffffff" }}
                          transition={{ duration: 0.2 }}
                          href={isMailto ? "#" : link.href}
                          onClick={
                            isMailto
                              ? (e) => {
                                  e.preventDefault();
                                  openGoogleForm();
                                }
                              : undefined
                          }
                          className="hover:text-white transition-colors cursor-pointer"
                        >
                          {link.text}
                        </motion.a>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="border-t border-white/20 mt-8 pt-8 text-center text-white/60"
          >
            <p>
              &copy; 2025 mentorhub.net. All rights reserved. | Privacy Policy |
              Terms of Service
            </p>
          </motion.div>
        </div>
      </footer>

      {/* Google Form Modal */}
      <GoogleFormModal isOpen={isFormOpen} onClose={closeGoogleForm} />
    </div>
  );
}
