import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

// --- SVG ICONS (Replaced react-icons) --- //

const ArrowUpRightIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
);

const ArrowDownRightIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="7" y1="7" x2="17" y2="17"></line><polyline points="17 7 17 17 7 17"></polyline></svg>
);

const StarIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);

const ChevronDownIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="6 9 12 15 18 9"></polyline></svg>
);


// --- MOCK DATA --- //

const initialStats = {
    totalValue: 254833.89,
    totalIncome: 12540.50,
    totalExpenses: 3120.75,
};

const performanceData = {
    Monthly: [
        { name: 'Week 1', value: 249876.32 },
        { name: 'Week 2', value: 251345.11 },
        { name: 'Week 3', value: 252890.43 },
        { name: 'Week 4', value: 254833.89 },
    ],
    Yearly: [
        { name: 'Jan', value: 220044.77 },
        { name: 'Feb', value: 225000.45 },
        { name: 'Mar', value: 230543.11 },
        { name: 'Apr', value: 238999.54 },
        { name: 'May', value: 245321.89 },
        { name: 'Jun', value: 249876.32 },
        { name: 'Jul', value: 254833.89 },
        { name: 'Aug', value: 256123.90 },
        { name: 'Sep', value: 253456.78 },
        { name: 'Oct', value: 258789.12 },
        { name: 'Nov', value: 261234.56 },
        { name: 'Dec', value: 265432.10 },
    ]
};

const transactions = [
    { id: 1, type: 'Buy', fund: 'Vanguard S&P 500 ETF (VOO)', date: '2024-07-28', amount: 5000.00, status: 'Completed' },
    { id: 2, type: 'Sell', fund: 'iShares MSCI EAFE ETF (EFA)', date: '2024-07-25', amount: 2500.00, status: 'Completed' },
    { id: 3, type: 'Dividend', fund: 'Schwab U.S. Dividend Equity ETF (SCHD)', date: '2024-07-22', amount: 350.75, status: 'Reinvested' },
    { id: 4, type: 'Buy', fund: 'Invesco QQQ Trust (QQQ)', date: '2024-07-20', amount: 3000.00, status: 'Completed' },
    { id: 5, type: 'Withdrawal', fund: 'Cash Account', date: '2024-07-18', amount: 1000.00, status: 'Pending' },
    { id: 6, type: 'Expense', fund: 'Management Fee', date: '2024-07-15', amount: 150.00, status: 'Completed' },
];


// --- SUB-COMPONENTS --- //

const StatCard = ({ title, value, isExpense = false }) => (
    <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
        <p className="text-base font-medium text-gray-500">{title}</p>
        <p className={`mt-2 text-3xl font-bold ${isExpense ? 'text-red-600' : 'text-gray-900'}`}>
            ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
    </div>
);

const PerformanceChart = ({ data, timeframe, setTimeframe }) => (
    <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
        <div className="flex flex-col items-start justify-between md:flex-row md:items-center">
            <h3 className="text-lg font-semibold text-gray-800">Performance Over Time</h3>
            <div className="flex mt-4 space-x-2 md:mt-0">
                {['Monthly', 'Yearly'].map((period) => (
                    <button
                        key={period}
                        onClick={() => setTimeframe(period)}
                        className={`px-4 py-2 text-sm font-medium rounded-lg ${
                            timeframe === period
                                ? 'bg-blue-600 text-white shadow'
                                : 'text-gray-600 bg-gray-100 hover:bg-gray-200'
                        }`}
                    >
                        {period}
                    </button>
                ))}
            </div>
        </div>
        <div className="w-full h-80 mt-6">
            <ResponsiveContainer>
                <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 12 }} />
                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} tick={{ fill: '#6b7280', fontSize: 12 }} />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.9)',
                            backdropFilter: 'blur(5px)',
                            border: '1px solid #e0e0e0',
                            borderRadius: '0.5rem',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                        }}
                        formatter={(value) => [`$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 'Value']}
                    />
                    <Legend wrapperStyle={{ paddingTop: '20px' }}/>
                    <Line type="monotone" dataKey="value" name="Portfolio Value" stroke="#4A90E2" strokeWidth={2.5} dot={{ r: 4, fill: '#4A90E2', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    </div>
);

const TransactionsTable = ({ transactions }) => {
    const getStatusChip = (status) => {
        switch (status) {
            case 'Completed': return 'bg-green-100 text-green-800';
            case 'Pending': return 'bg-yellow-100 text-yellow-800';
            case 'Reinvested': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getIconForType = (type) => {
        switch (type) {
            case 'Buy': return <ArrowUpRightIcon className="mr-2 text-green-500" />;
            case 'Sell': return <ArrowDownRightIcon className="mr-2 text-red-500" />;
            case 'Dividend': return <StarIcon className="mr-2 text-yellow-500" />;
            case 'Withdrawal': return <ChevronDownIcon className="mr-2 text-gray-500" />;
            case 'Expense': return <ArrowDownRightIcon className="mr-2 text-red-500" />;
            default: return null;
        }
    }

    return (
        <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800">All Transactions</h3>
            <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Type</th>
                            <th scope="col" className="px-6 py-3">Fund / Description</th>
                            <th scope="col" className="px-6 py-3">Date</th>
                            <th scope="col" className="px-6 py-3">Amount</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map((t) => (
                            <tr key={t.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                    <div className="flex items-center">
                                        {getIconForType(t.type)}
                                        {t.type}
                                    </div>
                                </td>
                                <td className="px-6 py-4">{t.fund}</td>
                                <td className="px-6 py-4">{t.date}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusChip(t.status)}`}>
                                        {t.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


// --- MAIN DASHBOARD COMPONENT --- //

export default function Dashboard() {
    const [stats] = useState(initialStats);
    const [timeframe, setTimeframe] = useState('Monthly');

    return (
        <div className="min-h-screen bg-gray-50 font-sans p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Fund Overview</h1>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-6">
                    <StatCard title="Total Current Value" value={stats.totalValue} />
                    <StatCard title="Total Fund Income (YTD)" value={stats.totalIncome} />
                    <StatCard title="Total Expenses (YTD)" value={stats.totalExpenses} isExpense={true} />
                </div>

                {/* Performance Chart */}
                <div className="mb-6">
                    <PerformanceChart data={performanceData[timeframe]} timeframe={timeframe} setTimeframe={setTimeframe} />
                </div>

                {/* Transactions Table */}
                <div>
                    <TransactionsTable transactions={transactions} />
                </div>
            </div>
        </div>
    );
}
