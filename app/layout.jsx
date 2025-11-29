import "../styles/global.css";

export const metadata = {
  title: "siRNA Tutor",
  description: "Interactive siRNA teaching and design assistant",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
