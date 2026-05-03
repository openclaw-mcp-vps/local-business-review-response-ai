import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ReviewReply AI — Auto-respond to Google & Yelp Reviews',
  description: 'AI-generated responses to Google and Yelp reviews for local businesses. Monitor reviews, generate personalized replies, and post automatically.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="175c1862-afca-46ee-b5a3-64da6c73b91e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
