
const reviewForm = document.getElementById("review-form");
const reviewFeedback = document.getElementById("review-feedback");

reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(reviewForm);
    const name = String(formData.get("name")).trim();
    const rating = Number(formData.get("rating"));
    const comment = String(formData.get("comment")).trim();
    const review = document.createElement("article");
    review.className = "review-card";

    const reviewer = document.createElement("p");
    reviewer.className = "reviewer";
    reviewer.textContent = name;

    const stars = document.createElement("p");
    stars.className = "rating";
    stars.setAttribute("aria-label", `${rating} out of 5 stars`);
    stars.textContent = "★".repeat(rating);

    const quote = document.createElement("blockquote");
    quote.textContent = comment;

    review.append(reviewer, stars, quote);
    document.getElementById("reviews").insertBefore(review, document.querySelector(".review-form-card"));
    reviewForm.reset();
    reviewFeedback.textContent = "Thanks! Your review has been added.";
});
