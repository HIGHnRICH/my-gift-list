const formatPrice = new Intl.NumberFormat("en-ZA", {
  style: "currency",
  currency: "ZAR",
});
const grid = document.querySelector("#gift-list");
const template = document.querySelector("#gift-card");
const gifts = window.gifts;
document.querySelector("#count").textContent = `${gifts.length} ${gifts.length === 1 ? "item" : "items"}`;

for (const gift of gifts) {
  const card = template.content.cloneNode(true);
  const photo = card.querySelector("img");
  photo.alt = gift.alt;
  photo.src = gift.image;
  const caption = card.querySelector("figcaption");
  if (gift.imageNote) {
    caption.textContent = gift.imageNote;
    caption.hidden = false;
  }
  photo.addEventListener("error", () => {
    photo.hidden = true;
    caption.textContent = "Photo unavailable";
    caption.hidden = false;
  }, { once: true });
  card.querySelector(".meta").textContent = gift.category;
  card.querySelector("h3").textContent = gift.name;
  card.querySelector("strong").textContent = gift.price == null ? "See shop for price" : formatPrice.format(gift.price);
  if (gift.price != null && gift.listPrice > gift.price) {
    const listPrice = card.querySelector("del");
    listPrice.textContent = formatPrice.format(gift.listPrice);
    listPrice.setAttribute("aria-label", `Original price ${listPrice.textContent}`);
    listPrice.hidden = false;
  }
  card.querySelector("small").textContent = gift.priceNote;
  const link = card.querySelector(".shop-link");
  link.href = gift.url;
  link.textContent = `View on ${gift.shop}`;
  link.setAttribute("aria-label", `View ${gift.name} on ${gift.shop}`);
  grid.append(card);
}
