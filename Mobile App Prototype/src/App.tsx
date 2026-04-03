import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Progress } from './components/ui/progress';
import { Badge } from './components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { 
  Play, 
  Palette, 
  Puzzle, 
  Upload, 
  Camera, 
  Grid3x3, 
  RotateCcw, 
  Zap,
  ArrowLeft,
  Star,
  Timer,
  Eye,
  Smartphone
} from 'lucide-react';

type Screen = 
  | 'splash'
  | 'hub'
  | 'game-dashboard'
  | 'create-mode'
  | 'puzzle-levels'
  | 'active-puzzle'
  | 'guided-regeneration'
  | 'symmetry-completion'
  | 'kolam-submission'
  | 'analysis-screen'
  | 'vr-transition';

const KolamPattern = ({ size = 100, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    className={className}
  >
    <defs>
      <pattern id="kolamDots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
        <circle cx="5" cy="5" r="1" fill="currentColor" opacity="0.3" />
      </pattern>
    </defs>
    <rect width="100" height="100" fill="url(#kolamDots)" />
    <path
      d="M20 20 Q50 10 80 20 Q90 50 80 80 Q50 90 20 80 Q10 50 20 20 Z M30 30 Q50 25 70 30 Q75 50 70 70 Q50 75 30 70 Q25 50 30 30 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M40 40 Q50 35 60 40 Q65 50 60 60 Q50 65 40 60 Q35 50 40 40 Z"
      fill="currentColor"
      opacity="0.5"
    />
  </svg>
);

const AnimatedKolam = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-32 h-32">
      <KolamPattern size={128} className="text-purple-600" />
      <svg className="absolute inset-0 w-32 h-32" viewBox="0 0 100 100">
        <path
          d="M20 20 Q50 10 80 20 Q90 50 80 80 Q50 90 20 80 Q10 50 20 20 Z"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="200"
          strokeDashoffset={200 - (progress * 2)}
          className="animate-pulse"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

const DrawingCanvas = ({ onDraw }: { onDraw?: (path: string) => void }) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPath, setCurrentPath] = useState('');

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg relative overflow-hidden">
      <svg
        width="100%"
        height="300"
        viewBox="0 0 300 300"
        className="cursor-crosshair"
        onMouseDown={() => setIsDrawing(true)}
        onMouseUp={() => setIsDrawing(false)}
        onMouseLeave={() => setIsDrawing(false)}
      >
        {/* Dot grid */}
        <defs>
          <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1.5" fill="#cbd5e1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
        
        {/* Sample Kolam pattern */}
        <path
          d="M60 60 Q90 40 120 60 Q140 90 120 120 Q90 140 60 120 Q40 90 60 60 Z"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M180 60 Q210 40 240 60 Q260 90 240 120 Q210 140 180 120 Q160 90 180 60 Z"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M120 180 Q150 160 180 180 Q200 210 180 240 Q150 260 120 240 Q100 210 120 180 Z"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    </div>
  );
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [puzzleProgress, setPuzzleProgress] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);

  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('hub');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-cyan-900 text-white p-6"
          >
            <AnimatedKolam />
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
            >
              Kolam AI
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-4 text-lg text-center opacity-80"
            >
              Ancient Art, Modern Intelligence
            </motion.p>
          </motion.div>
        );

      case 'hub':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen bg-gradient-to-br from-purple-50 to-cyan-50 p-6"
          >
            <div className="max-w-md mx-auto">
              <div className="text-center mb-8">
                <KolamPattern size={80} className="mx-auto mb-4 text-purple-600" />
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Kolam AI</h1>
                <p className="text-gray-600">Choose your experience</p>
              </div>

              <div className="space-y-4">
                <Card 
                  className="p-6 cursor-pointer hover:shadow-lg transition-shadow bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  onClick={() => setCurrentScreen('vr-transition')}
                >
                  <div className="flex items-center space-x-4">
                    <Eye className="w-8 h-8" />
                    <div>
                      <h3 className="text-xl font-semibold">VR/AR Experience</h3>
                      <p className="text-blue-100">Immersive Kolam creation</p>
                    </div>
                  </div>
                </Card>

                <Card 
                  className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setCurrentScreen('game-dashboard')}
                >
                  <div className="flex items-center space-x-4">
                    <Play className="w-8 h-8 text-green-600" />
                    <div>
                      <h3 className="text-xl font-semibold">Game</h3>
                      <p className="text-gray-600">Learn through play</p>
                    </div>
                  </div>
                </Card>

                <Card 
                  className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setCurrentScreen('kolam-submission')}
                >
                  <div className="flex items-center space-x-4">
                    <RotateCcw className="w-8 h-8 text-orange-600" />
                    <div>
                      <h3 className="text-xl font-semibold">Kolam Regeneration</h3>
                      <p className="text-gray-600">Analyze and recreate patterns</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        );

      case 'game-dashboard':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6"
          >
            <div className="max-w-md mx-auto">
              <div className="flex items-center mb-6">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentScreen('hub')}
                  className="mr-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-2xl font-bold text-gray-900">Game Dashboard</h1>
              </div>

              <div className="space-y-6">
                <Card 
                  className="p-8 cursor-pointer hover:shadow-lg transition-all hover:scale-105 bg-gradient-to-r from-pink-500 to-rose-500 text-white"
                  onClick={() => setCurrentScreen('create-mode')}
                >
                  <div className="text-center">
                    <Palette className="w-12 h-12 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold mb-2">Create Mode</h2>
                    <p className="text-pink-100">Sandbox - Free creation</p>
                  </div>
                </Card>

                <Card 
                  className="p-8 cursor-pointer hover:shadow-lg transition-all hover:scale-105 bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                  onClick={() => setCurrentScreen('puzzle-levels')}
                >
                  <div className="text-center">
                    <Puzzle className="w-12 h-12 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold mb-2">Puzzle Mode</h2>
                    <p className="text-indigo-100">Guided learning challenges</p>
                  </div>
                </Card>
              </div>

              <div className="mt-8 p-4 bg-white rounded-lg border">
                <h3 className="font-semibold text-gray-900 mb-2">Your Progress</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Patterns Created</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Puzzles Completed</span>
                    <span className="font-semibold">8/20</span>
                  </div>
                  <Progress value={40} className="mt-2" />
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'create-mode':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen bg-gray-50 p-4"
          >
            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentScreen('game-dashboard')}
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-xl font-bold">Create Mode</h1>
                <Button size="sm" variant="outline">Save</Button>
              </div>

              <DrawingCanvas />

              <div className="mt-4 flex flex-wrap gap-2">
                <Button size="sm" variant="outline">
                  <Grid3x3 className="w-4 h-4 mr-1" />
                  Grid
                </Button>
                <Button size="sm" variant="outline">
                  <RotateCcw className="w-4 h-4 mr-1" />
                  Symmetry
                </Button>
                <Button size="sm" variant="outline">Line</Button>
                <Button size="sm" variant="outline">Curve</Button>
                <Button size="sm" variant="outline">Eraser</Button>
              </div>

              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <Zap className="w-4 h-4 inline mr-1" />
                  Draw on one side to see automatic symmetry mirroring!
                </p>
              </div>
            </div>
          </motion.div>
        );

      case 'puzzle-levels':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4"
          >
            <div className="max-w-md mx-auto">
              <div className="flex items-center mb-6">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentScreen('game-dashboard')}
                  className="mr-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-xl font-bold">Puzzle Levels</h1>
              </div>

              <Tabs defaultValue="dot-to-dot" className="mb-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="dot-to-dot">Dot-to-Dot</TabsTrigger>
                  <TabsTrigger value="guided">Guided</TabsTrigger>
                  <TabsTrigger value="symmetry">Symmetry</TabsTrigger>
                </TabsList>

                <TabsContent value="dot-to-dot" className="mt-4">
                  <div className="grid grid-cols-3 gap-3">
                    {Array.from({ length: 12 }, (_, i) => (
                      <Card
                        key={i}
                        className={`aspect-square p-3 cursor-pointer hover:shadow-md transition-shadow ${
                          i < 5 ? 'bg-green-50 border-green-200' : i < 8 ? 'bg-yellow-50 border-yellow-200' : 'bg-red-50 border-red-200'
                        }`}
                        onClick={() => {
                          setSelectedLevel(i + 1);
                          setCurrentScreen('active-puzzle');
                        }}
                      >
                        <div className="flex flex-col items-center justify-center h-full">
                          <KolamPattern size={40} className="mb-2 text-gray-600" />
                          <Badge variant={i < 5 ? 'default' : i < 8 ? 'secondary' : 'destructive'} className="text-xs">
                            {i < 5 ? 'Easy' : i < 8 ? 'Medium' : 'Hard'}
                          </Badge>
                          <span className="text-sm font-semibold mt-1">{i + 1}</span>
                          {i < 5 && <Star className="w-3 h-3 text-yellow-500 mt-1" />}
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="guided">
                  <Button
                    className="w-full"
                    onClick={() => setCurrentScreen('guided-regeneration')}
                  >
                    Start Guided Mode
                  </Button>
                </TabsContent>

                <TabsContent value="symmetry">
                  <Button
                    className="w-full"
                    onClick={() => setCurrentScreen('symmetry-completion')}
                  >
                    Start Symmetry Mode
                  </Button>
                </TabsContent>
              </Tabs>
            </div>
          </motion.div>
        );

      case 'active-puzzle':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4"
          >
            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentScreen('puzzle-levels')}
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center text-sm">
                    <Timer className="w-4 h-4 mr-1" />
                    <span>2:34</span>
                  </div>
                  <div className="text-sm font-semibold">Score: 450</div>
                </div>
              </div>

              <div className="text-center mb-4">
                <h2 className="text-lg font-semibold">Level {selectedLevel}</h2>
                <p className="text-sm text-gray-600">Connect the dots to complete the pattern</p>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-lg p-4 mb-4">
                <svg width="100%" height="250" viewBox="0 0 250 250">
                  {/* Faint guide pattern */}
                  <path
                    d="M50 50 Q125 25 200 50 Q225 125 200 200 Q125 225 50 200 Q25 125 50 50 Z"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                  {/* Dots to connect */}
                  {[
                    [50, 50], [75, 35], [125, 25], [175, 35], [200, 50],
                    [225, 125], [200, 200], [175, 215], [125, 225], [75, 215],
                    [50, 200], [25, 125]
                  ].map(([x, y], i) => (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r="6"
                      fill="#3b82f6"
                      stroke="white"
                      strokeWidth="2"
                      className="cursor-pointer hover:fill-blue-600"
                    />
                  ))}
                  {/* Progress line */}
                  <path
                    d="M50 50 Q75 35 125 25"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Progress</span>
                  <span>25%</span>
                </div>
                <Progress value={25} />
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" className="flex-1">Hint</Button>
                <Button variant="outline" className="flex-1">Reset</Button>
              </div>
            </div>
          </motion.div>
        );

      case 'guided-regeneration':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 p-4"
          >
            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentScreen('puzzle-levels')}
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-lg font-semibold">Guided Regeneration</h1>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-lg p-4 mb-4">
                <svg width="100%" height="250" viewBox="0 0 250 250">
                  {/* Completed half */}
                  <path
                    d="M50 125 Q50 50 125 50 Q200 50 200 125"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M75 125 Q75 75 125 75 Q175 75 175 125"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  
                  {/* Guide lines for completion */}
                  <path
                    d="M50 125 Q50 200 125 200 Q200 200 200 125"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="2"
                    strokeDasharray="3,3"
                    opacity="0.5"
                  />
                  <path
                    d="M75 125 Q75 175 125 175 Q175 175 175 125"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="2"
                    strokeDasharray="3,3"
                    opacity="0.5"
                  />
                  
                  {/* Partially drawn completion */}
                  <path
                    d="M200 125 Q200 150 190 175"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Completion</span>
                  <span>50%</span>
                </div>
                <Progress value={50} className="mb-2" />
                <p className="text-sm text-gray-600 text-center">
                  Complete the lower half to match the symmetry
                </p>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200 mb-4">
                <p className="text-sm text-orange-800">
                  <Zap className="w-4 h-4 inline mr-1" />
                  Follow the guide lines to complete the symmetrical pattern
                </p>
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" className="flex-1">Show Hint</Button>
                <Button className="flex-1">Check Pattern</Button>
              </div>
            </div>
          </motion.div>
        );

      case 'symmetry-completion':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-50 p-4"
          >
            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentScreen('puzzle-levels')}
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-lg font-semibold">Symmetry Completion</h1>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-lg p-4 mb-4">
                <svg width="100%" height="250" viewBox="0 0 250 250">
                  {/* Grid lines */}
                  <line x1="125" y1="0" x2="125" y2="250" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="0" y1="125" x2="250" y2="125" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2,2" />
                  
                  {/* Original stroke in top-left quadrant */}
                  <path
                    d="M40 40 Q80 20 120 40 Q100 80 80 120 Q40 100 40 80 Q20 40 40 40 Z"
                    fill="none"
                    stroke="#0891b2"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  
                  {/* Auto-mirrored strokes */}
                  <path
                    d="M210 40 Q170 20 130 40 Q150 80 170 120 Q210 100 210 80 Q230 40 210 40 Z"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                  <path
                    d="M40 210 Q80 230 120 210 Q100 170 80 130 Q40 150 40 170 Q20 210 40 210 Z"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                  <path
                    d="M210 210 Q170 230 130 210 Q150 170 170 130 Q210 150 210 170 Q230 210 210 210 Z"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </div>

              <div className="p-4 bg-teal-50 rounded-lg border border-teal-200 mb-4">
                <p className="text-sm text-teal-800 text-center">
                  <Zap className="w-4 h-4 inline mr-1" />
                  Draw in one quadrant - watch as your pattern automatically mirrors across all four sections!
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm">Clear All</Button>
                <Button variant="outline" size="sm">Undo</Button>
                <Button variant="outline" size="sm">Save Pattern</Button>
                <Button size="sm">New Canvas</Button>
              </div>
            </div>
          </motion.div>
        );

      case 'kolam-submission':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-6"
          >
            <div className="max-w-md mx-auto">
              <div className="flex items-center mb-6">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentScreen('hub')}
                  className="mr-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-2xl font-bold text-gray-900">Kolam Submission</h1>
              </div>

              <div className="space-y-6">
                <Card className="p-8 text-center border-2 border-dashed border-gray-300 hover:border-orange-400 transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-semibold mb-2">Upload Image</h3>
                  <p className="text-gray-600 mb-4">Select a Kolam pattern to analyze</p>
                  <Button 
                    className="w-full bg-orange-500 hover:bg-orange-600"
                    onClick={() => setCurrentScreen('analysis-screen')}
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Choose Image
                  </Button>
                </Card>

                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4 cursor-pointer hover:shadow-md transition-shadow">
                    <div className="text-center">
                      <RotateCcw className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                      <h4 className="font-semibold">Regenerate</h4>
                      <p className="text-xs text-gray-600 mt-1">From previous submission</p>
                    </div>
                  </Card>

                  <Card className="p-4 cursor-pointer hover:shadow-md transition-shadow">
                    <div className="text-center">
                      <Grid3x3 className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <h4 className="font-semibold">Gallery</h4>
                      <p className="text-xs text-gray-600 mt-1">Explore examples</p>
                    </div>
                  </Card>
                </div>

                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <h4 className="font-semibold text-amber-800 mb-2">Recent Submissions</h4>
                  <div className="space-y-2">
                    {['Traditional Padi Kolam', 'Geometric Pattern #3', 'Festival Design'].map((name, i) => (
                      <div key={i} className="flex items-center justify-between p-2 bg-white rounded border">
                        <span className="text-sm">{name}</span>
                        <Button size="sm" variant="ghost">View</Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'analysis-screen':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-4"
          >
            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentScreen('kolam-submission')}
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <h1 className="text-lg font-bold">AI Analysis</h1>
              </div>

              <Card className="mb-6">
                <div className="p-4">
                  <div className="aspect-square bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                    <KolamPattern size={200} className="text-purple-600" />
                    {/* Analysis overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg width="200" height="200" viewBox="0 0 200 200" className="absolute">
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />
                        <line x1="100" y1="20" x2="100" y2="180" stroke="#ef4444" strokeWidth="1" opacity="0.7" />
                        <line x1="20" y1="100" x2="180" y2="100" stroke="#ef4444" strokeWidth="1" opacity="0.7" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="font-semibold text-center">Uploaded Pattern Analysis</h3>
                </div>
              </Card>

              <div className="space-y-4">
                <Card className="p-4">
                  <h4 className="font-semibold text-emerald-800 mb-3">Mathematical DNA</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Detected Grid:</span>
                      <Badge variant="secondary">9x9</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Symmetry:</span>
                      <Badge variant="secondary">C4 Rotational</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Structure:</span>
                      <Badge variant="secondary">Eulerian Path</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Complexity:</span>
                      <Badge variant="secondary">Medium</Badge>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <h4 className="font-semibold text-emerald-800 mb-3">Pattern Analysis</h4>
                  <div className="space-y-2 text-sm">
                    <p>✓ Traditional geometric structure detected</p>
                    <p>✓ Perfect rotational symmetry identified</p>
                    <p>✓ Single continuous path confirmed</p>
                    <p>✓ Dot grid alignment: 95% accuracy</p>
                  </div>
                </Card>

                <div className="flex space-x-2">
                  <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                    Generate Instructions
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Save Analysis
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'vr-transition':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white p-6 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <div className="relative z-10 max-w-md mx-auto flex flex-col items-center justify-center min-h-screen text-center">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentScreen('hub')}
                className="absolute top-4 left-4 text-white hover:bg-white/20"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>

              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="mb-8"
              >
                <Smartphone className="w-24 h-24 mx-auto mb-4" />
              </motion.div>

              <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Step Inside
              </h1>
              <p className="text-lg mb-8 text-white/80">
                Experience Kolam creation in immersive VR/AR
              </p>

              <div className="space-y-4 w-full">
                <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-6">
                  <Eye className="w-8 h-8 mx-auto mb-3 text-cyan-400" />
                  <h3 className="font-semibold mb-2">Immersive Creation</h3>
                  <p className="text-sm text-white/70">
                    Draw patterns in 3D space with hand gestures
                  </p>
                </Card>

                <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-6">
                  <Grid3x3 className="w-8 h-8 mx-auto mb-3 text-purple-400" />
                  <h3 className="font-semibold mb-2">Spatial Understanding</h3>
                  <p className="text-sm text-white/70">
                    Learn geometry through spatial interaction
                  </p>
                </Card>

                <Button 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 mt-6"
                >
                  Launch VR Experience
                </Button>
              </div>

              <p className="text-xs text-white/50 mt-6">
                VR headset required for full experience
              </p>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/10 to-transparent backdrop-blur-sm"></div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen font-sans">
      <AnimatePresence mode="wait">
        {renderScreen()}
      </AnimatePresence>
    </div>
  );
}