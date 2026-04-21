import "../styles/globals.css";

export const metadata = {
  title: "Accredian Enterprise",
  description:
    "Premium enterprise learning experiences for onboarding, certification, and partner enablement.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
