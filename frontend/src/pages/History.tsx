import React, { useState, useMemo } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { GlassCard } from '../components/GlassCard';
import { getHDICategoryColor } from '../utils/hdiCalc';
import { 
  Search, 
  Download, 
  Trash2, 
  ChevronDown, 
  ChevronUp, 
  ArrowUpDown,
  History as HistoryIcon,
  ChevronLeft,
  ChevronRight,
  Filter
} from 'lucide-react';
import toast from 'react-hot-toast';

export const History: React.FC = () => {
  const { history, clearHistory } = useAppContext();

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [modelFilter, setModelFilter] = useState('ALL');

  // Sorting state
  const [sortField, setSortField] = useState<'timestamp' | 'countryName' | 'hdi'>('timestamp');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Row expansion state
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  // Toggle row expansion
  const toggleRow = (id: string) => {
    setExpandedRows((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Handle Sort
  const handleSort = (field: 'timestamp' | 'countryName' | 'hdi') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  // Filtered and Sorted list
  const filteredSortedHistory = useMemo(() => {
    return history
      .filter((item) => {
        const matchesSearch = item.countryName.toLowerCase().includes(search.toLowerCase()) || 
                              item.modelLabel.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = categoryFilter === 'ALL' || item.category === categoryFilter;
        const matchesModel = modelFilter === 'ALL' || item.model === modelFilter;
        return matchesSearch && matchesCategory && matchesModel;
      })
      .sort((a, b) => {
        let comparison = 0;
        if (sortField === 'timestamp') {
          comparison = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
        } else if (sortField === 'countryName') {
          comparison = a.countryName.localeCompare(b.countryName);
        } else if (sortField === 'hdi') {
          comparison = a.hdi - b.hdi;
        }
        return sortOrder === 'asc' ? comparison : -comparison;
      });
  }, [history, search, categoryFilter, modelFilter, sortField, sortOrder]);

  // Paginated List
  const paginatedHistory = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredSortedHistory.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredSortedHistory, currentPage]);

  const totalPages = Math.ceil(filteredSortedHistory.length / itemsPerPage) || 1;

  // Export to CSV
  const handleExportCSV = () => {
    if (history.length === 0) return;

    const headers = ['Timestamp', 'Country', 'Model', 'Life Expectancy', 'Expected Schooling', 'Mean Schooling', 'GNI per Capita', 'Predicted HDI', 'Category'];
    const rows = history.map((item) => [
      item.timestamp,
      item.countryName,
      item.modelLabel,
      item.lifeExpectancy,
      item.expectedSchooling,
      item.meanSchooling,
      item.gniPerCapita,
      item.hdi,
      item.category,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${val}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `hdi_predictions_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('Successfully exported history to CSV!', {
      style: {
        borderRadius: '16px',
        background: '#0F172A',
        color: '#FFF',
      },
    });
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all history runs? This cannot be undone.')) {
      clearHistory();
      toast.success('Prediction history logs cleared.', {
        style: {
          borderRadius: '16px',
          background: '#0F172A',
          color: '#FFF',
        },
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 space-y-8">
      {/* Title */}
      <div className="text-left space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Simulation History Log
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
          Browse, query, and download historical execution runs saved locally in this browser sandbox.
        </p>
      </div>

      {/* Control Panel: Search & Filters */}
      <GlassCard className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search */}
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by country or model..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input outline-none text-sm text-slate-800 dark:text-white"
            />
          </div>

          {/* Filter Category */}
          <div className="md:col-span-3 flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2.5 rounded-xl glass-input outline-none text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              <option value="ALL">All Categories</option>
              <option value="Very High">Very High HDI</option>
              <option value="High">High HDI</option>
              <option value="Medium">Medium HDI</option>
              <option value="Low">Low HDI</option>
            </select>
          </div>

          {/* Filter Model */}
          <div className="md:col-span-2">
            <select
              value={modelFilter}
              onChange={(e) => {
                setModelFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2.5 rounded-xl glass-input outline-none text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              <option value="ALL">All Models</option>
              <option value="mathematical">Math Formula</option>
              <option value="random_forest">Random Forest</option>
              <option value="gradient_boosting">XGBoost</option>
              <option value="neural_network">MLP Net</option>
            </select>
          </div>

          {/* Actions */}
          <div className="md:col-span-2 flex gap-2 justify-end w-full">
            <button
              onClick={handleExportCSV}
              disabled={history.length === 0}
              className="flex-grow md:flex-grow-0 p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-blue-500/10 text-xs"
              title="Export CSV"
            >
              <Download className="w-3.5 h-3.5" /> Export
            </button>
            <button
              onClick={handleClear}
              disabled={history.length === 0}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-50 text-slate-600 dark:text-slate-300 font-bold flex items-center justify-center transition-all border border-slate-200/10"
              title="Clear All Logs"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
            </button>
          </div>
        </div>
      </GlassCard>

      {/* Table Section */}
      {filteredSortedHistory.length === 0 ? (
        <div className="glass-panel rounded-3xl p-16 flex flex-col items-center justify-center text-center space-y-4">
          <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400">
            <HistoryIcon className="w-12 h-12" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">No Predictions Found</h3>
          <p className="text-sm text-slate-500 max-w-sm">
            Try adjusting search queries or run custom profiles in the predictor simulator.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl overflow-hidden border border-slate-200/20 dark:border-slate-800/60 shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200/10 bg-slate-50/50 dark:bg-slate-900/30 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    <th className="py-4 px-6">Profile</th>
                    <th className="py-4 px-3 cursor-pointer select-none hover:text-blue-500" onClick={() => handleSort('countryName')}>
                      Country <ArrowUpDown className="inline w-3 h-3 ml-1" />
                    </th>
                    <th className="py-4 px-3">Regression Model</th>
                    <th className="py-4 px-3 text-right">Income</th>
                    <th className="py-4 px-3 text-right">Health (Life Exp.)</th>
                    <th className="py-4 px-3 text-right cursor-pointer select-none hover:text-blue-500 text-center" onClick={() => handleSort('hdi')}>
                      Predicted HDI <ArrowUpDown className="inline w-3 h-3 ml-1" />
                    </th>
                    <th className="py-4 px-3 text-center">Category</th>
                    <th className="py-4 px-6 text-center">Expand</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/10">
                  {paginatedHistory.map((item) => {
                    const isExpanded = !!expandedRows[item.id];
                    const catColorClass = getHDICategoryColor(item.category);

                    return (
                      <React.Fragment key={item.id}>
                        {/* Master Row */}
                        <tr className="hover:bg-slate-50/40 dark:hover:bg-slate-800/10 transition-colors duration-200">
                          {/* Flag/Abbreviation */}
                          <td className="py-4.5 px-6 font-bold text-slate-400 dark:text-slate-500 tabular-nums">
                            {item.countryCode}
                          </td>
                          <td className="py-4.5 px-3 font-semibold text-slate-900 dark:text-white">
                            {item.countryName}
                          </td>
                          <td className="py-4.5 px-3 text-xs text-slate-500 dark:text-slate-400">
                            {item.modelLabel}
                          </td>
                          <td className="py-4.5 px-3 text-right text-slate-700 dark:text-slate-300 font-medium tabular-nums">
                            ${item.gniPerCapita.toLocaleString()}
                          </td>
                          <td className="py-4.5 px-3 text-right text-slate-700 dark:text-slate-300 font-medium tabular-nums">
                            {item.lifeExpectancy.toFixed(1)} yrs
                          </td>
                          <td className="py-4.5 px-3 text-center font-extrabold text-blue-600 dark:text-blue-400 tabular-nums text-base">
                            {item.hdi.toFixed(3)}
                          </td>
                          <td className="py-4.5 px-3 text-center">
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${catColorClass.split(' ').slice(2).join(' ')}`}>
                              {item.category}
                            </span>
                          </td>
                          <td className="py-4.5 px-6 text-center">
                            <button
                              onClick={() => toggleRow(item.id)}
                              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                            >
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                          </td>
                        </tr>

                        {/* Expandable Details Row */}
                        {isExpanded && (
                          <tr className="bg-slate-50/20 dark:bg-slate-900/10">
                            <td colSpan={8} className="py-4 px-8 border-t border-slate-200/5">
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
                                {/* Parameter Block 1 */}
                                <div className="space-y-1.5">
                                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                    Educational Profiles
                                  </span>
                                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Expected Schooling: <span className="font-bold text-slate-900 dark:text-white">{item.expectedSchooling.toFixed(1)} yrs</span>
                                  </div>
                                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Mean Schooling: <span className="font-bold text-slate-900 dark:text-white">{item.meanSchooling.toFixed(1)} yrs</span>
                                  </div>
                                </div>
                                
                                {/* Parameter Block 2 */}
                                <div className="space-y-1.5">
                                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                    Index Dimensions
                                  </span>
                                  {/* Re-calculate rough ratios */}
                                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                                    <span>Longevity Index</span>
                                    <span>{Math.min(1.0, parseFloat(((item.lifeExpectancy - 20) / 65).toFixed(3)))}</span>
                                  </div>
                                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                                    <span>Income Log Index</span>
                                    <span>{Math.min(1.0, parseFloat(((Math.log(Math.max(100, item.gniPerCapita)) - Math.log(100)) / (Math.log(75000) - Math.log(100))).toFixed(3)))}</span>
                                  </div>
                                </div>

                                {/* Parameter Block 3 */}
                                <div className="space-y-1.5 flex flex-col justify-end">
                                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 block">
                                    Inference Logged At
                                  </span>
                                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                                    {item.timestamp}
                                  </span>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-2 text-sm text-slate-500">
              <span>
                Showing Page <span className="font-bold text-slate-700 dark:text-slate-300">{currentPage}</span> of{' '}
                <span className="font-bold text-slate-700 dark:text-slate-300">{totalPages}</span>
              </span>
              <div className="flex gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
export default History;
