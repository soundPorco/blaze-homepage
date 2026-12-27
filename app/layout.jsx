import "./globals.css";

import Footer from "../components/Footer/Footer";

export const metadata = {
    title: "BLAZE BASKETBALL SCHOOL",
    description: "徳島のバスケットボールスクール BLAZE BASKETBALL SCHOOL",
};

export default function RootLayout({ children }) {
    return (
        <html lang="ja">
            <body>
                {children}
                <Footer />
            </body>
        </html>
    );
}
