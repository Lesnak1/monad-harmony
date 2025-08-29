'use client';

import { useEffect, useState } from 'react';

interface ProfessionalWatchProps {
  variant?: 'pathfinder' | 'vanguard' | 'oracle';
  className?: string;
}

export function ProfessionalWatch({ variant = 'pathfinder', className = '' }: ProfessionalWatchProps) {
  const [time, setTime] = useState(new Date());
  const [heartRate, setHeartRate] = useState(78);
  const [miningActive, setMiningActive] = useState(true);
  const [mJouleBalance, setMJouleBalance] = useState(1247);
  const [parallelLifeScore, setParallelLifeScore] = useState(98.5);
  const [meshNodes, setMeshNodes] = useState(12);
  const [chimeraLevel, setChimeraLevel] = useState(3);
  const [alphaScore, setAlphaScore] = useState(850);
  const [betaScore, setBetaScore] = useState(420);
  const [proofOfLifeActive, setProofOfLifeActive] = useState(true);

  const variants = {
    pathfinder: {
      case: 'linear-gradient(135deg, #b8bcc8 0%, #8a8f9a 100%)',
      accent: '#7c3aed',
      name: 'PATHFINDER',
      price: '$499'
    },
    vanguard: {
      case: 'linear-gradient(135deg, #1a1a1a 0%, #000000 100%)',
      accent: '#a855f7',
      name: 'VANGUARD', 
      price: '$899'
    },
    oracle: {
      case: 'linear-gradient(135deg, #2d1b1b 0%, #0f0f0f 100%)',
      accent: '#f59e0b',
      name: 'ORACLE',
      price: 'INVITE ONLY'
    }
  };

  const currentVariant = variants[variant];

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  // Simulate realistic data variations
  useEffect(() => {
    const dataTimer = setInterval(() => {
      setHeartRate(prev => Math.max(60, Math.min(100, prev + Math.random() * 6 - 3)));
      setMJouleBalance(prev => prev + Math.floor(Math.random() * 3));
      setParallelLifeScore(prev => Math.max(85, Math.min(100, prev + Math.random() * 2 - 1)));
      setMeshNodes(prev => Math.max(8, Math.min(25, prev + Math.floor(Math.random() * 3 - 1))));
      setAlphaScore(prev => Math.max(600, Math.min(1200, prev + Math.random() * 40 - 20)));
      setBetaScore(prev => Math.max(300, Math.min(800, prev + Math.random() * 20 - 10)));
    }, 3000);
    
    return () => clearInterval(dataTimer);
  }, []);

  // Simulate proof-of-life mining cycles
  useEffect(() => {
    const miningTimer = setInterval(() => {
      setMiningActive(prev => !prev);
      setProofOfLifeActive(prev => !prev);
    }, 4000);
    
    return () => clearInterval(miningTimer);
  }, []);

  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  // Calculate angles for hands
  const hourAngle = (hours * 30) + (minutes * 0.5); // 30 degrees per hour + minute adjustment
  const minuteAngle = minutes * 6; // 6 degrees per minute
  const secondAngle = seconds * 6; // 6 degrees per second

  return (
    <div className={`relative ${className}`} style={{ perspective: '1000px' }}>
      {/* Enhanced 3D Shadow */}
      <div 
        className="absolute inset-0 rounded-[2.5rem] opacity-20 blur-2xl"
        style={{
          background: `radial-gradient(ellipse 120% 80% at 50% 60%, ${currentVariant.accent}40, transparent 70%)`,
          transform: 'translate(12px, 20px) scale(1.1) rotateX(60deg)',
        }}
      />
      
      {/* Secondary shadow for depth */}
      <div 
        className="absolute inset-0 rounded-[2.5rem] opacity-15 blur-xl"
        style={{
          background: currentVariant.case,
          transform: 'translate(8px, 16px) scale(0.98) rotateX(5deg)',
        }}
      />
      
      {/* Main Watch Container with 3D Transform */}
      <div 
        className="relative w-64 h-80 mx-auto transition-transform duration-300 hover:scale-105"
        style={{ 
          transformStyle: 'preserve-3d',
          filter: 'drop-shadow(0 25px 50px rgba(0, 0, 0, 0.4))',
          transform: 'scale(1) rotateY(-8deg) rotateX(5deg)'
        }}
      >
        {/* Watch Case with Enhanced 3D */}
        <div 
          className="absolute inset-4 rounded-[2.5rem] ring-1 ring-white/10"
          style={{ 
            background: `linear-gradient(135deg, ${currentVariant.case}, ${currentVariant.case}dd)`,
            boxShadow: `
              0 8px 32px rgba(0, 0, 0, 0.3),
              inset 0 1px 0 rgba(255, 255, 255, 0.1),
              inset 0 -1px 0 rgba(0, 0, 0, 0.2),
              0 0 0 1px rgba(255, 255, 255, 0.05)
            `,
            transform: 'translateZ(10px)'
          }}
        >
          {/* Enhanced Digital Crown with 3D effect */}
          <div 
            className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-8 rounded-full ring-1 ring-white/30 transition-transform hover:scale-105"
            style={{ 
              background: `linear-gradient(90deg, ${currentVariant.accent}, ${currentVariant.accent}cc)`,
              boxShadow: `
                2px 0 8px rgba(0, 0, 0, 0.3),
                inset -1px 0 0 rgba(255, 255, 255, 0.2),
                inset 1px 0 0 rgba(0, 0, 0, 0.2)
              `,
              transform: 'translateZ(15px) rotateY(-15deg)'
            }}
          />
          
          {/* Screen Bezel with depth */}
          <div 
            className="absolute inset-2 rounded-[1.8rem] bg-black ring-1 ring-white/5"
            style={{
              boxShadow: `
                inset 0 2px 4px rgba(0, 0, 0, 0.8),
                inset 0 -1px 0 rgba(255, 255, 255, 0.1),
                0 1px 2px rgba(255, 255, 255, 0.1)
              `,
              transform: 'translateZ(5px)'
            }}
          >
            {/* Screen with 3D Effect */}
            <div 
              className="absolute inset-1 rounded-[1.5rem] bg-gradient-to-br from-gray-900 to-black overflow-hidden"
              style={{
                boxShadow: `
                  inset 0 1px 3px rgba(0, 0, 0, 0.8),
                  inset 0 0 0 1px rgba(255, 255, 255, 0.05),
                  0 0 20px rgba(124, 58, 237, 0.2)
                `,
                transform: 'translateZ(-2px)'
              }}
            >
              
              {/* Enhanced Watch Face SVG with 3D Effects */}
              <svg 
                viewBox="0 0 200 240" 
                className="w-full h-full"
                style={{ 
                  filter: `
                    drop-shadow(0 0 15px ${currentVariant.accent}60)
                    drop-shadow(0 0 5px ${currentVariant.accent}40)
                    drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))
                  `,
                  transform: 'translateZ(2px)'
                }}
              >
                <defs>
                  <radialGradient id="screenGlow" cx="50%" cy="45%" r="60%">
                    <stop offset="0%" stopColor={currentVariant.accent} stopOpacity="0.1"/>
                    <stop offset="70%" stopColor={currentVariant.accent} stopOpacity="0.05"/>
                    <stop offset="100%" stopColor="transparent" stopOpacity="0"/>
                  </radialGradient>
                  <filter id="innerGlow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge> 
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Subtle screen glow background */}
                <rect width="200" height="240" fill="url(#screenGlow)" />
                {/* Hour Markers */}
                {Array.from({ length: 12 }, (_, i) => {
                  const angle = (i * 30) - 90;
                  const isMainHour = i % 3 === 0;
                  const radius = 85;
                  const x = 100 + Math.cos(angle * Math.PI / 180) * radius;
                  const y = 120 + Math.sin(angle * Math.PI / 180) * radius;
                  
                  return (
                    <g key={i}>
                      <circle
                        cx={x}
                        cy={y}
                        r={isMainHour ? 3 : 1.5}
                        fill={isMainHour ? currentVariant.accent : '#ffffff'}
                      />
                      {isMainHour && (
                        <text
                          x={x}
                          y={y + 1}
                          textAnchor="middle"
                          fontSize="8"
                          fill="#ffffff"
                          className="font-bold"
                        >
                          {i === 0 ? 12 : i}
                        </text>
                      )}
                    </g>
                  );
                })}
                
                {/* Digital Time Display */}
                <text
                  x="100"
                  y="80"
                  textAnchor="middle"
                  fontSize="14"
                  fill={currentVariant.accent}
                  className="font-mono font-bold"
                >
                  {time.toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    hour12: false 
                  })}
                </text>
                
                {/* Brand Text */}
                <text
                  x="100"
                  y="100"
                  textAnchor="middle"
                  fontSize="6"
                  fill="#ffffff"
                  className="font-bold tracking-wider"
                >
                  MONAD HARMONY
                </text>
                
                <text
                  x="100"
                  y="110"
                  textAnchor="middle"
                  fontSize="5"
                  fill={currentVariant.accent}
                  className="font-medium"
                >
                  {currentVariant.name}
                </text>
                
                {/* Clock Hands */}
                <g>
                  {/* Hour Hand */}
                  <line
                    x1="100"
                    y1="120"
                    x2={100 + Math.cos((hourAngle - 90) * Math.PI / 180) * 35}
                    y2={120 + Math.sin((hourAngle - 90) * Math.PI / 180) * 35}
                    stroke={currentVariant.accent}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  
                  {/* Minute Hand */}
                  <line
                    x1="100"
                    y1="120"
                    x2={100 + Math.cos((minuteAngle - 90) * Math.PI / 180) * 50}
                    y2={120 + Math.sin((minuteAngle - 90) * Math.PI / 180) * 50}
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  
                  {/* Second Hand */}
                  <line
                    x1="100"
                    y1="120"
                    x2={100 + Math.cos((secondAngle - 90) * Math.PI / 180) * 55}
                    y2={120 + Math.sin((secondAngle - 90) * Math.PI / 180) * 55}
                    stroke="#ef4444"
                    strokeWidth="1"
                    strokeLinecap="round"
                    className="transition-all duration-100 ease-linear"
                  />
                  
                  {/* Center Dot */}
                  <circle
                    cx="100"
                    cy="120"
                    r="4"
                    fill={currentVariant.accent}
                  />
                </g>
                
                {/* Advanced Complications */}
                
                {/* mJoule Balance - Top Left */}
                <g>
                  <rect x="30" y="50" width="40" height="20" rx="10" fill="rgba(124, 58, 237, 0.2)" stroke={currentVariant.accent} strokeWidth="1" />
                  <text x="50" y="57" textAnchor="middle" fontSize="4" fill={currentVariant.accent} className="font-bold">mJOULE</text>
                  <text x="50" y="65" textAnchor="middle" fontSize="5" fill="#ffffff" className="font-mono">{mJouleBalance}</text>
                </g>
                
                {/* Parallel Life Score - Top Right */}
                <g>
                  <rect x="130" y="50" width="40" height="20" rx="10" fill="rgba(34, 197, 94, 0.2)" stroke="#22c55e" strokeWidth="1" />
                  <text x="150" y="57" textAnchor="middle" fontSize="4" fill="#22c55e" className="font-bold">LIFE</text>
                  <text x="150" y="65" textAnchor="middle" fontSize="5" fill="#ffffff" className="font-mono">{parallelLifeScore.toFixed(1)}%</text>
                </g>
                
                {/* Heart Rate - Left */}
                <g>
                  <circle cx="50" cy="140" r="15" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" />
                  <text x="50" y="137" textAnchor="middle" fontSize="6" fill="#ef4444" className="font-bold">♥</text>
                  <text x="50" y="146" textAnchor="middle" fontSize="5" fill="#ef4444" className="font-mono">{Math.round(heartRate)}</text>
                  <text x="50" y="154" textAnchor="middle" fontSize="3" fill="#ef4444">BPM</text>
                </g>
                
                {/* Mesh Network - Right */}
                <g>
                  <circle cx="150" cy="140" r="15" fill="rgba(168, 85, 247, 0.2)" stroke="#a855f7" strokeWidth="1" />
                  <text x="150" y="137" textAnchor="middle" fontSize="6" fill="#a855f7" className="font-bold">⬢</text>
                  <text x="150" y="146" textAnchor="middle" fontSize="5" fill="#a855f7" className="font-mono">{meshNodes}</text>
                  <text x="150" y="154" textAnchor="middle" fontSize="3" fill="#a855f7">MESH</text>
                </g>
                
                {/* Alpha Score - Bottom Left */}
                <g>
                  <rect x="30" y="180" width="35" height="18" rx="9" fill="rgba(34, 197, 94, 0.2)" stroke="#22c55e" strokeWidth="1" />
                  <text x="47" y="186" textAnchor="middle" fontSize="4" fill="#22c55e" className="font-bold">α-THREAD</text>
                  <text x="47" y="194" textAnchor="middle" fontSize="4" fill="#ffffff" className="font-mono">{alphaScore}</text>
                </g>
                
                {/* Beta Score - Bottom Right */}
                <g>
                  <rect x="135" y="180" width="35" height="18" rx="9" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1" />
                  <text x="152" y="186" textAnchor="middle" fontSize="4" fill="#3b82f6" className="font-bold">β-THREAD</text>
                  <text x="152" y="194" textAnchor="middle" fontSize="4" fill="#ffffff" className="font-mono">{betaScore}</text>
                </g>
                
                {/* Proof-of-Life Mining Indicator - Center Bottom */}
                <g>
                  {proofOfLifeActive && (
                    <g>
                      <circle
                        cx="100"
                        cy="200"
                        r="8"
                        fill={currentVariant.accent}
                        opacity="0.3"
                        className="animate-pulse"
                      />
                      <circle
                        cx="100"
                        cy="200"
                        r="4"
                        fill={currentVariant.accent}
                      />
                      <text x="100" y="212" textAnchor="middle" fontSize="3" fill={currentVariant.accent} className="font-bold">
                        PROOF-OF-LIFE ACTIVE
                      </text>
                    </g>
                  )}
                </g>
                
                {/* Digital Chimera Level */}
                <g>
                  <rect x="75" y="25" width="50" height="12" rx="6" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" strokeWidth="1" />
                  <text x="100" y="32" textAnchor="middle" fontSize="4" fill="#f59e0b" className="font-bold">
                    CHIMERA LV.{chimeraLevel}
                  </text>
                </g>
                
                {/* Date */}
                <text
                  x="100"
                  y="225"
                  textAnchor="middle"
                  fontSize="5"
                  fill="#94a3b8"
                >
                  {time.toLocaleDateString('en-US', { 
                    month: 'short',
                    day: 'numeric',
                    weekday: 'short'
                  })}
                </text>
              </svg>
            </div>
          </div>
        </div>
        
        {/* Watch Band */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 w-8 h-12 bg-gradient-to-b from-gray-800 to-gray-900 rounded-full shadow-lg" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8 w-8 h-12 bg-gradient-to-t from-gray-800 to-gray-900 rounded-full shadow-lg" />
      </div>
      
      {/* Price Tag */}
      <div 
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-black/20 backdrop-blur-md rounded-lg px-3 py-1 border border-white/10"
      >
        <div className="text-xs text-gray-400">Starting at</div>
        <div className="text-sm font-bold text-gradient">
          {currentVariant.price}
        </div>
      </div>
    </div>
  );
}