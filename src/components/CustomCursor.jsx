import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useGSAP(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    // Use GSAP quickTo for high performance mouse tracking
    const xCursorTo = gsap.quickTo(cursor, 'x', { duration: 0.08, ease: 'power3.out' });
    const yCursorTo = gsap.quickTo(cursor, 'y', { duration: 0.08, ease: 'power3.out' });

    const xFollowerTo = gsap.quickTo(follower, 'x', { duration: 0.3, ease: 'power3.out' });
    const yFollowerTo = gsap.quickTo(follower, 'y', { duration: 0.3, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      // Center the elements on the mouse pointer
      xCursorTo(e.clientX - 4);
      yCursorTo(e.clientY - 4);

      xFollowerTo(e.clientX - 16);
      yFollowerTo(e.clientY - 16);
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Dynamic hover effects for interactive elements
    const handleMouseEnter = () => {
      gsap.to(follower, {
        scale: 1.5,
        backgroundColor: '#ffffff',
        borderColor: '#ffffff',
        duration: 0.15,
      });
      gsap.to(cursor, {
        scale: 0,
        duration: 0.15,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(follower, {
        scale: 1,
        backgroundColor: 'transparent',
        borderColor: '#ffffff',
        duration: 0.15,
      });
      gsap.to(cursor, {
        scale: 1,
        duration: 0.15,
      });
    };

    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, [role="button"], input, textarea, select, .interactive-hover'
      );
      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    addHoverListeners();

    // Use MutationObserver to apply hover effects to dynamically loaded elements
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-50 mix-blend-difference hidden md:block"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      />
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 border border-white rounded-full pointer-events-none z-50 mix-blend-difference hidden md:block"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      />
    </>
  );
}
