import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const GalleryPage = () => {
    const containerRef = useRef(null);

    // Load all images from assets and assets/all using Vite's glob import
    const assetImages = import.meta.glob('../assets/**/*.{jpg,jpeg,png,svg,webp}', { eager: true });

    const images = Object.entries(assetImages)
        .filter(([path]) => !path.includes('react.svg')) // Exclude the react logo
        .map(([path, module], index) => ({
            id: index,
            url: module.default || module,
            rotation: Math.random() * 30 - 15, // Random rotation between -15 and 15
        }));

    return (
        <div className="gallery-page background-gradient" ref={containerRef}>
            <div className="container">
                <h2 className="section-title heading-font">Saath ghume</h2>
                <p className="section-subtitle body-font">Dekh mast mast chij hai niche</p>

                <div className="gallery-container">
                    {images.map((img, index) => (
                        <motion.div
                            key={img.id}
                            drag
                            dragConstraints={containerRef}
                            initial={{
                                opacity: 0,
                                scale: 0.8,
                                x: Math.random() * 200 - 100,
                                y: Math.random() * 200 - 100,
                                rotate: img.rotation
                            }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileDrag={{ scale: 1.1, zIndex: 10 }}
                            className="draggable-card card"
                            style={{
                                top: `${15 + (Math.floor(index / 3) * 15)}%`,
                                left: `${10 + (index % 3) * 30}%`,
                            }}
                        >
                            <img src={img.url} alt={`Memory ${img.id}`} className="gallery-img" />
                            <div className="camera-flash"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GalleryPage;
