import { useEffect, useRef } from 'react';
import { STORY, VIDEO_BASE_URL } from '../data/story';

export function useVideoPreload(nodeId) {
  const preloadedRef = useRef({});

  useEffect(() => {
    if (!nodeId) return;

    const node = STORY[nodeId];
    if (!node) return;

    const nextVideos = [];

    if (node.type === 'choice' && node.choices) {
      node.choices.forEach(c => {
        const nextNode = STORY[c.next];
        if (nextNode?.video) nextVideos.push(nextNode.video);
      });
    } else if (node.type === 'narrative' && node.next) {
      const nextNode = STORY[node.next];
      if (nextNode?.video) nextVideos.push(nextNode.video);
    } else if (node.type === 'bad' && node.gameoverVideo) {
      nextVideos.push(node.gameoverVideo);
    }

    const toPreload = nextVideos.slice(0, 2);
    const current = preloadedRef.current;

    // Remove stale preloads
    Object.keys(current).forEach(src => {
      if (!toPreload.includes(src)) {
        const el = current[src];
        el.src = '';
        el.remove();
        delete current[src];
      }
    });

    // Add new preloads
    toPreload.forEach(filename => {
      if (!current[filename]) {
        const video = document.createElement('video');
        video.src = `${VIDEO_BASE_URL}/${filename}`;
        video.preload = 'auto';
        video.muted = true;
        video.playsInline = true;
        video.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px;top:-9999px;';
        document.body.appendChild(video);
        current[filename] = video;
      }
    });
  }, [nodeId]);

  return preloadedRef;
}
