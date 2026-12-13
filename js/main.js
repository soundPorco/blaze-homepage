// ナビバーの実装
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

const navButtons = document.querySelectorAll(".nav-btn");
navButtons.forEach((button) => {
    button.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

// クラス紹介アコーディオンタイプの実装コード
document.querySelectorAll(".accordion-box").forEach((box) => {
    const accordionBtn = box.querySelector(".accordion-toggle");
    const accordionContent = box.querySelector(".accordion-content");

    accordionBtn.addEventListener("click", () => {
        accordionContent.classList.toggle("open");

        accordionBtn.textContent = accordionContent.classList.contains("open")
            ? "閉じる"
            : "詳細を見る";
    });
    console.log("hello");
});
const lightbox = GLightbox();

// スライダーの実装コード
const laboSliderWrapper = document.querySelector(".labo-slider-wrapper");
const laboSliderItems = document.querySelectorAll(".labo-slider-item");
const featuredImage = document.querySelector("#labo-featured-image");

function updateActiveSlide() {
    // 要素の画面上での位置やサイズを取得するメソッド
    const wrapperRect = laboSliderWrapper.getBoundingClientRect();
    // スクロール領域の中央の位置を計算する
    const center = wrapperRect.left + wrapperRect.width / 2;

    // スクロール領域の中央に最も近いスライドアイテムを保存する変数
    let closestItem = null;
    // 中央との距離の最小値を保存する変数
    let minDistance = Infinity;

    laboSliderItems.forEach((item) => {
        // getBoundingClientRect()メソッドを使用して、各スライドアイテムの位置とサイズを取得する
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;

        // Math.abs() は絶対値を取得するメソッド
        const distance = Math.abs(center - itemCenter);

        // 中央との距離が最小のスライドアイテムを見つける
        if (distance < minDistance) {
            minDistance = distance;
            closestItem = item;
        }
    });

    laboSliderItems.forEach((item) => {
        item.classList.remove("active");
    });

    if (closestItem) {
        closestItem.classList.add("active");

        // 中央スライドアイテムのサムネイル画像を取得する
        const thumbnailImage = closestItem.querySelector("img");

        if (thumbnailImage && featuredImage) {
            featuredImage.src = thumbnailImage.src;
            featuredImage.alt = thumbnailImage.alt;
        }
    }
}

laboSliderWrapper.addEventListener("scroll", updateActiveSlide);

// 初期表示
window.addEventListener("load", () => {
    const centerItem = laboSliderItems[2];

    centerItem.scrollIntoView({
        behavior: "instant",
        block: "nearest",
        inline: "center",
    });

    updateActiveSlide();
});
