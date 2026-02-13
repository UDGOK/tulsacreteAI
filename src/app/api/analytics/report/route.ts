import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const analyticsData = {
      timestamp: new Date().toISOString(),
      
      overview: {
        websiteVisitors: { 
          value: 4850, 
          change: 12.5, 
          trend: "up",
          period: "Last 30 days"
        },
        leads: { 
          value: 47, 
          change: 18.2, 
          trend: "up",
          period: "Last 30 days"
        },
        conversions: { 
          value: 12, 
          change: 8.3, 
          trend: "up",
          period: "Last 30 days"
        },
        revenue: { 
          value: 125000, 
          change: 15.4, 
          trend: "up",
          period: "Last 30 days"
        }
      },

      trafficSources: [
        { source: "Organic Search", visitors: 2100, percentage: 43, trend: "up" },
        { source: "Direct", visitors: 1200, percentage: 25, trend: "stable" },
        { source: "Google Ads", visitors: 750, percentage: 15, trend: "up" },
        { source: "Social Media", visitors: 480, percentage: 10, trend: "up" },
        { source: "Referral", visitors: 320, percentage: 7, trend: "stable" }
      ],

      trafficTrend: [
        { date: "Jan 1", visitors: 145, leads: 8 },
        { date: "Jan 5", visitors: 168, leads: 12 },
        { date: "Jan 10", visitors: 189, leads: 14 },
        { date: "Jan 15", visitors: 201, leads: 11 },
        { date: "Jan 20", visitors: 223, leads: 16 },
        { date: "Jan 25", visitors: 245, leads: 18 },
        { date: "Jan 30", visitors: 267, leads: 21 }
      ],

      topPages: [
        { page: "/", views: 1850, avgTime: "2:15", bounceRate: 38 },
        { page: "/driveways", views: 720, avgTime: "3:42", bounceRate: 28 },
        { page: "/concrete-patios/tulsa", views: 540, avgTime: "2:58", bounceRate: 32 },
        { page: "/services", views: 480, avgTime: "1:45", bounceRate: 45 },
        { page: "/contact", views: 380, avgTime: "1:12", bounceRate: 22 }
      ],

      leadsBySource: [
        { source: "Phone Call", count: 18, percentage: 38 },
        { source: "Contact Form", count: 15, percentage: 32 },
        { source: "Google Ads", count: 8, percentage: 17 },
        { source: "Social Media", count: 4, percentage: 9 },
        { source: "Referral", count: 2, percentage: 4 }
      ],

      leadsByService: [
        { service: "Driveway Installation", count: 19, percentage: 40 },
        { service: "Patio Construction", count: 12, percentage: 26 },
        { service: "Concrete Repair", count: 8, percentage: 17 },
        { service: "Commercial Projects", count: 5, percentage: 11 },
        { service: "Other", count: 3, percentage: 6 }
      ],

      conversionFunnel: {
        visitors: 4850,
        engaged: 2100,
        contacted: 180,
        estimates: 47,
        converted: 12,
        conversionRate: 2.4
      },

      monthlyComparison: {
        thisMonth: { visitors: 4850, leads: 47, revenue: 125000 },
        lastMonth: { visitors: 4310, leads: 40, revenue: 108000 },
        growth: { visitors: 12.5, leads: 17.5, revenue: 15.7 }
      },

      deviceBreakdown: [
        { device: "Mobile", percentage: 58, trend: "up" },
        { device: "Desktop", percentage: 35, trend: "stable" },
        { device: "Tablet", percentage: 7, trend: "down" }
      ],

      geographicData: [
        { location: "Tulsa", visitors: 2100, percentage: 43 },
        { location: "Broken Arrow", visitors: 680, percentage: 14 },
        { location: "Jenks", visitors: 420, percentage: 9 },
        { location: "Bixby", visitors: 380, percentage: 8 },
        { location: "Owasso", visitors: 320, percentage: 7 },
        { location: "Other", visitors: 950, percentage: 19 }
      ],

      roi: {
        adSpend: 2500,
        revenue: 125000,
        roi: 4900,
        costPerLead: 53.19,
        leadValue: 10417,
        customerAcquisitionCost: 208
      },

      goals: [
        { name: "Monthly Leads", target: 50, current: 47, status: "on-track" },
        { name: "Conversion Rate", target: 3, current: 2.4, status: "needs-attention" },
        { name: "Organic Traffic", target: 2500, current: 2100, status: "on-track" },
        { name: "Social Following", target: 2500, current: 2371, status: "on-track" }
      ],

      recommendations: [
        {
          priority: "high",
          area: "Conversion Rate",
          insight: "Conversion rate is 2.4%, below the 3% target",
          action: "Add more trust signals (testimonials, certifications) to landing pages",
          expectedImpact: "Could increase leads by 25%"
        },
        {
          priority: "medium",
          area: "Mobile Experience",
          insight: "58% of traffic is mobile but mobile conversion is lower",
          action: "Optimize contact form for mobile users",
          expectedImpact: "Could increase mobile conversions by 15%"
        },
        {
          priority: "medium",
          area: "Service Pages",
          insight: "Driveway page has highest engagement after homepage",
          action: "Create dedicated pages for stamped concrete and commercial services",
          expectedImpact: "Capture more targeted search traffic"
        }
      ]
    };

    return NextResponse.json(analyticsData);
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { reportType, dateRange } = await request.json();
    
    // Generate report data
    const report = {
      generatedAt: new Date().toISOString(),
      reportType,
      dateRange,
      summary: "Marketing performance report generated successfully",
      downloadUrl: "/api/analytics/report/download"
    };

    return NextResponse.json(report);
  } catch (error) {
    console.error('Report generation error:', error);
    return NextResponse.json({ error: 'Failed to generate report' }, { status: 500 });
  }
}
