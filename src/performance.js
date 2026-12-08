import { useEffect, useState } from 'react';

/**
 * Decorative hero videos add no content, so only request them on desktop
 * devices that have not asked the browser to reduce motion or data use.
 */
export function useDesktopMotionVideo() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const update = () => setEnabled(media.matches && !Boolean(connection?.saveData));

    update();
    media.addEventListener?.('change', update);
    connection?.addEventListener?.('change', update);

    return () => {
      media.removeEventListener?.('change', update);
      connection?.removeEventListener?.('change', update);
    };
  }, []);

  return enabled;
}
