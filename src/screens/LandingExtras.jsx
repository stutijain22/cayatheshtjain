import React, { useEffect, useRef, useState } from 'react';
import './Landing.css';

// Thin teal→green bar at the top of the landing page that fills as you scroll.
export const ScrollProgress = () => {
    const [p, setP] = useState(0);
    useEffect(() => {
        let raf = 0;
        const update = () => {
            raf = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);
    return <div className="lp-progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
};

// Live market strip: TradingView's free "Ticker Tape" widget (prices + % change, green up / red down).
// Indian symbols use BSE codes: TradingView widgets don't carry live NSE stock data. Edit the list freely.
// Prices are shown for information only, not as recommendations.
const TICKER_SYMBOLS = [
    { proName: 'BSE:SENSEX', title: 'Sensex' },
    { proName: 'BSE:BANKEX', title: 'Bankex' },
    { proName: 'BSE:RELIANCE', title: 'Reliance' },
    { proName: 'BSE:HDFCBANK', title: 'HDFC Bank' },
    { proName: 'BSE:ICICIBANK', title: 'ICICI Bank' },
    { proName: 'BSE:TCS', title: 'TCS' },
    { proName: 'BSE:INFY', title: 'Infosys' },
    { proName: 'BSE:BHARTIARTL', title: 'Bharti Airtel' },
    { proName: 'BSE:SBIN', title: 'SBI' },
    { proName: 'BSE:ITC', title: 'ITC' },
    { proName: 'BSE:LT', title: 'L&T' },
    { proName: 'BSE:MARUTI', title: 'Maruti Suzuki' },
];

export const TrustTicker = () => {
    const ref = useRef(null);
    useEffect(() => {
        const host = ref.current;
        if (!host || host.querySelector('script')) return undefined;
        const script = document.createElement('script');
        script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
        script.async = true;
        script.innerHTML = JSON.stringify({
            symbols: TICKER_SYMBOLS,
            showSymbolLogo: true,
            isTransparent: true,
            displayMode: 'adaptive',
            colorTheme: 'dark',
            locale: 'en',
        });
        host.appendChild(script);
        return () => { host.innerHTML = '<div class="tradingview-widget-container__widget"></div>'; };
    }, []);
    return (
        <div className="lp-ticker lp-ticker-live" aria-label="Live market prices">
            <div className="tradingview-widget-container" ref={ref}>
                <div className="tradingview-widget-container__widget" />
            </div>
        </div>
    );
};
