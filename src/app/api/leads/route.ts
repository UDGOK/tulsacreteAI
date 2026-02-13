import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const leadsData = {
      timestamp: new Date().toISOString(),
      
      leads: [
        {
          id: "1",
          name: "John Smith",
          email: "john.smith@email.com",
          phone: "(918) 555-0123",
          service: "Driveway Installation",
          source: "Google Organic",
          status: "new",
          createdAt: "2025-01-14T10:30:00Z",
          estimatedValue: 8500,
          notes: "Looking to replace 20-year-old driveway",
          address: "1234 Main St, Tulsa, OK"
        },
        {
          id: "2",
          name: "Sarah Johnson",
          email: "sarah.j@email.com",
          phone: "(918) 555-0456",
          service: "Patio Construction",
          source: "Facebook",
          status: "contacted",
          createdAt: "2025-01-13T14:15:00Z",
          estimatedValue: 12000,
          notes: "Wants stamped concrete patio",
          address: "567 Oak Ave, Jenks, OK"
        },
        {
          id: "3",
          name: "Mike Williams",
          email: "mike.w@email.com",
          phone: "(918) 555-0789",
          service: "Concrete Repair",
          source: "Website Form",
          status: "qualified",
          createdAt: "2025-01-12T09:00:00Z",
          estimatedValue: 2500,
          notes: "Cracks in garage floor",
          address: "890 Pine Ln, Broken Arrow, OK"
        },
        {
          id: "4",
          name: "Commercial Property Mgmt",
          email: "contact@propertymgmt.com",
          phone: "(918) 555-0321",
          service: "Commercial Project",
          source: "LinkedIn",
          status: "new",
          createdAt: "2025-01-14T08:00:00Z",
          estimatedValue: 45000,
          notes: "Parking lot replacement - 50+ spaces",
          address: "Tulsa, OK"
        },
        {
          id: "5",
          name: "Emily Davis",
          email: "emily.davis@email.com",
          phone: "(918) 555-0654",
          service: "Driveway Installation",
          source: "Google Ads",
          status: "converted",
          createdAt: "2025-01-10T11:30:00Z",
          estimatedValue: 9200,
          notes: "Converted - deposit received",
          address: "432 Elm St, Bixby, OK"
        }
      ],

      stats: {
        total: 47,
        new: 12,
        contacted: 18,
        qualified: 10,
        converted: 5,
        lost: 2
      },

      pipeline: {
        new: { count: 12, value: 89000 },
        contacted: { count: 18, value: 145000 },
        qualified: { count: 10, value: 78000 },
        converted: { count: 5, value: 52000 },
        lost: { count: 2, value: 8500 }
      },

      sources: [
        { source: "Google Organic", count: 15, percentage: 32 },
        { source: "Google Ads", count: 8, percentage: 17 },
        { source: "Facebook", count: 7, percentage: 15 },
        { source: "Website Form", count: 6, percentage: 13 },
        { source: "Phone Call", count: 5, percentage: 11 },
        { source: "Referral", count: 4, percentage: 8 },
        { source: "LinkedIn", count: 2, percentage: 4 }
      ],

      services: [
        { service: "Driveway Installation", count: 19, avgValue: 8500 },
        { service: "Patio Construction", count: 12, avgValue: 11000 },
        { service: "Concrete Repair", count: 8, avgValue: 2800 },
        { service: "Commercial Project", count: 5, avgValue: 35000 },
        { service: "Stamped Concrete", count: 3, avgValue: 15000 }
      ],

      responseTime: {
        average: 2.5,
        target: 1,
        performance: "needs-improvement",
        recommendation: "Respond to leads within 1 hour for best conversion rates"
      },

      conversionRate: {
        overall: 10.6,
        bySource: {
          "Google Ads": 15.2,
          "Referral": 25.0,
          "Google Organic": 12.5,
          "Facebook": 8.3,
          "Website Form": 10.5
        }
      },

      followUps: [
        { leadId: "2", name: "Sarah Johnson", lastContact: "2025-01-13", nextFollowUp: "2025-01-16", action: "Send estimate reminder" },
        { leadId: "3", name: "Mike Williams", lastContact: "2025-01-12", nextFollowUp: "2025-01-15", action: "Schedule inspection" },
        { leadId: "4", name: "Commercial Property Mgmt", lastContact: "2025-01-14", nextFollowUp: "2025-01-16", action: "Send commercial proposal" }
      ],

      scoring: {
        criteria: [
          { factor: "Budget Range", weight: 25, options: ["Under $5k", "$5k-$15k", "$15k-$50k", "$50k+"] },
          { factor: "Timeline", weight: 20, options: ["Immediate", "1-3 months", "3-6 months", "6+ months"] },
          { factor: "Location", weight: 15, options: ["Tulsa", "Service area", "Outside service area"] },
          { factor: "Decision Maker", weight: 15, options: ["Yes", "No", "Unknown"] },
          { factor: "Source Quality", weight: 15, options: ["Referral", "Organic", "Paid", "Social"] },
          { factor: "Engagement", weight: 10, options: ["High", "Medium", "Low"] }
        ]
      },

      automation: {
        rules: [
          { name: "New Lead Alert", trigger: "New lead received", action: "Email notification", active: true },
          { name: "Follow-up Reminder", trigger: "No response in 24 hours", action: "SMS alert", active: true },
          { name: "Lead Nurturing", trigger: "Lead not converted in 7 days", action: "Email sequence", active: true },
          { name: "Stale Lead Alert", trigger: "No activity in 30 days", action: "Re-engagement email", active: false }
        ]
      },

      recommendations: [
        {
          priority: "high",
          action: "Respond to New Leads Faster",
          details: "Current avg response time: 2.5 hours. Target: 1 hour.",
          impact: "Could increase conversion rate by 20%"
        },
        {
          priority: "high",
          action: "Follow Up with Commercial Lead",
          details: "Commercial Property Mgmt lead has high value potential ($45k)",
          impact: "High-value opportunity"
        },
        {
          priority: "medium",
          action: "Nurture Facebook Leads",
          details: "Facebook leads have lowest conversion rate (8.3%)",
          impact: "Could improve to match average conversion"
        },
        {
          priority: "medium",
          action: "Request More Referrals",
          details: "Referrals have highest conversion rate (25%)",
          impact: "Best ROI for lead generation"
        }
      ]
    };

    return NextResponse.json(leadsData);
  } catch (error) {
    console.error('Leads data error:', error);
    return NextResponse.json({ error: 'Failed to fetch leads data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { action, leadId, data } = await request.json();

    // Simulate lead actions
    switch (action) {
      case 'update-status':
        return NextResponse.json({ success: true, leadId, newStatus: data.status });
      case 'add-note':
        return NextResponse.json({ success: true, leadId, note: data.note });
      case 'schedule-followup':
        return NextResponse.json({ success: true, leadId, followUpDate: data.date });
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
  } catch (error) {
    console.error('Lead action error:', error);
    return NextResponse.json({ error: 'Failed to process lead action' }, { status: 500 });
  }
}
