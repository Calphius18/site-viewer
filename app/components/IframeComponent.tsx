'use client';

import { useRef, useEffect } from 'react';

interface IframeComponentProps {
  url: string;
  onLoadError: () => void;
}

const IframeComponent = ({ url, onLoadError }: IframeComponentProps) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleLoad = () => {
      try {
        if (iframeRef.current?.contentWindow) {
          console.log(`Iframe loaded successfully for: ${url}`);
        } else {
          onLoadError();
        }
      } catch (error) {
        console.error(`Security error loading iframe for: ${url}`, error);
        onLoadError();
      }
    };

    const currentIframe = iframeRef.current;
    if (currentIframe) {
      currentIframe.onload = handleLoad;
    }

    return () => {
      if (currentIframe) {
        currentIframe.onload = null;
      }
    };
  }, [url, onLoadError]);

  return (
    <iframe
      ref={iframeRef}
      src={url}
      title="Website Viewer"
      className="w-full h-full border-0"
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
    />
  );
};

export default IframeComponent;
