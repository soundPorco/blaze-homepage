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
const laboSliderTrack = document.querySelector(".labo-slider-wrapper");
const laboSliderItems = document.querySelectorAll(".labo-slider-item");
const featuredImage = document.querySelector("#labo-featured-image");

function updateActiveSlide() {
    const trackRect = laboSliderTrack.getBoundingClientRect();
    const center = trackRect.left + trackRect.width / 2;

    let closestItem = null;
    let minDistance = Infinity;

    laboSliderItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;

        const distance = Math.abs(center - itemCenter);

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

        const thumbnailImage = closestItem.querySelector("img");

        if (thumbnailImage && featuredImage) {
            featuredImage.src = thumbnailImage.src;
            featuredImage.alt = thumbnailImage.alt;
        }
    }
}

laboSliderTrack.addEventListener("scroll", updateActiveSlide);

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
