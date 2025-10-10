'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { geoJsonToThreeObjects } from '@/utils/geoJsonToThree';
import { regionCoordinates, latLonToVector3 } from '@/utils/regionCoordinates';

interface Globe3DProps {
  className?: string;
}

// Create global functions
let triggerGlobeZoom: (() => void) | null = null;
let addRegionLight: ((region: string) => void) | null = null;

const Globe3D: React.FC<Globe3DProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationIdRef = useRef<number | null>(null);
  const globeGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const targetZoomRef = useRef<number>(12);
  const currentZoomRef = useRef<number>(12);
  const regionLightsRef = useRef<THREE.PointLight[]>([]);
  const manualRotationRef = useRef({ x: 0, y: 0 });
  const isAutoRotatingRef = useRef(true);
  const isPausedRef = useRef(false);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 12;
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0); // Transparent background
    rendererRef.current = renderer;
    mountRef.current.appendChild(renderer.domElement);

    // Create globe group for rotation
    const globeGroup = new THREE.Group();
    globeGroupRef.current = globeGroup;
    scene.add(globeGroup);

    // Create base sphere (subtle dark background)
    const sphereGeometry = new THREE.SphereGeometry(5, 64, 64);
    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x000011,
      transparent: true,
      opacity: 0.05,
      wireframe: false,
    });
    const baseSphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    globeGroup.add(baseSphere);

    // Load and render GeoJSON data
    const loadGeoJsonData = async () => {
      try {
        // Load world countries data
        const response = await fetch('/data/world-countries.json');
        const geoJsonData = await response.json();
        
        // Convert GeoJSON to Three.js objects
        const countryObjects = geoJsonToThreeObjects(geoJsonData, 5.01); // Slightly larger radius than base sphere
        
        // Add country borders to the globe group
        countryObjects.forEach(obj => {
          globeGroup.add(obj);
        });
        
      } catch (error) {
        console.error('Error loading GeoJSON data:', error);
        
        // Fallback: Create a simple wireframe globe
        const fallbackGeometry = new THREE.SphereGeometry(5, 32, 32);
        const fallbackMaterial = new THREE.MeshBasicMaterial({
          color: 0x00ff88,
          wireframe: true,
          transparent: false,
          opacity: 0.5,
        });
        const fallbackGlobe = new THREE.Mesh(fallbackGeometry, fallbackMaterial);
        globeGroup.add(fallbackGlobe);
      }
    };

    loadGeoJsonData();

    // Add some ambient lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    // Add point light
    const pointLight = new THREE.PointLight(0xffffff, 1, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    // Create particles for stars
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 1000;
    const positions = new Float32Array(starsCount * 3);

    for (let i = 0; i < starsCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 100;
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.1,
      transparent: true,
      opacity: 0.8,
    });

    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // Scroll handler for zoom effect
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = Math.min(scrollY / maxScroll, 1);
      
      // Zoom in as we scroll (12 to 6)
      targetZoomRef.current = 12 - (scrollProgress * 6);
    };

    window.addEventListener('scroll', handleScroll);


    // Create zoom trigger function
    triggerGlobeZoom = () => {
      targetZoomRef.current = 4; // Zoom in close
      setTimeout(() => {
        targetZoomRef.current = 8; // Zoom back out a bit
      }, 2000);
    };

    // Create region light function
    addRegionLight = (region: string) => {
      if (!regionCoordinates[region] || !scene) return;
      
      const coords = regionCoordinates[region];
      const position = latLonToVector3(coords.lat, coords.lon, 5.1);
      
      // Create a bright point light
      const light = new THREE.PointLight(0x00ff88, 2, 10);
      light.position.set(position.x, position.y, position.z);
      
      // Create a glowing sphere to visualize the light
      const sphereGeometry = new THREE.SphereGeometry(0.1, 16, 16);
      const sphereMaterial = new THREE.MeshBasicMaterial({
        color: 0x00ff88,
        transparent: true,
        opacity: 0.8
      });
      const lightSphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
      lightSphere.position.copy(light.position);
      
      // Add pulsing animation data
      (lightSphere as any).userData = {
        originalScale: 1,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        region: region
      };
      
      // Add to scene and globe group
      scene.add(light);
      globeGroup.add(lightSphere);
      regionLightsRef.current.push(light);
      
      // Light added successfully for region
    };

    // Animation loop
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);
      
      // Smooth camera zoom interpolation
      currentZoomRef.current += (targetZoomRef.current - currentZoomRef.current) * 0.05;
      camera.position.z = currentZoomRef.current;
      
      // Apply rotation based on mode (only if not paused)
      if (globeGroup && !isPausedRef.current) {
        if (isAutoRotatingRef.current) {
          // Auto rotation (reduced by 20%)
          globeGroup.rotation.y += 0.004;
        } else {
          // Manual rotation from controls
          globeGroup.rotation.x = manualRotationRef.current.x;
          globeGroup.rotation.y = manualRotationRef.current.y;
        }
      }
      
      // Animate region light spheres (pulsing effect)
      globeGroup.children.forEach((child) => {
        if (child.userData && child.userData.pulseSpeed) {
          const time = Date.now() * 0.001;
          const scale = 1 + Math.sin(time * child.userData.pulseSpeed * 10) * 0.3;
          child.scale.setScalar(scale);
          
          // Update opacity for breathing effect
          if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshBasicMaterial) {
            child.material.opacity = 0.6 + Math.sin(time * child.userData.pulseSpeed * 8) * 0.2;
          }
        }
      });
      
      // Slowly rotate stars
      stars.rotation.y += 0.001;
      
      renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      if (!camera || !renderer) return;
      
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      
      
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      // Dispose of Three.js objects
      sphereGeometry.dispose();
      sphereMaterial.dispose();
      starsGeometry.dispose();
      starsMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className={`globe-container ${className}`} />;
};

export default Globe3D;

// Export the zoom trigger function
export const zoomIntoGlobe = () => {
  if (triggerGlobeZoom) {
    triggerGlobeZoom();
  }
};

// Export the add region light function
export const addLightToRegion = (region: string) => {
  if (addRegionLight) {
    addRegionLight(region);
  }
};

