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
  const [menuStyle, setMenuStyle] = useState({ position: 'fixed', left: -9999, top: -9999, right: 'auto', maxWidth: 0, maxHeight: 0 });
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
    // Keep last menuStyle/menuPlacement so the menu doesn't flash to corner
    // on the next open before placeMenu() recalculates.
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

    // Measure natural height by temporarily forcing visibility.
    menu.style.visibility = 'visible';
    menu.style.opacity = '1';
    menu.style.maxHeight = 'none';
    menu.style.pointerEvents = 'none';
    const desiredHeight = menu.scrollHeight;
    menu.style.visibility = '';
    menu.style.opacity = '';
    menu.style.maxHeight = '';
    menu.style.pointerEvents = '';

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

  // Reposition on window resize only (fixed-position menus don't move on scroll).
  useEffect(() => {
    if (!isOpen) return undefined;
    let frame = null;
    const reposition = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        placeMenu();
      });
    };
    window.addEventListener('resize', reposition);
    return () => {
      window.removeEventListener('resize', reposition);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [isOpen, placeMenu]);

  // Mouse hover toggles the menu: entering shows it, leaving hides it.
  // Longer grace delay so fast mouse movement across the summary→menu gap
  // doesn't cause the menu to flicker shut at screen edges.
  const openDropdown = (event) => {
    clearCloseTimer();
    event.currentTarget.open = true;
    setIsOpen(true);
  };

  const scheduleClose = (event) => {
    // Don't close if the mouse is still inside the details element (summary ↔ menu).
    if (event.relatedTarget instanceof Node && ref.current.contains(event.relatedTarget)) return;
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(closeDropdown, 500);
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
          // Keep last menuStyle/menuPlacement so the menu doesn't flash
          // to the top-left corner on the next open before placeMenu runs.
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
          // The native <details>/<summary> already toggles on click, so do
          // not toggle again here — that would open then close (double toggle).
          // Just clear any pending hover-close so the click stays open.
          if (details && !details.open) clearCloseTimer();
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
        aria-hidden={!isOpen}
      >
        {children}
      </div>
    </details>
  );
}
