"use client";
import Image from "next/image";
import { useCallback } from "react";

const ImageWithContextMenu = ({ src, onContextMenu, ...props }) => {
  const handleContextMenu = useCallback((e) => {
    if (onContextMenu) {
      onContextMenu(e);
      return;
    }

    e.preventDefault();
    
    const originalSrc = typeof src === 'string' ? src : src?.src || src;
    
    if (originalSrc) {
      const imageUrl = originalSrc.startsWith('http') 
        ? originalSrc 
        : `${window.location.origin}${originalSrc.startsWith('/') ? '' : '/'}${originalSrc}`;
      
      window.open(imageUrl, '_blank', 'noopener,noreferrer');
    }
  }, [src, onContextMenu]);

  return (
    <Image
      {...props}
      src={src}
      onContextMenu={handleContextMenu}
    />
  );
};

export default ImageWithContextMenu;
