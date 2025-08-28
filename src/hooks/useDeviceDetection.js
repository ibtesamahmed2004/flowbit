import { useState, useEffect } from 'react';

export const useDeviceDetection = () => {
  const [deviceInfo, setDeviceInfo] = useState({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    isTouchDevice: false,
    isIOS: false,
    isAndroid: false,
    isWindows: false,
    isMacOS: false,
    isLinux: false,
    browserName: 'unknown',
    screenSize: 'unknown',
    orientation: 'unknown',
    hasHover: false,
    prefersReducedMotion: false,
    supportsBackdropFilter: false,
    supportsGrid: false,
    supportsSticky: false,
  });

  useEffect(() => {
    const detectDevice = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const platform = navigator.platform?.toLowerCase() || '';
      const maxTouchPoints = navigator.maxTouchPoints || 0;
      
      // Screen size detection
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // Device type detection
      const isMobile = width < 768 || /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
      const isTablet = (width >= 768 && width < 1024) || /ipad/i.test(userAgent) || (maxTouchPoints > 1 && width >= 768);
      const isDesktop = width >= 1024 && !isMobile && !isTablet;
      
      // Touch detection
      const isTouchDevice = 'ontouchstart' in window || maxTouchPoints > 0 || (window.DocumentTouch && document instanceof window.DocumentTouch);
      
      // OS detection
      const isIOS = /iphone|ipad|ipod/i.test(userAgent) || (platform.includes('mac') && isTouchDevice);
      const isAndroid = /android/i.test(userAgent);
      const isWindows = /win/i.test(platform) || /windows/i.test(userAgent);
      const isMacOS = /mac/i.test(platform) && !isIOS;
      const isLinux = /linux/i.test(platform) && !isAndroid;
      
      // Browser detection
      let browserName = 'unknown';
      if (userAgent.includes('firefox')) browserName = 'firefox';
      else if (userAgent.includes('safari') && !userAgent.includes('chrome')) browserName = 'safari';
      else if (userAgent.includes('chrome')) browserName = 'chrome';
      else if (userAgent.includes('edge')) browserName = 'edge';
      
      // Screen size category
      let screenSize = 'small';
      if (width >= 1920) screenSize = 'xlarge';
      else if (width >= 1280) screenSize = 'large';
      else if (width >= 768) screenSize = 'medium';
      
      // Orientation
      const orientation = height > width ? 'portrait' : 'landscape';
      
      // Feature detection
      const hasHover = window.matchMedia('(hover: hover)').matches;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
      // CSS feature support
      const supportsBackdropFilter = CSS.supports('backdrop-filter', 'blur(1px)') || CSS.supports('-webkit-backdrop-filter', 'blur(1px)');
      const supportsGrid = CSS.supports('display', 'grid');
      const supportsSticky = CSS.supports('position', 'sticky');
      
      setDeviceInfo({
        isMobile,
        isTablet,
        isDesktop,
        isTouchDevice,
        isIOS,
        isAndroid,
        isWindows,
        isMacOS,
        isLinux,
        browserName,
        screenSize,
        orientation,
        hasHover,
        prefersReducedMotion,
        supportsBackdropFilter,
        supportsGrid,
        supportsSticky,
        width,
        height,
      });
    };

    // Initial detection
    detectDevice();

    // Listen for changes
    const handleResize = () => detectDevice();
    const handleOrientationChange = () => setTimeout(detectDevice, 100);
    
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleOrientationChange);
    
    // Listen for reduced motion preference changes
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => detectDevice();
    
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMotionChange);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handleMotionChange);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientationChange);
      
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleMotionChange);
      } else {
        mediaQuery.removeListener(handleMotionChange);
      }
    };
  }, []);

  return deviceInfo;
};