import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

export function WebDevelopmentLandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header
        className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon icon="lucide:code" className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">WebCraft</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#about"
                className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
              <a
                href="#services"
                className="text-muted-foreground hover:text-foreground transition-colors">
                Services
              </a>
              <a
                href="#portfolio"
                className="text-muted-foreground hover:text-foreground transition-colors">
                Portfolio
              </a>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </nav>
            <Button>Get Started</Button>
          </div>
        </div>
      </header>
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_70%)]" />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.05),transparent_70%)]" />
        <div className="container relative mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1
              className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              Transforming Ideas Into Digital Excellence
            </h1>
            <p
              className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              We create stunning, high-performance websites that drive business growth. From
              WordPress to custom React applications, we deliver solutions that exceed expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6">
                Get a Free Quote
                <Icon icon="lucide:arrow-right" className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                View Our Work
              </Button>
            </div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">8+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">About WebCraft</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We're a passionate team of developers and designers dedicated to creating
                exceptional digital experiences that help businesses thrive in the modern world.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  To empower businesses with cutting-edge web solutions that not only look stunning
                  but also drive real results. We believe in the power of great design combined with
                  robust functionality.
                </p>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  From startups to enterprise companies, we've helped organizations across
                  healthcare, e-commerce, finance, and technology industries establish their digital
                  presence and achieve their goals.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center mb-3">
                      <Icon icon="lucide:globe" className="h-6 w-6 text-primary mr-2" />
                      <span className="font-semibold">Global Reach</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Serving clients worldwide</p>
                  </div>
                  <div>
                    <div className="flex items-center mb-3">
                      <Icon icon="lucide:award" className="h-6 w-6 text-primary mr-2" />
                      <span className="font-semibold">Award Winning</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Recognized for excellence</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div
                  className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
                  <img
                    alt="Team at work"
                    src="https://wqnmyfkavrotpmupbtou.supabase.co/storage/v1/object/public/reweb/blocks/placeholder.png"
                    className="rounded-lg w-full h-64 object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="services" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">Our Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive web development solutions tailored to your business needs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="px-6">
                  <div className="text-center">
                    <div
                      className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon icon="lucide:wordpress" className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">WordPress Development</h3>
                    <p className="text-muted-foreground">
                      Custom WordPress themes and plugins tailored to your brand and functionality
                      requirements.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="px-6">
                  <div className="text-center">
                    <div
                      className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon icon="lucide:palette" className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Custom Web Design</h3>
                    <p className="text-muted-foreground">
                      Unique, responsive designs that reflect your brand identity and provide
                      exceptional user experiences.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="px-6">
                  <div className="text-center">
                    <div
                      className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon icon="lucide:shopping-cart" className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">eCommerce Solutions</h3>
                    <p className="text-muted-foreground">
                      Powerful online stores with secure payment processing and inventory management
                      systems.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="px-6">
                  <div className="text-center">
                    <div
                      className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon icon="lucide:code2" className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">React/Next.js Development</h3>
                    <p className="text-muted-foreground">
                      Modern, fast-loading web applications built with the latest frontend
                      technologies.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="px-6">
                  <div className="text-center">
                    <div
                      className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon icon="lucide:zap" className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Website Optimization</h3>
                    <p className="text-muted-foreground">
                      Speed optimization, SEO improvements, and performance enhancements for
                      existing websites.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="px-6">
                  <div className="text-center">
                    <div
                      className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon icon="lucide:headphones" className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Ongoing Support</h3>
                    <p className="text-muted-foreground">
                      Reliable maintenance, updates, and technical support to keep your website
                      running smoothly.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      <section id="portfolio" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
                Featured Projects
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Explore some of our recent work and see how we've helped businesses achieve their
                digital goals
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card
                className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    alt="E-commerce Platform"
                    src="https://wqnmyfkavrotpmupbtou.supabase.co/storage/v1/object/public/reweb/blocks/placeholder.png"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="px-6">
                  <h3 className="text-xl font-bold mb-2">Modern E-commerce Platform</h3>
                  <p className="text-muted-foreground mb-4">
                    A fully responsive online store with advanced filtering, payment integration,
                    and inventory management.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">Next.js</Badge>
                    <Badge variant="secondary">Stripe</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card
                className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    alt="Healthcare Portal"
                    src="https://wqnmyfkavrotpmupbtou.supabase.co/storage/v1/object/public/reweb/blocks/placeholder.png"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="px-6">
                  <h3 className="text-xl font-bold mb-2">Healthcare Patient Portal</h3>
                  <p className="text-muted-foreground mb-4">
                    Secure patient management system with appointment scheduling and medical record
                    access.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">WordPress</Badge>
                    <Badge variant="secondary">Custom PHP</Badge>
                    <Badge variant="secondary">HIPAA Compliant</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card
                className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    alt="Corporate Website"
                    src="https://wqnmyfkavrotpmupbtou.supabase.co/storage/v1/object/public/reweb/blocks/placeholder.png"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="px-6">
                  <h3 className="text-xl font-bold mb-2">Corporate Website Redesign</h3>
                  <p className="text-muted-foreground mb-4">
                    Complete brand refresh with modern design, improved UX, and enhanced
                    performance.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Custom Design</Badge>
                    <Badge variant="secondary">SEO Optimized</Badge>
                    <Badge variant="secondary">Mobile First</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="text-center mt-12">
              <Button size="lg" variant="outline">
                View More Projects
                <Icon icon="lucide:external-link" className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
                What Our Clients Say
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Don't just take our word for it - hear from businesses we've helped succeed
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card>
                <CardContent className="px-6">
                  <div className="flex mb-4">
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                  </div>
                  <p className="text-muted-foreground mb-6 italic">
                    "WebCraft transformed our outdated website into a modern, conversion-focused
                    platform. Our online sales increased by 150% within three months of launch."
                  </p>
                  <div className="flex items-center">
                    <Avatar className="mr-3">
                      <AvatarImage
                        src="https://wqnmyfkavrotpmupbtou.supabase.co/storage/v1/object/public/reweb/blocks/placeholder.png" />
                      <AvatarFallback>SJ</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">Sarah Johnson</div>
                      <div className="text-sm text-muted-foreground">CEO, TechStart Inc.</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="px-6">
                  <div className="flex mb-4">
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                  </div>
                  <p className="text-muted-foreground mb-6 italic">
                    "The team's attention to detail and technical expertise is outstanding. They
                    delivered exactly what we envisioned and provided excellent ongoing support."
                  </p>
                  <div className="flex items-center">
                    <Avatar className="mr-3">
                      <AvatarImage
                        src="https://wqnmyfkavrotpmupbtou.supabase.co/storage/v1/object/public/reweb/blocks/placeholder.png" />
                      <AvatarFallback>MR</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">Michael Rodriguez</div>
                      <div className="text-sm text-muted-foreground">Director, Healthcare Plus</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="px-6">
                  <div className="flex mb-4">
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                    <Icon icon="lucide:star" className="h-5 w-5 text-yellow-500 fill-current" />
                  </div>
                  <p className="text-muted-foreground mb-6 italic">
                    "Professional, reliable, and creative. WebCraft helped us establish a strong
                    online presence that truly represents our brand values and attracts customers."
                  </p>
                  <div className="flex items-center">
                    <Avatar className="mr-3">
                      <AvatarImage
                        src="https://wqnmyfkavrotpmupbtou.supabase.co/storage/v1/object/public/reweb/blocks/placeholder.png" />
                      <AvatarFallback>EC</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">Emily Chen</div>
                      <div className="text-sm text-muted-foreground">
                        Founder, GreenEarth Solutions
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2
              className="font-heading text-3xl md:text-5xl font-bold mb-6 text-primary-foreground">
              Ready to Transform Your Digital Presence?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Let's discuss your project and create a website that drives results for your business.
              Get started with a free consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Start Your Project
                <Icon icon="lucide:rocket" className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Schedule Consultation
              </Button>
            </div>
            <div
              className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 text-primary-foreground/80">
              <div className="flex items-center">
                <Icon icon="lucide:phone" className="h-5 w-5 mr-2" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Icon icon="lucide:mail" className="h-5 w-5 mr-2" />
                <span>hello@webcraft.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Icon icon="lucide:code" className="h-8 w-8 text-primary" />
                  <span className="text-2xl font-bold">WebCraft</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Creating exceptional digital experiences that drive business growth and success.
                </p>
                <div className="flex space-x-4">
                  <Button size="sm" variant="ghost" className="p-2">
                    <Icon icon="lucide:facebook" className="h-5 w-5" />
                  </Button>
                  <Button size="sm" variant="ghost" className="p-2">
                    <Icon icon="lucide:twitter" className="h-5 w-5" />
                  </Button>
                  <Button size="sm" variant="ghost" className="p-2">
                    <Icon icon="lucide:linkedin" className="h-5 w-5" />
                  </Button>
                  <Button size="sm" variant="ghost" className="p-2">
                    <Icon icon="lucide:instagram" className="h-5 w-5" />
                  </Button>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Services</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      WordPress Development
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Custom Web Design
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      eCommerce Solutions
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      React Development
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Portfolio
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Careers
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-foreground transition-colors">
                      Blog
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center">
                    <Icon icon="lucide:mail" className="h-4 w-4 mr-2" />
                    hello@webcraft.com
                  </li>
                  <li className="flex items-center">
                    <Icon icon="lucide:phone" className="h-4 w-4 mr-2" />
                    +1 (555) 123-4567
                  </li>
                  <li className="flex items-center">
                    <Icon icon="lucide:map-pin" className="h-4 w-4 mr-2" />
                    San Francisco, CA
                  </li>
                </ul>
              </div>
            </div>
            <Separator className="mb-8" />
            <div
              className="flex flex-col md:flex-row justify-between items-center text-muted-foreground">
              <p>© 2024 WebCraft. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-foreground transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-foreground transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
