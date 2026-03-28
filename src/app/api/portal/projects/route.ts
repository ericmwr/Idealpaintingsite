import { NextResponse } from 'next/server';
import type { PortalProject } from '@/lib/db/client';

/**
 * GET /api/portal/projects
 * List projects for authenticated user
 * 
 * TODO: Add authentication check
 * TODO: Get user ID from auth context
 * TODO: Query real database for user's projects
 */
export async function GET() {
  // TODO: Verify authentication
  // TODO: Extract user ID from session/token
  
  // Mock data for frontend development
  const mockProjects: PortalProject[] = [
    {
      id: 'proj_001',
      client_id: 'client_001',
      name: 'Kitchen & Dining Room Repaint',
      address: '123 Oak Street, Traverse City, MI 49684',
      status: 'in_progress',
      start_date: '2026-03-15',
      end_date: '2026-03-28',
      spec_family_ids: '["SF_INT_KITCHEN"]',
      quality_tier: 'QT4',
      notes: 'Customer wants semi-gloss on trim',
      created_at: '2026-03-01T10:00:00Z',
      updated_at: '2026-03-20T14:30:00Z',
    },
    {
      id: 'proj_002',
      client_id: 'client_001',
      name: 'Exterior House Paint',
      address: '123 Oak Street, Traverse City, MI 49684',
      status: 'scheduled',
      start_date: '2026-04-01',
      end_date: '2026-04-15',
      spec_family_ids: '["SF_EXT_HOUSE"]',
      quality_tier: 'QT3',
      notes: null,
      created_at: '2026-02-28T09:15:00Z',
      updated_at: '2026-03-25T11:00:00Z',
    },
    {
      id: 'proj_003',
      client_id: 'client_001',
      name: 'Master Bedroom Update',
      address: '123 Oak Street, Traverse City, MI 49684',
      status: 'draft',
      start_date: null,
      end_date: null,
      spec_family_ids: '["SF_INT_BEDROOM"]',
      quality_tier: null,
      notes: 'Pending color selection',
      created_at: '2026-03-20T16:45:00Z',
      updated_at: '2026-03-20T16:45:00Z',
    },
  ];

  return NextResponse.json({
    success: true,
    data: mockProjects,
  });
}

/**
 * POST /api/portal/projects
 * Create a new project
 * 
 * TODO: Add authentication check
 * TODO: Validate request body
 * TODO: Save to database
 */
export async function POST(request: Request) {
  try {
    // TODO: Verify authentication
    
    const body = await request.json();
    
    // TODO: Validate required fields
    // TODO: Generate project ID
    // TODO: Insert into database
    
    // Mock response
    const newProject: PortalProject = {
      id: `proj_${Date.now()}`,
      client_id: body.client_id || 'client_001',
      name: body.name,
      address: body.address || null,
      status: 'draft',
      start_date: body.start_date || null,
      end_date: body.end_date || null,
      spec_family_ids: body.spec_family_ids || null,
      quality_tier: body.quality_tier || null,
      notes: body.notes || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      data: newProject,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create project' },
      { status: 400 }
    );
  }
}
