'use client'
import React, { useEffect } from 'react';
import Sidenav from './components/side-nav';
import Topnav from './components/top-nav';
import { useSearch } from './context/context';
import { BodyBgColorClasses, BodyFontStyle } from './data/data';

export default function AppLayout({ children }) {
    const { Theme, ModelName } = useSearch();

    useEffect(() => {
        document.body.style.fontFamily = ModelName;
    }, [ModelName]);

    return (
        <div className={`flex w-full h-screen ${Theme === 'Dark' ?
            'bg-[#17181e]' : BodyBgColorClasses[ModelName] || ''
            } ${BodyFontStyle[ModelName]}`}>
            <Sidenav />

            <div className={`flex-1 overflow-y-auto no-scrollbar 
                ${ModelName === 'Material' ? 'mx-22' : ModelName === 'Zen'
                    ? 'rounded-l-2xl bg-[#f2f2f2]' : ModelName === 'Matrix'
                        ? 'm-5 rounded-[20px] bg-[#f6f7fb]' : ''}`}>
                <Topnav />
                {children}
            </div>
        </div>
    )
}
