import { useState, useEffect } from 'react';

interface DeviceCapabilities {
    isMobile: boolean;
    isLowEnd: boolean;
    supportsWebGL: boolean;
    particleCount: number;
    enablePostProcessing: boolean;
    pixelRatio: number;
}

export const use3DOptimization = (): DeviceCapabilities => {
    const [capabilities, setCapabilities] = useState<DeviceCapabilities>({
        isMobile: false,
        isLowEnd: false,
        supportsWebGL: true,
        particleCount: 1000,
        enablePostProcessing: true,
        pixelRatio: 1.5,
    });

    useEffect(() => {
        // Detect mobile device
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent
        );

        // Check WebGL support
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        const supportsWebGL = !!gl;

        // Detect low-end devices
        const isLowEnd = isMobile || navigator.hardwareConcurrency <= 4;

        // Adjust settings based on device
        let particleCount = 1000;
        let enablePostProcessing = true;
        let pixelRatio = Math.min(window.devicePixelRatio, 2);

        if (isMobile) {
            particleCount = 300;
            enablePostProcessing = false;
            pixelRatio = 1;
        } else if (isLowEnd) {
            particleCount = 500;
            enablePostProcessing = false;
            pixelRatio = 1.5;
        }

        setCapabilities({
            isMobile,
            isLowEnd,
            supportsWebGL,
            particleCount,
            enablePostProcessing,
            pixelRatio,
        });
    }, []);

    return capabilities;
};
