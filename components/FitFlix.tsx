import React from 'react';
import { Play, Clock, BarChart } from 'lucide-react';
import { Workout } from '../types';

const trendingWorkouts: Workout[] = [
  { id: '1', title: 'GAP: Glúteos, Abdômen e Pernas', duration: '45 min', level: 'Intermediário', category: 'Força', image: 'https://picsum.photos/400/225?random=1' },
  { id: '2', title: 'Yoga Matinal para Energia', duration: '20 min', level: 'Iniciante', category: 'Flexibilidade', image: 'https://picsum.photos/400/225?random=2' },
  { id: '3', title: 'HIIT Queima Gordura', duration: '30 min', level: 'Avançado', category: 'Cardio', image: 'https://picsum.photos/400/225?random=3' },
  { id: '4', title: 'Dança Fitness Anos 90', duration: '40 min', level: 'Todos', category: 'Dança', image: 'https://picsum.photos/400/225?random=4' },
];

const continueWatching: Workout[] = [
  { id: '5', title: 'Desafio 21 Dias - Dia 04', duration: '25 min', level: 'Intermediário', category: 'Desafio', image: 'https://picsum.photos/400/225?random=5' },
];

const WorkoutCard: React.FC<{ workout: Workout, large?: boolean }> = ({ workout, large = false }) => (
  <div className={`relative flex-shrink-0 cursor-pointer group transition-transform hover:scale-105 duration-300 ${large ? 'w-80' : 'w-64'}`}>
    <div className="relative rounded-lg overflow-hidden shadow-lg aspect-video">
      <img src={workout.image} alt={workout.title} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border border-white">
          <Play className="w-6 h-6 text-white fill-white ml-1" />
        </div>
      </div>
      <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 backdrop-blur rounded text-xs text-white font-medium">
        {workout.duration}
      </div>
    </div>
    <div className="mt-2 px-1">
      <h4 className="text-white font-medium truncate">{workout.title}</h4>
      <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
        <span className="flex items-center"><BarChart className="w-3 h-3 mr-1" /> {workout.level}</span>
        <span>•</span>
        <span>{workout.category}</span>
      </div>
    </div>
  </div>
);

const FitFlix: React.FC = () => {
  return (
    <div className="bg-[#141414] min-h-full text-white pb-20">
      {/* Featured Hero */}
      <div className="relative h-[60vh] w-full">
        <img 
          src="https://picsum.photos/1920/1080?random=10" 
          className="w-full h-full object-cover opacity-60"
          alt="Featured Workout"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full md:w-2/3">
          <span className="text-brand-500 font-bold tracking-widest uppercase text-sm mb-2 block">Novidade da Semana</span>
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-4 leading-none">Pilates Power <br />Definition</h1>
          <p className="text-gray-300 text-lg mb-6 line-clamp-2">
            Um programa intenso desenhado para tonificar e definir sem impacto. Conecte corpo e mente enquanto esculpe sua melhor versão.
          </p>
          <div className="flex gap-4">
            <button className="px-8 py-3 bg-white text-black font-bold rounded flex items-center hover:bg-gray-200 transition-colors">
              <Play className="w-5 h-5 mr-2 fill-black" /> Assistir
            </button>
            <button className="px-8 py-3 bg-gray-600/60 backdrop-blur text-white font-bold rounded flex items-center hover:bg-gray-600/80 transition-colors">
              <Clock className="w-5 h-5 mr-2" /> Minha Lista
            </button>
          </div>
        </div>
      </div>

      <div className="px-8 md:px-16 -mt-10 relative z-10 space-y-12">
        {/* Section 1 */}
        <section>
          <h3 className="text-xl font-bold mb-4 text-gray-100">Continuar Assistindo</h3>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
            {continueWatching.map(w => (
              <div key={w.id} className="relative flex-shrink-0 cursor-pointer group transition-transform hover:scale-105 duration-300 w-80">
                 <div className="relative rounded-lg overflow-hidden shadow-lg aspect-video border-2 border-brand-600/50">
                    <img src={w.image} alt={w.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="w-12 h-12 text-white/80 fill-white" />
                    </div>
                    {/* Progress Bar */}
                    <div className="absolute bottom-0 left-0 h-1 bg-gray-700 w-full">
                        <div className="h-full bg-red-600 w-2/3"></div>
                    </div>
                 </div>
                 <div className="mt-2">
                    <h4 className="text-gray-200 font-medium">Temporada 1: Ep 4</h4>
                 </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2 */}
        <section>
          <h3 className="text-xl font-bold mb-4 text-gray-100">Em Alta no FitFlix 🔥</h3>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
            {trendingWorkouts.map(w => <WorkoutCard key={w.id} workout={w} />)}
            {trendingWorkouts.map(w => <WorkoutCard key={`${w.id}-dup`} workout={{...w, id: `${w.id}-dup`}} />)}
          </div>
        </section>

        {/* Section 3 */}
        <section>
          <h3 className="text-xl font-bold mb-4 text-gray-100">Yoga & Mobilidade 🧘‍♀️</h3>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
            {trendingWorkouts.reverse().map(w => <WorkoutCard key={`${w.id}-rev`} workout={w} />)}
          </div>
        </section>
      </div>
    </div>
  );
};

export default FitFlix;