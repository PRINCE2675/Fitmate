import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { CHART_TYPES } from '../../utils/constants';

/**
 * Charts component for displaying various chart types
 * 
 * @param {Object} props - Component props
 * @param {string} props.type - Chart type (bar, line, pie, area)
 * @param {Array} props.data - Chart data
 * @param {string} props.dataKey - Data key for the chart
 * @param {string} [props.xAxisKey='name'] - X-axis key
 * @param {string} [props.title] - Chart title
 * @param {Array} [props.colors] - Array of colors for the chart
 * @param {number} [props.height=300] - Chart height
 * @param {boolean} [props.showLegend=true] - Whether to show the legend
 * @param {boolean} [props.showTooltip=true] - Whether to show the tooltip
 * @param {boolean} [props.showGrid=true] - Whether to show the grid
 * @param {Object} [props.config] - Additional chart configuration
 */
const Charts = ({
  type = CHART_TYPES.BAR,
  data = [],
  dataKey,
  xAxisKey = 'name',
  title,
  colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'],
  height = 300,
  showLegend = true,
  showTooltip = true,
  showGrid = true,
  config = {}
}) => {
  // Default color
  const defaultColor = '#3B82F6';
  
  // Empty state
  if (!data || data.length === 0 || !dataKey) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }
  
  // Render bar chart
  const renderBarChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        {...config}
      >
        {showGrid && <CartesianGrid strokeDasharray="3 3" />}
        <XAxis dataKey={xAxisKey} />
        <YAxis />
        {showTooltip && <Tooltip />}
        {showLegend && <Legend />}
        <Bar dataKey={dataKey} fill={colors[0] || defaultColor} />
      </BarChart>
    </ResponsiveContainer>
  );
  
  // Render line chart
  const renderLineChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        {...config}
      >
        {showGrid && <CartesianGrid strokeDasharray="3 3" />}
        <XAxis dataKey={xAxisKey} />
        <YAxis />
        {showTooltip && <Tooltip />}
        {showLegend && <Legend />}
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={colors[0] || defaultColor}
          activeDot={{ r: 8 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
  
  // Render pie chart
  const renderPieChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart margin={{ top: 20, right: 30, left: 20, bottom: 5 }} {...config}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill={defaultColor}
          dataKey={dataKey}
          nameKey={xAxisKey}
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        {showTooltip && <Tooltip />}
        {showLegend && <Legend />}
      </PieChart>
    </ResponsiveContainer>
  );
  
  // Render area chart
  const renderAreaChart = () => (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        {...config}
      >
        {showGrid && <CartesianGrid strokeDasharray="3 3" />}
        <XAxis dataKey={xAxisKey} />
        <YAxis />
        {showTooltip && <Tooltip />}
        {showLegend && <Legend />}
        <Area
          type="monotone"
          dataKey={dataKey}
          stroke={colors[0] || defaultColor}
          fill={colors[0] || defaultColor}
          fillOpacity={0.3}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
  
  // Render chart based on type
  const renderChart = () => {
    switch (type) {
      case CHART_TYPES.BAR:
        return renderBarChart();
      case CHART_TYPES.LINE:
        return renderLineChart();
      case CHART_TYPES.PIE:
        return renderPieChart();
      case CHART_TYPES.AREA:
        return renderAreaChart();
      default:
        return renderBarChart();
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
      {renderChart()}
    </div>
  );
};

export default Charts;