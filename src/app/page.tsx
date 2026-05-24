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
  // ============ SANTA CATARINA ============
  {
    id: 1,
    name: 'Rádio Jaraguá',
    city: 'Jaraguá do Sul',
    stream: 'https://stream.radiojaragua.com.br:8000/stream',
    icon: '📻',
  },
  {
    id: 2,
    name: '105 FM',
    city: 'Jaraguá do Sul',
    stream: 'http://67.23.242.170:9084/stream',
    icon: '🎵',
  },
  {
    id: 3,
    name: 'Studio FM 99.1',
    city: 'Jaraguá do Sul',
    stream: 'http://paineldj4.com.br:10234/stream?type=.mp3',
    icon: '🎙️',
  },
  {
    id: 4,
    name: 'Super Nova 101.9 FM',
    city: 'Jaraguá do Sul',
    stream: 'http://67.23.242.170:8049/',
    icon: '🌟',
  },
  {
    id: 5,
    name: 'Rádio Clube',
    city: 'Blumenau',
    stream: 'https://stream.radioclube.com.br:8000/stream',
    icon: '🎧',
  },
  {
    id: 6,
    name: 'Rádio Sentinela 1460 AM',
    city: 'Santa Catarina',
    stream: 'http://paineldj5.com.br:9225/stream?type=.mp3',
    icon: '📡',
  },
  {
    id: 7,
    name: 'Super Condá 610 AM',
    city: 'Chapecó',
    stream: 'http://rtmp.cdn.upx.net.br/3b6b_2/myStream.sdp/playlist.m3u8',
    icon: '🔊',
  },
  {
    id: 8,
    name: 'Oeste Capital 93.3',
    city: 'Chapecó',
    stream: 'http://rtmp.cdn.upx.net.br/3b6b_1/myStream.sdp/playlist.m3u8',
    icon: '🏙️',
  },
  {
    id: 9,
    name: 'Super Difusora 960 AM',
    city: 'Xanxerê',
    stream: 'http://radioweb.audiosul.com:8305/',
    icon: '📻',
  },
  {
    id: 10,
    name: 'Rádio Videira 88.5 FM',
    city: 'Videira',
    stream: 'https://stream.videirafm.com.br:8000/stream',
    icon: '🎵',
  },
  {
    id: 11,
    name: 'Rádio Viola',
    city: 'Sertanejo Raiz',
    stream: 'https://stream.radioviola.com.br:8000/stream',
    icon: '🪕',
  },
  // ============ NACIONAIS (GARANTIDAS) ============
  {
    id: 12,
    name: 'Jovem Pan',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/JP_SP_FMAAC.aac',
    icon: '🎤',
  },
  {
    id: 13,
    name: 'Band FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/BANDFM_SPAAC.aac',
    icon: '🎶',
  },
  {
    id: 14,
    name: 'Mix FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/MIXFM_SAOPAULOAAC.aac',
    icon: '🎧',
  },
  {
    id: 15,
    name: 'Transamérica',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/RT_TRANSAMERICA_SPAAC.aac',
    icon: '🎸',
  },
  {
    id: 16,
    name: 'Kiss FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/KISSFM_SPAAC.aac',
    icon: '💋',
  },
  {
    id: 17,
    name: 'Alpha FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/ALPHAFM_SPAAC.aac',
    icon: '🌙',
  },
  {
    id: 18,
    name: 'Nativa FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/NATIVA_SPAAC.aac',
    icon: '🌿',
  },
  {
    id: 19,
    name: 'Gazeta FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/GAZETA_FMAAC.aac',
    icon: '📻',
  },
  {
    id: 20,
    name: 'CBN',
    city: 'São Paulo',
    stream: 'https://medias.cbn.com.br/cbn',
    icon: '📰',
  },
  {
    id: 21,
    name: 'Band News FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/BANDNEWS_FMAAC.aac',
    icon: '📡',
  },
  {
    id: 22,
    name: 'Metropolitana FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/METROPOLITANA_FMAAC.aac',
    icon: '🏙️',
  },
  {
    id: 23,
    name: '89 FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/89FMAAC.aac',
    icon: '🎵',
  },
  {
    id: 24,
    name: 'Nova Brasil FM',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/NOVABRASIL_SPAAC.aac',
    icon: '🇧🇷',
  },
  {
    id: 25,
    name: 'Antena 1',
    city: 'São Paulo',
    stream: 'https://antena1.newradio.it/stream',
    icon: '📻',
  },
  {
    id: 26,
    name: 'Rádio Disney',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/RADIODISNEY_SPAAC.aac',
    icon: '🏰',
  },
  {
    id: 27,
    name: 'Rádio Globo',
    city: 'São Paulo',
    stream: 'https://playerservices.streamtheworld.com/api/livestream-redirect/RADIOGLOBO_SPAAC.aac',
    icon: '🌎',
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
  // Estado do player
  const [currentStation, setCurrentStation] = useState<Station>(stations[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(getInitialVolume)
  const [isMuted, setIsMuted] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Referências
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const isPlayingRef = useRef(false)

  // Mantém a ref sincronizada com o estado
  useEffect(() => {
    isPlayingRef.current = isPlaying
  }, [isPlaying])

  // =============================================
  // Salvar volume no localStorage quando mudar
  // =============================================
  useEffect(() => {
    localStorage.setItem('radio-volume', volume.toString())
  }, [volume])

  // =============================================
  // Configurar o elemento de áudio quando a estação muda
  // =============================================
  useEffect(() => {
    // Limpar áudio anterior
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

    // Eventos do áudio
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

    // Carregar o stream
    audio.src = currentStation.stream
    audio.load()

    // Se já estava tocando, inicia a nova estação automaticamente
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

  // =============================================
  // Atualizar volume em tempo real no elemento de áudio
  // =============================================
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume / 100
    }
  }, [volume, isMuted])

  // =============================================
  // Toggle Play/Pause
  // =============================================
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

  // =============================================
  // Trocar estação
  // =============================================
  const switchStation = useCallback(
    (station: Station) => {
      if (station.id === currentStation.id) {
        togglePlay()
        return
      }

      // Para a atual
      if (audioRef.current) {
        audioRef.current.pause()
      }

      // Inicia a nova
      setCurrentStation(station)
      setIsPlaying(true)
      setHasError(false)
      isPlayingRef.current = true
    },
    [currentStation, togglePlay]
  )

  // =============================================
  // Toggle Mute
  // =============================================
  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev)
  }, [])

  // =============================================
  // RENDERIZAÇÃO
  // =============================================
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#0a0a0a] via-[#0f0820] to-[#1a0a2e] text-white">
      {/* ============================================= */}
      {/* HEADER */}
      {/* ============================================= */}
      <header className="pt-8 pb-4 px-4 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Radio className="w-8 h-8 text-purple-400" />
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
            Rádio Online SC
          </h1>
        </div>
        <p className="text-gray-400 text-sm sm:text-base">
          As melhores rádios de Santa Catarina e do Brasil ao vivo 📻
        </p>
      </header>

      {/* ============================================= */}
      {/* CONTEÚDO PRINCIPAL */}
      {/* ============================================= */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        {/* ============================================= */}
        {/* PLAYER PRINCIPAL */}
        {/* ============================================= */}
        <section className="mb-10 mt-4">
          <div className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
            {/* Efeito de brilho no fundo */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-pink-600/5 to-amber-600/10 pointer-events-none" />

            <div className="relative z-10">
              {/* Indicador AO VIVO */}
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="live-dot" />
                <span className="text-red-500 font-bold text-sm tracking-widest uppercase animate-pulse">
                  AO VIVO
                </span>
              </div>

              {/* Nome da rádio atual */}
              <div className="text-center mb-2">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Music className="w-5 h-5 text-purple-400" />
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    {currentStation.name}
                  </h2>
                </div>
                <div className="flex items-center justify-center gap-1 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{currentStation.city}</span>
                </div>
              </div>

              {/* Equalizador visual */}
              <div className="my-6">
                <Equalizer isPlaying={isPlaying} />
              </div>

              {/* Mensagem de erro */}
              {hasError && (
                <div className="flex items-center justify-center gap-2 mb-4 text-red-400">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">
                    Estação indisponível. Tente novamente.
                  </span>
                </div>
              )}

              {/* Loading */}
              {isLoading && !hasError && (
                <div className="flex items-center justify-center gap-2 mb-4 text-purple-300">
                  <div className="w-4 h-4 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
                  <span className="text-sm">Conectando...</span>
                </div>
              )}

              {/* Botão Play/Pause */}
              <div className="flex justify-center mb-6">
                <button
                  onClick={togglePlay}
                  className="play-button group relative w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 transition-all duration-300 hover:scale-105 active:scale-95"
                  aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
                >
                  {/* Anel pulsante */}
                  {isPlaying && (
                    <span className="absolute inset-0 rounded-full border-2 border-purple-400 animate-ping opacity-30" />
                  )}
                  {isPlaying ? (
                    <Pause className="w-8 h-8 text-white fill-white" />
                  ) : (
                    <Play className="w-8 h-8 text-white fill-white ml-1" />
                  )}
                </button>
              </div>

              {/* Controle de Volume */}
              <div className="flex items-center gap-3 max-w-xs mx-auto">
                <button
                  onClick={toggleMute}
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={isMuted ? 'Ativar som' : 'Silenciar'}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-5 h-5" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </button>
                <Slider
                  value={[isMuted ? 0 : volume]}
                  min={0}
                  max={100}
                  step={1}
                  onValueChange={(val) => {
                    setVolume(val[0])
                    if (val[0] > 0) setIsMuted(false)
                  }}
                  className="flex-1 cursor-pointer [&_[data-slot=slider-track]]:bg-white/10 [&_[data-slot=slider-range]]:bg-gradient-to-r [&_[data-slot=slider-range]]:from-purple-500 [&_[data-slot=slider-range]]:to-pink-500 [&_[data-slot=slider-thumb]]:bg-white [&_[data-slot=slider-thumb]]:border-purple-400 [&_[data-slot=slider-thumb]]:w-4 [&_[data-slot=slider-thumb]]:h-4"
                />
                <span className="text-xs text-gray-400 w-8 text-right">
                  {isMuted ? '0' : volume}%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================= */}
        {/* GRID DE ESTAÇÕES */}
        {/* ============================================= */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold text-gray-200 mb-4 flex items-center gap-2">
            <Radio className="w-5 h-5 text-purple-400" />
            Estações Disponíveis
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stations.map((station) => {
              const isActive = station.id === currentStation.id
              return (
                <button
                  key={station.id}
                  onClick={() => switchStation(station)}
                  className={`station-card group rounded-xl p-4 sm:p-5 text-left transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] ${
                    isActive
                      ? 'active-station ring-2 ring-purple-500 shadow-lg shadow-purple-500/20'
                      : 'glass-card hover:ring-1 hover:ring-purple-500/30'
                  }`}
                  aria-label={`Ouvir ${station.name}`}
                >
                  {/* Ícone e indicador */}
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-2xl sm:text-3xl">{station.icon}</span>
                    {isActive && isPlaying && (
                      <div className="flex items-end gap-[2px] h-4">
                        <span className="mini-eq-bar w-[2px] bg-purple-400 rounded-full" style={{ animationDelay: '0s' }} />
                        <span className="mini-eq-bar w-[2px] bg-pink-400 rounded-full" style={{ animationDelay: '0.15s' }} />
                        <span className="mini-eq-bar w-[2px] bg-amber-400 rounded-full" style={{ animationDelay: '0.3s' }} />
                      </div>
                    )}
                    {isActive && !isPlaying && (
                      <span className="w-2 h-2 rounded-full bg-gray-500" />
                    )}
                  </div>

                  {/* Nome da rádio */}
                  <h4
                    className={`font-semibold text-sm sm:text-base mb-1 truncate ${
                      isActive ? 'text-purple-300' : 'text-white'
                    }`}
                  >
                    {station.name}
                  </h4>

                  {/* Cidade */}
                  <div className="flex items-center gap-1">
                    <MapPin
                      className={`w-3 h-3 ${
                        isActive ? 'text-purple-400' : 'text-gray-500'
                      }`}
                    />
                    <span
                      className={`text-xs truncate ${
                        isActive ? 'text-purple-300' : 'text-gray-500'
                      }`}
                    >
                      {station.city}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      </main>

      {/* ============================================= */}
      {/* FOOTER */}
      {/* ============================================= */}
      <footer className="py-6 text-center text-gray-500 text-sm mt-auto">
        <p>
          Criado por Francisco Curina 🚀
        </p>
      </footer>
    </div>
  )
                                         }
