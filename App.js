
/* =========================================
   BISWASTECH - MOVIE DISCOVER
   ========================================= */

// STATE

const Appstate = {
    apikey: localStorage.getItem("omdb-key") || "",
    favorites: JSON.parse(localStorage.getItem("cine-favs") || "[]"),
    currentMovie: null,
};

const getEl = (id) => document.getElementById(id);

const noPoster =
    "https://placehold.co/300x450/18191d/ffffff?text=No+Poster";

const UI = {
    controls: {
        favCount: getEl("fav-count"),
        input: getEl("search-input"),
        type: getEl("type-select"),
        btn: getEl("search-btn"),
        apiInput: getEl("api-key-input"),
        saveKey: getEl("save-api-key"),
        favToggle: getEl("fav-toggle"),
        apiSettings: getEl("api-settings"),
    },

    containers: {
        grid: getEl("movie-grid"),
        modal: getEl("movie-modal"),
        apiModal: getEl("api-modal"),
        toast: getEl("toast"),
    },

    modalElements: {
        mImg: getEl("m-img"),
        mTitle: getEl("m-title"),
        mYear: getEl("m-year"),
        mRated: getEl("m-rated"),
        mRuntime: getEl("m-runtime"),
        mPlot: getEl("m-plot"),
        mGenre: getEl("m-genre"),
        mDirector: getEl("m-director"),
        mFavBtn: getEl("m-fav-btn"),
    },
};

// HELPERS

const escapeHTML = (value = "") => {
    return String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
    })[char]);
};

// FOREIGN MOVIES

const demoData = [
    {
        Title: "Harry Potter and the Philosopher's Stone",
        Year: "2001",
        imdbID: "tt0241527",
        Poster: "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
        Type: "movie",
        Rated: "PG",
        Runtime: "152 min",
        Genre: "Adventure, Family, Fantasy",
        Director: "Chris Columbus",
        Plot: "An orphaned boy enrolls in a school of wizardry, where he discovers the truth about himself and his family.",
    },
    {
        Title: "Inception",
        Year: "2010",
        imdbID: "tt1375666",
        Poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        Type: "movie",
        Rated: "PG-13",
        Runtime: "148 min",
        Genre: "Action, Adventure, Sci-Fi",
        Director: "Christopher Nolan",
        Plot: "A skilled thief steals secrets through dream-sharing technology.",
    },
    {
        Title: "Interstellar",
        Year: "2014",
        imdbID: "tt0816692",
        Poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        Type: "movie",
        Rated: "PG-13",
        Runtime: "169 min",
        Genre: "Adventure, Drama, Sci-Fi",
        Director: "Christopher Nolan",
        Plot: "A team of explorers travels beyond this galaxy to discover a future for mankind.",
    },
    {
        Title: "The Dark Knight",
        Year: "2008",
        imdbID: "tt0468569",
        Poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        Type: "movie",
        Rated: "PG-13",
        Runtime: "152 min",
        Genre: "Action, Crime, Drama",
        Director: "Christopher Nolan",
        Plot: "Batman faces his greatest challenge when the Joker brings chaos to Gotham City.",
    },
    {
        Title: "Titanic",
        Year: "1997",
        imdbID: "tt0120338",
        Poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
        Type: "movie",
        Rated: "PG-13",
        Runtime: "194 min",
        Genre: "Drama, Romance",
        Director: "James Cameron",
        Plot: "A young couple from different social backgrounds meet aboard the Titanic.",
    },
    {
        Title: "Fight Club",
        Year: "1999",
        imdbID: "tt0137523",
        Poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
        Type: "movie",
        Rated: "R",
        Runtime: "139 min",
        Genre: "Drama",
        Director: "David Fincher",
        Plot: "An office worker forms an underground fight club with a mysterious stranger.",
    },
];

// EGYPTIAN MOVIES

