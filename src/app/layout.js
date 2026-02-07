import "./globals.css";
import Header from "../../components/Header"; // Make sure the path matches where you saved the Header file

export const metadata = {
  title: "DhinakarPharma",
  description: "Dhinakar Pharma Web Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-dark">
        {/* The Header is placed here so it persists across all routes */}
        <Header />
        
        {/* Main tag helps with SEO and structure */}
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}