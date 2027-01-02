import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer>
            {/* 内部リンク部分 */}
            <div className={styles["footer-menu-container"]}>
                <div className="main-container">
                    <div className={styles["footer-logo"]}>
                        <img
                            src="images/png_logo.png"
                            alt="BLAZE BASKETBALL SCHOOLのロゴ画像"
                            className={styles["footer-logo"]}
                        />
                    </div>
                    <div className={styles["footer-menu-grid"]}>
                        <a
                            className={styles["footer-menu-link"]}
                            href="https://blaze-basketball.com/index.html#mv-space"
                        >
                            {/* <!-- 三角形 --> */}
                            <span className={"material-symbols-outlined"}>
                                arrow_right
                            </span>
                            {/* <!-- テキスト --> */}
                            <div className={styles["footer-menu-text"]}>
                                <h4 className={styles["footer-menu-h4"]}>
                                    トップ
                                </h4>
                                <p className={styles["footer-menu-p"]}>TOP</p>
                            </div>
                        </a>
                        <a
                            className={styles["footer-menu-link"]}
                            href="https://blaze-basketball.com/index.html#about-space"
                        >
                            {/* <!-- 三角形 --> */}
                            <span className={"material-symbols-outlined"}>
                                arrow_right
                            </span>
                            {/* <!-- テキスト --> */}
                            <div className={styles["footer-menu-text"]}>
                                <h4 className={styles["footer-menu-h4"]}>
                                    スクールについて
                                </h4>
                                <p className={styles["footer-menu-p"]}>
                                    ABOUT US
                                </p>
                            </div>
                        </a>
                        <a
                            className={styles["footer-menu-link"]}
                            href="https://blaze-basketball.com/index.html#info-space"
                        >
                            {/* <!-- 三角形 --> */}
                            <span className={"material-symbols-outlined"}>
                                arrow_right
                            </span>
                            {/* <!-- テキスト --> */}
                            <div className={styles["footer-menu-text"]}>
                                <h4 className={styles["footer-menu-h4"]}>
                                    スケジュール・諸費用
                                </h4>
                                <p className={styles["footer-menu-p"]}>
                                    INFORMATION
                                </p>
                            </div>
                        </a>
                        <a
                            className={styles["footer-menu-link"]}
                            href="https://blaze-basketball.com/index.html#place-space"
                        >
                            {/* <!-- 三角形 --> */}
                            <span className={"material-symbols-outlined"}>
                                arrow_right
                            </span>
                            {/* <!-- テキスト --> */}
                            <div className={styles["footer-menu-text"]}>
                                <h4 className={styles["footer-menu-h4"]}>
                                    施設・設備案内
                                </h4>
                                <p className={styles["footer-menu-p"]}>PLACE</p>
                            </div>
                        </a>
                        <a
                            className={styles["footer-menu-link"]}
                            href="https://blaze-basketball.com/index.html#class-space"
                        >
                            {/* <!-- 三角形 --> */}
                            <span className={"material-symbols-outlined"}>
                                arrow_right
                            </span>
                            {/* <!-- テキスト --> */}
                            <div className={styles["footer-menu-text"]}>
                                <h4 className={styles["footer-menu-h4"]}>
                                    クラス紹介
                                </h4>
                                <p className={styles["footer-menu-p"]}>CLASS</p>
                            </div>
                        </a>
                        <a
                            className={styles["footer-menu-link"]}
                            href="https://blaze-basketball.com/index.html#mv-space"
                        >
                            {/* <!-- 三角形 --> */}
                            <span className={"material-symbols-outlined"}>
                                arrow_right
                            </span>
                            {/* <!-- テキスト --> */}
                            <div className={styles["footer-menu-text"]}>
                                <h4 className={styles["footer-menu-h4"]}>
                                    最新情報
                                </h4>
                                <p className={styles["footer-menu-p"]}>NEWS</p>
                            </div>
                        </a>
                        <a
                            className={styles["footer-menu-link"]}
                            href="https://blaze-basketball.com/voices.html"
                        >
                            {/* <!-- 三角形 --> */}
                            <span className={"material-symbols-outlined"}>
                                arrow_right
                            </span>
                            {/* <!-- テキスト --> */}
                            <div className={styles["footer-menu-text"]}>
                                <h4 className={styles["footer-menu-h4"]}>
                                    生徒・保護者の声
                                </h4>
                                <p className={styles["footer-menu-p"]}>
                                    VOICES
                                </p>
                            </div>
                        </a>
                        <a
                            className={styles["footer-menu-link"]}
                            href="https://blaze-basketball.com/questions.html"
                        >
                            {/* <!-- 三角形 --> */}
                            <span className={"material-symbols-outlined"}>
                                arrow_right
                            </span>
                            {/* <!-- テキスト --> */}
                            <div className={styles["footer-menu-text"]}>
                                <h4 className={styles["footer-menu-h4"]}>
                                    よくある質問
                                </h4>
                                <p className={styles["footer-menu-p"]}>FAQ</p>
                            </div>
                        </a>
                        <a
                            className={styles["footer-menu-link"]}
                            href="https://blaze-basketball.com/index.html#mv-space"
                        >
                            {/* <!-- 三角形 --> */}
                            <span className={"material-symbols-outlined"}>
                                arrow_right
                            </span>
                            {/* <!-- テキスト --> */}
                            <div className={styles["footer-menu-text"]}>
                                <h4 className={styles["footer-menu-h4"]}>
                                    パートナー企業紹介・募集
                                </h4>
                                <p className={styles["footer-menu-p"]}>
                                    PARTNERS
                                </p>
                            </div>
                        </a>
                        <a
                            className={styles["footer-menu-link"]}
                            href="https://blaze-basketball.com/index.html#mv-space"
                        >
                            {/* <!-- 三角形 --> */}
                            <span className={"material-symbols-outlined"}>
                                arrow_right
                            </span>
                            {/* <!-- テキスト --> */}
                            <div className={styles["footer-menu-text"]}>
                                <h4 className={styles["footer-menu-h4"]}>
                                    レンタルコート
                                </h4>
                                <p className={styles["footer-menu-p"]}>
                                    RENTAL COURT
                                </p>
                            </div>
                        </a>
                        <a
                            className={styles["footer-menu-link"]}
                            href="https://blaze-basketball.com/index.html#mv-space"
                        >
                            {/* <!-- 三角形 --> */}
                            <span className={"material-symbols-outlined"}>
                                arrow_right
                            </span>
                            {/* <!-- テキスト --> */}
                            <div className={styles["footer-menu-text"]}>
                                <h4 className={styles["footer-menu-h4"]}>
                                    入会・体験申し込みはこちら
                                </h4>
                                <p className={styles["footer-menu-p"]}>
                                    JOIN US
                                </p>
                            </div>
                        </a>
                    </div>

                    {/* <!-- 各種SNS紹介 --> */}

                    <div className={styles["footer-sns"]}>
                        <a
                            href="https://www.instagram.com/blaze_baskeschool/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img
                                src="images/sns-icon-instagram.png"
                                alt="blaze_baskeschool公式Instagramのアイコン"
                            />
                        </a>
                        <a
                            href="https://page.line.me/024stzdk?oat_content=url&openQrModal=true"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img
                                src="images/sns-icon-line.png"
                                alt="blaze_baskeschool公式LINEのアイコン"
                            />
                        </a>
                    </div>
                </div>
            </div>

            {/* <!-- フッターでのパートナー企業紹介 --> */}
            <div className={styles["footer-partner-section"]}>
                <h3 className={styles["footer-partner-title"]}>PARTNERS</h3>
                <p className={styles["footer-partner-subtitle"]}>
                    BLAZEを応援してくださるパートナー企業の皆様
                </p>
                <div className={styles["footer-partner-container"]}>
                    <a
                        href="https://sasanokaiun.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles["footer-partner-item"]}
                    >
                        <img
                            src="images/partner-1-2.jpg"
                            alt="篠野海運株式会社のロゴ"
                        />
                    </a>
                    <p className={styles["footer-partner-link"]}>
                        <span> PARTNER </span>
                    </p>
                </div>
            </div>

            {/* <!-- フッターのコピーライト --> */}
            <div className={styles["footer-copy-section"]}>
                &copy; 2025 BLAZE_BASKETBALL_SCHOOL. All rights reserved.
            </div>
        </footer>
    );
}
