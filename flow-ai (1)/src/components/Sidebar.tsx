import React from 'react';
import { useApp } from '../context/AppContext';
import flowAiLogo from '../assets/images/flow_ai_icon_1784979923657.jpg';
import {
  LayoutDashboard,
  CheckSquare,
  BookOpen,
  FileText,
  Target,
  CheckCircle2,
  MessageSquare,
  Calendar as CalendarIcon,
  TrendingUp,
  Bot,
  CreditCard,
  User,
  Sparkles,
  Megaphone,
  X,
  Menu,
} from 'lucide-react';

interface SidebarProps {
  activeTab?: string;
  onSelectTab?: (tab: string) => void;
  activeView?: string;
  onSelectView?: (view: string) => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  onOpenMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  activeView,
  onSelectView,
  isMobileOpen = false,
  onCloseMobile,
  onOpenMobile,
}) => {
  const { currentUser, tasks, submissions } = useApp();

  const currentTab = activeTab || activeView || 'dashboard';
  const handleSelect = (tab: string) => {
    if (onSelectTab) onSelectTab(tab);
    if (onSelectView) onSelectView(tab);
    if (onCloseMobile) onCloseMobile();
  };

  const pendingTaskCount = tasks.filter((t) => !t.isCompleted && t.userId === currentUser.id).length;
  const pendingEvaluationCount = submissions.filter((s) => s.status === 'pending').length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: pendingTaskCount > 0 ? pendingTaskCount : null },
    { id: 'classes', label: 'My Classes', icon: BookOpen },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'notes', label: 'Notes & Files', icon: FileText },
    { id: 'assignments', label: 'Assignments', icon: Target, badge: currentUser.role === 'teacher' && pendingEvaluationCount > 0 ? `${pendingEvaluationCount} eval` : null },
    { id: 'quizzes', label: 'Quizzes', icon: CheckCircle2 },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Bot, isAi: true },
    { id: 'subscription', label: 'Subscription & PKR', icon: CreditCard },
    { id: 'profile', label: 'Profile & Settings', icon: User },
  ];

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="w-64 bg-white/90 backdrop-blur-md border border-pink-200/50 rounded-3xl flex flex-col justify-between py-5 px-3 shrink-0 h-[calc(100vh-85px)] sticky top-[80px] overflow-y-auto hidden md:flex shadow-2xs">
        {/* Upper Navigation Links */}
        <div className="space-y-1">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-pink-600/90 font-sans">
            Main Workspace
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-pink-50 to-purple-50 text-pink-800 border border-pink-200/80 shadow-2xs'
                    : 'text-slate-600 hover:bg-pink-50/50 hover:text-pink-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive
                        ? 'text-pink-600'
                        : item.isAi
                        ? 'text-purple-500 animate-pulse'
                        : 'text-slate-400'
                    }`}
                  />
                  <span className={isActive ? 'font-serif font-semibold text-slate-900' : ''}>{item.label}</span>
                </div>

                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-pink-100 text-pink-700 border border-pink-200/80">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Promo Box for AI Features */}
        <div className="pt-4 border-t border-pink-100/80 mt-4">
          <div className="p-4 rounded-2xl bg-gradient-to-tr from-pink-500 via-rose-400 to-purple-600 text-white shadow-md shadow-pink-200/60 relative overflow-hidden">
            <div className="absolute -right-3 -bottom-3 w-16 h-16 rounded-full bg-white/10 blur-sm"></div>
            <div className="flex items-center gap-1.5 text-xs font-serif font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Flow AI Engine</span>
            </div>
            <p className="text-[11px] text-pink-100 leading-snug mb-3">
              Auto-grade assignments, check quizzes, and generate study plans using Gemini.
            </p>
            <button
              onClick={() => handleSelect('ai-assistant')}
              className="w-full py-1.5 px-3 rounded-xl bg-white text-pink-700 text-[11px] font-bold hover:bg-pink-50 transition-all text-center cursor-pointer shadow-2xs"
            >
              Launch AI Assistant →
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Slide-Over Navigation Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Dark Blur Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={onCloseMobile}
          />

          {/* Slide-out Side Navigation Panel */}
          <aside className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between py-5 px-4 overflow-y-auto z-10 animate-in slide-in-from-left duration-200 border-r border-pink-200/60">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-pink-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-pink-500 via-rose-400 to-purple-600 flex items-center justify-center text-white p-0.5 shadow-xs border border-pink-200">
                    <img src={flowAiLogo} alt="Flow AI Logo" className="w-full h-full object-cover rounded-[12px]" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <span className="font-serif font-bold text-lg tracking-tight text-slate-900">
                      Flow <span className="text-pink-600 font-normal italic">AI</span> Menu
                    </span>
                    <p className="text-[10px] text-slate-400 font-medium">Mobile Navigation Bar</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  className="p-2 rounded-2xl bg-slate-100 hover:bg-pink-100 text-slate-500 hover:text-pink-700 transition-colors cursor-pointer"
                  title="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Main Menu Label */}
              <div className="px-2 pb-2 text-[10px] font-bold uppercase tracking-widest text-pink-600 font-sans">
                Main Workspace
              </div>

              {/* Mobile Navigation Links */}
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-pink-50 to-purple-50 text-pink-800 border border-pink-200/90 shadow-2xs'
                          : 'text-slate-700 hover:bg-pink-50/60 hover:text-pink-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className={`w-4 h-4 ${
                            isActive
                              ? 'text-pink-600'
                              : item.isAi
                              ? 'text-purple-500 animate-pulse'
                              : 'text-slate-400'
                          }`}
                        />
                        <span className={isActive ? 'font-serif font-bold text-slate-900' : ''}>
                          {item.label}
                        </span>
                      </div>

                      {item.badge && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-pink-100 text-pink-700 border border-pink-200">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Footer Promo */}
            <div className="pt-4 border-t border-pink-100 mt-4">
              <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-pink-500 via-rose-400 to-purple-600 text-white shadow-md relative overflow-hidden">
                <div className="flex items-center gap-1.5 text-xs font-serif font-bold mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Flow AI Assistant</span>
                </div>
                <p className="text-[10px] text-pink-100 leading-snug mb-2">
                  Gemini auto-grader & study helper.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelect('ai-assistant')}
                  className="w-full py-1.5 px-3 rounded-xl bg-white text-pink-700 text-[11px] font-bold hover:bg-pink-50 transition-all text-center cursor-pointer shadow-2xs"
                >
                  Open AI Assistant →
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-pink-200/80 px-2 py-1.5 shadow-lg flex items-center justify-around">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className={`flex flex-col items-center justify-center px-3 py-1 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
            currentTab === 'dashboard'
              ? 'text-pink-600 bg-pink-50/80 border border-pink-200/80'
              : 'text-slate-500 hover:text-pink-600'
          }`}
        >
          <LayoutDashboard className="w-5 h-5 mb-0.5" />
          <span>Dashboard</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelect('tasks')}
          className={`flex flex-col items-center justify-center px-3 py-1 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
            currentTab === 'tasks'
              ? 'text-pink-600 bg-pink-50/80 border border-pink-200/80'
              : 'text-slate-500 hover:text-pink-600'
          }`}
        >
          <CheckSquare className="w-5 h-5 mb-0.5" />
          <span>Tasks</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelect('classes')}
          className={`flex flex-col items-center justify-center px-3 py-1 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
            currentTab === 'classes'
              ? 'text-pink-600 bg-pink-50/80 border border-pink-200/80'
              : 'text-slate-500 hover:text-pink-600'
          }`}
        >
          <BookOpen className="w-5 h-5 mb-0.5" />
          <span>Classes</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelect('notes')}
          className={`flex flex-col items-center justify-center px-3 py-1 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
            currentTab === 'notes'
              ? 'text-pink-600 bg-pink-50/80 border border-pink-200/80'
              : 'text-slate-500 hover:text-pink-600'
          }`}
        >
          <FileText className="w-5 h-5 mb-0.5" />
          <span>Notes</span>
        </button>

        <button
          type="button"
          onClick={onOpenMobile ? onOpenMobile : onCloseMobile}
          className="flex flex-col items-center justify-center px-3 py-1 rounded-xl text-[10px] font-bold text-pink-700 bg-pink-50 hover:bg-pink-100 border border-pink-200 transition-all cursor-pointer"
        >
          <Menu className="w-5 h-5 mb-0.5 text-pink-600" />
          <span>All Menu</span>
        </button>
      </nav>
    </>
  );
};
