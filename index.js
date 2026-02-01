const generateBtn = document.getElementById("generateBtn");
const loader = document.getElementById("loader");
const resultImage = document.getElementById("resultImage");
const promptInput = document.getElementById("prompt");

generateBtn.addEventListener("click", () => {
    const prompt = promptInput.value.trim();

    if (!prompt) {
        alert("Please enter a description first.");
        return;
    }

    loader.style.display = "block";
    resultImage.style.display = "none";

    // محاكاة AI Generation
    setTimeout(() => {
        const randomImage = `https://picsum.photos/600/400?random=${Math.floor(Math.random() * 1000)}`;
        
        resultImage.src = randomImage;
        resultImage.style.display = "block";
        loader.style.display = "none";
    }, 2000);
});