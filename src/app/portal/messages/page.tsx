import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function MessagesPage() {
  const conversations = [
    {
      projectId: 'proj_001',
      projectName: 'Kitchen & Dining Room Repaint',
      lastMessage: 'First coat is complete. We\'ll apply the second coat tomorrow morning.',
      lastMessageTime: '2026-03-22T17:45:00Z',
      unreadCount: 1,
      senderType: 'painter',
    },
    {
      projectId: 'proj_002',
      projectName: 'Exterior House Paint',
      lastMessage: 'Looking forward to getting started on your exterior. We\'ll send a schedule soon.',
      lastMessageTime: '2026-03-20T10:30:00Z',
      unreadCount: 0,
      senderType: 'painter',
    },
  ];

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="min-h-screen bg-grey-50 p-6 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-navy mb-2">Messages</h1>
          <p className="text-grey-600">
            Stay connected with your painting contractor throughout your project.
          </p>
        </div>

        {/* Conversations List */}
        <div className="space-y-3">
          {conversations.map((conversation) => (
            <Link
              key={conversation.projectId}
              href={`/portal/projects/${conversation.projectId}#messages`}
            >
              <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-5 cursor-pointer border-l-4 border-orange">
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-lg font-bold text-navy">{conversation.projectName}</h2>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-grey-500">
                      {formatTime(conversation.lastMessageTime)}
                    </span>
                    {conversation.unreadCount > 0 && (
                      <div className="bg-orange text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                        {conversation.unreadCount}
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-grey-600 text-sm line-clamp-2">
                  {conversation.lastMessage}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {conversations.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-grey-600 mb-4">No messages yet</p>
            <p className="text-sm text-grey-500 mb-6">
              Once your projects start, you'll be able to communicate directly with your painter here.
            </p>
            <Link
              href="/portal/projects"
              className="inline-flex items-center gap-2 text-navy font-semibold hover:gap-3 transition-all"
            >
              <ArrowLeft size={18} /> View Projects
            </Link>
          </div>
        )}

        {/* Help Section */}
        <div className="mt-12 bg-navy text-white rounded-lg p-6">
          <h3 className="text-xl font-bold mb-2">Need Help?</h3>
          <p className="mb-4">
            For urgent issues or if you need to reach us immediately, give us a call.
          </p>
          <a
            href="tel:9896575446"
            className="text-orange font-bold text-lg hover:underline"
          >
            (989) 657-5446
          </a>
        </div>
      </div>
    </div>
  );
}
