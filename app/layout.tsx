import './globals.css'
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  console.log("ENV TEST:", process.env.OPENAI_API_KEY)
  return (
    <html>
      <body>
        {children}
      </body>
    </html>
  )
}