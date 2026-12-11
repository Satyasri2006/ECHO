import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { InkCloseIcon, InkLogoutIcon, InkMenuIcon } from '@/components/icons/HandDrawnIcons';
import { EchoRippleCanvas } from '@/components/landing/EchoRippleCanvas';
import { EchoLogo } from '@/components/ui/EchoLogo';
import { MoodToggle } from '@/components/ui/MoodToggle';
import { useAuth } from '@/context/AuthContext';
import { useEchoData } from '@/context/EchoDataContext';
import { APP_NAV_GROUPS } from './navigationConfig';

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { data, storageMode } = useEchoData();
  const navigate = useNavigate();

  const displayName = data?.profile.displayName || user?.displayName || 'Explorer';

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const renderNavContent = (onNavigate?: () => void) => (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-6 pb-4 flex items-center justify-between">
        <EchoLogo to="/app" subtitle="Personal Sanctuary" />
        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation menu"
            className="lg:hidden rounded-xl p-2 cursor-pointer"
            style={{ backgroundColor: 'var(--echo-surface-alt)' }}
          >
            <InkCloseIcon className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav aria-label="ECHO workspace navigation" className="flex-1 overflow-y-auto px-3 pb-6 space-y-5">
        {APP_NAV_GROUPS.map((group) => (
          <div key={group.section}>
            <p
              className="px-3 mb-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--echo-text-muted)' }}
            >
              {group.section}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={onNavigate}
                      className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all duration-200"
                      style={({ isActive }) =>
                        isActive
                          ? {
                              backgroundColor: 'var(--echo-pill-bg)',
                              color: 'var(--echo-text)',
                              fontWeight: 600,
                              border: '1px solid var(--echo-border-strong)',
                            }
                          : {
                              color: 'var(--echo-text-secondary)',
                              border: '1px solid transparent',
                            }
                      }
                    >
                      <Icon className="h-5 w-5 shrink-0 opacity-90" />
                      <span className="truncate">{item.label}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-4 space-y-3 border-t" style={{ borderColor: 'var(--echo-border)' }}>
        <div className="flex justify-center">
          <MoodToggle />
        </div>

        <div
          className="rounded-2xl p-3 flex items-center justify-between gap-2"
          style={{
            backgroundColor: 'var(--echo-surface-alt)',
            border: '1px solid var(--echo-border)',
          }}
        >
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{displayName}</p>
            <p className="text-xs truncate" style={{ color: 'var(--echo-text-muted)' }}>
              {storageMode === 'supabase' ? 'Synced to your account' : 'Personal space'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            title="Leave workspace"
            aria-label="Leave workspace"
            className="rounded-xl p-2 transition-opacity hover:opacity-75 cursor-pointer"
            style={{ color: 'var(--echo-text-secondary)' }}
          >
            <InkLogoutIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen flex flex-col lg:flex-row">
      {/* Interactive moving rippling canvas present across dashboard & all workspace pages */}
      <EchoRippleCanvas />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:px-4 focus:py-2 focus:text-sm"
        style={{ backgroundColor: 'var(--echo-primary)', color: 'var(--echo-primary-ink)' }}
      >
        Skip to content
      </a>

      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:block relative z-10 w-72 shrink-0 border-r sticky top-0 h-screen backdrop-blur-md"
        style={{
          backgroundColor: 'var(--echo-surface)',
          borderColor: 'var(--echo-border)',
        }}
      >
        {renderNavContent()}
      </aside>

      {/* Mobile Header */}
      <header
        className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'var(--echo-surface)',
          borderColor: 'var(--echo-border)',
        }}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="rounded-xl p-2 cursor-pointer"
            style={{
              backgroundColor: 'var(--echo-surface-alt)',
              border: '1px solid var(--echo-border)',
            }}
          >
            <InkMenuIcon className="h-5 w-5" />
          </button>
          <EchoLogo to="/app" size="sm" />
        </div>
        <MoodToggle compact />
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 backdrop-blur-xs"
            style={{ backgroundColor: 'rgba(10, 15, 28, 0.45)' }}
            onClick={() => setMobileOpen(false)}
          />
          <aside
            className="relative z-10 w-80 max-w-[85vw] h-full border-r shadow-xl backdrop-blur-md"
            style={{
              backgroundColor: 'var(--echo-surface)',
              borderColor: 'var(--echo-border)',
            }}
          >
            {renderNavContent(() => setMobileOpen(false))}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main id="main-content" className="relative z-10 flex-1 min-w-0">
        <div className="mx-auto max-w-5xl px-4 sm:px-8 py-6 sm:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
