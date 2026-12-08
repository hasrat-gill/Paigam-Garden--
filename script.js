document.addEventListener("DOMContentLoaded", function () {
    // 1. Scroll Progress Bar + Active Nav Link Highlighting
    const progressBar = document.getElementById("scroll-progress-bar");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    function updateScrollState() {
        const scrollTop = window.scrollY || window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (progressBar) {
            const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
            progressBar.style.width = pct + "%";
        }

        let currentId = "top";
        for (let i = 0; i < sections.length; i++) {
            const sec = sections[i];
            if (scrollTop >= sec.offsetTop - 160) {
                currentId = sec.getAttribute("id");
            }
        }

        for (let j = 0; j < navLinks.length; j++) {
            const href = navLinks[j].getAttribute("href") || "";
            const targetId = href.replace("#", "");
            if (targetId === currentId || (currentId === "top" && targetId === "top")) {
                navLinks[j].classList.add("active");
            } else {
                navLinks[j].classList.remove("active");
            }
        }
    }

    window.addEventListener("scroll", updateScrollState);
    updateScrollState();

    // 2. Scroll Reveal for Elements with .reveal-item
    const revealItems = document.querySelectorAll(".reveal-item");

    function revealOnScroll() {
        const triggerBottom = window.innerHeight * 0.92;
        for (let i = 0; i < revealItems.length; i++) {
            const rect = revealItems[i].getBoundingClientRect();
            if (rect.top < triggerBottom) {
                revealItems[i].style.opacity = "1";
                revealItems[i].style.transform = "translateY(0)";
            }
        }
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    // 3. Collection Hover Spotlight
    const zigzagRows = document.querySelectorAll(".zigzag-row");
    const spotlightTitle = document.getElementById("spotlight-title");
    const spotlightDesc = document.getElementById("spotlight-desc");

    function updateSpotlight(rowEl) {
        if (!rowEl || !spotlightTitle || !spotlightDesc) {
            return;
        }
        const title = rowEl.getAttribute("data-title") || "";
        const desc = rowEl.getAttribute("data-desc") || "";
        spotlightTitle.textContent = title;
        spotlightDesc.textContent = desc ? " — " + desc : "";
    }

    if (zigzagRows.length > 0 && spotlightTitle && spotlightDesc) {
        for (let i = 0; i < zigzagRows.length; i++) {
            zigzagRows[i].addEventListener("mouseenter", function (e) {
                updateSpotlight(e.currentTarget);
            });
            zigzagRows[i].addEventListener("click", function (e) {
                updateSpotlight(e.currentTarget);
            });
        }
    }

    // 4. Interactive Occasions Hover + Selection with Live Pairing Tip
    const occasionRows = document.querySelectorAll(".occasion-row");
    const occasionBannerTitle = document.getElementById("occasion-banner-title");
    const occasionBannerTip = document.getElementById("occasion-banner-tip");

    function selectOccasionRow(rowEl) {
        if (!rowEl || !occasionBannerTitle || !occasionBannerTip) {
            return;
        }
        for (let j = 0; j < occasionRows.length; j++) {
            occasionRows[j].classList.remove("selected-occasion");
        }
        rowEl.classList.add("selected-occasion");

        occasionBannerTitle.textContent = rowEl.getAttribute("data-title") || "";
        occasionBannerTip.textContent = " — " + (rowEl.getAttribute("data-tip") || "");
    }

    if (occasionRows.length > 0 && occasionBannerTitle && occasionBannerTip) {
        for (let i = 0; i < occasionRows.length; i++) {
            occasionRows[i].addEventListener("mouseenter", function (e) {
                selectOccasionRow(e.currentTarget);
            });
            occasionRows[i].addEventListener("click", function (e) {
                selectOccasionRow(e.currentTarget);
            });
        }
    }

    // 5. Random Gift Idea Generator
    const giftIdeaBtn = document.getElementById("gift-idea-btn");
    const giftIdeaText = document.getElementById("gift-idea-text");
    const giftIdeas = [
        "Birthday Return Gift Idea: Cute water sippers paired with colorful stationery kits.",
        "Cozy Room Idea: A soft silicone panda night lamp paired with a decorative shelf piece.",
        "Festive Hamper Idea: Mix plush collectibles, mugs, and a curated occasion hamper for Rakhi, Bhaidooj, or Diwali.",
        "Everyday Carry Idea: A cute bag charm, trendy hair accessory, and a lightweight kids' backpack."
    ];
    let lastGiftIndex = -1;

    if (giftIdeaBtn && giftIdeaText) {
        giftIdeaBtn.addEventListener("click", function () {
            let nextIndex = Math.floor(Math.random() * giftIdeas.length);
            if (nextIndex === lastGiftIndex && giftIdeas.length > 1) {
                nextIndex = (nextIndex + 1) % giftIdeas.length;
            }
            lastGiftIndex = nextIndex;
            giftIdeaText.textContent = giftIdeas[nextIndex];
        });
    }

    // 6. Interactive Shopper Reviews Hover + Click Highlight + Next Button
    const reviewCards = document.querySelectorAll(".editorial-quote");
    const nextReviewBtn = document.getElementById("next-review-btn");
    let activeReviewIndex = 0;

    function setActiveReview(index) {
        if (reviewCards.length === 0) {
            return;
        }
        activeReviewIndex = ((index % reviewCards.length) + reviewCards.length) % reviewCards.length;
        for (let i = 0; i < reviewCards.length; i++) {
            reviewCards[i].classList.remove("active-review");
        }
        reviewCards[activeReviewIndex].classList.add("active-review");
    }

    if (reviewCards.length > 0) {
        setActiveReview(0);
        for (let i = 0; i < reviewCards.length; i++) {
            reviewCards[i].addEventListener("mouseenter", function (e) {
                const idx = Array.prototype.indexOf.call(reviewCards, e.currentTarget);
                if (idx !== -1) {
                    setActiveReview(idx);
                }
            });
            reviewCards[i].addEventListener("click", function (e) {
                const idx = Array.prototype.indexOf.call(reviewCards, e.currentTarget);
                if (idx !== -1) {
                    setActiveReview(idx);
                }
            });
        }
    }

    if (nextReviewBtn && reviewCards.length > 0) {
        nextReviewBtn.addEventListener("click", function () {
            setActiveReview(activeReviewIndex + 1);
        });
    }

    // 7. On-Page Inquiry Form Confirmation
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const nameInput = document.getElementById("customer-name");
            const selectedRadio = contactForm.querySelector('input[name="inquiryType"]:checked');
            const customerName = nameInput ? nameInput.value.trim() : "";
            const inquiryCategory = selectedRadio ? selectedRadio.value : "Gift Inquiry";

            if (customerName.length < 2) {
                formFeedback.textContent = "Please enter your name before sending.";
                return;
            }

            formFeedback.textContent =
                "Thank you, " +
                customerName +
                "! Your note about " +
                inquiryCategory +
                " is ready for Paigam Garden (08571800808) during store hours.";
            contactForm.reset();
        });
    }
});