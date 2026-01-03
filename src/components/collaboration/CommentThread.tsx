import React, { useState } from 'react';
import { MessageSquare, Send, Check, X } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
interface Comment {
  id: string;
  user: string;
  avatar: string;
  text: string;
  timestamp: string;
  resolved: boolean;
}
export function CommentThread() {
  const [comments, setComments] = useState<Comment[]>([{
    id: '1',
    user: 'Sarah Smith',
    avatar: 'https://i.pravatar.cc/150?u=2',
    text: 'Should we make this question required?',
    timestamp: '2 hours ago',
    resolved: false
  }, {
    id: '2',
    user: 'Mike Johnson',
    avatar: 'https://i.pravatar.cc/150?u=3',
    text: "Good point. Yes, let's update it.",
    timestamp: '1 hour ago',
    resolved: false
  }]);
  const [newComment, setNewComment] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const handleAddComment = () => {
    if (!newComment.trim()) return;
    const comment: Comment = {
      id: Math.random().toString(),
      user: 'You',
      avatar: 'https://i.pravatar.cc/150?u=1',
      text: newComment,
      timestamp: 'Just now',
      resolved: false
    };
    setComments([...comments, comment]);
    setNewComment('');
  };
  const toggleResolved = (id: string) => {
    setComments(comments.map(c => c.id === id ? {
      ...c,
      resolved: !c.resolved
    } : c));
  };
  return <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className={`p-2 rounded-full hover:bg-gray-100 relative ${comments.length > 0 ? 'text-[#00a368]' : 'text-gray-400'}`}>
        <MessageSquare className="h-5 w-5" />
        {comments.length > 0 && <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center border-2 border-white">
            {comments.filter(c => !c.resolved).length}
          </span>}
      </button>

      {isOpen && <div className="absolute right-0 top-10 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50 animate-in fade-in zoom-in-95 duration-200">
          <div className="p-3 border-b bg-gray-50 flex justify-between items-center rounded-t-lg">
            <h3 className="font-medium text-gray-900">Comments</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-80 overflow-y-auto p-3 space-y-4">
            {comments.length === 0 ? <div className="text-center py-8 text-gray-500 text-sm">
                No comments yet. Start a discussion!
              </div> : comments.map(comment => <div key={comment.id} className={`flex gap-3 ${comment.resolved ? 'opacity-60' : ''}`}>
                  <Avatar src={comment.avatar} alt={comment.user} size="sm" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <span className="text-sm font-medium text-gray-900">
                        {comment.user}
                      </span>
                      <span className="text-xs text-gray-500">
                        {comment.timestamp}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mt-1">{comment.text}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={() => toggleResolved(comment.id)} className={`text-xs flex items-center gap-1 ${comment.resolved ? 'text-green-600' : 'text-gray-500 hover:text-gray-700'}`}>
                        <Check className="h-3 w-3" />
                        {comment.resolved ? 'Resolved' : 'Resolve'}
                      </button>
                    </div>
                  </div>
                </div>)}
          </div>

          <div className="p-3 border-t bg-gray-50 rounded-b-lg">
            <div className="flex gap-2">
              <input type="text" value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="Add a comment..." className="flex-1 text-sm border-gray-300 rounded-md focus:ring-[#00a368] focus:border-[#00a368]" onKeyDown={e => e.key === 'Enter' && handleAddComment()} />
              <Button size="sm" onClick={handleAddComment} disabled={!newComment.trim()}>
                <Send className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>}
    </div>;
}
