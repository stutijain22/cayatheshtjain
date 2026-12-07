import React, { useEffect, useMemo, useRef, useState } from 'react';
import './DatePicker.css';

// Site-wide styled date picker. Value is a 'YYYY-MM-DD' string ('' = no date).
// Options: maxDate ('YYYY-MM-DD') disables later dates; initialView ('days' | 'years') sets the first view
// when nothing is selected; defaultViewDate ('YYYY-MM-DD') is where the calendar opens when empty.
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pad = (n) => String(n).padStart(2, '0');
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromISO = (s) => {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
};
const label = (s) => fromISO(s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const DatePicker = ({
    value, onChange, markedDates = [], placeholder = 'Select a date', className = '',
    maxDate = '', initialView = 'days', defaultViewDate = '', ariaLabel = '',
}) => {
    const [open, setOpen] = useState(false);
    const todayISO = toISO(new Date());
    const emptyBase = () => (defaultViewDate ? fromISO(defaultViewDate) : new Date());
    const [view, setView] = useState(() => {
        const base = value ? fromISO(value) : emptyBase();
        return new Date(base.getFullYear(), base.getMonth(), 1);
    });
    const [focusISO, setFocusISO] = useState(value || todayISO);
    const [mode, setMode] = useState('days'); // 'days' | 'months' | 'years'
    const wrapRef = useRef(null);
    const gridRef = useRef(null);
    const marked = useMemo(() => new Set(markedDates), [markedDates]);

    // close on outside click / Escape
    useEffect(() => {
        if (!open) return undefined;
        const onDown = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
        const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
        document.addEventListener('mousedown', onDown);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onDown);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    // keep keyboard focus on the focused day
    useEffect(() => {
        if (!open || mode !== 'days' || !gridRef.current) return;
        const el = gridRef.current.querySelector(`[data-iso="${focusISO}"]`);
        if (el) el.focus();
    }, [open, focusISO, view, mode]);

    const openPicker = () => {
        const base = value ? fromISO(value) : emptyBase();
        setView(new Date(base.getFullYear(), base.getMonth(), 1));
        setFocusISO(value || (maxDate && todayISO > maxDate ? maxDate : todayISO));
        setMode(value ? 'days' : initialView);
        setOpen((o) => !o);
    };

    const isDisabled = (iso) => Boolean(maxDate) && iso > maxDate;
    const maxD = maxDate ? fromISO(maxDate) : null;
    const pick = (iso) => { if (isDisabled(iso)) return; onChange(iso); setOpen(false); };
    const shiftMonth = (delta) => setView((v) => new Date(v.getFullYear(), v.getMonth() + delta, 1));
    const shiftYear = (delta) => setView((v) => new Date(v.getFullYear() + delta, v.getMonth(), 1));

    // header arrows depend on the view: days → month, months → year, years → 12-year page
    const step = (dir) => {
        if (mode === 'days') shiftMonth(dir);
        else if (mode === 'months') shiftYear(dir);
        else shiftYear(dir * 12);
    };

    const now = new Date();
    const selected = value ? fromISO(value) : null;
    const yearPageStart = view.getFullYear() - (view.getFullYear() % 12);
    const years = Array.from({ length: 12 }, (_, i) => yearPageStart + i);

    // build a 6-week grid starting on Monday
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const startOffset = (first.getDay() + 6) % 7;
    const cells = Array.from({ length: 42 }, (_, i) => new Date(view.getFullYear(), view.getMonth(), 1 - startOffset + i));

    const onGridKey = (e) => {
        const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
        if (e.key in steps) {
            e.preventDefault();
            const d = fromISO(focusISO);
            d.setDate(d.getDate() + steps[e.key]);
            const iso = toISO(d);
            setFocusISO(iso);
            if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) {
                setView(new Date(d.getFullYear(), d.getMonth(), 1));
            }
        } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            pick(focusISO);
        }
    };

    return (
        <div className={`dp ${className}`} ref={wrapRef}>
            <button
                type="button"
                className={`dp-trigger ${open ? 'is-open' : ''} ${value ? 'has-value' : ''}`}
                onClick={openPicker}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-label={ariaLabel ? `${ariaLabel}${value ? `: ${label(value)}` : ''}` : undefined}
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="3" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span className="dp-trigger-text">{value ? label(value) : placeholder}</span>
                {value ? (
                    <span
                        className="dp-clear"
                        role="button"
                        tabIndex={0}
                        aria-label="Clear date"
                        onClick={(e) => { e.stopPropagation(); onChange(''); }}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); onChange(''); } }}
                    >
                        ✕
                    </span>
                ) : (
                    <svg className="dp-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
                )}
            </button>

            {open && (
                <div className="dp-pop" role="dialog" aria-label="Choose a date">
                    <div className="dp-head">
                        <button type="button" className="dp-nav" onClick={() => step(-1)}
                            aria-label={mode === 'days' ? 'Previous month' : mode === 'months' ? 'Previous year' : 'Previous years'}>‹</button>

                        {mode === 'days' && (
                            <button type="button" className="dp-title" onClick={() => setMode('months')} aria-label="Choose month and year">
                                {view.toLocaleDateString('en-IN', { month: 'long' })} <span>{view.getFullYear()}</span>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
                            </button>
                        )}
                        {mode === 'months' && (
                            <button type="button" className="dp-title" onClick={() => setMode('years')} aria-label="Choose year">
                                {view.getFullYear()}
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
                            </button>
                        )}
                        {mode === 'years' && (
                            <span className="dp-title dp-title-static">{yearPageStart} – {yearPageStart + 11}</span>
                        )}

                        <button type="button" className="dp-nav" onClick={() => step(1)}
                            aria-label={mode === 'days' ? 'Next month' : mode === 'months' ? 'Next year' : 'Next years'}>›</button>
                    </div>

                    {mode === 'months' && (
                        <div className="dp-picks" key={`m-${view.getFullYear()}`}>
                            {MONTHS_SHORT.map((m, i) => {
                                const cls = ['dp-pick',
                                    i === now.getMonth() && view.getFullYear() === now.getFullYear() && 'is-current',
                                    selected && i === selected.getMonth() && view.getFullYear() === selected.getFullYear() && 'is-selected',
                                ].filter(Boolean).join(' ');
                                return (
                                    <button key={m} type="button" className={cls}
                                        disabled={Boolean(maxD) && (view.getFullYear() > maxD.getFullYear() || (view.getFullYear() === maxD.getFullYear() && i > maxD.getMonth()))}
                                        onClick={() => { setView(new Date(view.getFullYear(), i, 1)); setMode('days'); }}>
                                        {m}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {mode === 'years' && (
                        <div className="dp-picks" key={`y-${yearPageStart}`}>
                            {years.map((y) => {
                                const cls = ['dp-pick',
                                    y === now.getFullYear() && 'is-current',
                                    selected && y === selected.getFullYear() && 'is-selected',
                                ].filter(Boolean).join(' ');
                                return (
                                    <button key={y} type="button" className={cls}
                                        disabled={Boolean(maxD) && y > maxD.getFullYear()}
                                        onClick={() => { setView(new Date(y, view.getMonth(), 1)); setMode('months'); }}>
                                        {y}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {mode === 'days' && (<>
                    <div className="dp-weekdays" aria-hidden="true">
                        {WEEKDAYS.map((w) => <span key={w}>{w}</span>)}
                    </div>

                    <div className="dp-grid" role="grid" ref={gridRef} onKeyDown={onGridKey}>
                        {cells.map((d) => {
                            const iso = toISO(d);
                            const outside = d.getMonth() !== view.getMonth();
                            const cls = [
                                'dp-day',
                                outside && 'is-outside',
                                iso === todayISO && 'is-today',
                                iso === value && 'is-selected',
                                marked.has(iso) && 'is-marked',
                                isDisabled(iso) && 'is-disabled',
                            ].filter(Boolean).join(' ');
                            return (
                                <button
                                    key={iso}
                                    type="button"
                                    data-iso={iso}
                                    className={cls}
                                    tabIndex={iso === focusISO ? 0 : -1}
                                    disabled={isDisabled(iso)}
                                    onClick={() => pick(iso)}
                                    aria-label={d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                                    aria-pressed={iso === value}
                                >
                                    {d.getDate()}
                                </button>
                            );
                        })}
                    </div>
                    </>)}

                    <div className="dp-foot">
                        <button type="button" className="dp-link" onClick={() => { onChange(''); setOpen(false); }}>Clear</button>
                        {!isDisabled(todayISO) && (
                            <button type="button" className="dp-today" onClick={() => pick(todayISO)}>Today</button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default DatePicker;
