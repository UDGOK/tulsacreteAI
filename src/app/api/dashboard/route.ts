import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const dashboardData = {
      timestamp: new Date().toISOString(),
      
      healthScore: {
        overall: 78,
        categories: [
          { name: "SEO", score: 82, trend: "up", change: 5 },
          { name: "Local SEO", score: 72, trend: "up", change: 3 },
          { name: "Social Media", score: 65, trend: "stable", change: 0 },
          { name: "Content", score: 70, trend: "up", change: 8 },
          { name: "Reviews", score: 90, trend: "up", change: 2 }
        ]
      },

      quickStats: {
        websiteTraffic: { value: 4850, change: 12.5, trend: "up" },
        leads: { value: 47, change: 18.2, trend: "up" },
        conversions: { value: 12, change: 8.3, trend: "up" },
        revenue: { value: 125000, change: 15.4, trend: "up" },
        socialFollowers: { value: 2371, change: 5.2, trend: "up" },
        avgRating: { value: 4.8, change: 0.1, trend: "up" }
      },

      alerts: [
        {
          id: "1",
          type: "warning",
          category: "Reviews",
          message: "1 unanswered review on Yelp",
          action: "Respond now",
          priority: "high"
        },
        {
          id: "2",
          type: "opportunity",
          category: "Local SEO",
          message: "Houzz profile not created",
          action: "Create profile",
          priority: "medium"
        },
        {
          id: "3",
          type: "info",
          category: "Social",
          message: "Best time to post on Instagram today: 5pm",
          action: "Schedule post",
          priority: "low"
        },
        {
          id: "4",
          type: "success",
          category: "SEO",
          message: "Ranking improved for 'concrete contractor Tulsa' - now #4",
          action: null,
          priority: "low"
        }
      ],

      recentActivity: [
        { type: "lead", description: "New lead: John Smith - Driveway", time: "2 hours ago" },
        { type: "review", description: "5-star review on Google", time: "5 hours ago" },
        { type: "social", description: "Instagram post reached 1,200 people", time: "8 hours ago" },
        { type: "content", description: "Blog post published: Concrete PSI Guide", time: "1 day ago" },
        { type: "email", description: "Newsletter sent to 450 subscribers", time: "2 days ago" }
      ],

      tasks: [
        { id: "1", task: "Respond to Yelp review", due: "Today", priority: "high", status: "pending" },
        { id: "2", task: "Post to Instagram", due: "Today", priority: "medium", status: "pending" },
        { id: "3", task: "Update Google Business Profile", due: "This week", priority: "medium", status: "pending" },
        { id: "4", task: "Follow up with commercial lead", due: "Today", priority: "high", status: "pending" },
        { id: "5", task: "Create Houzz profile", due: "This week", priority: "low", status: "pending" }
      ],

      weeklyGoals: [
        { goal: "Generate 10 leads", current: 8, target: 10, status: "on-track" },
        { goal: "Publish 2 blog posts", current: 1, target: 2, status: "on-track" },
        { goal: "Respond to all reviews", current: 3, target: 4, status: "needs-attention" },
        { goal: "Post 5 social updates", current: 4, target: 5, status: "on-track" }
      ],

      upcomingContent: [
        { type: "Facebook Post", topic: "Recent project showcase", scheduled: "Tomorrow 10am" },
        { type: "Blog Post", topic: "Winter concrete care", scheduled: "Jan 17" },
        { type: "Email", topic: "Customer appreciation", scheduled: "Jan 20" },
        { type: "Instagram Story", topic: "Behind the scenes", scheduled: "Today 5pm" }
      ],

      keywordHighlights: [
        { keyword: "concrete contractor Tulsa", position: 4, change: 2, trend: "up" },
        { keyword: "driveway installation Tulsa", position: 7, change: 1, trend: "up" },
        { keyword: "concrete patio Tulsa", position: 3, change: 0, trend: "stable" }
      ],

      competitorAlerts: [
        { competitor: "Sam The Concrete Man", alert: "Launched new website", severity: "medium" },
        { competitor: "Alpha Concrete", alert: "Running Google Ads for 'driveway'", severity: "high" }
      ],

      revenue: {
        thisMonth: 125000,
        lastMonth: 108000,
        projected: 145000,
        byService: [
          { service: "Driveways", amount: 52000 },
          { service: "Patios", amount: 38000 },
          { service: "Commercial", amount: 25000 },
          { service: "Repairs", amount: 10000 }
        ]
      },

      leadFunnel: {
        visitors: 4850,
        engaged: 2100,
        leads: 47,
        estimates: 28,
        converted: 12
      }
    };

    return NextResponse.json(dashboardData);
  } catch (error) {
    console.error('Dashboard data error:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 });
  }
}
