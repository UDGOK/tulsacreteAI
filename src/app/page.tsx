'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { 
  LayoutDashboard, Search, MapPin, Share2, FileText, 
  BarChart3, Users, Target, Lightbulb, Bell,
  CheckCircle, AlertCircle, ChevronRight, Copy, Play, Pause,
  Facebook, Instagram, Twitter, Linkedin, Youtube,
  Calendar, Clock, Star, Phone, Globe, Zap, Settings,
  RefreshCw, Download, ExternalLink, MessageSquare,
  ThumbsUp, Eye, MousePointer, DollarSign, Activity,
  Menu, X, Moon, Sun, Sparkles, Send, Video, Music,
  Wand2, TrendingUp, TrendingDown, Minus, FileVideo, FileAudio,
  Cpu, BrainCog, Rocket, Layers, ImageIcon
} from 'lucide-react'

// Types
interface ScheduleItem {
  platform: string
  platformName: string
  date: string
  day: string
  time: string
  contentType: string
  status: string
  priority: string
}

interface GeneratedContent {
  platform: string
  content: string
  theme: string
  service: string
  bestPostingTime: string
  hashtags: string[]
  seoScore: number
}

export default function TulsaCreteMarketingPlatform() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [loading, setLoading] = useState(true)
  
  // Dashboard data
  const [dashboardData, setDashboardData] = useState<any>(null)
  const [schedule, setSchedule] = useState<ScheduleItem[]>([])
  const [automationStatus, setAutomationStatus] = useState<any>(null)
  
  // Media generation
  const [imagePrompt, setImagePrompt] = useState('')
  const [imageSize, setImageSize] = useState('1024x1024')
  const [generatedImage, setGeneratedImage] = useState<any>(null)
  const [generatingImage, setGeneratingImage] = useState(false)
  
  const [videoPrompt, setVideoPrompt] = useState('')
  const [videoTask, setVideoTask] = useState<any>(null)
  const [generatingVideo, setGeneratingVideo] = useState(false)
  
  const [audioText, setAudioText] = useState('')
  const [generatedAudio, setGeneratedAudio] = useState<any>(null)
  const [generatingAudio, setGeneratingAudio] = useState(false)
  
  // Content generation
  const [contentTopic, setContentTopic] = useState('')
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent[]>([])
  const [generatingContent, setGeneratingContent] = useState(false)
  
  // SEO optimization
  const [seoContent, setSeoContent] = useState('')
  const [seoKeywords, setSeoKeywords] = useState('concrete contractor Tulsa')
  const [seoResult, setSeoResult] = useState<any>(null)
  const [optimizing, setOptimizing] = useState(false)
  
  // Media tab
  const [mediaTab, setMediaTab] = useState('image')
  
  // Error/Success messages
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  // Load initial data
  useEffect(() => {
    loadDashboardData()
    loadSchedule()
    loadAutomationStatus()
  }, [])

  const loadDashboardData = async () => {
    try {
      const res = await fetch('/api/dashboard')
      const data = await res.json()
      setDashboardData(data)
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadSchedule = async () => {
    try {
      const res = await fetch('/api/scheduler')
      const data = await res.json()
      setSchedule(data.weeklySchedule || [])
    } catch (error) {
      console.error('Error loading schedule:', error)
    }
  }

  const loadAutomationStatus = async () => {
    try {
      const res = await fetch('/api/automation')
      const data = await res.json()
      setAutomationStatus(data)
    } catch (error) {
      console.error('Error loading automation:', error)
    }
  }

  // Generate Image
  const generateImage = async () => {
    if (!imagePrompt.trim()) return
    setGeneratingImage(true)
    setError(null)
    setSuccess(null)
    
    try {
      const res = await fetch('/api/media/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: imagePrompt,
          size: imageSize,
          type: 'social',
          platform: 'all'
        })
      })
      
      // Check if response is ok before parsing JSON
      if (!res.ok) {
        const text = await res.text()
        throw new Error(`Server error (${res.status}): ${text.substring(0, 200)}`)
      }
      
      const data = await res.json()
      if (data.success) {
        setGeneratedImage(data)
        setSuccess('Image generated successfully!')
      } else {
        setError(data.error || 'Failed to generate image')
      }
    } catch (error: any) {
      console.error('Image generation error:', error)
      setError(error?.message || 'Failed to generate image')
    } finally {
      setGeneratingImage(false)
    }
  }

  // Generate Video
  const generateVideo = async () => {
    if (!videoPrompt.trim()) return
    setGeneratingVideo(true)
    setError(null)
    setSuccess(null)
    
    try {
      const res = await fetch('/api/media/video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: videoPrompt,
          duration: 5,
          quality: 'speed'
        })
      })
      
      if (!res.ok) {
        const text = await res.text()
        throw new Error(`Server error (${res.status}): ${text.substring(0, 200)}`)
      }
      
      const data = await res.json()
      if (data.success) {
        setVideoTask(data)
        setSuccess('Video generation started! Polling for status...')
        // Poll for status
        if (data.taskId) {
          pollVideoStatus(data.taskId)
        }
      } else {
        setError(data.error || 'Failed to generate video')
      }
    } catch (error: any) {
      console.error('Video generation error:', error)
      setError(error?.message || 'Failed to generate video')
    } finally {
      setGeneratingVideo(false)
    }
  }

  const pollVideoStatus = async (taskId: string) => {
    let attempts = 0
    while (attempts < 60) {
      try {
        const res = await fetch(`/api/media/video?taskId=${taskId}`)
        const data = await res.json()
        if (data.status === 'SUCCESS' || data.status === 'FAIL') {
          setVideoTask(prev => ({ ...prev, ...data }))
          return
        }
        await new Promise(r => setTimeout(r, 5000))
        attempts++
      } catch (e) {
        break
      }
    }
  }

  // Generate Audio
  const generateAudio = async () => {
    if (!audioText.trim()) return
    setGeneratingAudio(true)
    setError(null)
    setSuccess(null)
    
    try {
      const res = await fetch('/api/media/audio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: audioText,
          voice: 'tongtong',
          speed: 1.0
        })
      })
      
      if (!res.ok) {
        const text = await res.text()
        throw new Error(`Server error (${res.status}): ${text.substring(0, 200)}`)
      }
      
      const data = await res.json()
      if (data.success) {
        setGeneratedAudio(data.audio)
        setSuccess('Audio generated successfully!')
      } else {
        setError(data.error || 'Failed to generate audio')
      }
    } catch (error: any) {
      console.error('Audio generation error:', error)
      setError(error?.message || 'Failed to generate audio')
    } finally {
      setGeneratingAudio(false)
    }
  }

  // Generate Daily Content
  const generateDailyContent = async () => {
    if (!contentTopic.trim()) return
    setGeneratingContent(true)
    
    try {
      const res = await fetch('/api/automation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'auto-generate-daily',
          platforms: ['facebook', 'instagram', 'twitter', 'linkedin', 'tiktok', 'google_business'],
          services: ['driveways', 'patios', 'sidewalks', 'commercial'],
          location: 'Tulsa, Oklahoma'
        })
      })
      const data = await res.json()
      if (data.success && data.content) {
        setGeneratedContent(Object.values(data.content))
      }
    } catch (error) {
      console.error('Content generation error:', error)
    } finally {
      setGeneratingContent(false)
    }
  }

  // Optimize for SEO
  const optimizeSEO = async () => {
    if (!seoContent.trim()) return
    setOptimizing(true)
    
    try {
      const res = await fetch('/api/seo/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: seoContent,
          type: 'blog',
          keywords: seoKeywords.split(',').map(k => k.trim()),
          location: 'Tulsa, Oklahoma'
        })
      })
      const data = await res.json()
      setSeoResult(data)
    } catch (error) {
      console.error('SEO optimization error:', error)
    } finally {
      setOptimizing(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const getPlatformIcon = (platform: string) => {
    const icons: Record<string, any> = {
      facebook: Facebook,
      instagram: Instagram,
      twitter: Twitter,
      linkedin: Linkedin,
      youtube: Youtube,
      tiktok: Music,
      google_business: Globe
    }
    return icons[platform] || Globe
  }

  const getPlatformColor = (platform: string) => {
    const colors: Record<string, string> = {
      facebook: 'text-blue-600',
      instagram: 'text-pink-600',
      twitter: 'text-gray-800',
      linkedin: 'text-blue-700',
      youtube: 'text-red-600',
      tiktok: 'text-gray-900',
      google_business: 'text-green-600'
    }
    return colors[platform] || 'text-gray-600'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-900">
        <div className="text-center">
          <RefreshCw className="h-12 w-12 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-white">Initializing AI Marketing Platform...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900 text-white' : 'bg-[#FFFCF5] text-slate-800'}`}>
      {/* Toast Notifications */}
      {error && (
        <div className="fixed top-4 right-4 z-[100] max-w-md">
          <div className="bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3">
            <AlertCircle className="h-5 w-5" />
            <span className="flex-1">{error}</span>
            <button onClick={() => setError(null)} className="hover:bg-red-600 p-1 rounded">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
      {success && (
        <div className="fixed top-4 right-4 z-[100] max-w-md">
          <div className="bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3">
            <CheckCircle className="h-5 w-5" />
            <span className="flex-1">{success}</span>
            <button onClick={() => setSuccess(null)} className="hover:bg-green-600 p-1 rounded">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
      
      {/* Top Bar */}
      <div className={`${darkMode ? 'bg-slate-800' : 'bg-slate-900'} text-white py-2 px-4 text-sm hidden md:block border-b border-slate-700`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-orange-500" />
              Serving Tulsa, Broken Arrow, Jenks & Owasso
            </span>
            <span className="flex items-center gap-2 text-slate-300">
              <CheckCircle className="h-3.5 w-3.5 text-orange-500" />
              Licensed & Insured
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-medium text-orange-400 tracking-wide uppercase text-xs">
              50+ Years Combined Experience
            </span>
            <Badge className="bg-green-500 animate-pulse">AI Active</Badge>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white'} border-b-4 border-orange-600 shadow-md sticky top-0 z-50`}>
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className={darkMode ? 'text-white' : ''}>
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-xl">T</span>
              </div>
              <div>
                <h1 className="font-black text-xl tracking-tight">
                  TULSA<span className="text-orange-600">CRETE</span>
                </h1>
                <p className={`text-xs font-bold tracking-widest ${darkMode ? 'text-slate-400' : 'text-blue-600'} uppercase`}>
                  AI Marketing Platform
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
              <Phone className="h-4 w-4 text-orange-500" />
              <span className="font-medium">(918) 520-3823</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)} className={darkMode ? 'text-white' : ''}>
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" className={darkMode ? 'text-white' : ''}>
              <Bell className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside className={`w-64 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border-r min-h-[calc(100vh-100px)] sticky top-[72px]`}>
            <nav className="p-4 space-y-1">
              {[
                { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                { id: 'automation', icon: Cpu, label: 'AI Automation', highlight: true },
                { id: 'media', icon: Wand2, label: 'Media Studio' },
                { id: 'scheduler', icon: Calendar, label: 'Scheduler' },
                { id: 'seo', icon: Search, label: 'SEO Engine' },
                { id: 'content', icon: FileText, label: 'Content Gen' },
                { id: 'analytics', icon: BarChart3, label: 'Analytics' },
                { id: 'strategy', icon: BrainCog, label: 'AI Strategy' },
              ].map((item) => (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? 'default' : 'ghost'}
                  className={`w-full justify-start ${activeTab === item.id ? 'bg-orange-500 hover:bg-orange-600 text-white' : darkMode ? 'text-white hover:bg-slate-700' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.label}
                  {item.highlight && (
                    <Badge className="ml-auto bg-green-500 text-white text-xs">LIVE</Badge>
                  )}
                </Button>
              ))}
            </nav>
            
            <div className={`p-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
              <div className={`${darkMode ? 'bg-slate-700' : 'bg-gradient-to-br from-orange-50 to-orange-100'} rounded-lg p-4 border border-orange-200`}>
                <div className="flex items-center gap-2 mb-2">
                  <Rocket className="h-4 w-4 text-orange-500" />
                  <span className="font-medium text-sm">Auto-Posting</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs">Status:</span>
                  <Badge className="bg-green-500">Active</Badge>
                </div>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  12 posts scheduled today
                </p>
              </div>
            </div>
          </aside>
        )}

        {/* Main Content */}
        <main className={`flex-1 p-6 ${!sidebarOpen ? 'ml-0' : ''}`}>
          
          {/* Dashboard */}
          {activeTab === 'dashboard' && dashboardData && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Marketing Command Center</h2>
                  <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>AI-powered marketing automation for TulsaCrete</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => { loadDashboardData(); loadSchedule(); }}>
                    <RefreshCw className="h-4 w-4 mr-2" /> Refresh
                  </Button>
                  <Button className="bg-orange-500 hover:bg-orange-600" onClick={() => setActiveTab('automation')}>
                    <Rocket className="h-4 w-4 mr-2" /> Launch AI
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Website Visitors', value: dashboardData.quickStats?.websiteTraffic?.value?.toLocaleString() || '4,850', change: '+12.5%', icon: Eye },
                  { label: 'Total Leads', value: dashboardData.quickStats?.leads?.value || 47, change: '+18.2%', icon: Users },
                  { label: 'Conversions', value: dashboardData.quickStats?.conversions?.value || 12, change: '+8.3%', icon: CheckCircle },
                  { label: 'Revenue', value: `$${((dashboardData.quickStats?.revenue?.value || 125000) / 1000).toFixed(0)}k`, change: '+15.4%', icon: DollarSign },
                ].map((stat, i) => (
                  <Card key={i} className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <stat.icon className={`h-5 w-5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} />
                        <span className="text-green-500 text-sm font-medium">{stat.change}</span>
                      </div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Health Score & Automation */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-orange-500" />
                      Marketing Health Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-4">
                      <div className="text-5xl font-bold text-orange-500">{dashboardData.healthScore?.overall || 78}</div>
                      <p className={darkMode ? 'text-slate-400' : 'text-slate-500'}>out of 100</p>
                    </div>
                    <Progress value={dashboardData.healthScore?.overall || 78} className="h-3 mb-4" />
                    <div className="space-y-2">
                      {(dashboardData.healthScore?.categories || []).map((cat: any, i: number) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <span>{cat.name}</span>
                          <div className="flex items-center gap-2">
                            <Progress value={cat.score} className="w-16 h-2" />
                            <span className="font-medium w-8">{cat.score}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className={`${darkMode ? 'bg-slate-800 border-slate-700' : ''} lg:col-span-2`}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Cpu className="h-5 w-5 text-orange-500" />
                      AI Automation Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-green-50'} border border-green-200`}>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                          <span className="font-medium">Auto-Posting</span>
                        </div>
                        <p className="text-sm text-slate-500">12 posts scheduled today</p>
                      </div>
                      <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-blue-50'} border border-blue-200`}>
                        <div className="flex items-center gap-2 mb-2">
                          <BrainCog className="h-4 w-4 text-blue-500" />
                          <span className="font-medium">AI Content Engine</span>
                        </div>
                        <p className="text-sm text-slate-500">Generating daily content</p>
                      </div>
                      <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-purple-50'} border border-purple-200`}>
                        <div className="flex items-center gap-2 mb-2">
                          <Search className="h-4 w-4 text-purple-500" />
                          <span className="font-medium">SEO Optimizer</span>
                        </div>
                        <p className="text-sm text-slate-500">Multi-engine optimization</p>
                      </div>
                      <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-orange-50'} border border-orange-200`}>
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="h-4 w-4 text-orange-500" />
                          <span className="font-medium">Local SEO</span>
                        </div>
                        <p className="text-sm text-slate-500">Tulsa metro optimized</p>
                      </div>
                    </div>
                    <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600" onClick={() => setActiveTab('automation')}>
                      <Rocket className="h-4 w-4 mr-2" /> Manage Automation
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Today's Schedule */}
              <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-orange-500" />
                    Today's Scheduled Posts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {schedule.slice(0, 6).map((item, i) => {
                      const Icon = getPlatformIcon(item.platform)
                      return (
                        <div key={i} className={`flex items-center gap-3 p-3 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
                          <Icon className={`h-5 w-5 ${getPlatformColor(item.platform)}`} />
                          <div className="flex-1">
                            <p className="font-medium capitalize">{item.platformName}</p>
                            <p className="text-xs text-slate-500">{item.time} • {item.contentType || 'Content'}</p>
                          </div>
                          <Badge variant={item.status === 'pending' ? 'outline' : 'default'} className={item.status === 'published' ? 'bg-green-500' : ''}>
                            {item.status}
                          </Badge>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* AI Automation */}
          {activeTab === 'automation' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Cpu className="h-6 w-6 text-orange-500" />
                    AI Automation Engine
                  </h2>
                  <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Automated content generation & posting with AI optimization</p>
                </div>
              </div>

              {/* Quick Generate */}
              <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                <CardHeader>
                  <CardTitle>Generate Today's Content</CardTitle>
                  <CardDescription>AI generates optimized content for all platforms automatically</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Content Topic / Focus</Label>
                    <Textarea
                      placeholder="Enter your topic... (e.g., 'Concrete driveway installation benefits')"
                      value={contentTopic}
                      onChange={(e) => setContentTopic(e.target.value)}
                      rows={2}
                    />
                  </div>
                  <Button 
                    onClick={generateDailyContent}
                    disabled={generatingContent || !contentTopic.trim()}
                    className="w-full bg-orange-500 hover:bg-orange-600"
                    size="lg"
                  >
                    {generatingContent ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Generating Content for All Platforms...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        Generate Optimized Content for All Platforms
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Generated Content */}
              {generatedContent.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Generated Content</h3>
                  {generatedContent.map((content, i) => {
                    const Icon = getPlatformIcon(content.platform)
                    return (
                      <Card key={i} className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <Icon className={`h-5 w-5 ${getPlatformColor(content.platform)}`} />
                              <span className="capitalize">{content.platform}</span>
                            </CardTitle>
                            <div className="flex items-center gap-2">
                              <Badge>SEO: {content.seoScore}%</Badge>
                              <Badge variant="outline">{content.bestPostingTime}</Badge>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className={`p-3 rounded-lg mb-3 ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
                            <p className="whitespace-pre-wrap text-sm">{content.content}</p>
                          </div>
                          {content.hashtags && content.hashtags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-3">
                              {content.hashtags.map((tag, j) => (
                                <Badge key={j} variant="secondary" className="text-xs">{tag}</Badge>
                              ))}
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" onClick={() => copyToClipboard(content.content)}>
                              <Copy className="h-3 w-3 mr-1" /> Copy
                            </Button>
                            <Button variant="outline" size="sm">
                              <Calendar className="h-3 w-3 mr-1" /> Schedule
                            </Button>
                            <Button variant="outline" size="sm">
                              <Send className="h-3 w-3 mr-1" /> Post Now
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* Media Studio */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Wand2 className="h-6 w-6 text-orange-500" />
                    Media Studio
                  </h2>
                  <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Generate images, videos, and audio with AI</p>
                </div>
              </div>

              <Tabs value={mediaTab} onValueChange={setMediaTab}>
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="image"><ImageIcon className="h-4 w-4 mr-2" />Images</TabsTrigger>
                  <TabsTrigger value="video"><Video className="h-4 w-4 mr-2" />Videos</TabsTrigger>
                  <TabsTrigger value="audio"><Music className="h-4 w-4 mr-2" />Audio</TabsTrigger>
                  <TabsTrigger value="all"><Layers className="h-4 w-4 mr-2" />Batch</TabsTrigger>
                </TabsList>

                {/* Image Generation */}
                <TabsContent value="image" className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                      <CardHeader>
                        <CardTitle>Image Generator</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label>Description</Label>
                          <Textarea
                            placeholder="Describe the image... (e.g., 'Professional concrete driveway with decorative border')"
                            value={imagePrompt}
                            onChange={(e) => setImagePrompt(e.target.value)}
                            rows={3}
                          />
                        </div>
                        <div>
                          <Label>Size</Label>
                          <Select value={imageSize} onValueChange={setImageSize}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1024x1024">Square (1024x1024)</SelectItem>
                              <SelectItem value="1344x768">Landscape (1344x768)</SelectItem>
                              <SelectItem value="768x1344">Portrait (768x1344)</SelectItem>
                              <SelectItem value="1440x720">Wide (1440x720)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button onClick={generateImage} disabled={generatingImage || !imagePrompt.trim()} className="w-full bg-orange-500 hover:bg-orange-600">
                          {generatingImage ? (
                            <><RefreshCw className="h-4 w-4 mr-2 animate-spin" />Generating...</>
                          ) : (
                            <><ImageIcon className="h-4 w-4 mr-2" />Generate Image</>
                          )}
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                      <CardHeader><CardTitle>Generated Image</CardTitle></CardHeader>
                      <CardContent>
                        {generatedImage?.image?.base64 ? (
                          <div className="space-y-4">
                            <img 
                              src={`data:image/png;base64,${generatedImage.image.base64}`}
                              alt="Generated image"
                              className="w-full rounded-lg border"
                            />
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm" onClick={() => {
                                navigator.clipboard.writeText(generatedImage.image.base64);
                                setSuccess('Base64 copied to clipboard!');
                              }}>
                                <Copy className="h-4 w-4 mr-1" /> Copy Base64
                              </Button>
                              <Button variant="outline" size="sm" onClick={() => {
                                const link = document.createElement('a');
                                link.href = `data:image/png;base64,${generatedImage.image.base64}`;
                                link.download = `tulsacrete_${Date.now()}.png`;
                                link.click();
                              }}>
                                <Download className="h-4 w-4 mr-1" /> Download
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className={`flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-lg ${darkMode ? 'border-slate-600' : 'border-slate-200'}`}>
                            <ImageIcon className="h-12 w-12 text-slate-400 mb-3" />
                            <p className="text-slate-500">Enter a prompt to generate</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Video Generation */}
                <TabsContent value="video" className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                      <CardHeader><CardTitle>Video Generator</CardTitle></CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label>Video Description</Label>
                          <Textarea
                            placeholder="Describe the video... (e.g., 'Concrete pouring time-lapse')"
                            value={videoPrompt}
                            onChange={(e) => setVideoPrompt(e.target.value)}
                            rows={3}
                          />
                        </div>
                        <Button onClick={generateVideo} disabled={generatingVideo || !videoPrompt.trim()} className="w-full bg-orange-500 hover:bg-orange-600">
                          {generatingVideo ? (
                            <><RefreshCw className="h-4 w-4 mr-2 animate-spin" />Generating...</>
                          ) : (
                            <><Video className="h-4 w-4 mr-2" />Generate Video</>
                          )}
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                      <CardHeader><CardTitle>Video Status</CardTitle></CardHeader>
                      <CardContent>
                        {videoTask ? (
                          <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
                            <div className="flex items-center gap-3 mb-2">
                              {videoTask.status === 'PROCESSING' && <RefreshCw className="h-5 w-5 text-yellow-500 animate-spin" />}
                              {videoTask.status === 'SUCCESS' && <CheckCircle className="h-5 w-5 text-green-500" />}
                              {videoTask.status === 'FAIL' && <AlertCircle className="h-5 w-5 text-red-500" />}
                              <span className="font-medium">{videoTask.status}</span>
                            </div>
                            <p className="text-sm text-slate-500 mb-3">Task ID: {videoTask.taskId}</p>
                            {videoTask.videoUrl && (
                              <div className="mt-3">
                                <p className="text-sm font-medium mb-2">Video ready:</p>
                                <a 
                                  href={videoTask.videoUrl} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-orange-500 hover:underline break-all text-sm"
                                >
                                  {videoTask.videoUrl}
                                </a>
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  className="mt-2"
                                  onClick={() => window.open(videoTask.videoUrl, '_blank')}
                                >
                                  <ExternalLink className="h-4 w-4 mr-1" /> Open Video
                                </Button>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className={`flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-lg ${darkMode ? 'border-slate-600' : 'border-slate-200'}`}>
                            <FileVideo className="h-12 w-12 text-slate-400 mb-3" />
                            <p className="text-slate-500">Enter a prompt to generate video</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Audio Generation */}
                <TabsContent value="audio" className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                      <CardHeader><CardTitle>Text-to-Speech</CardTitle></CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label>Text to Convert</Label>
                          <Textarea
                            placeholder="Enter text for audio..."
                            value={audioText}
                            onChange={(e) => setAudioText(e.target.value)}
                            rows={5}
                          />
                          <p className="text-xs text-slate-500 mt-1">{audioText.length}/1024 characters</p>
                        </div>
                        <Button onClick={generateAudio} disabled={generatingAudio || !audioText.trim()} className="w-full bg-orange-500 hover:bg-orange-600">
                          {generatingAudio ? (
                            <><RefreshCw className="h-4 w-4 mr-2 animate-spin" />Generating...</>
                          ) : (
                            <><Music className="h-4 w-4 mr-2" />Generate Audio</>
                          )}
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                      <CardHeader><CardTitle>Generated Audio</CardTitle></CardHeader>
                      <CardContent>
                        {generatedAudio ? (
                          <div className="space-y-4">
                            <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
                              <div className="flex items-center gap-4 mb-3">
                                <Music className="h-8 w-8 text-orange-500" />
                                <div>
                                  <p className="font-medium">Generated Audio</p>
                                  <p className="text-sm text-slate-500">{(generatedAudio.size / 1024).toFixed(1)} KB</p>
                                </div>
                              </div>
                              {generatedAudio.base64 && (
                                <audio 
                                  controls 
                                  className="w-full"
                                  src={`data:audio/wav;base64,${generatedAudio.base64}`}
                                >
                                  Your browser does not support the audio element.
                                </audio>
                              )}
                            </div>
                            <Button variant="outline" className="w-full" onClick={() => {
                              if (generatedAudio.base64) {
                                const link = document.createElement('a');
                                link.href = `data:audio/wav;base64,${generatedAudio.base64}`;
                                link.download = 'tulsacrete_audio.wav';
                                link.click();
                              }
                            }}>
                              <Download className="h-4 w-4 mr-2" />Download Audio
                            </Button>
                          </div>
                        ) : (
                          <div className={`flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-lg ${darkMode ? 'border-slate-600' : 'border-slate-200'}`}>
                            <FileAudio className="h-12 w-12 text-slate-400 mb-3" />
                            <p className="text-slate-500">Enter text to generate audio</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="all">
                  <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                    <CardHeader>
                      <CardTitle>Batch Media Generation</CardTitle>
                      <CardDescription>Generate images, videos, and audio for all platforms at once</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full bg-orange-500 hover:bg-orange-600" onClick={() => { setContentTopic('Concrete driveway services'); generateDailyContent(); }}>
                        <Sparkles className="h-4 w-4 mr-2" /> Generate All Media
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {/* Scheduler */}
          {activeTab === 'scheduler' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Content Scheduler</h2>
                  <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Auto-scheduled posts at optimal times</p>
                </div>
              </div>

              <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                <CardHeader>
                  <CardTitle>Weekly Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {schedule.map((item, i) => {
                      const Icon = getPlatformIcon(item.platform)
                      return (
                        <div key={i} className={`flex items-center gap-4 p-3 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
                          <Icon className={`h-5 w-5 ${getPlatformColor(item.platform)}`} />
                          <div className="flex-1">
                            <p className="font-medium">{item.platformName}</p>
                            <p className="text-sm text-slate-500">{item.date} • {item.time}</p>
                          </div>
                          <Badge variant={item.priority === 'high' ? 'default' : 'outline'}>
                            {item.priority}
                          </Badge>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* SEO Engine */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Search className="h-6 w-6 text-orange-500" />
                    SEO Engine
                  </h2>
                  <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Multi-engine optimization for Google, Bing, Yahoo & AI</p>
                </div>
              </div>

              <div className="flex gap-2 mb-4">
                <Badge className="bg-blue-500">Google</Badge>
                <Badge className="bg-cyan-500">Bing</Badge>
                <Badge className="bg-purple-500">Yahoo</Badge>
                <Badge className="bg-green-500">AI Engines</Badge>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                  <CardHeader>
                    <CardTitle>Optimize Content</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Content to Optimize</Label>
                      <Textarea
                        placeholder="Paste your content here..."
                        value={seoContent}
                        onChange={(e) => setSeoContent(e.target.value)}
                        rows={5}
                      />
                    </div>
                    <div>
                      <Label>Target Keywords (comma-separated)</Label>
                      <Input
                        value={seoKeywords}
                        onChange={(e) => setSeoKeywords(e.target.value)}
                        placeholder="concrete contractor Tulsa, driveway installation"
                      />
                    </div>
                    <Button onClick={optimizeSEO} disabled={optimizing || !seoContent.trim()} className="w-full bg-orange-500 hover:bg-orange-600">
                      {optimizing ? (
                        <><RefreshCw className="h-4 w-4 mr-2 animate-spin" />Optimizing...</>
                      ) : (
                        <><Search className="h-4 w-4 mr-2" />Optimize for All Engines</>
                      )}
                    </Button>
                  </CardContent>
                </Card>

                <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                  <CardHeader><CardTitle>Optimization Results</CardTitle></CardHeader>
                  <CardContent>
                    {seoResult ? (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Score:</span>
                          <Progress value={seoResult.score} className="flex-1" />
                          <span className="font-bold">{seoResult.score}%</span>
                        </div>
                        <div className={`p-3 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
                          <pre className="text-sm whitespace-pre-wrap">{seoResult.optimizedContent?.substring(0, 500)}...</pre>
                        </div>
                        <div>
                          <p className="font-medium mb-2">Recommendations:</p>
                          <ul className="text-sm space-y-1">
                            {seoResult.recommendations?.map((rec: string, i: number) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                                {rec}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <div className={`flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-lg ${darkMode ? 'border-slate-600' : 'border-slate-200'}`}>
                        <Search className="h-12 w-12 text-slate-400 mb-3" />
                        <p className="text-slate-500">Enter content to optimize</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Content Generation */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Content Generation</h2>
                  <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>AI-powered content for all platforms</p>
                </div>
              </div>

              <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                <CardHeader>
                  <CardTitle>Generate Multi-Platform Content</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Topic</Label>
                    <Textarea
                      placeholder="Enter your topic..."
                      value={contentTopic}
                      onChange={(e) => setContentTopic(e.target.value)}
                      rows={2}
                    />
                  </div>
                  <Button onClick={generateDailyContent} disabled={generatingContent} className="w-full bg-orange-500 hover:bg-orange-600">
                    {generatingContent ? (
                      <><RefreshCw className="h-4 w-4 mr-2 animate-spin" />Generating...</>
                    ) : (
                      <><Sparkles className="h-4 w-4 mr-2" />Generate Content</>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {generatedContent.length > 0 && (
                <div className="space-y-4">
                  {generatedContent.map((content, i) => (
                    <Card key={i} className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg capitalize">{content.platform}</CardTitle>
                          <Badge>SEO: {content.seoScore}%</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className={`p-3 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
                          <p className="whitespace-pre-wrap text-sm">{content.content}</p>
                        </div>
                        <Button variant="outline" size="sm" className="mt-3" onClick={() => copyToClipboard(content.content)}>
                          <Copy className="h-3 w-3 mr-1" /> Copy
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Analytics, Strategy - Simplified views */}
          {(activeTab === 'analytics' || activeTab === 'strategy') && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold capitalize">{activeTab}</h2>
                  <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>
                    {activeTab === 'analytics' && 'Performance metrics and insights'}
                    {activeTab === 'strategy' && 'AI-powered marketing strategy'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                    <CardContent className="pt-6">
                      <BarChart3 className="h-8 w-8 text-orange-500 mb-3" />
                      <h3 className="font-semibold mb-1">Metric {i}</h3>
                      <p className="text-sm text-slate-500">View detailed analytics</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <Button variant="outline" onClick={() => setActiveTab('automation')}>
                      <Cpu className="h-4 w-4 mr-2 text-orange-500" /> Run Automation
                    </Button>
                    <Button variant="outline" onClick={() => setActiveTab('media')}>
                      <Wand2 className="h-4 w-4 mr-2 text-orange-500" /> Generate Media
                    </Button>
                    <Button variant="outline" onClick={() => setActiveTab('seo')}>
                      <Search className="h-4 w-4 mr-2 text-orange-500" /> Optimize SEO
                    </Button>
                    <Button variant="outline" onClick={() => setActiveTab('scheduler')}>
                      <Calendar className="h-4 w-4 mr-2 text-orange-500" /> View Schedule
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
