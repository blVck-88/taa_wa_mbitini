import React from 'react';
import { router, usePage } from '@inertiajs/react';
import { ThumbsUp, Heart, Star } from 'lucide-react';

export default function ReactionButtons({ modelId, modelType, reactions, userReactions = [] }) {
    const { auth } = usePage().props;
    const isLoggedIn = auth.user !== null;

    // Aggregate reaction counts
    const reactionCounts = reactions.reduce((acc, reaction) => {
        acc[reaction.type] = (acc[reaction.type] || 0) + 1;
        return acc;
    }, {});

    const hasReacted = (type) => userReactions.includes(type);

    const toggleReaction = (type) => {
        if (!isLoggedIn) {
            alert('Please log in to leave a reaction.');
            return;
        }

        router.post(route('reactions.toggle'), {
            reactionable_id: modelId,
            reactionable_type: modelType,
            type: type
        }, {
            preserveScroll: true,
            preserveState: true
        });
    };

    const reactionTypes = [
        { type: 'like', icon: ThumbsUp, label: 'Like', color: 'text-blue-600', activeBg: 'bg-blue-50 border-blue-200' },
        { type: 'heart', icon: Heart, label: 'Heart', color: 'text-red-500', activeBg: 'bg-red-50 border-red-200' },
        { type: 'star', icon: Star, label: 'Star', color: 'text-yellow-500', activeBg: 'bg-yellow-50 border-yellow-200' },
    ];

    return (
        <div className="flex gap-3">
            {reactionTypes.map(({ type, icon: Icon, label, color, activeBg }) => {
                const count = reactionCounts[type] || 0;
                const active = hasReacted(type);

                return (
                    <button
                        key={type}
                        onClick={() => toggleReaction(type)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-colors ${
                            active 
                                ? `${activeBg} ${color} border-current` 
                                : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                        }`}
                        title={active ? `Remove ${label}` : label}
                    >
                        <Icon size={18} className={active ? 'fill-current' : ''} />
                        <span className="font-medium">{count}</span>
                    </button>
                );
            })}
        </div>
    );
}
