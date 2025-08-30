// src/app/layout.tsx

import './globals.css';
import { Inter } from 'next/font/google';
import Script from 'next/script'; // Import Script component from next/script

const inter = Inter({ subsets: ['latin'] });

// The metadata API is used to handle title, description, and icons
export const metadata = {
  title: 'PDF361',
  description: 'Your trusted PDF tools',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        {/* Place the Google tag script here, inside the <body> */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17520470316"
          strategy="afterInteractive" // This helps with performance
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          
            gtag('config', 'AW-17520470316');
          `}
        </Script>

        {children} {/* This is your page content */}
        
        <footer className="bg-gray-800 text-white py-6 mt-12">
          <div className="container mx-auto px-4 text-center">
            <nav className="mb-4">
              <ul className="flex justify-center space-x-6">
                <li>
                  <a href="/about" className="hover:text-blue-400 transition-colors duration-300">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="hover:text-blue-400 transition-colors duration-300">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-blue-400 transition-colors duration-300">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-blue-400 transition-colors duration-300">
                    Contact Us
                  </a>
                </li>
              </ul>
            </nav>
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} PDF361. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}