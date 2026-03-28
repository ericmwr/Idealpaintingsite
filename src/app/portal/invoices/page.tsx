import Link from 'next/link';
import { Download } from 'lucide-react';

export default function InvoicesPage() {
  const invoices = [
    {
      id: 'inv_001',
      projectName: 'Kitchen & Dining Room Repaint',
      amount: 3500,
      status: 'sent',
      dueDate: '2026-04-05',
      createdDate: '2026-03-20',
    },
    {
      id: 'inv_002',
      projectName: 'Exterior House Paint',
      amount: 5200,
      status: 'draft',
      dueDate: '2026-04-20',
      createdDate: '2026-03-15',
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles: Record<string, { bg: string; text: string; label: string }> = {
      'draft': { bg: 'bg-grey-100', text: 'text-grey-700', label: 'Draft' },
      'sent': { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Sent' },
      'paid': { bg: 'bg-sage', text: 'text-white', label: 'Paid' },
      'overdue': { bg: 'bg-red-100', text: 'text-red-700', label: 'Overdue' },
    };
    const style = styles[status] || styles['draft'];
    return { ...style };
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(cents / 100);
  };

  return (
    <div className="min-h-screen bg-grey-50 p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-navy mb-2">Invoices</h1>
          <p className="text-grey-600">
            View and download your invoices for all projects.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <p className="text-grey-600 text-sm font-medium mb-1">Total Outstanding</p>
            <p className="text-3xl font-bold text-navy">$0.00</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <p className="text-grey-600 text-sm font-medium mb-1">Total Paid</p>
            <p className="text-3xl font-bold text-sage">$3,500.00</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <p className="text-grey-600 text-sm font-medium mb-1">Pending</p>
            <p className="text-3xl font-bold text-orange">$5,200.00</p>
          </div>
        </div>

        {/* Invoices Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-grey-50 border-b border-grey-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Project</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Amount</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Due Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-grey-200">
                {invoices.map((invoice) => {
                  const statusBadge = getStatusBadge(invoice.status);
                  return (
                    <tr key={invoice.id} className="hover:bg-grey-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-navy">{invoice.projectName}</p>
                        <p className="text-sm text-grey-600">
                          Created {formatDate(invoice.createdDate)}
                        </p>
                      </td>
                      <td className="px-6 py-4 font-bold text-navy">
                        {formatCurrency(invoice.amount)}
                      </td>
                      <td className="px-6 py-4 text-grey-600">
                        {formatDate(invoice.dueDate)}
                      </td>
                      <td className="px-6 py-4">
                        <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusBadge.bg} ${statusBadge.text}`}>
                          {statusBadge.label}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button className="flex items-center gap-2 text-navy font-semibold hover:text-orange transition-colors">
                          <Download size={18} />
                          <span className="text-sm">Download</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {invoices.length === 0 && (
            <div className="p-12 text-center">
              <p className="text-grey-600 mb-4">No invoices yet</p>
              <p className="text-sm text-grey-500">
                Invoices will appear here as your projects progress.
              </p>
            </div>
          )}
        </div>

        {/* Payment Information */}
        <div className="mt-12 bg-navy text-white rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">Payment Methods</h3>
          <p className="mb-4">
            We accept all major credit cards. Invoices are sent via email and can be paid online.
          </p>
          <p className="text-sm text-navy-200">
            Questions about an invoice? Call us at{' '}
            <a href="tel:9896575446" className="font-bold text-orange hover:underline">
              (989) 657-5446
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