const egyptianMovies = [
    {
        Title: "بحبك",
        Year: "2022",
        imdbID: "eg001",
        Poster: "https://media.dhliz.com/318b/5bba/1-318b41d0-1a99-429d-ad03-8e7a46505bba..jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Romance, Comedy",
        Director: "Tamer Hosny",
        Plot: "A romantic Egyptian film starring Tamer Hosny.",
    },
   {
    Title: "الفيل الأزرق",
    Year: "2014",
    imdbID: "eg002",
    Poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    Type: "movie",
    Rated: "N/A",
    Runtime: "170 min",
    Genre: "Drama, Horror, Mystery, Thriller",
    Director: "Marwan Hamed",
    Plot: "Psychiatrist Yehia returns to work at Abbasiya Hospital and discovers that his old friend is a patient accused of murder.",
},
    {
        Title: "كيرة والجن",
        Year: "2022",
        imdbID: "eg003",
        Poster: "https://img.youm7.com/ArticleImgs/2022/12/16/211649-%D9%81%D9%8A%D9%84%D9%85-%D9%83%D9%8A%D8%B1%D8%A9-%D9%88%D8%A7%D9%84%D8%AC%D9%86.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Action, Drama, History",
        Director: "Marwan Hamed",
        Plot: "Two Egyptian resistance fighters face the British occupation.",
    },
    {
        Title: "ولاد رزق",
        Year: "2015",
        imdbID: "eg004",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTU0MTk1MDIxMV5BMl5BanBnXkFtZTgwNTMxNjUyNjE%40._V1_.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Action, Crime",
        Director: "Tarek Alarian",
        Plot: "Four brothers try to leave their criminal past behind.",
    },
    {
        Title: "تراب الماس",
        Year: "2018",
        imdbID: "eg005",
        Poster: "https://m.media-amazon.com/images/M/MV5BYmE5M2IzNmYtZDE5Yi00YjZmLTg3ODUtZTY2MmFiMjExYjMxXkEyXkFqcGc%40._V1_.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Crime, Mystery",
        Director: "Marwan Hamed",
        Plot: "A young man investigates a mysterious murder that changes his life.",
    },
    {
        Title: "هيبتا",
        Year: "2016",
        imdbID: "eg006",
        Poster: "https://a.ltrbxd.com/resized/film-poster/3/3/0/1/1/9/330119-hepta-the-last-lecture-0-600-0-900-crop.jpg?v=c2de8fa005",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Romance, Drama",
        Director: "Hadi El Bagoury",
        Plot: "Four different stories explore the stages of love.",
    },
    {
        Title: "عسل أسود",
        Year: "2010",
        imdbID: "eg007",
        Poster: "https://image.tmdb.org/t/p/w500/7IRqRKyPth00lITljHES4zAsdyk.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Comedy, Drama",
        Director: "Khaled Marei",
        Plot: "An Egyptian man returns home after years abroad and faces unexpected surprises.",
    },
    {
        Title: "طير إنت",
        Year: "2009",
        imdbID: "eg008",
        Poster: "https://m.media-amazon.com/images/M/MV5BNDA5ZTVjYmMtMWYxNS00ZGQ5LWE0ZmEtYzc1ZjY1ZTBkZDRhXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Comedy, Fantasy",
        Director: "Ahmed El Gendy",
        Plot: "A young doctor gets a magical chance to find true love.",
    },
    {
        Title: "سمير وشهير وبهير",
        Year: "2010",
        imdbID: "eg009",
        Poster: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fimage.tmdb.org%2Ft%2Fp%2Foriginal%2Fgzu1WCHOL13DdZLfwP1AL98AFRQ.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Comedy, Fantasy",
        Director: "Moataz El Tony",
        Plot: "Three brothers discover an unexpected connection across different generations.",
    },
    {
        Title: "آسف على الإزعاج",
        Year: "2008",
        imdbID: "eg010",
        Poster: "https://image.tmdb.org/t/p/original/2G9DvnwogquK20eNP3q8qOwykFk.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Drama, Comedy",
        Director: "Khaled Marei",
        Plot: "An aviation engineer struggles with his dreams and personal life.",
    },
   {
    Title: "122",
    Year: "2019",
    imdbID: "eg011",
    Poster: "https://www.aljarida.com/uploads/imported_images/images/1548602867406073400/1548603293000/1280x960.jpg",
    Type: "movie",
    Rated: "N/A",
    Runtime: "95 min",
    Genre: "Horror, Thriller",
    Director: "Yasser El Yassiri",
    Plot: "A young man and his girlfriend become trapped in a terrifying hospital and struggle to survive a bloody night.",
},
    {
        Title: "الممر",
        Year: "2019",
        imdbID: "eg012",
        Poster: "https://www.albayan.ae/assets/archives/images/2019/07/07/3599642.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "War, Action, Drama",
        Director: "Sherif Arafa",
        Plot: "An Egyptian military story inspired by events during the War of Attrition.",
    },
    {
        Title: "الجزيرة",
        Year: "2007",
        imdbID: "eg013",
        Poster: "https://m.media-amazon.com/images/M/MV5BYWVkNGJlMDItZGY3Mi00M2U5LWJhYmEtM2JkNDg2Zjk3Mzg2XkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Action, Crime",
        Director: "Sherif Arafa",
        Plot: "A powerful man controls an isolated community and faces growing challenges.",
    },
    {
        Title: "إبراهيم الأبيض",
        Year: "2009",
        imdbID: "eg014",
        Poster: "https://image.tmdb.org/t/p/w780/8LQm8iWPBnLxETWmkKVatXD9Cjg.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Action, Crime, Drama",
        Director: "Marwan Hamed",
        Plot: "A young man gets caught in a dangerous world of violence and revenge.",
    },
    {
        Title: "إكس لارج",
        Year: "2011",
        imdbID: "eg015",
        Poster: "https://image.tmdb.org/t/p/w440_and_h660_face/dBK3YVsY27F7VYWXdSrXqot947K.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Comedy, Romance",
        Director: "Ahmed Galal",
        Plot: "A kind-hearted man struggles with confidence and relationships.",
    },
    {
        Title: "عمر وسلمى",
        Year: "2007",
        imdbID: "eg016",
        Poster: "https://image.tmdb.org/t/p/original/sJW4XtmTAl4jmdr9ahhh3hfaQjO.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Romance, Comedy",
        Director: "Akram Farid",
        Plot: "A love story follows a couple through the challenges of their relationship.",
    },
    {
        Title: "البدلة",
        Year: "2018",
        imdbID: "eg017",
        Poster: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fimage.tmdb.org%2Ft%2Fp%2Foriginal%2F20l28pjLXatBdM9cCNp0MeqA0gw.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Comedy",
        Director: "Mohamed Gamal El Adl",
        Plot: "Two cousins get caught in a series of funny misunderstandings.",
    },
    {
        Title: "جعلتني مجرما",
        Year: "2006",
        imdbID: "eg018",
        Poster: "https://mena-img-cdn-lb.aws.playco.com/ev-rotana-avod/AVODGALATNIMOGREMANNY2006MAR/AVODGALATNIMOGREMANNY2006MAR-hero-main-v2-ar.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Comedy, Romance",
        Director: "Amr Arafa",
        Plot: "A young man tries to win the heart of a woman through an unusual plan.",
    },
   {
    Title: "لا تراجع ولا استسلام",
    Year: "2010",
    imdbID: "eg019",
    Poster: "https://image.tmdb.org/t/p/original/b7gFI5L2thZy3TzXHRU54wgS8Zu.jpg",
    Type: "movie",
    Rated: "N/A",
    Runtime: "95 min",
    Genre: "Comedy, Action",
    Director: "Ahmed El Gendy",
    Plot: "Police recruit a lookalike named Hazaloum to help catch a dangerous criminal.",
},
    {
        Title: "الفيل الأزرق 2",
        Year: "2019",
        imdbID: "eg020",
        Poster: "https://media.senscritique.com/media/000018652916/0/the_blue_elephant_2.jpg",
        Type: "movie",
        Rated: "N/A",
        Runtime: "N/A",
        Genre: "Mystery, Thriller",
        Director: "Marwan Hamed",
        Plot: "Yahya faces a new mysterious case that brings terrifying secrets to light.",
    },
];

