import type { Lang } from './content'

export type Contribution = {
  number: number
  title: string
  url: string
  author: 'joelng25'
  status: 'merged' | 'open' | 'closed'
  summary: Record<Lang, string>
}

export const openSourceVerifiedOn = '2026-12-22'

export const openSource: {
  name: string
  repository: string
  description: Record<Lang, string>
  contributions: Contribution[]
}[] = [
  {
    name: 'Material UI',
    repository: 'https://github.com/mui/material-ui',
    description: {
      ca: 'Biblioteca de components React. Contribució a un exemple d’integració i a la documentació.',
      en: 'React component library. Contribution to an integration example and its documentation.',
      es: 'Biblioteca de componentes React. Contribución a un ejemplo de integración y su documentación.',
    },
    contributions: [
      {
        number: 49604,
        title: '[examples] Add Next.js App Router + Tailwind CSS v4 example',
        url: 'https://github.com/mui/material-ui/pull/49604',
        author: 'joelng25',
        status: 'merged',
        summary: {
          ca: 'Afegeix un exemple de Material UI amb Next.js App Router i Tailwind CSS v4, amb capes CSS i enllaços des de la documentació.',
          en: 'Adds a Material UI example with Next.js App Router and Tailwind CSS v4, using CSS layers and linking it from the documentation.',
          es: 'Añade un ejemplo de Material UI con Next.js App Router y Tailwind CSS v4, con capas CSS y enlaces desde la documentación.',
        },
      },
    ],
  },
  {
    name: 'WinUtil',
    repository: 'https://github.com/ChrisTitusTech/winutil',
    description: {
      ca: 'Utilitat de codi obert per a Windows.',
      en: 'Open-source utility for Windows.',
      es: 'Utilidad de código abierto para Windows.',
    },
    contributions: [],
  },
]
