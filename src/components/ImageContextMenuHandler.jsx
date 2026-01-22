"use client";
import { useEffect } from "react";

const ImageContextMenuHandler = () => {
  useEffect(() => {
    const handleContextMenu = (e) => {
      const target = e.target;
      
      if (target.tagName === 'IMG') {
        const src = target.src;
        
        if (src && src.includes('/_next/image')) {
          e.preventDefault();
          
          try {
            const url = new URL(src);
            const urlParam = url.searchParams.get('url');
            
            if (urlParam) {
              const decodedUrl = decodeURIComponent(urlParam);
              const fullUrl = decodedUrl.startsWith('http') 
                ? decodedUrl 
                : `${window.location.origin}${decodedUrl.startsWith('/') ? '' : '/'}${decodedUrl}`;
              window.open(fullUrl, '_blank', 'noopener,noreferrer');
            } else {
              window.open(src, '_blank', 'noopener,noreferrer');
            }
          } catch (error) {
            console.error('Error opening image:', error);
            window.open(src, '_blank', 'noopener,noreferrer');
          }
        }
      }
    };

    document.addEventListener('contextmenu', handleContextMenu, true);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, true);
    };
  }, []);

  return null;
};

export default ImageContextMenuHandler;
