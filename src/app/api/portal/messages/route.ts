import { NextResponse } from 'next/server';
import type { PortalMessage } from '@/lib/db/client';

/**
 * GET /api/portal/messages
 * List messages for a project (query param: projectId)
 * 
 * TODO: Add authentication check
 * TODO: Verify user has access to this project
 * TODO: Query real database
 */
export async function GET(request: Request) {
  try {
    // TODO: Verify authentication
    
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');

    if (!projectId) {
      return NextResponse.json(
        { success: false, error: 'projectId query parameter is required' },
        { status: 400 }
      );
    }

    // TODO: Verify user has access to this project
    // TODO: Query messages from database
    
    // Mock data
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

    return NextResponse.json({
      success: true,
      data: mockMessages,
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/portal/messages
 * Send a new message
 * 
 * TODO: Add authentication check
 * TODO: Verify user has access to this project
 * TODO: Save message to database
 * TODO: Trigger notifications
 */
export async function POST(request: Request) {
  try {
    // TODO: Verify authentication
    // TODO: Get sender ID from auth context
    
    const body = await request.json();
    const { projectId, message, attachments } = body;

    // TODO: Validate required fields
    // TODO: Verify user has access to this project
    // TODO: Save to database
    // TODO: Trigger notifications to other participants
    
    // Mock response
    const newMessage: PortalMessage = {
      id: Math.floor(Math.random() * 10000),
      project_id: projectId,
      sender_type: body.sender_type || 'client',
      sender_id: body.sender_id || 'client_001',
      message,
      attachments: attachments || null,
      read_at: null,
      created_at: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      data: newMessage,
    }, { status: 201 });
  } catch (error) {
    console.error('Error sending message:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send message' },
      { status: 400 }
    );
  }
}
