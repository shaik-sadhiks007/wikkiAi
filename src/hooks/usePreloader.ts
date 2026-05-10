import { useEffect } from 'react';

/**
 * Dismisses the native HTML preloader (#preloader) once the React tree has mounted.
 * Call this at the top of App.tsx or the root layout component.
 */
export function usePreloader() {
    useEffect(() => {
        const el = document.getElementById('preloader');
        if (!el) return;

        // Give a tiny grace period so the hero background has a chance to paint
        const timer = setTimeout(() => {
            el.classList.add('hidden');
            // Remove from DOM after transition ends to free memory
            el.addEventListener('transitionend', () => el.remove(), { once: true });
        }, 300);

        return () => clearTimeout(timer);
    }, []);
}
