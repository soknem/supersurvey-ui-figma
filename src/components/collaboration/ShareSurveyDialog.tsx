import React, { useState } from 'react';
import { Users, Copy, Mail, Check } from 'lucide-react';
import { Dialog } from '../ui/Dialog';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
interface ShareSurveyDialogProps {
  isOpen: boolean;
  onClose: () => void;
  surveyTitle: string;
}
export function ShareSurveyDialog({
  isOpen,
  onClose,
  surveyTitle
}: ShareSurveyDialogProps) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('editor');
  const [copied, setCopied] = useState(false);
  const teamMembers = [{
    name: 'You',
    email: 'you@example.com',
    role: 'Owner',
    avatar: 'https://i.pravatar.cc/150?u=1'
  }, {
    name: 'Sarah Smith',
    email: 'sarah@example.com',
    role: 'Editor',
    avatar: 'https://i.pravatar.cc/150?u=2'
  }, {
    name: 'Mike Johnson',
    email: 'mike@example.com',
    role: 'Viewer',
    avatar: 'https://i.pravatar.cc/150?u=3'
  }];
  const handleCopyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return <Dialog isOpen={isOpen} onClose={onClose} title={`Share "${surveyTitle}"`}>
      <div className="space-y-6">
        {/* Invite Section */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">
            Invite Team Members
          </label>
          <div className="flex gap-2">
            <div className="flex-1">
              <Input placeholder="Enter email addresses" value={email} onChange={e => setEmail(e.target.value)} icon={<Mail className="h-4 w-4 text-gray-400" />} />
            </div>
            <div className="w-32">
              <Select options={[{
              value: 'editor',
              label: 'Can Edit'
            }, {
              value: 'viewer',
              label: 'Can View'
            }, {
              value: 'admin',
              label: 'Admin'
            }]} value={role} onChange={e => setRole(e.target.value)} />
            </div>
            <Button>Invite</Button>
          </div>
        </div>

        {/* Team List */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">
            People with access
          </label>
          <div className="border rounded-lg divide-y">
            {teamMembers.map((member, index) => <div key={index} className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar src={member.avatar} alt={member.name} fallback={member.name[0]} />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {member.name}
                    </p>
                    <p className="text-xs text-gray-500">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">{member.role}</span>
                  {member.role !== 'Owner' && <button className="text-xs text-red-600 hover:underline ml-2">
                      Remove
                    </button>}
                </div>
              </div>)}
          </div>
        </div>

        {/* Copy Link */}
        <div className="pt-4 border-t">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">
              Collaboration Link
            </label>
            <span className="text-xs text-gray-500">
              Anyone with this link can view
            </span>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 bg-gray-50 border rounded-md px-3 py-2 text-sm text-gray-600 truncate">
              https://supersurvey.com/collab/x8d9s0d8s
            </div>
            <Button variant="outline" onClick={handleCopyLink}>
              {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
        </div>
      </div>
    </Dialog>;
}
