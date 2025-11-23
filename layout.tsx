import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import FarcasterWrapper from '@/components/FarcasterWrapper';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <FarcasterWrapper>
            {children}
          </FarcasterWrapper>
        </Providers>
      </body>
    </html>
  );
}

export const metadata: Metadata = {
        title: "Flappy Bird",
        description: "Enjoy a purple twist on the classic Flappy Bird! Fly high and share your top scores with friends on Farcaster. Mobile-friendly and fun!",
        other: { "fc:frame": JSON.stringify({"version":"next","imageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/thumbnail_82f7fd87-93a4-4c3c-aa19-9c571894a358-riwCMyGlwBFX99tUfBwAoli0iFNsrR","button":{"title":"Open with Ohara","action":{"type":"launch_frame","name":"Flappy Bird","url":"https://fat-primitive-380.app.ohara.ai","splashImageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/farcaster/splash_images/splash_image1.svg","splashBackgroundColor":"#ffffff"}}}
        ) }
    };
