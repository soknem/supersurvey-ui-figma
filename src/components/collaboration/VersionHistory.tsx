import React from 'react';
import { History, RotateCcw, GitCommit } from 'lucide-react';
import { Dialog } from '../ui/Dialog';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
interface VersionHistoryProps {
  isOpen: boolean;
  onClose: () => void;
}
export function VersionHistory({
  isOpen,
  onClose
}: VersionHistoryProps) {
  const versions = [{
    id: 'v3',
    version: 'Current Version',
    user: 'You',
    avatar: 'https://i.pravatar.cc/150?u=1',
    time: 'Just now',
    changes: 'Updated Q3 validation rules',
    current: true
  }, {
    id: 'v2',
    version: 'Version 2.0',
    user: 'Sarah Smith',
    avatar: 'https://i.pravatar.cc/150?u=2',
    time: '2 hours ago',
    changes: 'Added 3 new questions and logic',
    current: false
  }, {
    id: 'v1',
    version: 'Version 1.0',
    user: 'You',
    avatar: 'https://i.pravatar.cc/150?u=1',
    time: 'Yesterday',
    changes: 'Initial survey creation',
    current: false
  }];
  return <Dialog isOpen={isOpen} onClose={onClose} title="Version History">
      <div className="space-y-6">
        <div className="relative pl-6 border-l-2 border-gray-200 space-y-8">
          {versions.map(version => <div key={version.id} className="relative">
              {/* Timeline dot */}
              <div className={`absolute -left-[31px] top-1 h-4 w-4 rounded-full border-2 border-white ${version.current ? 'bg-[#00a368]' : 'bg-gray-400'}`}></div>

              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className={`text-sm font-bold ${version.current ? 'text-[#00a368]' : 'text-gray-900'}`}>
                      {version.version}
                    </h4>
                    {version.current && <span className="px-2 py-0.5 bg-green-100 text-green-800 text-[10px] rounded-full font-medium">
                        Live
                      </span>}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {version.changes}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <Avatar src={version.avatar} alt={version.user} size="sm" className="h-5 w-5" />
                    <span className="text-xs text-gray-500">
                      {version.user} • {version.time}
                    </span>
                  </div>
                </div>

                {!version.current && <Button variant="outline" size="sm" className="text-xs h-8">
                    <RotateCcw className="h-3 w-3 mr-1" />
                    Restore
                  </Button>}
              </div>
            </div>)}
        </div>

        <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-500 flex items-start gap-2">
          <History className="h-4 w-4 mt-0.5 flex-shrink-0" />
          <p>
            Restoring an older version will create a new version on top of the
            current one. No data will be lost.
          </p>
        </div>
      </div>
    </Dialog>;
}
