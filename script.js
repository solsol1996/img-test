const btn = document.getElementById("btn");

btn.addEventListener('click', () => {
    const imageUrl = "./silence.jpg";

    for (let i = 0; i < 1000; i++) {
        setTimeout(() => {
            const link = document.createElement("a");
            link.href = imageUrl;
            link.download = `image_${i}.jpg`;
            link.click();
        }, i * 20);
    }
});