// COMBINE MOVIES

demoData.push(...egyptianMovies);

// MAIN APPLICATION

const App = {

    init() {

        if (!UI.controls.btn || !UI.controls.input || !UI.containers.grid) {
            console.error("Check the HTML element IDs.");
            return;
        }

        UI.controls.btn.addEventListener("click", () => this.search());

        UI.controls.input.addEventListener("keypress", (e) => {
            if (e.key === "Enter") this.search();
        });

        UI.controls.favToggle?.addEventListener("click", () => {
            this.showFavorites();
        });

        UI.controls.apiSettings?.addEventListener("click", () => {
            UI.containers.apiModal?.classList.add("active");
            if (UI.controls.apiInput) {
                UI.controls.apiInput.value = Appstate.apikey;
            }
        });

        UI.controls.saveKey?.addEventListener("click", () => {
            this.saveApiKey();
        });

        UI.containers.grid.addEventListener("click", (e) => {
            const card = e.target.closest(".movie-card");
            if (card) this.fetchDetails(card.dataset.id);
        });

        UI.modalElements.mFavBtn?.addEventListener("click", () => {
            this.toggleFavorite();
        });

        document.querySelectorAll(".model-close").forEach((btn) => {
            btn.addEventListener("click", () => {
                btn.closest(".model-overlay")?.classList.remove("active");
            });
        });

        document.querySelectorAll(".model-overlay").forEach((overlay) => {
            overlay.addEventListener("click", (e) => {
                if (e.target === overlay) {
                    overlay.classList.remove("active");
                }
            });
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                document.querySelectorAll(".model-overlay").forEach((modal) => {
                    modal.classList.remove("active");
                });
            }
        });

        this.updateFavCount();
        this.renderGrid(demoData);
    },

    saveApiKey() {

        const key = UI.controls.apiInput?.value.trim() || "";

        Appstate.apikey = key;
        localStorage.setItem("omdb-key", key);

        UI.containers.apiModal?.classList.remove("active");

        this.showToast(
            key ? "API Key saved successfully!" : "Demo mode activated!"
        );

        if (!key) this.renderGrid(demoData);
    },

    showToast(message, type = "info") {

        const toast = UI.containers.toast;
        if (!toast) return;

        toast.textContent = message;
        toast.className = "show";
        toast.style.background = type === "error" ? "#b20710" : "#333";

        setTimeout(() => toast.classList.remove("show"), 3000);
    },

    updateFavCount() {

        if (UI.controls.favCount) {
            UI.controls.favCount.textContent =
                ` (${Appstate.favorites.length})`;
        }
    },

    showSkeleton() {

        UI.containers.grid.innerHTML = `
            ${Array(6).fill(`
                <div class="card skeleton skeleton-card">
                    <div class="card-poster"></div>
                    <div class="card-info"></div>
                </div>
            `).join("")}
        `;
    },

    renderGrid(movies) {

        const grid = UI.containers.grid;

        if (!movies || movies.length === 0) {
            grid.innerHTML = `
                <div class="grid-message">
                    <h2>No Movies Found</h2>
                    <p>Try searching for another movie.</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = movies.map((movie) => {

            const poster =
                movie.Poster && movie.Poster !== "N/A"
                    ? movie.Poster
                    : noPoster;

            return `
                <div class="movie-card" data-id="${escapeHTML(movie.imdbID)}">

                    <div class="card-poster">
                        <img
                            src="${escapeHTML(poster)}"
                            alt="${escapeHTML(movie.Title)}"
                            loading="lazy"
                            onerror="this.onerror=null;this.src='${noPoster}'"
                        >
                    </div>

                    <div class="card-info">
                        <h3>${escapeHTML(movie.Title)}</h3>
                        <p>
                            ${escapeHTML(movie.Year)}
                            ·
                            ${escapeHTML(movie.Type)}
                        </p>
                    </div>

                </div>
            `;

        }).join("");
    },

    async search() {

        const query = UI.controls.input.value.trim();
        const type = UI.controls.type?.value || "";

        if (!query) {
            this.renderGrid(demoData);
            return;
        }

        this.showSkeleton();

        const localResults = demoData.filter((movie) => {

            const matchesTitle = movie.Title
                .toLowerCase()
                .includes(query.toLowerCase());

            const matchesType = !type || movie.Type === type;

            return matchesTitle && matchesType;
        });

        if (!Appstate.apikey) {

            await new Promise((resolve) => setTimeout(resolve, 300));

            this.renderGrid(localResults);

            if (!localResults.length) {
                this.showToast("No matching movies found", "error");
            }

            return;
        }

        try {

            const typeParam = type
                ? `&type=${encodeURIComponent(type)}`
                : "";

            const url =
                `https://www.omdbapi.com/?apikey=${encodeURIComponent(Appstate.apikey)}&s=${encodeURIComponent(query)}${typeParam}`;

            const response = await fetch(url);
            const data = await response.json();

            if (data.Response === "True") {

                const combined = [...localResults];

                (data.Search || []).forEach((movie) => {
                    const exists = combined.some(
                        (item) => item.imdbID === movie.imdbID
                    );

                    if (!exists) combined.push(movie);
                });

                this.renderGrid(combined);

            } else {

                this.renderGrid(localResults);

                if (!localResults.length) {
                    this.showToast(data.Error || "No results found", "error");
                }
            }

        } catch (error) {

            console.error("Search Error:", error);
            this.renderGrid(localResults);
            this.showToast("API connection failed", "error");
        }
    },

    async fetchDetails(imdbID) {

        UI.containers.modal?.classList.add("active");

        UI.modalElements.mTitle.textContent = "Loading...";
        UI.modalElements.mPlot.textContent = "Loading movie details...";

        let movie =
            demoData.find((m) => m.imdbID === imdbID) ||
            Appstate.favorites.find((m) => m.imdbID === imdbID);

        if (Appstate.apikey && !imdbID.startsWith("eg")) {

            try {

                const url =
                    `https://www.omdbapi.com/?apikey=${encodeURIComponent(Appstate.apikey)}&i=${encodeURIComponent(imdbID)}&plot=full`;

                const response = await fetch(url);
                const data = await response.json();

                if (data.Response === "True") movie = data;

            } catch (error) {
                console.error("Details Error:", error);
            }
        }

        if (movie) {
            this.fillModal(movie);
        } else {
            UI.containers.modal?.classList.remove("active");
            this.showToast("Movie details not found", "error");
        }
    },

    fillModal(movie) {

        Appstate.currentMovie = movie;

        const elements = UI.modalElements;

        elements.mImg.src =
            movie.Poster && movie.Poster !== "N/A"
                ? movie.Poster
                : noPoster;

        elements.mImg.onerror = () => {
            elements.mImg.onerror = null;
            elements.mImg.src = noPoster;
        };

        elements.mImg.alt = movie.Title || "Movie Poster";

        elements.mTitle.textContent = movie.Title || "Unknown Title";
        elements.mYear.textContent = movie.Year || "Unknown";
        elements.mRated.textContent = movie.Rated || "N/A";
        elements.mRuntime.textContent = movie.Runtime || "N/A";
        elements.mPlot.textContent = movie.Plot || "No description available.";
        elements.mGenre.textContent = movie.Genre || "N/A";
        elements.mDirector.textContent = movie.Director || "N/A";

        const isFavorite = Appstate.favorites.some(
            (m) => m.imdbID === movie.imdbID
        );

        elements.mFavBtn.textContent = isFavorite
            ? "Remove from Favorites"
            : "Add to Favorites";
    },

    toggleFavorite() {

        const movie = Appstate.currentMovie;
        if (!movie) return;

        const index = Appstate.favorites.findIndex(
            (m) => m.imdbID === movie.imdbID
        );

        if (index === -1) {
            Appstate.favorites.push(movie);
            this.showToast("Added to Favorites!");
        } else {
            Appstate.favorites.splice(index, 1);
            this.showToast("Removed from Favorites!");
        }

        localStorage.setItem(
            "cine-favs",
            JSON.stringify(Appstate.favorites)
        );

        this.updateFavCount();

        const isFavorite = Appstate.favorites.some(
            (m) => m.imdbID === movie.imdbID
        );

        UI.modalElements.mFavBtn.textContent = isFavorite
            ? "Remove from Favorites"
            : "Add to Favorites";
    },

    showFavorites() {

        UI.containers.modal?.classList.remove("active");

        const title = document.querySelector(".section-title span");

        if (title) title.textContent = "My Favorites";

        this.renderGrid(Appstate.favorites);

        if (!Appstate.favorites.length) {
            this.showToast("Your Favorites list is empty!");
        }
    },
};

// START APP

App.init();
