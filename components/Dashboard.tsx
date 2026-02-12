import React, { useState } from 'react';
import { Home, Users, BarChart2, Utensils, LogOut } from 'lucide-react';
import { DashboardTab } from '../types';
import FitFlix from './FitFlix';
import FitGran from './FitGran';
import Progress from './Progress';

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>(DashboardTab.FITFLIX);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row h-screen overflow-hidden">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 z-20">
        <div className="p-6">
            <span className="text-xl font-bold text-gray-900 font-heading">
                Mulheres em <span className="text-brand-600">Movimento</span>
            </span>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
            <button 
                onClick={() => setActiveTab(DashboardTab.FITFLIX)}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors font-medium ${activeTab === DashboardTab.FITFLIX ? 'bg-brand-50 text-brand-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
                <Home className="w-5 h-5 mr-3" /> FitFlix
            </button>
            <button 
                onClick={() => setActiveTab(DashboardTab.FITGRAN)}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors font-medium ${activeTab === DashboardTab.FITGRAN ? 'bg-brand-50 text-brand-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
                <Users className="w-5 h-5 mr-3" /> FitGran
            </button>
            <button 
                onClick={() => setActiveTab(DashboardTab.PROGRESS)}
                className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors font-medium ${activeTab === DashboardTab.PROGRESS ? 'bg-brand-50 text-brand-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
                <BarChart2 className="w-5 h-5 mr-3" /> Progresso
            </button>
            <button 
                className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors font-medium text-gray-600 hover:bg-gray-50`}
            >
                <Utensils className="w-5 h-5 mr-3" /> Receitas
            </button>
        </nav>

        <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3 mb-4">
                <img src="https://i.pravatar.cc/150?u=me" className="w-10 h-10 rounded-full bg-gray-200" alt="Profile" />
                <div>
                    <p className="text-sm font-bold text-gray-900">Ana Souza</p>
                    <p className="text-xs text-brand-600">Plano Premium</p>
                </div>
            </div>
            <button onClick={onLogout} className="w-full flex items-center justify-center px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
                <LogOut className="w-4 h-4 mr-2" /> Sair
            </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden bg-white px-4 py-3 border-b border-gray-200 flex items-center justify-between sticky top-0 z-30">
         <span className="text-lg font-bold text-gray-900 font-heading">
            Mulheres em <span className="text-brand-600">Movimento</span>
         </span>
         <img src="https://i.pravatar.cc/150?u=me" className="w-8 h-8 rounded-full bg-gray-200" alt="Profile" />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto bg-gray-50 scroll-smooth">
        {activeTab === DashboardTab.FITFLIX && <FitFlix />}
        {activeTab === DashboardTab.FITGRAN && <FitGran />}
        {activeTab === DashboardTab.PROGRESS && <Progress />}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around py-3 pb-safe z-40">
        <button onClick={() => setActiveTab(DashboardTab.FITFLIX)} className={`flex flex-col items-center ${activeTab === DashboardTab.FITFLIX ? 'text-brand-600' : 'text-gray-400'}`}>
            <Home className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium">Treinos</span>
        </button>
        <button onClick={() => setActiveTab(DashboardTab.FITGRAN)} className={`flex flex-col items-center ${activeTab === DashboardTab.FITGRAN ? 'text-brand-600' : 'text-gray-400'}`}>
            <Users className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium">Comunidade</span>
        </button>
        <button onClick={() => setActiveTab(DashboardTab.PROGRESS)} className={`flex flex-col items-center ${activeTab === DashboardTab.PROGRESS ? 'text-brand-600' : 'text-gray-400'}`}>
            <BarChart2 className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium">Progresso</span>
        </button>
      </nav>
    </div>
  );
};

export default Dashboard;