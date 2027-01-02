import styles from "./About.module.css";

export default function About() {
    return (
        // <!-- ーーーーーーーーーーーーーーーー
        //          ABOUTゾーン
        //          ーーーーーーーーーーーーーーーーーーー-->
        <section className={styles["about-section"]}>
            <div className="main-container">
                {/* <!-- セクションのヘッダー --> */}
                <div className="section-headers">
                    <h2 className="section-header">ABOUT US</h2>
                    <p className="section-sub-header">スクールについて</p>
                </div>

                {/* <!-- 指導実績 --> */}
                <div className={styles["achievement-card"]}>
                    <h2>指導実績</h2>
                    <h1 className={styles["achievement-count"]}>7,000人以上</h1>
                    <p className={styles["achievement-period"]}>
                        2025年度延べ指導人数
                    </p>
                </div>

                <div className={styles["about-container1"]}>
                    <div className={styles["about-text"]}>
                        <div>
                            <h2 className={styles["about-caption"]}>
                                誰もが学び、
                                <br />
                                成長できる環境を
                            </h2>
                        </div>
                        <p className={styles["about-description"]}>
                            <strong>BLAZE BASKETBALL SCHOOL</strong>
                            は、徳島県徳島市に拠点とするバスケットボールスクールです。
                            <br />
                            私たちのミッションは、「より多くの子供たちの未来を明るくする」こと。
                            <br />
                            バスケットボールを通じて、一人ひとりが自分の可能性に気づき、技術だけでなく、自ら考え、挑戦し、成長する力を身につけられる環境を目指しています。
                            2022年の立ち上げ以来、育成年代の子供たちと向き合い、基礎から実践まで、試合で活きる「個」のスキルを磨く指導を行ってきました。
                            <br />
                            そして、より充実した育成環境を提供するため、スクール専用コート「SKILIMPROVE
                            LABO」を開設。
                            <br />
                            私たちが目指すのは、バスケットボールの技術を高めるだけの場所ではありません。
                            選手・指導者・地域から信頼され、子供たちの成長と未来を支える育成拠点であること。
                            <br />
                            一人ひとりが自分の可能性を信じ、ともに学び、ともに成長する。
                            <br />
                            それが、BLAZEの目指す姿です。
                        </p>
                    </div>
                    <img
                        src="images/tokushima.webp"
                        alt="徳島県の地図の画像"
                        className={styles["about-portrait1"]}
                        loading="lazy"
                    />
                </div>

                {/* <!-- <div className="about-container2">
                    <img
                        src="images/img1.webp"
                        alt="BLAZE(ブレイズ)バスケットボールスクール（徳島市）の専用施設SKILLIMPROVE LABO(通称ラボ)のリングの画像"
                        className="about-portrait2"
                        loading="lazy"
                    />

                    <div className="about-text">
                        <h2 className="about-caption">
                            試合で使える「本物のスキルを。」
                        </h2>
                        <img
                            src="images/img1.webp"
                            alt="専用施設SKILLIMPROVE LABO（徳島県北沖洲）のリングの画像"
                            className="in-about-portrait2"
                            loading="lazy"
                        />
                        <p className="about-description">
                            BLAZEでは、JBAの育成理論と、バスケットボールの本場アメリカのスキルコーチから学んだスキル構築理論をもとに、一人ひとりの成長段階に合わせた指導を行います。<br />
                            ただ動きを覚えるだけ、形をまねるだけの練習ではありません。
                            身体を思い通りに動かす力、相手をかわすテクニック、状況に応じてプレーを選ぶ判断力。これらを段階的に磨き、試合の中で自分の力を発揮できる選手を目指します。<br />
                            「できた！」を「試合で使えた！」へ。<br />
                            一つひとつの成長を積み重ね、自分の可能性を広げていきます。
                        </p>
                    </div>
                </div> --> */}

                {/* <!-- 経歴について --> */}
                {/* <!-- <div className="about-container3">
                    <div className="about-text">
                        <p className="about-role">BLAZE BASKETBALL SCHOOL 代表</p>
                        <p className="about-name3">水上 陵</p>
                        <img
                            src="images/img_profile.webp"
                            alt="BLAZE(ブレイズ)バスケットボールスクール（徳島市）の代表兼指導者の水上陵の画像"
                            className="in-about-portrait3"
                            loading="lazy"
                        />
                        <div className="about-description">
                            <p className="about-history">
                                徳島県徳島市出身。<br />
                                2005年、中学3年時に県大会優勝。徳島商業高等学校を卒業後、2010年から2012年にかけて渡英し、「世界を見てみたい」という思いからヨーロッパ13カ国を旅する。<br />
                                帰国後、2012年より出身チームである「とくしまファイヤーズU12」でコーチとして活動を開始。2014年からはヘッドコーチを務め、育成年代の選手たちと向き合いながら指導経験を積む。2015年にはJBA公認C級コーチライセンスを取得。<br />
                                2018年からは、徳島県育成部U12
                                DCコーチとしても活動。地域の育成年代の選手たちの成長と育成に取り組んでいる。<br />
                                2022年、より多くの子供たちに成長の機会を届けたいという思いから、BASKETBALL
                                SCHOOL BLAZEを創設。<br />
                                2024・2025年にはU15クラブチーム「VERTEX」のスキルコーチを務め、2025年にはスクール専用施設「SKILIMPROVE
                                LABO」を開設。選手一人ひとりが自分の可能性を広げられる環境づくりに取り組んでいる。
                                現在は4人の子供を育てる父親でもあり、中央卸売市場での早朝勤務とスクール運営を両立しながら、日々子供たちの成長に向き合っている。<br />
                                「このコーチに出会えてよかった」と思ってもらえる指導者であること。<br />
                                バスケットボールの技術向上はもちろん、自ら考え、挑戦し、成長することの大切さを伝えながら、子供たちの未来を支えられる存在を目指している。
                            </p>
                        </div>
                    </div>
                    <img
                        src="images/img_profile.webp"
                        alt="BLAZE(ブレイズ)バスケットボールスクール（徳島市）の代表兼指導者の水上陵の画像"
                        className="about-portrait3"
                        loading="lazy"
                    />
                </div> --> */}
                <div className={styles["about-container4"]}>
                    <div className={styles["about-text4"]}>
                        <p className={styles["about-role"]}>代表メッセージ</p>
                        <h2 className={styles.catchphrase}>
                            BLAZE
                            <br />
                            TO THE
                            <br className={styles["sp-only"]} />
                            TOP
                        </h2>
                        <h2 className={styles["about-message"]}>
                            クラブで、そしてチームで、
                            <wbr />
                            <br className={styles["sp-only"]} />
                            「上」を目指す子どもたちに。
                        </h2>
                        <p className={styles["about-description"]}>
                            「 もっとうまくなりたい！ 」 「 試合に出たい！ 」 「
                            活躍したい！ 」 「 1ON1が強くなりたい！ 」
                            <br />
                            でもうまくいかない。何を頑張れば良いのか分からない。
                            <br />
                            BLAZEはそんな向上心を持って真剣に取り組む子供たちの、理想と現実のギャップを埋められる環境です。県内の様々なチームに所属している選手が集まり互いに刺激を受け合い、切磋琢磨しながらスキルを高めています。
                            「なりたい自分」を目指している君へ！まずはBLAZEの雰囲気を体験しに来てみませんか？あなたの挑戦を心からお待ちしています。
                        </p>
                    </div>
                    <button className={styles["internal-link-button"]}>
                        無料体験・ 入会はこちら
                        <span className={styles["material-symbols-outlined"]}>
                            arrow_outward
                        </span>
                    </button>
                </div>
            </div>
        </section>
    );
}
