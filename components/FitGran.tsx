import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Image as ImageIcon, Send } from 'lucide-react';
import { SocialPost } from '../types';

const mockPosts: SocialPost[] = [
  {
    id: '1',
    user: 'Marina Silva',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    image: 'https://picsum.photos/600/600?random=20',
    likes: 124,
    description: 'Mais um treino pago! 💪 A aula de HIIT de hoje quase me matou, mas a sensação pós-treino é impagável. Quem mais já treinou hoje?',
    timeAgo: '2h'
  },
  {
    id: '2',
    user: 'Carla Dias',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    image: 'https://picsum.photos/600/800?random=21',
    likes: 89,
    description: 'Fiz a receita da panqueca de banana do módulo de Nutrição e ficou SURREAL de bom! 🥞😋',
    timeAgo: '5h'
  }
];

const FitGran: React.FC = () => {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    const newLiked = new Set(likedPosts);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
    }
    setLikedPosts(newLiked);
  };

  return (
    <div className="max-w-xl mx-auto py-8 px-4 pb-24">
      {/* Create Post Input */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8">
        <div className="flex gap-4">
          <img src="https://i.pravatar.cc/150?u=me" alt="Eu" className="w-10 h-10 rounded-full bg-gray-200" />
          <div className="flex-1">
            <input 
              type="text" 
              placeholder="Compartilhe sua conquista de hoje..." 
              className="w-full bg-gray-50 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200"
            />
          </div>
        </div>
        <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-50">
          <button className="flex items-center text-gray-500 hover:text-brand-600 text-sm font-medium transition-colors">
            <ImageIcon className="w-4 h-4 mr-2" />
            Foto/Vídeo
          </button>
          <button className="bg-brand-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-md shadow-brand-200 hover:bg-brand-700 transition-colors flex items-center">
            Postar <Send className="w-3 h-3 ml-2" />
          </button>
        </div>
      </div>

      {/* Storiesish Area */}
      <div className="flex gap-4 overflow-x-auto no-scrollbar mb-8 pb-2">
        {['Motivação', 'Resultados', 'Receitas', 'Dúvidas'].map((tag, i) => (
            <div key={i} className="flex flex-col items-center gap-1 cursor-pointer">
                <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-brand-500 to-purple-600">
                    <div className="w-full h-full rounded-full bg-white p-[2px]">
                        <img src={`https://picsum.photos/100/100?random=${50+i}`} className="w-full h-full rounded-full object-cover" alt={tag} />
                    </div>
                </div>
                <span className="text-xs font-medium text-gray-600">{tag}</span>
            </div>
        ))}
      </div>

      {/* Feed */}
      <div className="space-y-6">
        {mockPosts.map(post => (
          <article key={post.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={post.avatar} alt={post.user} className="w-10 h-10 rounded-full border border-gray-100" />
                <div>
                  <h4 className="font-bold text-sm text-gray-900">{post.user}</h4>
                  <span className="text-xs text-gray-500">Membro Pro • {post.timeAgo}</span>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            {/* Image */}
            <div className="aspect-square bg-gray-100">
              <img src={post.image} alt="Post content" className="w-full h-full object-cover" />
            </div>

            {/* Actions */}
            <div className="p-4">
              <div className="flex items-center gap-4 mb-3">
                <button 
                  onClick={() => toggleLike(post.id)}
                  className={`transition-transform active:scale-125 ${likedPosts.has(post.id) ? 'text-red-500' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  <Heart className={`w-7 h-7 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                </button>
                <button className="text-gray-600 hover:text-gray-900">
                  <MessageCircle className="w-7 h-7" />
                </button>
                <button className="text-gray-600 hover:text-gray-900">
                  <Share2 className="w-7 h-7" />
                </button>
              </div>
              
              <div className="font-semibold text-sm mb-2">
                {likedPosts.has(post.id) ? post.likes + 1 : post.likes} curtidas
              </div>

              <div className="text-sm text-gray-800">
                <span className="font-bold mr-2">{post.user}</span>
                {post.description}
              </div>

              <button className="text-gray-400 text-sm mt-2 font-medium">
                Ver todos os 12 comentários
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default FitGran;