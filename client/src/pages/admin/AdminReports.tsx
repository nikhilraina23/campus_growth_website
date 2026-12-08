import { useState } from 'react';
import { Download, FileText, Calendar, Filter, Loader2, Trophy } from 'lucide-react';

export default function AdminReports() {
  const [generating, setGenerating] = useState(false);

  const handleExportCSV = async () => {
    setGenerating(true);
    // Simulate CSV generation
    setTimeout(() => {
      setGenerating(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">Reports</h1>
        <p className="text-muted-text">Generate and export reports</p>
      </div>

      {/* Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="font-semibold">Registrations Report</h3>
          </div>
          <p className="text-muted-text text-sm mb-4">
            Complete list of all student registrations with status and referral information.
          </p>
          <button 
            onClick={handleExportCSV}
            disabled={generating}
            className="btn btn-secondary w-full flex items-center justify-center gap-2"
          >
            {generating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Export CSV
              </>
            )}
          </button>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Trophy className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="font-semibold">Ambassador Report</h3>
          </div>
          <p className="text-muted-text text-sm mb-4">
            Ambassador performance metrics including registrations, clicks, and conversion rates.
          </p>
          <button 
            onClick={handleExportCSV}
            disabled={generating}
            className="btn btn-secondary w-full flex items-center justify-center gap-2"
          >
            {generating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Export CSV
              </>
            )}
          </button>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Calendar className="h-5 w-5 text-purple-600" />
            </div>
            <h3 className="font-semibold">Daily Summary</h3>
          </div>
          <p className="text-muted-text text-sm mb-4">
            Daily breakdown of registrations, clicks, and form starts for the campaign period.
          </p>
          <button 
            onClick={handleExportCSV}
            disabled={generating}
            className="btn btn-secondary w-full flex items-center justify-center gap-2"
          >
            {generating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Export CSV
              </>
            )}
          </button>
        </div>
      </div>

      {/* Custom Report */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Custom Report</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="label">Start Date</label>
            <input type="date" className="input" />
          </div>
          <div>
            <label className="label">End Date</label>
            <input type="date" className="input" />
          </div>
          <div>
            <label className="label">Report Type</label>
            <select className="input">
              <option>Registrations</option>
              <option>Ambassadors</option>
              <option>Colleges</option>
              <option>Channels</option>
            </select>
          </div>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Generate Report
        </button>
      </div>
    </div>
  );
}
