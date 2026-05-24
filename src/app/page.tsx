'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Slider } from '@/components/ui/slider'
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Radio,
  MapPin,
  AlertCircle,
  Music,
} from 'lucide-react'

// =============================================
// DADOS DAS ESTAÇÕES
// =============================================
interface Station {
  id: number
  name: string
  city: string
  stream: string
  icon: string
}

const stations: Station[] = [
  // ============ NACIONAIS ============
  {
    id: 1,
    name: 'Mix FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/MIXFM_SAOPAULOAAC.aac',
    icon: '🎧',
  },
  {
    id: 2,
    name: 'Band FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/BANDFM_SPAAC.aac',
    icon: '🎶',
  },
  {
    id: 3,
    name: 'Nativa FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/NATIVA_SPAAC.aac',
    icon: '🌿',
  },
  // ============ SOMAFM (ELECTRONIC/AMBIENT) ============
  {
    id: 4,
    name: 'Beat Blender',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/beatblender-128-mp3',
    icon: '🎧',
  },
  {
    id: 5,
    name: 'Groove Salad',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/groovesalad-128-aac',
    icon: '🥗',
  },
  {
    id: 6,
    name: 'Drone Zone',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/dronezone-128-aac',
    icon: '🛸',
  },
  {
    id: 7,
    name: 'Lush',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/lush-128-aac',
    icon: '💫',
  },
  {
    id: 8,
    name: 'Deep Space One',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/deepspaceone-128-aac',
    icon: '🚀',
  },
  {
    id: 9,
    name: 'DEF CON Radio',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/defcon-128-mp3',
    icon: '💻',
  },
  {
    id: 10,
    name: 'PopTron',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/poptron-128-mp3',
    icon: '⚡',
  },
  {
    id: 11,
    name: 'Sonic Universe',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/sonicuniverse-192-mp3',
    icon: '🎷',
  },
  {
    id: 12,
    name: 'Folk Forward',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/folkfwd-64-aac',
    icon: '🎸',
  },
  {
    id: 13,
    name: 'Suburbs of Goa',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/suburbsofgoa-128-aac',
    icon: '🌏',
  },
  {
    id: 14,
    name: 'The Trip',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/thetrip-128-mp3',
    icon: '🎛️',
  },
  {
    id: 15,
    name: 'Digitalis',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/digitalis-128-aac',
    icon: '🎹',
  },
  {
    id: 16,
    name: 'Illinois Street Lounge',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/illstreet-128-aac',
    icon: '🍸',
  },
  {
    id: 17,
    name: 'Mission Control',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/missioncontrol-128-mp3',
    icon: '🛰️',
  },
  {
    id: 18,
    name: 'Dub Step Beyond',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/dubstep-256-mp3',
    icon: '🔊',
  },
  {
    id: 19,
    name: 'SF 10-33',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/sf1033-128-mp3',
    icon: '🚔',
  },
  {
    id: 20,
    name: 'Earwaves',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/earwaves-128-aac',
    icon: '🎼',
  },
  {
    id: 21,
    name: 'Doomed',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/doomed-128-mp3',
    icon: '🌑',
  },
]

// =============================================
// Função auxiliar para ler volume do localStorage
// =============================================
function getInitialVolume(): number {
  if (typeof window === 'undefined') return 75
  const saved = localStorage.getItem('radio-volume')
  if (saved) {
    const vol = parseInt(saved, 10)
    if (!isNaN(vol) && vol >= 0 && vol <= 100) return vol
  }
  return 75
}

// =============================================
// COMPONENTE DE BARRAS DO EQUALIZADOR
// =============================================
function Equalizer({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="flex items-end justify-center gap-[3px] h-10">
      {Array.from({ length: 16 }).map((_, i) => (
        <div
          key={i}
          className={`eq-bar rounded-full w-[3px] ${
            isPlaying ? 'eq-bar-active' : 'eq-bar-paused'
          }`}
          style={{
            animationDelay: `${i * 0.08}s`,
            backgroundColor:
              i % 3 === 0
                ? '#7c3aed'
                : i % 3 === 1
                ? '#ec4899'
                : '#f59e0b',
          }}
        />
      ))}
    </div>
  )
}

