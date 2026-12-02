const imgModal = new bootstrap.Modal("#imageModal");
document.querySelectorAll(".modal-img-trigger").forEach((img) => {
  img.style.cursor = "zoom-in";
  img.onclick = () => {
    document.getElementById("modalImage").src = img.src;
    imgModal.show();
  };
});
document.getElementById("toggle-btn").onclick = () => {
  const nav = document.getElementById("side-nav");
  nav.classList.toggle("d-flex");
  nav.classList.toggle("d-none");
};
// var initializations
var elParent = document.getElementById("parent");

const projects = [
  {
    id: "bento",
    title: "Bento",
    description:
      "A fan website for the film Project Hail Mary, applying Bootstrap and the Bento layout.",
    image: "../images/bentoact1.png",
    imageAlt: "Bento Layout",
    url: "https://altergedorah.github.io/web-development/A01/",
  },
  {
    id: "slam-dunk",
    title: "Slam Dunk!",
    description:
      "A fan website for the series Slam Dunk!, applying Bootstrap and the local API.",
    image: "../images/act2.png",
    imageAlt: "Bento Layout",
    url: "https://altergedorah.github.io/web-development/A02/",
  },
  {
    id: "mars-lente",
    title: "Mars Lente",
    description:
      "An implementation of the Nebulum API for the Mars Rovers photos.",
    image: "../images/mdPic.png",
    imageAlt: "Bento Layout",
    url: "https://altergedorah.github.io/web-development/Midterms/",
  },
];
function actLoop() {
  for (let i = 0; i < projects.length; i++) {
    const data = projects[i];
    elParent.innerHTML +=
      `
                      <div class="col-12 col-md-4">
                        <div class="proj-card h-100">
                          <div class="proj-card-img">
                            <img
                              src="`+ data.image +`"
                              class="modal-img-trigger w-100 h-100 object-fit-cover"
                              alt="` +
      data.imageAlt +
      `"
                            />
                          </div>
                          <div class="proj-card-body">
                            <div class="d-flex flex-row">
                              <div class="">
                                <h5 class="proj-card-title">` +
      data.title +
      `</h5>
                                <p class="proj-card-desc">
                                  ` +
      data.description +
      `
                                </p>
                              </div>
                              <div class="">
                                <img src="https://api.qrserver.com/v1/create-qr-code/?data=` +
      data.url +
      `&size=100x100" alt="">
                              </div>
                            </div>

                            <div class="proj-card-footer">
                              <a
                                href="https://altergedorah.github.io/web-development/Midterms/"
                                target="_blank"
                                class="proj-btn"
                                >View</a
                              >
                            </div>
                          </div>
                        </div>
                      </div>
      `;
  }
}
actLoop();
