import localFont from 'next/font/local'

export const geostar = localFont({
  src: [
    {
      path: './geostar.ttf',
      style: 'normal',
      weight: '400'
    }
  ],
  variable: '--font-geostar',
  display: 'swap',
})
