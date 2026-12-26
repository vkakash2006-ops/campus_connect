import { useState } from 'react';
import { Send } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { INITIAL_MESSAGES } from '../../utils/mockData';
import { getInitials } from '../../utils/helpers';
import { useToast } from '../../context/ToastContext';

export default function MessagesPage() {
  const toast = useToast();
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [selectedId, setSelectedId] = useState(INITIAL_MESSAGES[0].id);
  const [replyText, setReplyText] = useState('');

  const activeMessage = messages.find((m) => m.id === selectedId) || messages[0];

  const handleReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    toast.success(`Reply sent to ${activeMessage.sender}.`);
    setReplyText('');
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Messages</h2>
        <p className="text-sm text-slate-500">
          Campus inbox for announcements, approvals, and direct queries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-1" bodyClassName="p-2">
          <div className="divide-y divide-slate-100">
            {messages.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setSelectedId(m.id);
                  setMessages((prev) =>
                    prev.map((item) => (item.id === m.id ? { ...item, unread: false } : item))
                  );
                }}
                className={`w-full text-left p-3.5 rounded-xl transition-colors cursor-pointer ${
                  selectedId === m.id ? 'bg-blue-50' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900 truncate">{m.sender}</span>
                  <span className="text-[11px] text-slate-400 shrink-0">{m.time}</span>
                </div>
                <p className="text-xs font-medium text-blue-600 truncate mt-0.5">{m.subject}</p>
                <p className="text-xs text-slate-500 truncate mt-0.5">{m.preview}</p>
              </button>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-2">
          {activeMessage && (
            <div className="flex flex-col h-full justify-between space-y-6">
              <div>
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                    {getInitials(activeMessage.sender)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{activeMessage.subject}</h3>
                    <p className="text-xs text-slate-500">
                      From {activeMessage.sender} ({activeMessage.role}) &bull; {activeMessage.time}
                    </p>
                  </div>
                </div>
                <div className="py-5 text-sm text-slate-700 leading-relaxed">
                  {activeMessage.preview}
                </div>
              </div>

              <form onSubmit={handleReply} className="pt-4 border-t border-slate-100 space-y-3">
                <textarea
                  rows={3}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Reply to ${activeMessage.sender}...`}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
                />
                <div className="flex justify-end">
                  <Button type="submit">
                    <Send className="w-4 h-4" />
                    Send Reply
                  </Button>
                </div>
              </form>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
