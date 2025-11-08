import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Line,
  Bar,
} from 'recharts';
import { attendanceData, donationsData } from '../constants';

const ChartsPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-serif text-zion-maroon mb-4">Church Growth Analytics</h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          Visualizing our community's growth and the impact of your faithful giving.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Attendance Chart */}
        <div className="bg-white p-8 rounded-lg shadow-2xl border border-gray-200">
          <h2 className="text-3xl font-serif text-zion-dark mb-6 text-center">Weekly Attendance Growth</h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <LineChart
                data={attendanceData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#f8f7f4',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="Attendance"
                  stroke="#6a040f"
                  strokeWidth={2}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donations Chart */}
        <div className="bg-white p-8 rounded-lg shadow-2xl border border-gray-200">
          <h2 className="text-3xl font-serif text-zion-dark mb-6 text-center">Monthly Donations</h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart
                data={donationsData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#f8f7f4',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="Donations" fill="#ffba08" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartsPage;
