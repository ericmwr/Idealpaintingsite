import { NextResponse } from 'next/server';
import type { 
  PortalProject, 
  PortalColorSelection, 
  PortalScheduleEvent, 
  PortalMessage 
} from '@/lib/db/client';

interface ProjectDetailResponse {
  project: PortalProject;
  colors: PortalColorSelection[];
  schedule: PortalScheduleEvent[];
  messages: PortalMessage[];
}

/**
 * GET /api/portal/projects/[id]
 * Get single project detail with scope, colors, schedule, messages
 * 
 * TODO: Add authentication check
 * TODO: Verify user owns this project
 * TODO: Query real database
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // TODO: Verify authentication
  // TODO: Check if user has access to this project

  const { id: projectId } = await params;

  // Mock data for frontend development
  const mockProject: PortalProject = {
    id: projectId,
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
  };

  const mockColors: PortalColorSelection[] = [
    {
      id: 1,
      project_id: projectId,
      surface_area: 'Kitchen Walls',
      color_name: 'Subtle Sage',
      color_code: '#A4A599',
      sheen: 'Eggshell',
      status: 'approved',
    },
    {
      id: 2,
      project_id: projectId,
      surface_area: 'Kitchen Trim',
      color_name: 'Naval Blue',
      color_code: '#2C3E50',
      sheen: 'Semi-Gloss',
      status: 'approved',
    },
    {
      id: 3,
      project_id: projectId,
      surface_area: 'Dining Room Walls',
      color_name: 'Soft Grey',
      color_code: '#D4D4D0',
      sheen: 'Matte',
      status: 'proposed',
    },
  ];

  const mockSchedule: PortalScheduleEvent[] = [
    {
      id: 1,
      project_id: projectId,
      event_type: 'milestone',
      title: 'Prep Work Complete',
      description: 'Surface preparation and priming finished',
      scheduled_date: '2026-03-18',
      completed_date: '2026-03-18',
      notify_client: true,
    },
    {
      id: 2,
      project_id: projectId,
      event_type: 'update',
      title: 'First Coat Applied',
      description: 'First finish coat applied to all surfaces',
      scheduled_date: '2026-03-22',
      completed_date: '2026-03-22',
      notify_client: true,
    },
    {
      id: 3,
      project_id: projectId,
      event_type: 'milestone',
      title: 'Final Inspection & Cleanup',
      description: 'Final coat, quality inspection, and cleanup',
      scheduled_date: '2026-03-28',
      completed_date: null,
      notify_client: true,
    },
  ];

  const mockMessages: PortalMessage[] = [
    {
      id: 1,
      project_id: projectId,
      sender_type: 'painter',
      sender_id: 'painter_001',
      message: 'We\'ve completed the prep work and applied primer. The surfaces are ready for color application.',
      attachments: null,
      read_at: '2026-03-20T14:00:00Z',
      created_at: '2026-03-18T16:30:00Z',
    },
    {
      id: 2,
      project_id: projectId,
      sender_type: 'client',
      sender_id: 'client_001',
      message: 'Looks great! Looking forward to seeing the color.',
      attachments: null,
      read_at: null,
      created_at: '2026-03-19T10:15:00Z',
    },
    {
      id: 3,
      project_id: projectId,
      sender_type: 'painter',
      sender_id: 'painter_001',
      message: 'First coat is complete. We\'ll apply the second coat tomorrow morning.',
      attachments: null,
      read_at: null,
      created_at: '2026-03-22T17:45:00Z',
    },
  ];

  const response: ProjectDetailResponse = {
    project: mockProject,
    colors: mockColors,
    schedule: mockSchedule,
    messages: mockMessages,
  };

  return NextResponse.json({
    success: true,
    data: response,
  });
}

/**
 * PATCH /api/portal/projects/[id]
 * Update project
 * 
 * TODO: Add authentication check
 * TODO: Verify user owns this project
 * TODO: Validate updates
 * TODO: Update database
 */
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // TODO: Verify authentication
    // TODO: Check if user has access to this project

    const { id: projectId } = await params;
    const body = await request.json();

    // TODO: Validate allowed fields for update
    // TODO: Update database
    
    // Mock response
    const updatedProject: PortalProject = {
      id: projectId,
      client_id: 'client_001',
      name: body.name || 'Kitchen & Dining Room Repaint',
      address: body.address || '123 Oak Street, Traverse City, MI 49684',
      status: body.status || 'in_progress',
      start_date: body.start_date || '2026-03-15',
      end_date: body.end_date || '2026-03-28',
      spec_family_ids: body.spec_family_ids || '["SF_INT_KITCHEN"]',
      quality_tier: body.quality_tier || 'QT4',
      notes: body.notes || 'Customer wants semi-gloss on trim',
      created_at: '2026-03-01T10:00:00Z',
      updated_at: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      data: updatedProject,
    });
  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update project' },
      { status: 400 }
    );
  }
}
