export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* KPI Cards Placeholder */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-sm font-medium text-gray-500">Total Leads</h3>
        <p className="text-3xl font-bold mt-2">0</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-sm font-medium text-gray-500">No Website</h3>
        <p className="text-3xl font-bold mt-2">0</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-sm font-medium text-gray-500">Hot Leads</h3>
        <p className="text-3xl font-bold mt-2">0</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-sm font-medium text-gray-500">Follow-ups Today</h3>
        <p className="text-3xl font-bold mt-2">0</p>
      </div>
    </div>
  );
}
