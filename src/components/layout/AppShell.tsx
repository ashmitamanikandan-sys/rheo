import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Activity,
  BookOpen,
  Compass,
  FileSpreadsheet,
  FlaskConical,
  GraduationCap,
  Home,
  Maximize2,
  Menu,
  Minimize2,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Ruler,
  Search,
  Settings,
  Sigma,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { BrandMark } from './BrandMark';
import { CommandPalette } from './CommandPalette';
import { SpectralBackdrop } from './SpectralBackdrop';

const NAV_GROUPS = [
  {
    label: 'Learn',
    items: [
      { to: '/', label: 'Home', icon: Home },
      { to: '/academy', label: 'Academy', icon: BookOpen },
      { to: '/derivations', label: 'Derivations', icon: Sigma },
      { to: '/problems', label: 'Problem Lab', icon: FlaskConical },
    ],
  },
  {
    label: 'Reference',
    items: [
      { to: '/formulas', label: 'Formula Atlas', icon: Compass },
      { to: '/units', label: 'Unit Atlas', icon: Ruler },
      { to: '/examination', label: 'Examination', icon: GraduationCap },
    ],
  },
  {
    label: 'Study',
    items: [
      { to: '/revision', label: 'Revision', icon: RotateCcw },
      { to: '/notebook', label: 'Notebook', icon: NotebookPen },
      { to: '/overview', label: 'Study Overview', icon: Activity },
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

export const AppShell: React.FC = () => {
  const { userState } = useAppState();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [windowFullscreen, setWindowFullscreen] = useState(false);

  useEffect(() => {
    setFocusMode(userState.settings.focusModeDefault);
  }, [userState.settings.focusModeDefault]);

  useEffect(() => {
    const bridge = window.rheoDesktop;
    if (bridge?.isElectron) {
      void bridge.getFullscreen().then(setWindowFullscreen);
      return bridge.onFullscreenChange((fs) => setWindowFullscreen(fs));
    }
    const onFsChange = () => setWindowFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleWindowFullscreen = async () => {
    const bridge = window.rheoDesktop;
    if (bridge?.isElectron) {
      const next = await bridge.toggleFullscreen();
      setWindowFullscreen(next);
      return;
    }
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      await document.exitFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (isEditableTarget(e.target)) return;
      if (e.key === 'f' || e.key === 'F') {
        if (!e.ctrlKey && !e.metaKey && !e.altKey) {
          setFocusMode((v) => !v);
        }
      } else if (e.key === 'F11' && !window.rheoDesktop?.isElectron) {
        e.preventDefault();
        void toggleWindowFullscreen();
      } else if (e.key === 'Escape' && focusMode) {
        setFocusMode(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [focusMode]);

  const isLessonRoute = location.pathname.startsWith('/lesson/');

  return (
    <div className={`app-shell ${windowFullscreen ? 'is-fullscreen' : ''}`}>
      <SpectralBackdrop />
      {!focusMode && (
        <aside
          aria-label="Primary navigation"
          className={`app-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
        >
          <div className="sidebar-header">
            <NavLink to="/" aria-label="rheo. home">
              <BrandMark compact={collapsed} />
            </NavLink>
            <button
              type="button"
              className="btn btn-ghost icon-btn"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            </button>
          </div>

          <nav className="sidebar-nav">
            {NAV_GROUPS.map((group) => (
              <div key={group.label}>
                {!collapsed && <div className="nav-section-label">{group.label}</div>}
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                      title={collapsed ? item.label : undefined}
                    >
                      <Icon size={16} style={{ flexShrink: 0 }} />
                      {!collapsed && <span>{item.label}</span>}
                    </NavLink>
                  );
                })}
              </div>
            ))}
          </nav>

          {!collapsed && (
            <div
              style={{
                padding: '12px 14px',
                borderTop: '1px solid var(--border-subtle)',
                fontSize: '11.5px',
                color: 'var(--text-muted)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileSpreadsheet size={13} />
                <span>Samacheer XII · Vol I</span>
              </div>
              <div className="mono-label" style={{ marginTop: '3px', fontSize: '10.5px' }}>
                Units 1–2 ready · local-first
              </div>
            </div>
          )}
        </aside>
      )}

      <div className="app-main">
        <header className="app-topbar no-print">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
            {!focusMode && (
              <button
                type="button"
                className="btn btn-ghost icon-btn mobile-only-btn"
                onClick={() => setMobileOpen((m) => !m)}
                aria-label="Toggle navigation menu"
              >
                <Menu size={16} />
              </button>
            )}
            {focusMode && (
              <NavLink to="/" aria-label="rheo. home">
                <BrandMark />
              </NavLink>
            )}
            <span className="mono-label" style={{ whiteSpace: 'nowrap' }}>
              TN Class XII Physics · Vol I
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              className="btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Open universal search (Ctrl+K)"
              style={{ minWidth: '170px', justifyContent: 'space-between', color: 'var(--text-secondary)' }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                <Search size={14} />
                <span>Search</span>
              </span>
              <span className="mono-label" style={{ fontSize: '10.5px' }}>
                Ctrl+K
              </span>
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => void toggleWindowFullscreen()}
              aria-label={windowFullscreen ? 'Exit fullscreen (F11)' : 'Enter fullscreen (F11)'}
              title={windowFullscreen ? 'Exit fullscreen (F11)' : 'Enter fullscreen (F11)'}
            >
              {windowFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              <span>{windowFullscreen ? 'Exit F11' : 'F11'}</span>
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => setFocusMode((v) => !v)}
              aria-label={focusMode ? 'Exit focus mode (Esc)' : 'Enter focus mode (F)'}
              title={focusMode ? 'Exit focus mode (Esc)' : 'Enter focus mode (F)'}
            >
              {focusMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              <span>{focusMode ? 'Exit Focus' : 'Focus'}</span>
            </button>
          </div>
        </header>

        <main className={`app-content ${isLessonRoute ? 'lesson-wide' : ''}`}>
          <Outlet />
        </main>
      </div>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};
