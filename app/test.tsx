'use client'

import { useEffect, useState, useCallback } from 'react'

function useExpireTimer(initial = 5) {
    const [expire, setExpire] = useState(initial);

    useEffect(() => {
        if (expire <= 0) return; // Stop creating new intervals

        const timer = setInterval(() => {
            setExpire(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [expire]);

    const isExpired = expire === 0;

    return { expire, isExpired };
}

function Test1() {
    const { expire, isExpired } = useExpireTimer(5);

    const onClick = useCallback(() => {
        console.log("Test1 → isExpired:", isExpired);
    }, [isExpired]);

    return (
        <div onClick={onClick} className="text-red-500 cursor-pointer">
            {expire}
        </div>
    );
}

function Test2() {
    const { expire, isExpired } = useExpireTimer(5);

    const onClick = useCallback(() => {
        console.log("Test2 → isExpired:", isExpired, "expire:", expire);
    }, [isExpired, expire]);

    return (
        <div onClick={onClick} className="text-red-500 cursor-pointer">
            {expire}
        </div>
    );
}

function Test3() {
    const { expire, isExpired } = useExpireTimer(5);

    const onClick = useCallback(() => {
        console.log("Test3 → isExpired:", isExpired);
    }, [isExpired]);

    return (
        <div onClick={onClick} className="text-red-500 cursor-pointer">
            {expire}
        </div>
    );
}

export {
    Test1,
    Test2,
    Test3
}
