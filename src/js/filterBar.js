const genres = [
    { value: "fantasy", label: "Fantasy" },
    { value: "mystery", label: "Mystery" },
    { value: "romance", label: "Romance" },
    { value: "science_fiction", label: "Science Fiction" },
    { value: "fiction", label: "Fiction" },
    { value: "horror", label: "Horror" },
    { value: "adventure", label: "Adventure" },
    { value: "history", label: "History" },
    { value: "biography", label: "Biography" },
    { value: "poetry", label: "Poetry" },
];

export function setupFilterBar(onFilterChange) {
    const filterSelect = document.querySelector("#filter-select");

    genres.forEach((genre) => {
        const option = document.createElement("option");
        option.value = genre.value;
        option.textContent = genre.label;
        filterSelect.appendChild(option);
    });

    filterSelect.addEventListener("change", () => {
        onFilterChange(filterSelect.value);
    });
}