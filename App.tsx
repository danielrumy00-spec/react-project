import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import StudentList from './components/StudentList';
import ToolsSection from './components/ToolsSection';
import AnalysisDashboard from './components/AnalysisDashboard';
import AddStudentForm from './components/AddStudentForm';
import { INITIAL_STUDENTS, DEPARTMENT_INFO } from './constants';
import { Student } from './types';
import { UserPlus, Trophy, Users } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState('students');
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [showAddModal, setShowAddModal] = useState(false);

  // Derived Statistics for Dashboard View
  const stats = useMemo(() => {
    const total = students.length;
    const active = students.filter(s => s.isActive).length;
    const avgCgpa = total > 0 
        ? (students.reduce((acc, curr) => acc + curr.cgpa, 0) / total).toFixed(2) 
        : '0.00';
    
    // Task 4.1: Find Top Performer Logic (Reused for Overview)
    const topPerformer = [...students].sort((a, b) => b.cgpa - a.cgpa)[0];

    return { total, active, avgCgpa, topPerformer };
  }, [students]);

  const handleAddStudent = (newStudent: Student) => {
    setStudents(prev => [...prev, newStudent]);
    setShowAddModal(false);
  };

  const renderContent = () => {
    switch(currentView) {
        case 'dashboard':
            return (
                <div className="space-y-6 animate-fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                                    <Users className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Total Students</p>
                                    <h3 className="text-2xl font-bold text-gray-900">{stats.total}</h3>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-green-100 rounded-full text-green-600">
                                    <Trophy className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Average CGPA</p>
                                    <h3 className="text-2xl font-bold text-gray-900">{stats.avgCgpa}</h3>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-xl shadow-md text-white">
                             <p className="text-indigo-100 text-sm font-medium mb-1">Top Performer</p>
                             {stats.topPerformer && (
                                <>
                                    <h3 className="text-xl font-bold">{stats.topPerformer.name}</h3>
                                    <p className="text-sm opacity-90 mt-1">CGPA: {stats.topPerformer.cgpa.toFixed(2)}</p>
                                </>
                             )}
                        </div>
                    </div>
                    {/* Reuse Student List for Overview */}
                    <div className="mt-8">
                        <StudentList students={students} />
                    </div>
                </div>
            );
        case 'students':
            return (
                <div className="space-y-4 animate-fade-in">
                    <div className="flex justify-end">
                        <button 
                            onClick={() => setShowAddModal(true)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
                        >
                            <UserPlus className="w-4 h-4" /> Add Student
                        </button>
                    </div>
                    <StudentList students={students} />
                </div>
            );
        case 'analysis':
            return <AnalysisDashboard students={students} />;
        case 'tools':
            return <ToolsSection students={students} />;
        default:
            return <div>Not found</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        departmentName={DEPARTMENT_INFO.name}
      />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen">
        <header className="mb-8 flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-gray-800 capitalize">
                    {currentView === 'dashboard' ? 'Department Dashboard' : 
                     currentView === 'students' ? 'Student Management' :
                     currentView === 'analysis' ? 'Data Analysis' : 'Academic Tools'}
                </h2>
                <p className="text-gray-500 text-sm mt-1">{DEPARTMENT_INFO.faculty} - {DEPARTMENT_INFO.year}</p>
            </div>
            <div className="hidden md:block">
                <span className="bg-white px-4 py-2 rounded-full text-sm font-medium text-gray-600 shadow-sm border border-gray-100">
                    {new Date().toLocaleDateString()}
                </span>
            </div>
        </header>
        
        {renderContent()}

        {showAddModal && (
            <AddStudentForm 
                onAdd={handleAddStudent} 
                onCancel={() => setShowAddModal(false)} 
            />
        )}
      </main>
    </div>
  );
}
