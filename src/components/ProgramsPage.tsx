import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import {
  Users,
  Target,
  Calendar,
  Award,
  ArrowRight,
  CheckCircle,
  Clock,
  Building,
  Lightbulb,
  TrendingUp,
  Star,
  ArrowLeft,
} from "lucide-react";
import { motion } from "motion/react";

interface ProgramsPageProps {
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

export function ProgramsPage({ onBack, onOpenForm, onOpenEmail }: ProgramsPageProps) {
  const programs = [
    {
      title: "1-on-1 Mentorship",
      description: "Personalized guidance from experienced entrepreneurs tailored to your specific business needs and challenges.",
      duration: "3-6 months",
      participants: "Individual founders",
      icon: Users,
      features: [
        "Weekly 1-hour sessions",
        "Goal setting and milestone tracking",
        "Direct access to mentor network",
        "Industry-specific expertise",
        "Strategic planning support"
      ],
      color: "from-blue-500 to-purple-600"
    },
    {
      title: "Startup Accelerator Program",
      description: "Intensive 12-week program designed to rapidly scale early-stage startups with market validation and funding preparation.",
      duration: "12 weeks",
      participants: "Early-stage startups",
      icon: TrendingUp,
      features: [
        "Business model refinement",
        "Go-to-market strategy",
        "Investor pitch preparation",
        "Legal and compliance guidance",
        "Demo day presentation"
      ],
      color: "from-green-500 to-blue-600"
    },
    {
      title: "Growth Stage Mentorship",
      description: "Strategic guidance for scaling businesses facing operational, financial, and leadership challenges during rapid growth phases.",
      duration: "6-12 months",
      participants: "Growth-stage companies",
      icon: Target,
      features: [
        "Leadership development",
        "Operational optimization",
        "Scaling strategies",
        "Team building guidance",
        "Market expansion planning"
      ],
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "Industry-Specific Programs",
      description: "Specialized mentorship programs tailored to specific industries like FinTech, HealthTech, EdTech, and E-commerce.",
      duration: "4-8 months",
      participants: "Industry-focused startups",
      icon: Building,
      features: [
        "Industry expert mentors",
        "Regulatory compliance guidance",
        "Market dynamics understanding",
        "Partnership opportunities",
        "Sector-specific best practices"
      ],
      color: "from-orange-500 to-red-600"
    },
    {
      title: "Innovation Workshops",
      description: "Interactive group sessions covering essential entrepreneurial skills, from ideation to execution and scaling strategies.",
      duration: "1-2 days",
      participants: "Groups of 10-20",
      icon: Lightbulb,
      features: [
        "Design thinking methodologies",
        "Lean startup principles",
        "Customer discovery techniques",
        "Product development strategies",
        "Networking opportunities"
      ],
      color: "from-yellow-500 to-orange-600"
    },
    {
      title: "Institutional Partnerships",
      description: "Customized mentorship programs designed for universities, incubators, and corporate innovation labs.",
      duration: "Ongoing",
      participants: "Institutions",
      icon: Award,
      features: [
        "Curriculum development",
        "Mentor training programs",
        "Success metrics tracking",
        "Alumni network building",
        "Long-term partnership support"
      ],
      color: "from-indigo-500 to-purple-600"
    }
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
                <Target className="h-8 w-8 text-white" />
              </div>
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-medium mb-6 leading-tight bg-gradient-to-r from-foreground via-primary to-blue-600 bg-clip-text text-transparent">
              Our Mentorship Programs
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive mentorship programs designed to accelerate entrepreneurial growth at every stage of your journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-8 relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-medium mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                Transforming Entrepreneurs Through Structured Programs
              </h2>
              <p className="text-lg leading-relaxed mb-6">
                Our mentorship programs are carefully designed to address the unique challenges faced by entrepreneurs at different stages of their journey. From ideation to scaling, we provide the guidance, resources, and network you need to succeed.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-medium text-primary mb-2">1000+</div>
                  <div className="text-sm text-muted-foreground">Entrepreneurs Mentored</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-medium text-primary mb-2">500+</div>
                  <div className="text-sm text-muted-foreground">Expert Mentors</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-medium text-primary mb-2">85%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-medium text-primary mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Industries Covered</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1754531976838-436a70636c96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lbnRvcnNoaXAlMjBwcm9ncmFtfGVufDF8fHx8MTc1ODc5NTY3OXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Business mentorship program session"
                  className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full bg-gradient-to-br from-white/90 to-white/60 backdrop-blur-xl border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${program.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                        <program.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium">{program.title}</h3>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {program.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {program.participants}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 flex-1">
                      {program.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      {program.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      onClick={onOpenForm}
                      className={`w-full bg-gradient-to-r ${program.color} hover:shadow-lg transition-all duration-300`}
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-blue-500/5" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-medium mb-4 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              How to Apply
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Getting started with our mentorship programs is simple and straightforward.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Submit Application",
                description: "Complete our comprehensive application form with your business details and goals.",
                icon: Users,
              },
              {
                step: "02",
                title: "Program Matching",
                description: "Our team reviews your application and matches you with the most suitable program.",
                icon: Target,
              },
              {
                step: "03",
                title: "Mentor Assignment",
                description: "We connect you with experienced mentors who align with your industry and needs.",
                icon: Lightbulb,
              },
              {
                step: "04",
                title: "Begin Journey",
                description: "Start your mentorship journey with structured sessions and goal tracking.",
                icon: Star,
              },
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-blue-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-xs font-medium text-white">
                    {step.step}
                  </div>
                </div>
                <h3 className="font-medium mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center mt-12"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={onOpenForm}
                size="lg"
                className="bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Apply for Mentorship
              </Button>
              <Button
                onClick={onOpenEmail}
                variant="outline"
                size="lg"
                className="border-2 hover:bg-gradient-to-r hover:from-primary/5 hover:to-blue-500/5 transition-all duration-300"
              >
                Schedule Consultation
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}