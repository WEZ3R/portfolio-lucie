'use client';

import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import Image from 'next/image';
import { Gallery, Item } from 'react-photoswipe-gallery';
import 'photoswipe/dist/photoswipe.css';

interface Project {
  title: string;
  image?: string;
  video?: string;
  category: string;
}

interface ProjectGalleryProps {
  title: string;
  subtitle: string;
  projects: Project[];
  backgroundColor?: string;
}

function VideoProject({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(5);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsMuted(true);
      videoRef.current.muted = true;
      setShowVolumeSlider(false);
    }
  };

  const handleVolumeIconClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const newMutedState = !isMuted;
      setIsMuted(newMutedState);
      videoRef.current.muted = newMutedState;
      if (!newMutedState) {
        videoRef.current.volume = volume / 100;
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume / 100;
      if (newVolume > 0 && isMuted) {
        setIsMuted(false);
        videoRef.current.muted = false;
      } else if (newVolume === 0 && !isMuted) {
        setIsMuted(true);
        videoRef.current.muted = true;
      }
    }
  };

  return (
    <div
      className="relative aspect-[9/16] bg-dark/10 rounded-lg overflow-hidden cursor-pointer group max-w-xs mx-auto"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <video
        ref={videoRef}
        src={project.video}
        className="w-full h-full object-cover"
        loop
        muted
        playsInline
      />
      {/* Contrôle du son */}
      <div
        className="absolute bottom-4 right-4 flex items-center gap-2"
        onMouseEnter={() => setShowVolumeSlider(true)}
        onMouseLeave={() => setShowVolumeSlider(false)}
      >
        {/* Slider de volume */}
        {showVolumeSlider && !isMuted && (
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={handleVolumeChange}
            onClick={(e) => e.stopPropagation()}
            className="w-20 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, white 0%, white ${volume}%, rgba(255,255,255,0.3) ${volume}%, rgba(255,255,255,0.3) 100%)`
            }}
          />
        )}
        {/* Icône de son */}
        <div
          className="bg-black/50 rounded-full p-2 text-white text-xs hover:bg-black/70 transition-colors"
          onClick={handleVolumeIconClick}
        >
          {isMuted ? '🔇' : '🔊'}
        </div>
      </div>
    </div>
  );
}

export default function ProjectGallery({
  title,
  subtitle,
  projects,
  backgroundColor = 'bg-white',
}: ProjectGalleryProps) {
  return (
    <section className={`py-20 ${backgroundColor}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl md:text-4xl font-black mb-2">{title}</h3>
          <p className={`text-sm ${backgroundColor.includes('primary') ? 'text-white/70' : 'text-dark/70'}`}>{subtitle}</p>
        </motion.div>

        <Gallery>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {project.video ? (
                  <VideoProject project={project} />
                ) : (
                  <Item
                    original={project.image}
                    thumbnail={project.image}
                    width="800"
                    height="1600"
                  >
                    {({ ref, open }) => (
                      <div
                        ref={ref as any}
                        onClick={open}
                        className="relative aspect-[9/16] bg-dark/10 rounded-lg overflow-hidden cursor-pointer group"
                      >
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-dark/40 group-hover:text-dark/60 transition-colors">
                          <p className="text-sm mb-2">Mockup téléphone</p>
                          <p className="font-medium">{project.title}</p>
                        </div>
                        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                      </div>
                    )}
                  </Item>
                )}
              </motion.div>
            ))}
          </div>
        </Gallery>
      </div>
    </section>
  );
}
