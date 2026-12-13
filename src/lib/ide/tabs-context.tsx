import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useNavigate, useRouterState } from '@tanstack/react-router';
import { fileIdForPath, HOME_FILE_ID, pathForFileId, tabForFileId } from './workspace-routes';

export type FileId = string; // e.g. "about/README.md"

export interface OpenTab {
  id: FileId;
  label: string; // basename
  path: string; // full path e.g. about/README.md
  kind: 'file';
}

interface TabsContextValue {
  tabs: OpenTab[];
  activeId: FileId | null;
  open: (tab: OpenTab) => void;
  close: (id: FileId) => void;
  activate: (id: FileId) => void;

  // panels state
  sidebarView: SidebarView;
  setSidebarView: (v: SidebarView) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
  terminalOpen: boolean;
  setTerminalOpen: (v: boolean) => void;
  paletteOpen: boolean;
  setPaletteOpen: (v: boolean) => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (v: boolean) => void;

  // status bar cursor pos
  cursor: { line: number; col: number };
  setCursor: (c: { line: number; col: number }) => void;
}

export type SidebarView = 'explorer' | 'search' | 'projects' | 'blog' | 'contact';

const TabsContext = createContext<TabsContextValue | null>(null);

export function TabsProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const initialId = fileIdForPath(pathname);

  const [tabs, setTabs] = useState<OpenTab[]>(() => [tabForFileId(initialId)]);
  const [activeId, setActiveId] = useState<FileId | null>(initialId);
  const [sidebarView, setSidebarView] = useState<SidebarView>('explorer');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [cursor, setCursor] = useState({ line: 1, col: 1 });

  const go = useCallback(
    (id: FileId) => {
      const target = pathForFileId(id);
      if (target !== pathname) {
        navigate({ to: target } as unknown as Parameters<typeof navigate>[0]);
      }
    },
    [navigate, pathname]
  );

  // URL is the source of truth: ensure the matching file is open and active.
  useEffect(() => {
    const id = fileIdForPath(pathname);
    setTabs((prev) => (prev.some((t) => t.id === id) ? prev : [...prev, tabForFileId(id)]));
    setActiveId(id);
  }, [pathname]);

  const open = useCallback(
    (tab: OpenTab) => {
      // Index files share a basename; use the route map's path-qualified label.
      const resolved = tabForFileId(tab.id);
      const nextTab = { ...tab, label: resolved.label, path: resolved.path };
      setTabs((prev) => (prev.some((t) => t.id === tab.id) ? prev : [...prev, nextTab]));
      setActiveId(tab.id);
      setMobileNavOpen(false);
      go(tab.id);
    },
    [go]
  );

  const activate = useCallback(
    (id: FileId) => {
      setTabs((prev) => (prev.some((t) => t.id === id) ? prev : [...prev, tabForFileId(id)]));
      setActiveId(id);
      setMobileNavOpen(false);
      go(id);
    },
    [go]
  );

  const close = useCallback(
    (id: FileId) => {
      const idx = tabs.findIndex((t) => t.id === id);
      if (idx === -1) return;
      const next = tabs.filter((t) => t.id !== id);
      setTabs(next);
      if (activeId !== id) return;
      const nextTab = next[Math.max(0, idx - 1)] ?? next[0];
      if (nextTab) {
        setActiveId(nextTab.id);
        go(nextTab.id);
      } else {
        setActiveId(null);
        go(HOME_FILE_ID);
      }
    },
    [tabs, activeId, go]
  );

  // Global shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === '`') {
        e.preventDefault();
        setTerminalOpen((v) => !v);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setSidebarOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const value = useMemo<TabsContextValue>(
    () => ({
      tabs,
      activeId,
      open,
      close,
      activate,
      sidebarView,
      setSidebarView,
      sidebarOpen,
      setSidebarOpen,
      terminalOpen,
      setTerminalOpen,
      paletteOpen,
      setPaletteOpen,
      mobileNavOpen,
      setMobileNavOpen,
      cursor,
      setCursor,
    }),
    [
      tabs,
      activeId,
      open,
      close,
      activate,
      sidebarView,
      sidebarOpen,
      terminalOpen,
      paletteOpen,
      mobileNavOpen,
      cursor,
    ]
  );

  return <TabsContext.Provider value={value}>{children}</TabsContext.Provider>;
}

export function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('useTabs must be used within TabsProvider');
  return ctx;
}
