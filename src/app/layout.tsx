import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/ui/Navbar';
import CustomCursor from '@/components/ui/CustomCursor';
import GridBackground from '@/components/ui/GridBackground';
import AnimationProvider from '@/components/ui/AnimationProvider';

export const metadata: Metadata = {
  title: 'Hardik Agarwal | CS Engineer & Leader',
  description: 'Portfolio of Hardik Agarwal — CSE Student at VIT Vellore, IEEE PELS Vice Chairperson',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        <GridBackground />
        <Navbar />
        <AnimationProvider>
          {children}
        </AnimationProvider>
      </body>
    </html>
  );
}