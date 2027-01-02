import "./globals.css";

import Footer from "../components/Footer/Footer";
import About from "../components/About/About";

export const metadata = {
    title: "BLAZE BASKETBALL SCHOOL",
    description: "徳島のバスケットボールスクール BLAZE BASKETBALL SCHOOL",
};

export default function RootLayout({ children }) {
    return (
        <html lang="ja">
            <body>
                {children}
                <About />
                <Footer />
            </body>
        </html>
    );
}
