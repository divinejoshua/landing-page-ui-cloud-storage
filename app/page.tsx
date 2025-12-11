import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Cloud, Shield, Zap, Clock, Users, BarChart3, Lock, Share2, HardDrive, CheckCircle2, Star, ArrowRight, FileText, Smartphone, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-blue-600">
                <Cloud className="size-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-foreground">CloudVault</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm font-medium hover:underline">Features</a>
              <a href="#pricing" className="text-sm font-medium hover:underline">Pricing</a>
              <a href="#security" className="text-sm font-medium hover:underline">Security</a>
              <a href="#faq" className="text-sm font-medium hover:underline">FAQ</a>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost">Log in</Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative border-b py-20 sm:py-32 overflow-hidden bg-gray-50 dark:bg-gray-900/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-6 border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300">
              TRUSTED BY 100+ COMPANIES WORLDWIDE
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-foreground">
              One tool to manage storage and your files
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              CloudVault helps teams store, sync, and share files faster, smarter and more efficiently, delivering the visibility and data-driven insights to manage your cloud storage seamlessly.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                Start for free
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                See a Demo
              </Button>
            </div>
            <div className="mt-16 rounded-xl border bg-card shadow-xl overflow-hidden">
              <div className="aspect-video w-full rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center relative">
                <div className="text-center relative z-10">
                  <div className="mx-auto size-16 rounded-full bg-blue-600 flex items-center justify-center">
                    <Cloud className="size-8 text-white" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-foreground">Dashboard Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="border-b py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">The Problems We Solve</h2>
            <p className="mt-4 text-lg text-muted-foreground">Stop struggling with outdated storage solutions</p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red-100 to-orange-100 dark:from-red-900/30 dark:to-orange-900/30">
                <FileText className="size-6 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h3 className="font-semibold">Disorganized Files</h3>
                <p className="mt-2 text-sm text-muted-foreground">Files scattered across devices and platforms</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-100 to-amber-100 dark:from-yellow-900/30 dark:to-amber-900/30">
                <Zap className="size-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <h3 className="font-semibold">Slow Syncing</h3>
                <p className="mt-2 text-sm text-muted-foreground">Waiting forever for files to sync across devices</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30">
                <Shield className="size-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold">Security Concerns</h3>
                <p className="mt-2 text-sm text-muted-foreground">Worried about data breaches and unauthorized access</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30">
                <HardDrive className="size-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold">Storage Limits</h3>
                <p className="mt-2 text-sm text-muted-foreground">Constantly running out of space</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30">
                <Users className="size-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold">Hard to Collaborate</h3>
                <p className="mt-2 text-sm text-muted-foreground">Difficult to work together across devices</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/30 dark:to-violet-900/30">
                <Clock className="size-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h3 className="font-semibold">No Version Control</h3>
                <p className="mt-2 text-sm text-muted-foreground">Lost work with no way to recover previous versions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-b py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 border-0">All Features</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Latest advanced technologies to ensure everything you need</h2>
            <p className="mt-4 text-lg text-muted-foreground">Maximize your team's productivity and security with our user-friendly cloud storage system.</p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="hover:shadow-lg transition-shadow border">
              <CardHeader>
                <div className="flex size-12 items-center justify-center rounded-lg bg-blue-600 text-white mb-4">
                  <HardDrive className="size-6" />
                </div>
                <CardTitle>Dynamic dashboard</CardTitle>
                <CardDescription>
                  Create and manage your files faster, smarter and more efficiently, ensuring real-time insights to monitor storage usage and team activity.
                </CardDescription>
                <Button variant="link" className="px-0 text-blue-600">Explore more →</Button>
              </CardHeader>
            </Card>
            <Card className="hover:shadow-lg transition-shadow border">
              <CardHeader>
                <div className="flex size-12 items-center justify-center rounded-lg bg-blue-600 text-white mb-4">
                  <Zap className="size-6" />
                </div>
                <CardTitle>Smart notifications</CardTitle>
                <CardDescription>
                  Stay updated with instant notifications for file changes, shares, and uploads across all your devices.
                </CardDescription>
                <Button variant="link" className="px-0 text-blue-600">Explore more →</Button>
              </CardHeader>
            </Card>
            <Card className="hover:shadow-lg transition-shadow border">
              <CardHeader>
                <div className="flex size-12 items-center justify-center rounded-lg bg-blue-600 text-white mb-4">
                  <Share2 className="size-6" />
                </div>
                <CardTitle>File sharing</CardTitle>
                <CardDescription>
                  Securely share and collaborate on files with team members, and create shared folders for seamless teamwork.
                </CardDescription>
                <Button variant="link" className="px-0 text-blue-600">Explore more →</Button>
              </CardHeader>
            </Card>
            <Card className="hover:shadow-lg transition-shadow border">
              <CardHeader>
                <div className="flex size-12 items-center justify-center rounded-lg bg-blue-600 text-white mb-4">
                  <Lock className="size-6" />
                </div>
                <CardTitle>End-to-end encryption</CardTitle>
                <CardDescription>
                  Your data is encrypted before it leaves your device. Only you have the keys to access your files.
                </CardDescription>
                <Button variant="link" className="px-0 text-blue-600">Explore more →</Button>
              </CardHeader>
            </Card>
            <Card className="hover:shadow-lg transition-shadow border">
              <CardHeader>
                <div className="flex size-12 items-center justify-center rounded-lg bg-blue-600 text-white mb-4">
                  <Clock className="size-6" />
                </div>
                <CardTitle>Backup & Versioning</CardTitle>
                <CardDescription>
                  Automatic backups with version history up to 180 days. Restore any file version and never lose work again.
                </CardDescription>
                <Button variant="link" className="px-0 text-blue-600">Explore more →</Button>
              </CardHeader>
            </Card>
            <Card className="hover:shadow-lg transition-shadow border">
              <CardHeader>
                <div className="flex size-12 items-center justify-center rounded-lg bg-blue-600 text-white mb-4">
                  <BarChart3 className="size-6" />
                </div>
                <CardTitle>Storage analytics</CardTitle>
                <CardDescription>
                  Monitor team activity, storage usage, and file analytics all in one centralized dashboard.
                </CardDescription>
                <Button variant="link" className="px-0 text-blue-600">Explore more →</Button>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="border-b py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Built for Performance</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Experience the difference with our optimized infrastructure
              </p>
              <ul className="mt-8 space-y-4">
                <li className="flex gap-3">
                  <CheckCircle2 className="size-6 shrink-0 text-green-600 dark:text-green-400" />
                  <div>
                    <h3 className="font-semibold">Move faster with organized, searchable storage</h3>
                    <p className="text-sm text-muted-foreground">Find any file in seconds with powerful search and smart organization.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="size-6 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Reduce IT overhead with automated backups</h3>
                    <p className="text-sm text-muted-foreground">Set it and forget it. Your data is always protected automatically.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="size-6 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold">Protect sensitive data with enterprise-grade security</h3>
                    <p className="text-sm text-muted-foreground">Military-grade encryption keeps your files safe from unauthorized access.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border bg-card shadow-lg overflow-hidden">
              <div className="aspect-square w-full rounded-lg bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 dark:from-purple-900/20 dark:via-pink-900/20 dark:to-orange-900/20 flex items-center justify-center relative">
                <div className="text-center relative z-10">
                  <div className="mx-auto size-20 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center shadow-xl">
                    <Smartphone className="size-10 text-white" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-foreground">Product Demo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="border-b py-20 bg-gray-50 dark:bg-gray-900/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 border-0">Pricing</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-lg text-muted-foreground">Choose the plan that's right for you</p>
          </div>
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Starter</CardTitle>
                <CardDescription>Perfect for individuals</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$0</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm">100 GB storage</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">1 user</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">Basic sync</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">30-day version history</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant="outline">Get Started</Button>
              </CardFooter>
            </Card>
            <Card className="border-blue-500 border-2 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 transform rotate-45 translate-x-16 -translate-y-16" />
              <CardHeader>
                <Badge className="w-fit bg-blue-600 text-white border-0 relative z-10">Most Popular</Badge>
                <CardTitle>Pro</CardTitle>
                <CardDescription>For professionals and small teams</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$12</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">2 TB storage</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">Up to 5 users</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">Real-time sync</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">180-day version history</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">Priority support</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Start Free Trial</Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Business</CardTitle>
                <CardDescription>For large teams and enterprises</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$29</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">Unlimited storage</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">Unlimited users</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">Advanced security</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">Unlimited version history</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">24/7 dedicated support</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="size-5 shrink-0 text-blue-600" />
                    <span className="text-sm">Admin dashboard</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant="outline">Contact Sales</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="border-b py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Trusted by Teams Worldwide</h2>
            <p className="mt-4 text-lg text-muted-foreground">See what our customers have to say</p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-muted" />
                  <div>
                    <CardTitle className="text-base">Sarah Johnson</CardTitle>
                    <CardDescription>CTO, TechCorp</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  "CloudVault transformed how our team collaborates. The real-time sync is incredible, and we've never felt more secure."
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-muted" />
                  <div>
                    <CardTitle className="text-base">Michael Chen</CardTitle>
                    <CardDescription>Founder, DesignStudio</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  "We switched from three different storage solutions to CloudVault. It's been a game-changer for our workflow."
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-muted" />
                  <div>
                    <CardTitle className="text-base">Emma Williams</CardTitle>
                    <CardDescription>Creative Director</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  "The version control saved us countless times. Knowing we can always recover previous work gives us peace of mind."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="border-b py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Enterprise-Grade Security</h2>
            <p className="mt-4 text-lg text-muted-foreground">Your data is protected by industry-leading security standards</p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                          <div className="text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30">
                <Shield className="size-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="mt-4 font-semibold">SOC 2 Certified</h3>
              <p className="mt-2 text-sm text-muted-foreground">Industry-standard security compliance</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-lg bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30">
                <Lock className="size-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="mt-4 font-semibold">GDPR Compliant</h3>
              <p className="mt-2 text-sm text-muted-foreground">European data protection standards</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30">
                <Shield className="size-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="mt-4 font-semibold">ISO 27001</h3>
              <p className="mt-2 text-sm text-muted-foreground">Information security management</p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-lg bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900/30 dark:to-red-900/30">
                <Globe className="size-8 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="mt-4 font-semibold">Data Residency</h3>
              <p className="mt-2 text-sm text-muted-foreground">Choose where your data is stored</p>
            </div>
          </div>
          <div className="mt-16 rounded-xl border bg-card p-8">
            <h3 className="text-xl font-semibold">Zero-Knowledge Encryption</h3>
            <p className="mt-4 text-muted-foreground">
              Your files are encrypted on your device before they ever reach our servers. We use AES-256 encryption, 
              the same standard used by governments and financial institutions. Even we can't access your data without your permission.
            </p>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="border-b py-20 bg-blue-900 dark:bg-blue-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4 bg-blue-800 text-blue-100 border-0">All Integrations</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">Don't replace. Integrate.</h2>
            <p className="mt-4 text-lg text-blue-100">We understand the burden of managing files across multiple platforms. That's why we integrate with the tools you already use in your day-to-day work.</p>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-8 md:grid-cols-6">
            {["Google", "Slack", "Zapier", "Notion", "Office365", "Dropbox", "HubSpot", "Salesforce", "Asana"].map((integration) => (
              <div key={integration} className="flex items-center justify-center rounded-lg bg-white p-6">
                <span className="text-sm font-medium text-gray-900">{integration}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="border-b py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-muted-foreground">Everything you need to know</p>
          </div>
          <div className="mt-16">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>What are the file size limits?</AccordionTrigger>
                <AccordionContent>
                  There are no file size limits on any of our plans. Upload files of any size, from documents to large video files.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>What's your backup policy?</AccordionTrigger>
                <AccordionContent>
                  We automatically backup your files every hour. On the Pro and Business plans, you can restore any file version from the past 180 days. Starter plan includes 30-day version history.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>How does encryption work?</AccordionTrigger>
                <AccordionContent>
                  We use zero-knowledge end-to-end encryption. Your files are encrypted on your device before upload using AES-256 encryption. Only you have the keys to decrypt your data.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>Can I upgrade or downgrade my plan?</AccordionTrigger>
                <AccordionContent>
                  Yes, you can change your plan at any time. Upgrades take effect immediately, and downgrades take effect at the end of your billing period.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger>Is there a free trial?</AccordionTrigger>
                <AccordionContent>
                  Yes! The Pro and Business plans come with a 14-day free trial. No credit card required to start.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="border-b py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Discover the full scale of CloudVault capabilities</h2>
          <p className="mt-6 text-lg text-blue-100">
            Join thousands of teams already storing, syncing, and sharing with CloudVault. No credit card required.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto bg-white text-blue-900 hover:bg-gray-100">
              Get a Demo
            </Button>
            <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
              Start for free
              <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 rounded-lg bg-blue-600">
                  <Cloud className="size-4 text-white" />
                </div>
                <span className="font-semibold">CloudVault</span>
              </div>
              <p className="text-sm text-blue-200">
                Secure cloud storage for modern teams.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-blue-200">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Storage Plans</a></li>
                <li><a href="#" className="hover:text-white transition">Integrations</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-blue-200">
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Support</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-blue-200">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-blue-900 pt-8 text-center text-sm text-blue-200">
            <p>&copy; 2024 CloudVault. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
