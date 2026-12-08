import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Plus, Edit, Trash2, Loader2, DollarSign, TrendingUp, PieChart } from 'lucide-react';

export default function AdminBudget() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [expensesRes, summaryRes] = await Promise.all([
        api.get('/budget/expenses'),
        api.get('/budget/summary')
      ]);
      setExpenses(expensesRes.data.data || []);
      setSummary(summaryRes.data);
    } catch (error) {
      console.error('Failed to fetch budget data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-2">Budget Management</h1>
          <p className="text-muted-text">Track campaign expenses</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Expense
        </button>
      </div>

      {/* Summary Cards */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="h-5 w-5 text-primary-600" />
              <p className="text-muted-text text-sm">Total Budget</p>
            </div>
            <p className="text-2xl font-bold">₹{summary.totalBudget}</p>
          </div>
          <div className="card">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <p className="text-muted-text text-sm">Total Spent</p>
            </div>
            <p className="text-2xl font-bold">₹{summary.totalSpent}</p>
          </div>
          <div className="card">
            <div className="flex items-center gap-3 mb-2">
              <PieChart className="h-5 w-5 text-blue-600" />
              <p className="text-muted-text text-sm">Utilization</p>
            </div>
            <p className="text-2xl font-bold">{summary.utilization.toFixed(1)}%</p>
          </div>
        </div>
      )}

      {/* Expenses Table */}
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-4 font-semibold text-muted-text">Description</th>
              <th className="text-left p-4 font-semibold text-muted-text">Category</th>
              <th className="text-left p-4 font-semibold text-muted-text">Amount</th>
              <th className="text-left p-4 font-semibold text-muted-text">Date</th>
              <th className="text-left p-4 font-semibold text-muted-text">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id} className="border-b border-border hover:bg-gray-50">
                <td className="p-4 font-medium">{expense.description}</td>
                <td className="p-4 capitalize">{expense.category}</td>
                <td className="p-4 font-semibold">₹{expense.amount}</td>
                <td className="p-4 text-muted-text">
                  {new Date(expense.date).toLocaleDateString()}
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {expenses.length === 0 && (
          <div className="text-center py-12 text-muted-text">
            No expenses recorded
          </div>
        )}
      </div>
    </div>
  );
}
