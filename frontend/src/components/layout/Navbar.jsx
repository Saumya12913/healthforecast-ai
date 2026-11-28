import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { systemAPI } from '../../services/api';
import { 
  Activity, Bell, LogOut, User, Shield, ChevronDown, CheckCircle, AlertTriangle, 
  Info, Clock, Sun, Moon, Globe
} from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  const { currentLang, changeLanguage, t, languages } = useLanguage();
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (user) {
      loadNotifications();
    }
  }, [user]);

  const loadNotifications = async () => {
    try {
      const res = await systemAPI.getNotifications();
      const list = res.data?.data || res.data || [];
      setNotifications(Array.isArray(list) ? list : []);
      setUnreadCount(Array.isArray(list) ? list.filter(n => !n.isRead).length : 0);
    } catch (e) {
      console.error(e);
    }
  };

  const handleMarkRead = async (id) => {
    try {
      await systemAPI.markNotificationRead(id);
      loadNotifications();
    } catch (e) {
      console.error(e);
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'DOCTOR':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
      case 'HOSPITAL_ADMIN':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      case 'RESEARCHER':
        return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20';
      case 'SYSTEM_ADMIN':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
      default:
        return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20';
    }
  };

  const currentLangObj = languages.find(l => l.code === currentLang) || languages[0];

  return (
    <header className="h-16 bg-white dark:bg-navy-900/80 backdrop-blur-md border-b border-slate-200 dark:border-white/5 sticky top-0 z-40 px-6 flex items-center justify-between transition-colors shadow-sm dark:shadow-none">
      {/* Brand & Platform Status */}
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-base tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>HealthForecast</span>
              <span className="text-emerald-700 dark:text-teal-400 text-xs px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-teal-500/10 border border-emerald-200 dark:border-teal-500/20 font-mono">AI</span>
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-medium">
              {t('brandTagline')}
            </div>
          </div>
        </Link>

        {/* Clinical Safety Status - Clean & Clinical (No technical model leakage) */}
        <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-medium text-emerald-700 dark:text-emerald-400">Clinical Risk Intelligence: Active</span>
          <span className="text-slate-300 dark:text-slate-600">•</span>
          <span>Decision Support Calibrated</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5">
        {/* Language Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => { setShowLangMenu(!showLangMenu); setShowNotifications(false); }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-navy-800/60 border border-slate-200 dark:border-white/5 hover:border-emerald-500/30 text-xs text-slate-700 dark:text-slate-300 transition-all"
            title={t('language')}
          >
            <span>{currentLangObj.flag}</span>
            <span className="font-medium hidden sm:inline">{currentLangObj.label}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {showLangMenu && (
            <div className="absolute right-0 mt-2 w-40 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-white/10 shadow-xl py-1 z-50">
              <div className="px-3 py-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-white/5">
                {t('language')}
              </div>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    changeLanguage(lang.code);
                    setShowLangMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors ${
                    currentLang === lang.code
                      ? 'bg-emerald-50 dark:bg-teal-500/10 text-emerald-700 dark:text-teal-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{lang.flag}</span>
                    <span>{lang.label}</span>
                  </span>
                  {currentLang === lang.code && <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-teal-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme Toggle Button (Light <-> Dark) */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-slate-100 dark:bg-navy-800/60 border border-slate-200 dark:border-white/5 hover:border-emerald-500/30 text-slate-700 dark:text-slate-300 transition-all"
          title={isDark ? t('lightMode') : t('darkMode')}
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform" />
          ) : (
            <Moon className="w-4 h-4 text-emerald-700 hover:-rotate-12 transition-transform" />
          )}
        </button>

        {user ? (
          <>
            {/* Notification Bell */}
            <div className="relative">
              <button 
                onClick={() => { setShowNotifications(!showNotifications); setShowLangMenu(false); }}
                className="p-2 rounded-lg bg-slate-100 dark:bg-navy-800/60 border border-slate-200 dark:border-white/5 hover:border-emerald-500/30 text-slate-700 dark:text-slate-300 transition-all relative"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Drawer */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-white/10 shadow-2xl p-4 z-50">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/5">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-emerald-600 dark:text-teal-400" />
                      <span className="font-bold text-xs text-slate-900 dark:text-white">Clinical Intelligence Alerts</span>
                    </div>
                    <span className="text-[10px] text-slate-400">{unreadCount} Unread</span>
                  </div>

                  <div className="mt-3 space-y-2 max-h-72 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="text-center py-6 text-xs text-slate-400">
                        No active clinical alerts
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div 
                          key={n._id || n.id}
                          onClick={() => handleMarkRead(n._id || n.id)}
                          className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                            n.isRead 
                              ? 'bg-slate-50 dark:bg-navy-950/40 border-slate-100 dark:border-white/5 opacity-60' 
                              : 'bg-emerald-50/50 dark:bg-navy-800/60 border-emerald-200 dark:border-teal-500/30'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-semibold text-slate-900 dark:text-white text-[11px]">{n.title}</span>
                            <span className="text-[9px] text-slate-400 flex items-center gap-1 font-mono">
                              <Clock className="w-2.5 h-2.5" />
                              {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Pill */}
            <div className="flex items-center gap-3 pl-2 sm:pl-3 border-l border-slate-200 dark:border-white/10">
              <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-navy-800 border border-emerald-200 dark:border-white/10 flex items-center justify-center text-emerald-700 dark:text-teal-300 font-bold text-xs">
                {user.fullName ? user.fullName.split(' ').map(n => n[0]).join('').slice(0, 2) : 'MD'}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold text-slate-900 dark:text-white leading-tight">{user.fullName}</div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className={`text-[9px] font-semibold px-1.5 py-0.2 rounded border uppercase tracking-wider ${getRoleBadgeColor(user.role)}`}>
                    {user.role.replace('_', ' ')}
                  </span>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={logout}
                className="p-2 rounded-lg bg-slate-100 dark:bg-navy-800/60 border border-slate-200 dark:border-white/5 hover:border-rose-500/40 hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors ml-1"
                title={t('logout')}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-3.5 py-1.5 text-xs font-medium rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};
export default Navbar;
