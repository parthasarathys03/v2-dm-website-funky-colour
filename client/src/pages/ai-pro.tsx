import React from 'react';
import { Doughnut, Bar, Line } from 'react-chartjs-2';
import { LucideIcon } from 'lucide-react';
import 'tailwindcss/tailwind.css';
import './App.css'; // Assuming styles for animations and theme

export default function DecisionMindAI() {
  return (
    <div className="bg-white text-black">
      <header className="sticky top-0 bg-opacity-0 p-4 flex justify-between items-center">
        <h1 className="text-black text-2xl">DecisionMindAI</h1>
        <nav className="flex gap-4">
          <a href="#logs" className="hover:text-black">Auto Identify</a>
          <a href="#workflow" className="hover:text-black">Workflow</a>
          <a href="#reports" className="hover:text-black">Reports</a>
          <button className="bg-black text-white py-2 px-4 rounded-full animate-pulse hover:bg-gray-900">Schedule a Demo</button>
        </nav>
      </header>
      
      <main className="p-8 space-y-12">
        <section id="logs" className="flex flex-col md:flex-row gap-8">
          <div className="bg-gray-100 p-4 rounded-lg md:w-1/2">
            <h2 className="text-black">Auto Identify Errors in Logs/Tickets</h2>
            <textarea className="w-full h-40 p-2 border border-gray-300 rounded-md"></textarea>
            <button className="mt-4 bg-black text-white px-4 py-2 rounded">Analyze</button>
            <div className="mt-4 bg-white p-4 shadow-lg text-black">AI Analysis Results</div>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg md:w-1/2">
            <h2 className="text-black">Error Severity Distribution</h2>
            <Doughnut data={doughnutData} options={chartOptions} />
          </div>
        </section>
  
        <section id="workflow" className="bg-gray-100 p-8 rounded-lg">
          <h2 className="text-black mb-4">Workflow Orchestration</h2>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white p-2 rounded-md">Source</div>
            <div className="bg-white p-2 rounded-md">Build</div>
            <div className="bg-white p-2 rounded-md">Deploy</div>
            <div className="bg-white p-2 rounded-md">Verify</div>
          </div>
          <div className="mt-4 flex gap-4">
            <button className="bg-black text-white px-4 py-2 rounded">Run Pipeline</button>
            <button className="bg-red-600 text-white px-4 py-2 rounded">Simulate Failure</button>
          </div>
        </section>
  
        <section id="reports" className="bg-gray-100 p-8 rounded-lg">
          <h2 className="text-black mb-4">Reports Dashboard</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-md shadow-md">KPI Card</div>
            <div className="bg-white p-4 rounded-md shadow-md">KPI Card</div>
            <Bar data={barData} options={chartOptions} />
            <Line data={lineData} options={chartOptions} />
          </div>
        </section>
      </main>
      
      <footer className="mt-10 p-4 text-center">
        <p className="text-black">&copy; {new Date().getFullYear()} DecisionMindAI, Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}

const doughnutData = {
  labels: ['Critical', 'High', 'Medium', 'Low'],
  datasets: [{
    data: [300, 50, 100, 40],
    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0'],
  }],
};

const barData = {
  labels: ['Critical', 'High', 'Medium', 'Low'],
  datasets: [{
    label: 'Incidents',
    data: [12, 19, 3, 5],
    backgroundColor: 'rgba(75, 192, 192, 0.6)',
  }],
};

const lineData = {
  labels: ['January', 'February', 'March', 'April', 'May'],
  datasets: [{
    label: 'Error Rate',
    data: [3, 2, 2.5, 3.5, 4],
    fill: false,
    borderColor: '#742774',
  }],
};

const chartOptions = {
  maintainAspectRatio: false,
  responsive: true,
};