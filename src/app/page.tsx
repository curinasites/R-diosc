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
  // ============ NACIONAIS BRASIL ============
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
  // ============ SUÍÇA (CH) ============
  {
    id: 4,
    name: 'SRF 4 News',
    city: 'Suíça',
    stream: 'http://stream.srg-ssr.ch/drs4news/mp3_128.m3u',
    icon: '📰',
  },
  {
    id: 5,
    name: 'SRF 1',
    city: 'Suíça',
    stream: 'http://stream.srg-ssr.ch/drs1/mp3_128.m3u',
    icon: '🇨🇭',
  },
  {
    id: 6,
    name: 'SRF 2',
    city: 'Suíça',
    stream: 'http://stream.srg-ssr.ch/drs2/mp3_128.m3u',
    icon: '🇨🇭',
  },
  {
    id: 7,
    name: 'SRF 3',
    city: 'Suíça',
    stream: 'http://stream.srg-ssr.ch/drs3/mp3_128.m3u',
    icon: '🇨🇭',
  },
  {
    id: 8,
    name: 'SRF Virus',
    city: 'Suíça',
    stream: 'http://stream.srg-ssr.ch/drsvirus/mp3_128.m3u',
    icon: '🦠',
  },
  {
    id: 9,
    name: 'Radio Swiss Classic',
    city: 'Suíça',
    stream: 'http://stream.srg-ssr.ch/rsc_de/mp3_128.m3u',
    icon: '🎻',
  },
  {
    id: 10,
    name: 'Radio Swiss Jazz',
    city: 'Suíça',
    stream: 'http://stream.srg-ssr.ch/m/rsj/mp3_128',
    icon: '🎷',
  },
  {
    id: 11,
    name: 'Radio LoRa',
    city: 'Suíça',
    stream: 'http://lora.ice.infomaniak.ch:80/lora-192',
    icon: '📻',
  },
  {
    id: 12,
    name: 'Radio Stadtfilter',
    city: 'Suíça',
    stream: 'http://stream3.stadtfilter.net:9300/',
    icon: '🏙️',
  },
  // ============ REINO UNIDO (BBC) ============
  {
    id: 13,
    name: 'BBC Radio 1',
    city: 'Reino Unido',
    stream: 'http://bbcmedia.ic.llnwd.net/stream/bbcmedia_radio1_mf_p',
    icon: '🇬🇧',
  },
  {
    id: 14,
    name: 'BBC Radio 2',
    city: 'Reino Unido',
    stream: 'http://bbcmedia.ic.llnwd.net/stream/bbcmedia_radio2_mf_p',
    icon: '🇬🇧',
  },
  {
    id: 15,
    name: 'BBC Radio 3',
    city: 'Reino Unido',
    stream: 'http://bbcmedia.ic.llnwd.net/stream/bbcmedia_radio3_mf_p',
    icon: '🇬🇧',
  },
  {
    id: 16,
    name: 'BBC Radio 4',
    city: 'Reino Unido',
    stream: 'http://bbcmedia.ic.llnwd.net/stream/bbcmedia_radio4fm_mf_p',
    icon: '🇬🇧',
  },
  {
    id: 17,
    name: 'BBC Radio 4 Extra',
    city: 'Reino Unido',
    stream: 'http://open.live.bbc.co.uk/mediaselector/5/select/version/2.0/mediaset/http-icy-mp3-a/vpid/bbc_radio_four_extra/format/pls.pls',
    icon: '🇬🇧',
  },
  {
    id: 18,
    name: 'BBC Radio 5 live',
    city: 'Reino Unido',
    stream: 'http://bbcmedia.ic.llnwd.net/stream/bbcmedia_radio5live_mf_p',
    icon: '🇬🇧',
  },
  {
    id: 19,
    name: 'BBC Radio 6',
    city: 'Reino Unido',
    stream: 'http://bbcmedia.ic.llnwd.net/stream/bbcmedia_6music_mf_p',
    icon: '🇬🇧',
  },
  {
    id: 20,
    name: 'BBC 1Xtra',
    city: 'Reino Unido',
    stream: 'http://open.live.bbc.co.uk/mediaselector/5/select/version/2.0/mediaset/http-icy-mp3-a/vpid/bbc_1xtra/format/pls.pls',
    icon: '🇬🇧',
  },
  {
    id: 21,
    name: 'BBC World Service',
    city: 'Reino Unido',
    stream: 'http://bbcwssc.ic.llnwd.net/stream/bbcwssc_mp1_ws-eieuk',
    icon: '🌍',
  },
  {
    id: 22,
    name: 'BBC Asian Network',
    city: 'Reino Unido',
    stream: 'http://bbcmedia.ic.llnwd.net/stream/bbcmedia_asianet_mf_p',
    icon: '🇬🇧',
  },
  // ============ ESPANHA ============
  {
    id: 23,
    name: 'Onda Arte Radio',
    city: 'Espanha',
    stream: 'http://87.98.229.193:8004/',
    icon: '🎨',
  },
  {
    id: 24,
    name: 'TNT Radio Rock',
    city: 'Espanha',
    stream: 'http://iplinea.com:9346',
    icon: '🎸',
  },
  {
    id: 25,
    name: 'RadioGED',
    city: 'Espanha',
    stream: 'http://s23.myradiostream.com:6886/',
    icon: '📻',
  },
  {
    id: 26,
    name: 'Chueca FM',
    city: 'Espanha',
    stream: 'http://streaming.elitecomunicacion.es:8060',
    icon: '🏳️‍🌈',
  },
  {
    id: 27,
    name: "L'onze Ràdio Barcelona",
    city: 'Barcelona',
    stream: 'http://81.38.103.95:8000',
    icon: '🎙️',
  },
  {
    id: 28,
    name: 'Mass Radio',
    city: 'Espanha',
    stream: 'http://5.135.183.124:8106/stream',
    icon: '📻',
  },
  {
    id: 29,
    name: 'SL RADIO',
    city: 'Espanha',
    stream: 'http://91.121.134.23:8000/SLRADIO.mp3',
    icon: '📻',
  },
  {
    id: 30,
    name: 'Radio Benicalap',
    city: 'Valência',
    stream: 'http://ns6.emisionlocal.com:9082/live',
    icon: '📻',
  },
  {
    id: 31,
    name: 'Ràdio Sant Joan',
    city: 'Espanha',
    stream: 'http://www.radiosantjoan.es:8101',
    icon: '📻',
  },
  {
    id: 32,
    name: 'A Mi Virgen Del Rocio',
    city: 'Espanha',
    stream: 'http://198.50.101.130:4455',
    icon: '🙏',
  },
  {
    id: 33,
    name: 'FM Radio Esperanza',
    city: 'Espanha',
    stream: 'http://radioserver6.profesionalhosting.com:8044',
    icon: '✨',
  },
  {
    id: 34,
    name: 'RadioTop20',
    city: 'Espanha',
    stream: 'http://sc1.ipip.cz:8012/',
    icon: '🔝',
  },
  {
    id: 35,
    name: 'Neo64Radio',
    city: 'Espanha',
    stream: 'http://www.neo64radio.com:7000',
    icon: '📻',
  },
  {
    id: 36,
    name: 'Helmantica FM',
    city: 'Espanha',
    stream: 'http://streaming-live.es:9860/live',
    icon: '📻',
  },
  {
    id: 37,
    name: 'CST Radio',
    city: 'Espanha',
    stream: 'http://srv3021.lcinternet.com:8012/stream',
    icon: '📻',
  },
  {
    id: 38,
    name: 'Beach House Radio Terrazza',
    city: 'Espanha',
    stream: 'http://s8.streammonster.com:8280/',
    icon: '🏖️',
  },
  {
    id: 39,
    name: 'DobleSound Canarias Deejays',
    city: 'Canárias',
    stream: 'http://178.33.161.227:6062',
    icon: '🎧',
  },
  {
    id: 40,
    name: 'Estación RADIODIFUSORA',
    city: 'Espanha',
    stream: 'http://146.185.17.193:8015/eR',
    icon: '📡',
  },
  {
    id: 41,
    name: 'El Signo',
    city: 'Espanha',
    stream: 'http://2k1webdesign.com:8700/',
    icon: '📻',
  },
  {
    id: 42,
    name: 'latinoviedofm',
    city: 'Espanha',
    stream: 'http://radio.freeshoutcast.com:10638',
    icon: '💃',
  },
  {
    id: 43,
    name: 'ONDA DISNEY MUSIC',
    city: 'Espanha',
    stream: 'http://premiumca3.listen2myradio.com/tunein.php/rtvmulti/playlist.pls',
    icon: '🏰',
  },
  {
    id: 44,
    name: 'screamforme radio',
    city: 'Espanha',
    stream: 'http://giss.tv:8000/screamforme.ogg',
    icon: '🎸',
  },
  {
    id: 45,
    name: 'La Mix',
    city: 'Espanha',
    stream: 'http://stream.grupoeurostreaming.com:9956/',
    icon: '🎵',
  },
  {
    id: 46,
    name: 'Onda Edit',
    city: 'Espanha',
    stream: 'http://live.ondaedit.com:8016',
    icon: '📻',
  },
  {
    id: 47,
    name: 'LATINSPAINRADIO',
    city: 'Espanha',
    stream: 'http://23.229.16.122:7054',
    icon: '💃',
  },
  {
    id: 48,
    name: 'Area Zero Radio',
    city: 'Espanha',
    stream: 'http://212.129.1.143:9912',
    icon: '📻',
  },
  {
    id: 49,
    name: 'Diversafm',
    city: 'Espanha',
    stream: 'http://195.154.32.240:8007/',
    icon: '📻',
  },
  {
    id: 50,
    name: "JLLuengo's Station ONE",
    city: 'Espanha',
    stream: 'http://jlluengo.dyndns.info:8000/radioh',
    icon: '📻',
  },
  {
    id: 51,
    name: 'Radio Gigante',
    city: 'Espanha',
    stream: 'http://server1.beatproducciones.com:8052/',
    icon: '📻',
  },
  {
    id: 52,
    name: 'Life Music Radio',
    city: 'Espanha',
    stream: 'http://188.165.58.191:43358',
    icon: '🎵',
  },
  {
    id: 53,
    name: 'Tu Tiempo radio',
    city: 'Espanha',
    stream: 'http://64.37.54.196:5606',
    icon: '⏰',
  },
  {
    id: 54,
    name: 'Tu Tienda Hosting',
    city: 'Espanha',
    stream: 'http://188.95.248.116:9998/',
    icon: '🛒',
  },
  {
    id: 55,
    name: 'Divina FM',
    city: 'Espanha',
    stream: 'http://usa4.fastcast4u.com:5652/1/',
    icon: '✨',
  },
  {
    id: 56,
    name: 'Radio Familiar España',
    city: 'Espanha',
    stream: 'http://176.31.244.46:9942',
    icon: '👨‍👩‍👧‍👦',
  },
  {
    id: 57,
    name: 'MI RADIO ONLINE',
    city: 'Espanha',
    stream: 'http://shout.zuperdns.net:8130',
    icon: '📻',
  },
  {
    id: 58,
    name: 'Onda Gominola',
    city: 'Espanha',
    stream: 'http://94.76.254.232:9998/',
    icon: '🍬',
  },
  {
    id: 59,
    name: 'Radio Vitoria',
    city: 'Vitoria',
    stream: 'http://195.55.74.215/eitb/radiovitoria.mp3?GKID=563e94dc060311e587c300163ea2c744',
    icon: '📻',
  },
  {
    id: 60,
    name: 'SomosRadio.es',
    city: 'Espanha',
    stream: 'http://vega.egostreaming.com/tunein/jtqfsytm.pls',
    icon: '📻',
  },
  {
    id: 61,
    name: 'Formula 30 Barcelona',
    city: 'Barcelona',
    stream: 'http://87.106.173.157:8005/emisoras.mp3',
    icon: '🎵',
  },
  {
    id: 62,
    name: 'Radio Ilusiones',
    city: 'Espanha',
    stream: 'http://188.95.248.97:8001/stream',
    icon: '✨',
  },
  {
    id: 63,
    name: 'Spoon.fm',
    city: 'Espanha',
    stream: 'http://5.2.65.47:9974',
    icon: '🥄',
  },
  {
    id: 64,
    name: 'Formula 30 Cordoba',
    city: 'Córdoba',
    stream: 'http://87.106.173.157:8005/cordoba.mp3',
    icon: '🎵',
  },
  {
    id: 65,
    name: 'Euskadi Irratia',
    city: 'País Basco',
    stream: 'http://195.55.74.224/eitb/euskadiirratia.mp3?GKID=21a40a24ff4411e4911200163ea2c744',
    icon: '🇪🇸',
  },
  {
    id: 66,
    name: 'AcrosSsounD Radio',
    city: 'Espanha',
    stream: 'http://212.83.143.231:9976',
    icon: '🔊',
  },
  {
    id: 67,
    name: 'Fresh FM Radio',
    city: 'Espanha',
    stream: 'http://46.20.239.12:8010',
    icon: '🌿',
  },
  {
    id: 68,
    name: 'Radio Tierra Andaluza',
    city: 'Andaluzia',
    stream: 'http://84.124.94.5:9402',
    icon: '🌍',
  },
  {
    id: 69,
    name: 'Vibe FM',
    city: 'Espanha',
    stream: 'http://broker.proradiostreaming.com/?Type=mediaplayer&Stream=vibespain',
    icon: '🎵',
  },
  {
    id: 70,
    name: 'bipolarfm',
    city: 'Espanha',
    stream: 'http://stream1.bipolarfm.com:8000/stream1',
    icon: '📻',
  },
  {
    id: 71,
    name: 'Formula 30 Madrid',
    city: 'Madrid',
    stream: 'http://emisorasmusicales.es:8005/formula30SP.mp3',
    icon: '🎵',
  },
  {
    id: 72,
    name: 'Technical FM',
    city: 'Espanha',
    stream: 'http://95.154.254.134:7920',
    icon: '🔧',
  },
  {
    id: 73,
    name: 'R.R.Radio',
    city: 'Espanha',
    stream: 'http://198.27.80.33:6066',
    icon: '📻',
  },
  {
    id: 74,
    name: 'torreFM',
    city: 'Espanha',
    stream: 'http://5.135.230.144:11800',
    icon: '🗼',
  },
  {
    id: 75,
    name: 'Radio Kadish',
    city: 'Espanha',
    stream: 'http://radioserver4.profesionalhosting.com:11849/',
    icon: '📻',
  },
  {
    id: 76,
    name: 'Formula Fun',
    city: 'Espanha',
    stream: 'http://giss.tv:8000/fun-radio.mp3',
    icon: '🎉',
  },
  {
    id: 77,
    name: 'Formula Hit Cádiz',
    city: 'Cádiz',
    stream: 'http://www.giss.tv:8000/formulahitradio.mp3',
    icon: '🎵',
  },
  {
    id: 78,
    name: 'radio amigos forever cj',
    city: 'Espanha',
    stream: 'http://178.33.114.254:8036',
    icon: '🤝',
  },
  {
    id: 79,
    name: 'Radio Cima',
    city: 'Espanha',
    stream: 'http://87.98.216.82:9012',
    icon: '🏔️',
  },
  {
    id: 80,
    name: 'Todo Exitos Radio',
    city: 'Espanha',
    stream: 'http://91.121.155.204:8013',
    icon: '🎵',
  },
  {
    id: 81,
    name: 'luzdelsurradio',
    city: 'Espanha',
    stream: 'http://server8.20comunicacion.com:8006',
    icon: '💡',
  },
  {
    id: 82,
    name: 'Radio Miguelturra',
    city: 'Miguelturra',
    stream: 'http://radio.ayto-miguelturra.es:8000/radio',
    icon: '📻',
  },
  {
    id: 83,
    name: 'New Soul',
    city: 'Espanha',
    stream: 'http://newsoul.lanochedelhombrelobo.org:8001/newsoul.ogg',
    icon: '🎵',
  },
  {
    id: 84,
    name: 'todoexitos indie',
    city: 'Espanha',
    stream: 'http://marconi.todoexitos.com:8022/',
    icon: '🎸',
  },
  {
    id: 85,
    name: 'Radio Ranilla',
    city: 'Espanha',
    stream: 'http://209.172.55.243:8000/radioranilla',
    icon: '📻',
  },
  {
    id: 86,
    name: 'Salesianas Radio Tenerife',
    city: 'Tenerife',
    stream: 'http://212.83.141.65:9842',
    icon: '📻',
  },
  {
    id: 87,
    name: 'Todoexitos Metal',
    city: 'Espanha',
    stream: 'http://hertz.todoexitos.com:8206/',
    icon: '🤘',
  },
  {
    id: 88,
    name: 'Agora Sol Radio',
    city: 'Espanha',
    stream: 'http://tesla.todoexitos.com:9370/',
    icon: '☀️',
  },
  {
    id: 89,
    name: 'Otro Nivel Con Cristo',
    city: 'Espanha',
    stream: 'http://192.99.0.170:5447/',
    icon: '✝️',
  },
  {
    id: 90,
    name: 'todoexitos radio',
    city: 'Espanha',
    stream: 'http://marconi.todoexitos.com:8050/',
    icon: '🎵',
  },
  {
    id: 91,
    name: 'CENT-7 Música',
    city: 'Espanha',
    stream: 'http://81.95.0.68:8000',
    icon: '🎵',
  },
  {
    id: 92,
    name: 'Radio Andalucía Información',
    city: 'Andaluzia',
    stream: 'http://195.55.74.215/rtva/radioandalucia.mp3?GKID=e4d1227e041811e5927300163e914f69',
    icon: '📰',
  },
  {
    id: 93,
    name: 'Pla Carolinas Radio',
    city: 'Espanha',
    stream: 'http://50.7.184.106:8744/',
    icon: '📻',
  },
  {
    id: 94,
    name: 'Smooth FM Live',
    city: 'Espanha',
    stream: 'http://50.7.96.138:8140/',
    icon: '🎵',
  },
  {
    id: 95,
    name: 'Todoexitos Radio Soundtrack',
    city: 'Espanha',
    stream: 'http://www.todoexitos.com/m3u/soundtrack.m3u',
    icon: '🎬',
  },
  {
    id: 96,
    name: 'Hard Djs Sound',
    city: 'Espanha',
    stream: 'http://212.83.172.164:9988/',
    icon: '🎧',
  },
  {
    id: 97,
    name: 'Guadalinfo Radio',
    city: 'Espanha',
    stream: 'http://95.211.0.92:8050/',
    icon: '📻',
  },
  {
    id: 98,
    name: 'Impossible Radio Zaragoza',
    city: 'Zaragoza',
    stream: 'http://82.145.43.92:8398',
    icon: '📻',
  },
  {
    id: 99,
    name: 'EldaNoticias.com',
    city: 'Elda',
    stream: 'http://www.eldanoticias.com:8099/live.mp3',
    icon: '📰',
  },
  {
    id: 100,
    name: 'PositivaFM',
    city: 'Espanha',
    stream: 'http://188.165.222.163:8006',
    icon: '😊',
  },
  {
    id: 101,
    name: 'Radio Uriel',
    city: 'Espanha',
    stream: 'http://108.163.229.102:8157/stream',
    icon: '📻',
  },
  {
    id: 102,
    name: 'AMC Radio 5',
    city: 'Espanha',
    stream: 'http://srv0410.radiostreaming.es/tunein.php/amcradi1/playlist.pls',
    icon: '📻',
  },
  {
    id: 103,
    name: 'Agua Viva Radio',
    city: 'Espanha',
    stream: 'http://217.197.27.96:8000/aguaemisor',
    icon: '💧',
  },
  {
    id: 104,
    name: 'bulovaradio',
    city: 'Espanha',
    stream: 'http://90.161.22.145:8001',
    icon: '📻',
  },
  {
    id: 105,
    name: 'English Radio Pollensa',
    city: 'Pollensa',
    stream: 'http://vega.egostreaming.com:8094',
    icon: '🇬🇧',
  },
  {
    id: 106,
    name: 'Radio Onda Estelar',
    city: 'Espanha',
    stream: 'http://176.31.244.46:9910',
    icon: '⭐',
  },
  {
    id: 107,
    name: 'Yo Soy Venezolano Radio',
    city: 'Espanha',
    stream: 'http://199.89.54.98:9320',
    icon: '🇻🇪',
  },
  {
    id: 108,
    name: 'MegaMusic-Radio.Com',
    city: 'Espanha',
    stream: 'http://91.235.40.67:9992/',
    icon: '🎵',
  },
  {
    id: 109,
    name: 'Aguilas hit Radio',
    city: 'Águilas',
    stream: 'http://178.33.162.8:9984/',
    icon: '🎵',
  },
  {
    id: 110,
    name: 'BUM FM',
    city: 'Espanha',
    stream: 'http://212.129.60.86:9944',
    icon: '💥',
  },
  {
    id: 111,
    name: 'Radio Puro sentimientos',
    city: 'Espanha',
    stream: 'http://198.50.101.130:1111',
    icon: '💖',
  },
  {
    id: 112,
    name: 'Águilas Radio',
    city: 'Águilas',
    stream: 'http://streaming6.elitecomunicacion.es:8032/',
    icon: '📻',
  },
  {
    id: 113,
    name: 'Creciendo en Cristo',
    city: 'Espanha',
    stream: 'http://74.222.7.26:26411/live',
    icon: '✝️',
  },
  {
    id: 114,
    name: 'Enigma Sound Radio',
    city: 'Espanha',
    stream: 'http://giss.tv:8001/enigmasoundradio.mp3',
    icon: '❓',
  },
  {
    id: 115,
    name: 'ladanceradio',
    city: 'Espanha',
    stream: 'http://ladanceradio.es:8002/stream',
    icon: '💃',
  },
  {
    id: 116,
    name: 'Radio Buenisima FM',
    city: 'Espanha',
    stream: 'http://184.173.77.4:9825',
    icon: '👍',
  },
  {
    id: 117,
    name: 'Nueva Generacion',
    city: 'Espanha',
    stream: 'http://stream2.ngradio.es/',
    icon: '🆕',
  },
  {
    id: 118,
    name: 'Alcala Dial',
    city: 'Alcalá',
    stream: 'http://streaming.elitecomunicacion.es:8136',
    icon: '📻',
  },
  {
    id: 119,
    name: 'Blanch Heladito Radio',
    city: 'Espanha',
    stream: 'http://173.249.145.57:7212/',
    icon: '🍦',
  },
  {
    id: 120,
    name: 'Onda Occidental',
    city: 'Espanha',
    stream: 'http://91.121.77.67:8028/',
    icon: '🌊',
  },
  {
    id: 121,
    name: 'Radio Viva Estepona',
    city: 'Estepona',
    stream: 'http://173.243.114.66:8070',
    icon: '📻',
  },
  {
    id: 122,
    name: 'SLClubbing radio',
    city: 'Espanha',
    stream: 'http://giss.tv:8000/baccorivera.mp3',
    icon: '🪩',
  },
  {
    id: 123,
    name: 'Blanco Y Negro Non Stop Dance',
    city: 'Espanha',
    stream: 'http://85.17.93.30:8010',
    icon: '🕺',
  },
  {
    id: 124,
    name: 'mskmakina',
    city: 'Espanha',
    stream: 'http://195.154.55.180:9996/',
    icon: '🎹',
  },
  {
    id: 125,
    name: 'Nueva Onda Puertollano',
    city: 'Puertollano',
    stream: 'http://178.33.162.8:7020',
    icon: '📻',
  },
  {
    id: 126,
    name: 'Radio Alicante Sport - PDR',
    city: 'Alicante',
    stream: 'http://82.159.236.21:8016',
    icon: '⚽',
  },
  {
    id: 127,
    name: 'Kiss Canaries',
    city: 'Canárias',
    stream: 'http://s3.viastreaming.net:8570',
    icon: '💋',
  },
  {
    id: 128,
    name: 'PASION DE ALJARAFE RADIO',
    city: 'Aljarafe',
    stream: 'http://87.98.229.193:11617/',
    icon: '❤️',
  },
  {
    id: 129,
    name: 'Super Exitos FM Barcelona',
    city: 'Barcelona',
    stream: 'http://173.249.145.57:7090/',
    icon: '🎵',
  },
  {
    id: 130,
    name: 'Emisora Internacional La Vitrola',
    city: 'Espanha',
    stream: 'http://87.98.229.193:9737/',
    icon: '📻',
  },
  {
    id: 131,
    name: 'Radio Ecca',
    city: 'Espanha',
    stream: 'http://75.102.19.52:8000/4c3ice5520',
    icon: '📚',
  },
  {
    id: 132,
    name: 'Radio De La Paz',
    city: 'Espanha',
    stream: 'http://radio.alvarezdeperea.net:8000/rdlp',
    icon: '🕊️',
  },
  {
    id: 133,
    name: 'Instrumental Cristiana',
    city: 'Espanha',
    stream: 'http://80.38.205.53:8000',
    icon: '🎹',
  },
  {
    id: 134,
    name: 'Postaway Radio',
    city: 'Espanha',
    stream: 'http://flujo.postaway.es',
    icon: '📻',
  },
  {
    id: 135,
    name: 'Missió Evangèlica Sant Cugat',
    city: 'Sant Cugat',
    stream: 'http://72.29.81.205:8036/',
    icon: '⛪',
  },
  {
    id: 136,
    name: 'Aart - Radio Tossa',
    city: 'Tossa',
    stream: 'http://streaming.enantena.com:8000/radiotossa56.mp3',
    icon: '📻',
  },
  {
    id: 137,
    name: 'OIDRadio Nacional',
    city: 'Espanha',
    stream: 'http://strc06.emisorasonline.es:8002/live',
    icon: '📻',
  },
  {
    id: 138,
    name: 'La Caderona FM',
    city: 'Espanha',
    stream: 'http://76.72.160.230:9902/',
    icon: '📻',
  },
  {
    id: 139,
    name: 'Astral FM',
    city: 'Espanha',
    stream: 'http://188.165.248.198:44018',
    icon: '🌟',
  },
  {
    id: 140,
    name: 'factory fm madrid',
    city: 'Madrid',
    stream: 'http://sv1.blindstream.com:8002/live',
    icon: '🏭',
  },
  {
    id: 141,
    name: 'worldjs',
    city: 'Espanha',
    stream: 'http://216.246.23.112:8012',
    icon: '🌍',
  },
  {
    id: 142,
    name: 'lafarratemueve.com',
    city: 'Espanha',
    stream: 'http://radioserver9.profesionalhosting.com:30897/',
    icon: '🕺',
  },
  {
    id: 143,
    name: 'Radio Versionanet',
    city: 'Espanha',
    stream: 'http://srv0410.radiostreaming.es:8014/stream',
    icon: '📻',
  },
  {
    id: 144,
    name: 'Astronauts Radio',
    city: 'Espanha',
    stream: 'http://188.95.253.110:9840',
    icon: '👨‍🚀',
  },
  {
    id: 145,
    name: 'Radio Utrera',
    city: 'Utrera',
    stream: 'http://streaming-utrera.puntoradio.com/utrera.mp3',
    icon: '📻',
  },
  {
    id: 146,
    name: 'Radio Almaina',
    city: 'Espanha',
    stream: 'http://192.99.35.215:5076/stream.mp3',
    icon: '📻',
  },
  {
    id: 147,
    name: 'WorldofHouse Radio',
    city: 'Espanha',
    stream: 'http://www.wohradio.com:54321',
    icon: '🎵',
  },
  {
    id: 148,
    name: 'La Calle',
    city: 'Espanha',
    stream: 'http://5.135.183.124:8304/stream',
    icon: '🏙️',
  },
  {
    id: 149,
    name: 'IB3 R Menorca',
    city: 'Menorca',
    stream: 'http://streaming01.ib3radio.com:8000/ib3radio_menorca',
    icon: '🏝️',
  },
  {
    id: 150,
    name: 'La Jugada de Torrejón de Ardoz',
    city: 'Torrejón',
    stream: 'http://88.198.58.81:8011/stream',
    icon: '⚽',
  },
  {
    id: 151,
    name: 'Aureba Radio',
    city: 'Espanha',
    stream: 'http://radioserver3.profesionalhosting.com:8012',
    icon: '📻',
  },
  {
    id: 152,
    name: 'IB3 R Pitiuses',
    city: 'Pitiuses',
    stream: 'http://streaming01.ib3radio.com:8000/ib3radio_pitiuses',
    icon: '🏝️',
  },
  {
    id: 153,
    name: 'radiomayda',
    city: 'Espanha',
    stream: 'http://87.117.228.65:8361',
    icon: '📻',
  },
  // ============ SOMAFM ============
  {
    id: 154,
    name: 'Beat Blender',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/beatblender-128-mp3',
    icon: '🎧',
  },
  {
    id: 155,
    name: 'Groove Salad',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/groovesalad-128-aac',
    icon: '🥗',
  },
  {
    id: 156,
    name: 'Drone Zone',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/dronezone-128-aac',
    icon: '🛸',
  },
  {
    id: 157,
    name: 'Lush',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/lush-128-aac',
    icon: '💫',
  },
  {
    id: 158,
    name: 'Deep Space One',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/deepspaceone-128-aac',
    icon: '🚀',
  },
  {
    id: 159,
    name: 'DEF CON Radio',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/defcon-128-mp3',
    icon: '💻',
  },
  {
    id: 160,
    name: 'PopTron',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/poptron-128-mp3',
    icon: '⚡',
  },
  {
    id: 161,
    name: 'Sonic Universe',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/sonicuniverse-192-mp3',
    icon: '🎷',
  },
  {
    id: 162,
    name: 'Folk Forward',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/folkfwd-64-aac',
    icon: '🎸',
  },
  {
    id: 163,
    name: 'Suburbs of Goa',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/suburbsofgoa-128-aac',
    icon: '🌏',
  },
  {
    id: 164,
    name: 'The Trip',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/thetrip-128-mp3',
    icon: '🎛️',
  },
  {
    id: 165,
    name: 'Digitalis',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/digitalis-128-aac',
    icon: '🎹',
  },
  {
    id: 166,
    name: 'Illinois Street Lounge',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/illstreet-128-aac',
    icon: '🍸',
  },
  {
    id: 167,
    name: 'Mission Control',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/missioncontrol-128-mp3',
    icon: '🛰️',
  },
  {
    id: 168,
    name: 'Dub Step Beyond',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/dubstep-256-mp3',
    icon: '🔊',
  },
  {
    id: 169,
    name: 'SF 10-33',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/sf1033-128-mp3',
    icon: '🚔',
  },
  {
    id: 170,
    name: 'Earwaves',
    city: 'SomaFM',
    stream: 'http://ice1.somafm.com/earwaves-128-aac',
    icon: '🎼',
  },
  {
    id: 171,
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
// COMPONENTE PRINCIPAL - RÁDIO ONLINE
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
            Rádio Online
          </h1>
        </div>
        <p className="text-gray-400 text-sm sm:text-base">
          171 estações do mundo todo 📻🌍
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
            Estações Disponíveis ({stations.length})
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
