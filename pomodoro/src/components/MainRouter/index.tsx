import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import { AboutPomodoro } from '../../pages/AboutPomodoro';
import { NotFound } from '../../pages/NotFound';
import { Home } from '../../pages/Home';
import { History } from '../../pages/History';
import { Login } from '../../pages/Login';

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [pathname]);

    return null;
}

export function MainRouter() {
    return (
        <>
            <ScrollToTop />

            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/home" element={<Home />} />
                <Route path="/history" element={<History />} />
                <Route path="/about-pomodoro" element={<AboutPomodoro />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}
