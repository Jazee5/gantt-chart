import React, { useState } from 'react';

const GanttChart = () => {
  const [hoveredTask, setHoveredTask] = useState(null);

  const sprints = [
    {
      name: "Sprint 1 - Project Setup & Authentication",
      color: "bg-cyan-500",
      tasks: [
        { name: "Project Initialization", days: [1], role: "Both" },
        { name: "Database Design", days: [2], role: "Backend" },
        { name: "Setup Environment", days: [3], role: "Backend" },
        { name: "UI Design - Login/Signup", days: [4], role: "Frontend" },
        { name: "Backend Authentication", days: [5], role: "Backend" },
        { name: "Testing & Review", days: [6], role: "Both" }
      ]
    },
    {
      name: "Sprint 2 - Quiz Creation & Management",
      color: "bg-blue-500",
      tasks: [
        { name: "UI Planning", days: [7], role: "Frontend" },
        { name: "Quiz Creation Form", days: [8], role: "Frontend" },
        { name: "Question Management", days: [9], role: "Frontend" },
        { name: "Connect to Database", days: [10], role: "Backend" },
        { name: "Edit/Delete Features", days: [11], role: "Backend" },
        { name: "Testing & Sprint Review", days: [12], role: "Both" }
      ]
    },
    {
      name: "Sprint 3 - Quiz Taking & Scoring",
      color: "bg-purple-500",
      tasks: [
        { name: "Quiz Interface Layout", days: [13], role: "Frontend" },
        { name: "Question Display Logic", days: [14], role: "Frontend" },
        { name: "Timer Feature", days: [15], role: "Frontend" },
        { name: "Scoring Mechanism", days: [16], role: "Backend" },
        { name: "Result Storage", days: [17], role: "Backend" },
        { name: "Testing & Review", days: [18], role: "Both" }
      ]
    },
    {
      name: "Sprint 4 - Results Dashboard & Deployment",
      color: "bg-emerald-500",
      tasks: [
        { name: "Results Page Design", days: [19], role: "Frontend" },
        { name: "Data Retrieval", days: [20], role: "Backend" },
        { name: "Analytics & Graphs", days: [21], role: "Frontend" },
        { name: "UI/UX Polish", days: [22], role: "Frontend" },
        { name: "Testing & Debugging", days: [23], role: "Both" },
        { name: "Deployment & Documentation", days: [24], role: "Both" }
      ]
    }
  ];

  const weeks = ["Week 1", "Week 2", "Week 3", "Week 4"];
  const days = Array.from({ length: 28 }, (_, i) => i + 1);

  const getRoleColor = (role) => {
    if (role === "Frontend") return "border-l-4 border-l-yellow-400";
    if (role === "Backend") return "border-l-4 border-l-orange-400";
    return "border-l-4 border-l-green-400";
  };

  const getRoleBadgeColor = (role) => {
    if (role === "Frontend") return "bg-yellow-400 text-gray-900";
    if (role === "Backend") return "bg-orange-400 text-white";
    return "bg-green-400 text-gray-900";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-t-xl p-6 shadow-2xl">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-white">Gantt Chart</h1>
            <h2 className="text-xl text-cyan-100">Quiz App Development Timeline</h2>
          </div>
        </div>

        {/* Legend */}
        <div className="bg-slate-800 p-4 flex gap-6 justify-center items-center border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-400 rounded"></div>
            <span className="text-gray-300 text-sm">Frontend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-400 rounded"></div>
            <span className="text-gray-300 text-sm">Backend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-400 rounded"></div>
            <span className="text-gray-300 text-sm">Both</span>
          </div>
        </div>

        {/* Chart Container */}
        <div className="bg-slate-800 rounded-b-xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              {/* Week Headers */}
              <div className="flex border-b border-slate-700">
                <div className="w-64 flex-shrink-0 bg-slate-900 p-3 font-semibold text-gray-300 border-r border-slate-700">
                  Task List
                </div>
                <div className="flex flex-1">
                  {weeks.map((week, idx) => (
                    <div key={week} className="flex-1 text-center p-3 bg-slate-900 font-semibold text-gray-300 border-r border-slate-700">
                      {week}
                    </div>
                  ))}
                </div>
              </div>

              {/* Day Numbers */}
              <div className="flex border-b border-slate-700">
                <div className="w-64 flex-shrink-0 bg-slate-800 border-r border-slate-700"></div>
                <div className="flex flex-1">
                  {[...Array(4)].map((_, weekIdx) => (
                    <div key={weekIdx} className="flex-1 flex">
                      {[...Array(7)].map((_, dayIdx) => {
                        const date = new Date(2024, 10, 3); // November 3, 2024
                        date.setDate(date.getDate() + (weekIdx * 7 + dayIdx));
                        const month = date.toLocaleDateString('en-US', { month: 'short' });
                        const day = date.getDate();
                        return (
                          <div key={dayIdx} className="flex-1 text-center p-2 text-xs text-gray-400 border-r border-slate-700">
                            {month} {day}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Sprint Rows */}
              {sprints.map((sprint, sprintIdx) => (
                <div key={sprintIdx}>
                  {/* Sprint Header */}
                  <div className="flex border-b border-slate-700 bg-slate-850">
                    <div className="w-64 flex-shrink-0 p-3 font-semibold text-white border-r border-slate-700 bg-slate-900">
                      {sprint.name}
                    </div>
                    <div className="flex-1"></div>
                  </div>

                  {/* Tasks */}
                  {sprint.tasks.map((task, taskIdx) => (
                    <div 
                      key={taskIdx} 
                      className="flex border-b border-slate-700 hover:bg-slate-750 transition-colors"
                      onMouseEnter={() => setHoveredTask(`${sprintIdx}-${taskIdx}`)}
                      onMouseLeave={() => setHoveredTask(null)}
                    >
                      <div className={`w-64 flex-shrink-0 p-3 text-gray-300 text-sm border-r border-slate-700 ${getRoleColor(task.role)}`}>
                        <div className="font-medium mb-1">{task.name}</div>
                        <span className={`text-xs px-2 py-1 rounded-full ${getRoleBadgeColor(task.role)}`}>
                          {task.role}
                        </span>
                      </div>
                      <div className="flex flex-1 relative">
                        {[...Array(28)].map((_, dayIdx) => (
                          <div key={dayIdx} className="flex-1 border-r border-slate-700 relative">
                            {task.days.includes(dayIdx + 1) && (
                              <div className={`absolute inset-0 m-1 ${sprint.color} rounded shadow-lg flex items-center justify-center text-white text-xs font-semibold transition-all ${hoveredTask === `${sprintIdx}-${taskIdx}` ? 'scale-105 shadow-xl' : ''}`}>
                                Day {(dayIdx % 6) + 1}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">www.reallygreatsite.com</p>
        </div>
      </div>
    </div>
  );
};

export default GanttChart;
