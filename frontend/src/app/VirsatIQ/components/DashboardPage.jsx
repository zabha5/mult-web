// src/components/DashboardPage.jsx
"use client";
import { useState, useEffect } from 'react';

const DashboardPage = () => {
  const [stats, setStats] = useState({
    programs: 12,
    students: 243,
    testimonials: 28,
    visits: 1284
  });

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setStats({
        programs: 15,
        students: 267,
        testimonials: 32,
        visits: 1421
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="animate-fadeIn" id="">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
          <p className="text-gray-600">Welcome back, Admin! Here's what's happening today.</p>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search..." 
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent form-input" 
            />
            <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
          </div>
          <button className="flex items-center focus:outline-none relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-600 to-primary-800 flex items-center justify-center text-white font-bold shadow-md">A</div>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">3</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard 
          title="Total Programs" 
          value={stats.programs} 
          icon="graduation-cap" 
          color="primary" 
          trend={{ direction: 'up', value: '2 new this month' }} 
          loading={stats.programs === 12}
        />
        
        <StatsCard 
          title="Active Students" 
          value={stats.students} 
          icon="users" 
          color="green" 
          trend={{ direction: 'up', value: '15% from last month' }} 
          loading={stats.students === 243}
        />
        
        <StatsCard 
          title="Testimonials" 
          value={stats.testimonials} 
          icon="comment-alt" 
          color="blue" 
          trend={{ direction: 'up', value: '3 new this week' }} 
          loading={stats.testimonials === 28}
        />
        
        <StatsCard 
          title="Website Visits" 
          value={stats.visits} 
          icon="chart-line" 
          color="purple" 
          trend={{ direction: 'down', value: '2% from last week' }} 
          loading={stats.visits === 1284}
        />
      </div>

      {/* Charts and Content Management */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
        {/* Revenue Chart */}
        <div className="xl:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Revenue Overview</h3>
            <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          <div className="h-80">
            <RevenueChart />
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            <ActivityItem 
              icon="edit"
              color="blue"
              title="Updated GIS Essentials program"
              description="2 hours ago"
              time="2h ago"
            />
            <ActivityItem 
              icon="user-plus"
              color="green"
              title="New student registration"
              description="Michael Johnson registered"
              time="5h ago"
            />
            <ActivityItem 
              icon="comment"
              color="purple"
              title="New testimonial added"
              description="Sarah Williams submitted"
              time="1d ago"
            />
            <ActivityItem 
              icon="shopping-cart"
              color="orange"
              title="New course purchase"
              description="Remote Sensing course"
              time="1d ago"
            />
            <ActivityItem 
              icon="question-circle"
              color="yellow"
              title="Updated FAQ section"
              description="Added new questions"
              time="2d ago"
            />
          </div>
        </div>
      </div>

      {/* Content Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Programs */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Recent Programs</h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            <ProgramItem 
              title="GIS Essentials" 
              lastUpdated="2 days ago" 
              enrolled={24}
              status="active"
            />
            <ProgramItem 
              title="Remote Sensing" 
              lastUpdated="1 week ago" 
              enrolled={18}
              status="active"
            />
            <ProgramItem 
              title="ML for Geospatial" 
              lastUpdated="3 days ago" 
              enrolled={0}
              status="draft"
            />
          </div>
          
          <button className="mt-6 w-full py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-medium hover:from-primary-700 hover:to-primary-800 transition-all shadow-md">
            <i className="fas fa-plus mr-2"></i> Add New Program
          </button>
        </div>
        
        {/* Recent Testimonials */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Recent Testimonials</h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            <TestimonialItem 
              initial="S" 
              name="Sarah K." 
              role="Environmental Analyst" 
              color="primary" 
              status="published"
            />
            <TestimonialItem 
              initial="M" 
              name="Michael T." 
              role="Data Scientist" 
              color="green" 
              status="published"
            />
            <TestimonialItem 
              initial="J" 
              name="Jessica L." 
              role="Urban Planner" 
              color="purple" 
              status="pending"
            />
          </div>
          
          <button className="mt-6 w-full py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-medium hover:from-primary-700 hover:to-primary-800 transition-all shadow-md">
            <i className="fas fa-plus mr-2"></i> Add New Testimonial
          </button>
        </div>
      </div>
    </div>
  );
};

const StatsCard = ({ title, value, icon, color, trend, loading }) => {
  const colorClasses = {
    primary: { 
      bg: 'bg-primary-100', 
      text: 'text-primary-600',
      gradient: 'from-primary-500 to-primary-700'
    },
    green: { 
      bg: 'bg-green-100', 
      text: 'text-green-600',
      gradient: 'from-green-500 to-green-700'
    },
    blue: { 
      bg: 'bg-blue-100', 
      text: 'text-blue-600',
      gradient: 'from-blue-500 to-blue-700'
    },
    purple: { 
      bg: 'bg-purple-100', 
      text: 'text-purple-600',
      gradient: 'from-purple-500 to-purple-700'
    }
  };

  const trendColor = trend.direction === 'up' ? 'text-green-600' : 'text-red-600';
  const trendIcon = trend.direction === 'up' ? 'fas fa-arrow-up' : 'fas fa-arrow-down';

  return (
    <div className="stats-card bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all duration-300">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          {loading ? (
            <div className="h-8 w-16 bg-gray-200 animate-pulse rounded mt-2"></div>
          ) : (
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{value.toLocaleString()}</h3>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-gradient-to-r ${colorClasses[color].gradient} text-white shadow-md`}>
          <i className={`fas fa-${icon} text-xl`}></i>
        </div>
      </div>
      <p className={`text-xs ${trendColor} mt-3`}>
        <i className={`${trendIcon} mr-1`}></i> {trend.value}
      </p>
    </div>
  );
};

const RevenueChart = () => {
  // Simple chart using CSS
  return (
    <div className="h-full flex flex-col justify-between">
      <div className="flex justify-between items-end h-5/6">
        {[40, 60, 75, 55, 80, 65, 90].map((height, index) => (
          <div 
            key={index}
            className="flex-1 mx-1 flex flex-col items-center"
          >
            <div 
              className="w-full bg-gradient-to-t from-primary-500 to-primary-700 rounded-t"
              style={{ height: `${height}%` }}
            ></div>
            <span className="text-xs text-gray-500 mt-1">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-200 pt-4 mt-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600">Total Revenue</p>
            <p className="text-lg font-bold text-gray-900">$24,563.00</p>
          </div>
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
            +12.5%
          </span>
        </div>
      </div>
    </div>
  );
};

const ActivityItem = ({ icon, color, title, description, time }) => {
  const colorClasses = {
    blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
    green: { bg: 'bg-green-100', text: 'text-green-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
    yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-600' }
  };

  return (
    <div className="flex items-start">
      <div className={`${colorClasses[color].bg} p-2 rounded-full mr-4 flex-shrink-0`}>
        <i className={`fas fa-${icon} ${colorClasses[color].text}`}></i>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-gray-900 truncate">{title}</h4>
        <p className="text-sm text-gray-600 truncate">{description}</p>
      </div>
      <span className="text-xs text-gray-500 whitespace-nowrap ml-2">{time}</span>
    </div>
  );
};

const ProgramItem = ({ title, lastUpdated, enrolled, status }) => (
  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
    <div className="flex-1 min-w-0">
      <h4 className="font-medium text-gray-900 truncate">{title}</h4>
      <div className="flex items-center text-sm text-gray-600">
        <span>Last updated: {lastUpdated}</span>
        <span className="mx-2">•</span>
        <span>{enrolled} students enrolled</span>
      </div>
    </div>
    <div className="flex items-center space-x-2 ml-4">
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
        status === 'active' 
          ? 'bg-green-100 text-green-800' 
          : 'bg-yellow-100 text-yellow-800'
      }`}>
        {status === 'active' ? 'Active' : 'Draft'}
      </span>
      <button className="text-blue-600 hover:text-blue-700 p-1">
        <i className="fas fa-edit"></i>
      </button>
      <button className="text-green-600 hover:text-green-700 p-1">
        <i className="fas fa-eye"></i>
      </button>
    </div>
  </div>
);

const TestimonialItem = ({ initial, name, role, color, status }) => {
  const colorClasses = {
    primary: { bg: 'bg-primary-100', text: 'text-primary-700' },
    green: { bg: 'bg-green-100', text: 'text-green-700' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-700' }
  };

  const statusClasses = {
    published: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800'
  };

  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="flex items-center min-w-0">
        <div className={`w-10 h-10 rounded-full ${colorClasses[color].bg} flex items-center justify-center ${colorClasses[color].text} font-bold mr-3 flex-shrink-0`}>
          {initial}
        </div>
        <div className="min-w-0">
          <h4 className="font-medium text-gray-900 truncate">{name}</h4>
          <p className="text-sm text-gray-600 truncate">{role}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2 ml-4">
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusClasses[status]}`}>
          {status === 'published' ? 'Published' : 'Pending'}
        </span>
        <button className="text-blue-600 hover:text-blue-700 p-1">
          <i className="fas fa-edit"></i>
        </button>
        <button className="text-red-600 hover:text-red-700 p-1">
          <i className="fas fa-trash"></i>
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;