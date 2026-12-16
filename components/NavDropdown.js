'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronDownIcon } from './NavIcons';

const GAP = 8;
const EDGE = 8;

export default function NavDropdown({ label, icon = null, active = false, alignEnd = false, menuClassName = '', className = '', children }) {
  const path = usePathname();
  const ref = useRef(null);
  const summaryRef = useRef(null);
  const menuRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState(null);
  const [menuPlacement, setMenuPlacement] = useState('down');

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeDropdown = useCallback(() => {
    clearCloseTimer();
    if (ref.current) ref.current.open = false;
    setIsOpen(false);
    setMenuStyle(null);
    setMenuPlacement('down');
  }, [clearCloseTimer]);

  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  // Only one dropdown stays open at a time.
  useEffect(() => {
    const closeIfSibling = (event) => {
      if (event.detail !== ref.current) closeDropdown();
    };
    window.addEventListener('nav-dropdown-opened', closeIfSibling);
    return () => window.removeEventListener('nav-dropdown-opened', closeIfSibling);
  }, [closeDropdown]);

  useEffect(() => {
    closeDropdown();
  }, [path, closeDropdown]);

  // Clicking outside an open dropdown hides it.
  useEffect(() => {
    if (!isOpen) return undefined;
    const closeOnOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) closeDropdown();
    };
    document.addEventListener('pointerdown', closeOnOutside);
    return () => document.removeEventListener('pointerdown', closeOnOutside);
  }, [isOpen, closeDropdown]);

  // Display the child menu down (below the summary, extending to the
  // right; end-aligned menus align their right edge). It flips up only
  // when there is more room above than below on short viewports.
  // Coordinates are viewport-based, so the menu must be fixed (the base
  // CSS is absolute, which would offset them again) and right cleared
  // (otherwise the menu stretches between left and right).
  const placeMenu = useCallback(() => {
    const summary = summaryRef.current;
    const menu = menuRef.current;
    if (!summary || !menu) return;

    const rect = summary.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const desiredWidth = menu.offsetWidth;
    const desiredHeight = menu.scrollHeight;

    const maxWidth = Math.max(viewportWidth - EDGE * 2, 96);
    const width = Math.min(desiredWidth, maxWidth);
    let left = alignEnd ? rect.right - width : rect.left;
    left = Math.max(EDGE, Math.min(left, viewportWidth - width - EDGE));

    const spaceBelow = viewportHeight - rect.bottom - GAP - EDGE;
    const spaceAbove = rect.top - GAP - EDGE;
    let placement = 'down';
    let top;
    let maxHeight;
    if (spaceBelow >= desiredHeight || spaceBelow >= spaceAbove) {
      top = rect.bottom + GAP;
      maxHeight = Math.max(spaceBelow, 96);
    } else {
      placement = 'up';
      maxHeight = Math.max(spaceAbove, 96);
      top = rect.top - GAP - Math.min(desiredHeight, maxHeight);
    }

    setMenuStyle({ position: 'fixed', left, top, right: 'auto', maxWidth, maxHeight });
    setMenuPlacement(placement);
  }, [alignEnd]);

  useLayoutEffect(() => {
    if (isOpen) placeMenu();
  }, [isOpen, placeMenu]);

  useEffect(() => {
    if (!isOpen) return undefined;
    let frame = null;
    const reposition = (event) => {
      if (event.type === 'scroll' && event.target === menuRef.current) return;
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        placeMenu();
      });
    };
    window.addEventListener('scroll', reposition, { capture: true, passive: true });
    window.addEventListener('resize', reposition);
    return () => {
      window.removeEventListener('scroll', reposition, { capture: true });
      window.removeEventListener('resize', reposition);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [isOpen, placeMenu]);

  // Mouse hover toggles the menu: entering shows it, leaving hides it
  // (brief delay so crossing the gap to the menu does not flicker shut).
  const openDropdown = (event) => {
    clearCloseTimer();
    event.currentTarget.open = true;
    setIsOpen(true);
  };

  const scheduleClose = (event) => {
    if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(closeDropdown, 180);
  };

  return (
    <details
      ref={ref}
      className={`nav-dropdown${alignEnd ? ' nav-dropdown--end' : ''}${className ? ' ' + className : ''}${isOpen ? ' nav-dropdown--menu-' + menuPlacement : ''}`}
      onToggle={(event) => {
        if (event.currentTarget.open) {
          setIsOpen(true);
          window.dispatchEvent(new CustomEvent('nav-dropdown-opened', { detail: event.currentTarget }));
        } else {
          setIsOpen(false);
          setMenuStyle(null);
          setMenuPlacement('down');
        }
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') openDropdown(event);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') scheduleClose(event);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') closeDropdown();
      }}
    >
      <summary
        ref={summaryRef}
        className={`${icon ? 'has-icon ' : ''}${active ? 'is-active' : ''}`.trim() || undefined}
        onClick={(event) => {
          const details = event.currentTarget.closest('details');
          // Click toggle: on hover-capable devices the mouse hover above
          // controls visibility, so a mouse click keeps the hover-open
          // menu open instead of toggling it shut under the cursor.
          // Touch and keyboard clicks (detail 0) use the native toggle:
          // first click shows, second click hides.
          const hoverCapable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
          const pointerType = event.nativeEvent.pointerType;
          if (hoverCapable && event.detail > 0 && pointerType !== 'touch' && pointerType !== 'pen') {
            clearCloseTimer();
            if (details) details.open = true;
            setIsOpen(true);
            return;
          }
          const opened = Boolean(details && details.open);
          setIsOpen(opened);
          if (opened) {
            window.requestAnimationFrame(placeMenu);
          } else {
            setMenuStyle(null);
            setMenuPlacement('down');
          }
        }}
      >
        {icon}
        <span className="nav-label">{label}</span>
        <ChevronDownIcon />
      </summary>
      <div
        ref={menuRef}
        className={`nav-dropdown-menu${menuClassName ? ' ' + menuClassName : ''}${menuPlacement === 'up' ? ' nav-dropdown-menu--up' : ''}`}
        style={menuStyle || undefined}
      >
        {children}
      </div>
    </details>
  );
}
