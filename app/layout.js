import './globals.css';
export const metadata = { title: 'Dog-Eared: notes from a life in progress' };
export default function Layout({ children }) {
  return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Literata:opsz,wght@7..72,400;7..72,600&display=swap" /></head><body>{children}</body></html>;
}
