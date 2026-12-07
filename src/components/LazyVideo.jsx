import React, { useEffect, useRef, useState } from 'react';

// A muted looping background/icon video that downloads only when it is about to scroll into view,
// and pauses while far off-screen (saves data and battery). Looks exactly like a normal <video>.
// `poster` (optional) is a still frame shown until the video starts.
const LazyVideo = ({ src, poster, className, ...rest }) => {
    const ref = useRef(null);
    const [load, setLoad] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        if (typeof IntersectionObserver === 'undefined') { queueMicrotask(() => setLoad(true)); return undefined; }
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setLoad(true);
                const p = el.play?.();
                if (p && p.catch) p.catch(() => {});
            } else if (!el.paused) {
                el.pause();
            }
        }, { rootMargin: '600px 0px' }); // start ~600px before it reaches the screen
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <video
            ref={ref}
            className={className}
            src={load ? src : undefined}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            {...rest}
        />
    );
};

export default LazyVideo;
