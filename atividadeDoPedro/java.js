document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".like-btn");

    buttons.forEach(button => {
        const countSpan = button.nextElementSibling;
        let likes = 0;

        button.addEventListener("click", () => {
            likes++;
            countSpan.textContent = likes;

            button.textContent = "❤️ Curtido!";

            setTimeout(() => {
                button.textContent = "❤️ Curtir";
            }, 1000);
        });
    });
});
