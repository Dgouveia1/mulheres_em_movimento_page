import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Trophy, Calendar, Target, Activity } from 'lucide-react';

const data = [
  { name: 'Jan', weight: 68 },
  { name: 'Fev', weight: 67 },
  { name: 'Mar', weight: 66.5 },
  { name: 'Abr', weight: 65 },
  { name: 'Mai', weight: 64.2 },
  { name: 'Jun', weight: 63.5 },
];

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
    <div>
      <p className="text-sm text-gray-500 font-medium mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
    </div>
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
      {icon}
    </div>
  </div>
);

const Progress: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4 pb-24 space-y-8">
      <div className="flex items-center justify-between mb-2">
        <div>
           <h2 className="text-2xl font-bold text-gray-900 font-heading">Meu Progresso</h2>
           <p className="text-gray-500">Continue firme! Você está indo super bem.</p>
        </div>
        <div className="bg-brand-50 text-brand-700 px-4 py-2 rounded-full font-bold text-sm flex items-center">
            <Trophy className="w-4 h-4 mr-2" />
            Nível 3: Musa Fitness
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Treinos no Mês" 
          value="12" 
          icon={<Calendar className="text-brand-600 w-6 h-6" />} 
          color="bg-brand-100" 
        />
        <StatCard 
          title="Kcal Queimadas" 
          value="3,450" 
          icon={<Activity className="text-orange-600 w-6 h-6" />} 
          color="bg-orange-100" 
        />
        <StatCard 
          title="Meta de Peso" 
          value="-4.5kg" 
          icon={<Target className="text-green-600 w-6 h-6" />} 
          color="bg-green-100" 
        />
      </div>

      {/* Main Chart */}
      <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Evolução de Peso (kg)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af'}} domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="weight" stroke="#ec4899" strokeWidth={3} fillOpacity={1} fill="url(#colorWeight)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gamification Badges */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-8 text-white">
        <h3 className="text-xl font-bold mb-4">Suas Conquistas 🏆</h3>
        <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mb-2 border-2 border-white/30">
                        <Trophy className="w-8 h-8 text-yellow-300 fill-yellow-300" />
                    </div>
                    <span className="text-xs font-medium text-center text-indigo-100">7 Dias Seguidos</span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Progress;