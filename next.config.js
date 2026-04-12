/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === 'development'
const forceExport = process.env.NEXT_OUTPUT_MODE === 'export'

const nextConfig = {
  ...(isDev && !forceExport ? {} : { output: 'export' }),
}

module.exports = nextConfig