// =============================================
// COMPONENTE PRINCIPAL - RÁDIO ONLINE SC
// =============================================
export default function Home() {
  const [currentStation, setCurrentStation] = useState<Station>(stations[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(getInitialVolume)
  const [isMuted, setIsMuted] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const isPlayingRef = useRef(false)

  useEffect(() => {
    isPlayingRef.current = isPlaying
  }, [isPlaying])

  useEffect(() => {
    localStorage.setItem('radio-volume', volume.toString())
  }, [volume])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.removeAttribute('src')
      audioRef.current.load()
    }

    const audio = new Audio()
    audio.crossOrigin = 'anonymous'
    audio.volume = isMuted ? 0 : volume / 100
    audio.preload = 'none'
    audioRef.current = audio

    const onCanPlay = () => {
      setIsLoading(false)
      setHasError(false)
    }

    const onError = () => {
      setHasError(true)
      setIsLoading(false)
      setIsPlaying(false)
      isPlayingRef.current = false
    }

    const onWaiting = () => {
      setIsLoading(true)
    }

    const onPlaying = () => {
      setIsLoading(false)
      setHasError(false)
    }

    audio.addEventListener('canplay', onCanPlay)
    audio.addEventListener('error', onError)
    audio.addEventListener('waiting', onWaiting)
    audio.addEventListener('playing', onPlaying)

    audio.src = currentStation.stream
    audio.load()

    if (isPlayingRef.current) {
      audio.play().catch(() => {
        setHasError(true)
        setIsPlaying(false)
        setIsLoading(false)
        isPlayingRef.current = false
      })
    }

    return () => {
      audio.removeEventListener('canplay', onCanPlay)
      audio.removeEventListener('error', onError)
      audio.removeEventListener('waiting', onWaiting)
      audio.removeEventListener('playing', onPlaying)
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }
  }, [currentStation])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume / 100
    }
  }, [volume, isMuted])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlayingRef.current) {
      audio.pause()
      setIsPlaying(false)
      isPlayingRef.current = false
    } else {
      setHasError(false)
      setIsLoading(true)
      audio.play().catch(() => {
        setHasError(true)
        setIsPlaying(false)
        setIsLoading(false)
        isPlayingRef.current = false
      })
      setIsPlaying(true)
      isPlayingRef.current = true
    }
  }, [])

  const switchStation = useCallback(
    (station: Station) => {
      if (station.id === currentStation.id) {
        togglePlay()
        return
      }

      if (audioRef.current) {
        audioRef.current.pause()
      }

      setCurrentStation(station)
      setIsPlaying(true)
      setHasError(false)
      isPlayingRef.current = true
    },
    [currentStation, togglePlay]
  )

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#0a0a0a] via-[#0f0820] to-[#1a0a2e] text-white">
      <header className="pt-8 pb-4 px-4 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Radio className="w-8 h-8 text-purple-400" />
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
            Rádio Online SC
          </h1>
        </div>
        <p className="text-gray-400 text-sm sm:text-base">
          Mix FM, Band FM, Nativa FM e SomaFM 📻
        </p>
      </header>

      <main className="flex-1 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <section className="mb-10 mt-4">
          <div className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-pink-600/5 to-amber-600/10 pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="live-dot" />
                <span className="text-red-500 font-bold text-sm tracking-widest uppercase animate-pulse">AO VIVO</span>
              </div>
              <div className="text-center mb-2">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Music className="w-5 h-5 text-purple-400" />
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">{currentStation.name}</h2>
                </div>
                <div className="flex items-center justify-center gap-1 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{currentStation.city}</span>
                </div>
              </div>
              <div className="my-6"><Equalizer isPlaying={isPlaying} /></div>
              {hasError && (
                <div className="flex items-center justify-center gap-2 mb-4 text-red-400">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">Estação indisponível. Tente novamente.</span>
                </div>
              )}
              {isLoading && !hasError && (
                <div className="flex items-center justify-center gap-2 mb-4 text-purple-300">
                  <div className="w-4 h-4 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
                  <span className="text-sm">Conectando...</span>
                </div>
              )}
              <div className="flex justify-center mb-6">
                <button onClick={togglePlay} className="play-button group relative w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 transition-all duration-300 hover:scale-105 active:scale-95">
                  {isPlaying && <span className="absolute inset-0 rounded-full border-2 border-purple-400 animate-ping opacity-30" />}
                  {isPlaying ? <Pause className="w-8 h-8 text-white fill-white" /> : <Play className="w-8 h-8 text-white fill-white ml-1" />}
                </button>
              </div>
              <div className="flex items-center gap-3 max-w-xs mx-auto">
                <button onClick={toggleMute} className="text-gray-400 hover:text-white transition-colors">
                  {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <Slider value={[isMuted ? 0 : volume]} min={0} max={100} step={1} onValueChange={(val) => { setVolume(val[0]); if (val[0] > 0) setIsMuted(false) }} className="flex-1 cursor-pointer [&_[data-slot=slider-track]]:bg-white/10 [&_[data-slot=slider-range]]:bg-gradient-to-r [&_[data-slot=slider-range]]:from-purple-500 [&_[data-slot=slider-range]]:to-pink-500 [&_[data-slot=slider-thumb]]:bg-white [&_[data-slot=slider-thumb]]:border-purple-400 [&_[data-slot=slider-thumb]]:w-4 [&_[data-slot=slider-thumb]]:h-4" />
                <span className="text-xs text-gray-400 w-8 text-right">{isMuted ? '0' : volume}%</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h3 className="text-xl font-semibold text-gray-200 mb-4 flex items-center gap-2">
            <Radio className="w-5 h-5 text-purple-400" />
            Estações Disponíveis
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stations.map((station) => {
              const isActive = station.id === currentStation.id
              return (
                <button key={station.id} onClick={() => switchStation(station)} className={`station-card group rounded-xl p-4 sm:p-5 text-left transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] ${isActive ? 'active-station ring-2 ring-purple-500 shadow-lg shadow-purple-500/20' : 'glass-card hover:ring-1 hover:ring-purple-500/30'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-2xl sm:text-3xl">{station.icon}</span>
                    {isActive && isPlaying && (
                      <div className="flex items-end gap-[2px] h-4">
                        <span className="mini-eq-bar w-[2px] bg-purple-400 rounded-full" style={{ animationDelay: '0s' }} />
                        <span className="mini-eq-bar w-[2px] bg-pink-400 rounded-full" style={{ animationDelay: '0.15s' }} />
                        <span className="mini-eq-bar w-[2px] bg-amber-400 rounded-full" style={{ animationDelay: '0.3s' }} />
                      </div>
                    )}
                  </div>
                  <h4 className={`font-semibold text-sm sm:text-base mb-1 truncate ${isActive ? 'text-purple-300' : 'text-white'}`}>{station.name}</h4>
                  <div className="flex items-center gap-1">
                    <MapPin className={`w-3 h-3 ${isActive ? 'text-purple-400' : 'text-gray-500'}`} />
                    <span className={`text-xs truncate ${isActive ? 'text-purple-300' : 'text-gray-500'}`}>{station.city}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="py-6 text-center text-gray-500 text-sm mt-auto">
        <p>Criado por Francisco Curina 🚀</p>
      </footer>
    </div>
  )
          }
