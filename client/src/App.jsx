import React, { useState } from 'react';
import { Plus, Search, BarChart3, MessageSquare, Calendar, User, MoreVertical, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

const ProjectManagementTool = () => {
  const [activeTab, setActiveTab] = useState('board');
  const [tasks, setTasks] = useState({
    todo: [
      { id: 1, title: 'Design new landing page', assignee: 'Sarah J', priority: 'high', comments: 3, dueDate: '2025-10-25' },
      { id: 2, title: 'Setup database schema', assignee: 'Mike R', priority: 'medium', comments: 1, dueDate: '2025-10-23' }
    ],
    inProgress: [
      { id: 3, title: 'Implement authentication', assignee: 'John D', priority: 'high', comments: 5, dueDate: '2025-10-22' },
      { id: 4, title: 'Create API endpoints', assignee: 'Emma W', priority: 'medium', comments: 2, dueDate: '2025-10-24' }
    ],
    done: [
      { id: 5, title: 'Project setup', assignee: 'Alex K', priority: 'low', comments: 0, dueDate: '2025-10-20' }
    ]
  });

  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const priorityColors = {
    high: 'bg-red-100 text-red-700 border-red-200',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    low: 'bg-green-100 text-green-700 border-green-200'
  };

  const statusIcons = {
    todo: <Clock className="w-5 h-5 text-gray-500" />,
    inProgress: <AlertCircle className="w-5 h-5 text-blue-500" />,
    done: <CheckCircle2 className="w-5 h-5 text-green-500" />
  };

  const TaskCard = ({ task, status }) => (
    <div 
      className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100"
      onClick={() => { setSelectedTask(task); setShowTaskModal(true); }}
    >
      <div className="flex justify-between items-start mb-3">
        <h4 className="font-medium text-gray-800 text-sm">{task.title}</h4>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex items-center gap-2 mb-3">
        <span className={`text-xs px-2 py-1 rounded-full border ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
        <span className="text-xs text-gray-500 flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {task.dueDate}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-medium">
            {task.assignee.split(' ').map(n => n[0]).join('')}
          </div>
          <span className="text-xs text-gray-600">{task.assignee}</span>
        </div>
        <div className="flex items-center gap-1 text-gray-500">
          <MessageSquare className="w-4 h-4" />
          <span className="text-xs">{task.comments}</span>
        </div>
      </div>
    </div>
  );

  const KanbanBoard = () => (
    <div className="grid grid-cols-3 gap-6">
      {Object.entries(tasks).map(([status, taskList]) => (
        <div key={status} className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {statusIcons[status]}
              <h3 className="font-semibold text-gray-700 capitalize">
                {status === 'inProgress' ? 'In Progress' : status}
              </h3>
              <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">
                {taskList.length}
              </span>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          
          <div className="space-y-3">
            {taskList.map(task => (
              <TaskCard key={task.id} task={task} status={status} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const Analytics = () => (
    <div className="grid grid-cols-4 gap-6">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-medium opacity-90">Total Tasks</h4>
          <div className="bg-white/20 p-2 rounded-lg">
            <BarChart3 className="w-5 h-5" />
          </div>
        </div>
        <p className="text-3xl font-bold">24</p>
        <p className="text-xs opacity-75 mt-1">+12% from last week</p>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-medium opacity-90">Completed</h4>
          <div className="bg-white/20 p-2 rounded-lg">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
        <p className="text-3xl font-bold">18</p>
        <p className="text-xs opacity-75 mt-1">75% completion rate</p>
      </div>

      <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-medium opacity-90">In Progress</h4>
          <div className="bg-white/20 p-2 rounded-lg">
            <Clock className="w-5 h-5" />
          </div>
        </div>
        <p className="text-3xl font-bold">4</p>
        <p className="text-xs opacity-75 mt-1">2 due this week</p>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-medium opacity-90">Team Members</h4>
          <div className="bg-white/20 p-2 rounded-lg">
            <User className="w-5 h-5" />
          </div>
        </div>
        <p className="text-3xl font-bold">8</p>
        <p className="text-xs opacity-75 mt-1">All active</p>
      </div>

      <div className="col-span-4 bg-white rounded-xl p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Project Progress</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">Website Redesign</span>
              <span className="text-sm font-medium text-gray-800">85%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">Mobile App Development</span>
              <span className="text-sm font-medium text-gray-800">60%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-green-500 to-teal-500 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">API Integration</span>
              <span className="text-sm font-medium text-gray-800">40%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full" style={{ width: '40%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const TaskModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowTaskModal(false)}>
      <div className="bg-white rounded-2xl p-6 w-full max-w-2xl shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-bold text-gray-800">{selectedTask?.title}</h2>
          <button onClick={() => setShowTaskModal(false)} className="text-gray-400 hover:text-gray-600">×</button>
        </div>
        
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-sm text-gray-600">Assignee</label>
              <p className="font-medium">{selectedTask?.assignee}</p>
            </div>
            <div className="flex-1">
              <label className="text-sm text-gray-600">Due Date</label>
              <p className="font-medium">{selectedTask?.dueDate}</p>
            </div>
            <div className="flex-1">
              <label className="text-sm text-gray-600">Priority</label>
              <p className="font-medium capitalize">{selectedTask?.priority}</p>
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-2">Comments ({selectedTask?.comments})</label>
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex-shrink-0"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Great progress on this task!</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
            </div>
            <textarea 
              className="w-full mt-3 p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              placeholder="Add a comment..."
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">PM</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Project Manager</h1>
              <p className="text-xs text-gray-500">Manage your projects efficiently</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search tasks..." 
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              />
            </div>
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-shadow flex items-center gap-2">
              <Plus className="w-5 h-5" />
              New Task
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 px-8">
        <div className="flex gap-8">
          <button 
            onClick={() => setActiveTab('board')}
            className={`py-4 font-medium border-b-2 transition-colors ${
              activeTab === 'board' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Kanban Board
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`py-4 font-medium border-b-2 transition-colors ${
              activeTab === 'analytics' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Analytics
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-8">
        {activeTab === 'board' ? <KanbanBoard /> : <Analytics />}
      </main>

      {/* Task Modal */}
      {showTaskModal && <TaskModal />}
    </div>
  );
};

export default ProjectManagementTool;