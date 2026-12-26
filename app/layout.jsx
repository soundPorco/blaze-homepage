import "./globals.css";

export const metadata = {
    title: "BLAZE BASKETBALL SCHOOL",
    description: "徳島のバスケットボールスクール BLAZE BASKETBALL SCHOOL",
};

export default function RootLayout({ children }) {
    return (
        <html lang="ja">
            <body>{children}</body>
        </html>
    );
}
