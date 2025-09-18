const COMMENTS_URL = "https://jsonplaceholder.typicode.com/comments";
const getData = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Ошибка загрузки данных: ${response.status}`);
    }
    const data = await response.json();
    return data;
};
getData(COMMENTS_URL)
    .then((data) => {
    data.forEach((comment) => {
        console.log(`ID: ${comment.id}, Email: ${comment.email}`);
    });
})
    .catch((error) => {
    console.error("Ошибка:", error.message);
});
export {};
//# sourceMappingURL=index.js.map