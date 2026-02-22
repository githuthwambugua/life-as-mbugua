const gallery = document.getElementById("gallery");
const input = document.getElementById("imageInput");

// Function to upload image to backend
async function uploadImage() {
    if (input.files.length === 0) {
        alert("Please select an image");
        return;
    }

    const file = input.files[0];
    const formData = new FormData();
    formData.append("image", file);

    try {
        const res = await fetch("http://localhost:5000/upload", {
            method: "POST",
            body: formData
        });

        const data = await res.json();
        console.log("Uploaded:", data);
        fetchImages(); // Refresh gallery after upload
    } catch (err) {
        console.error("Upload failed:", err);
    }
}

// Function to fetch all images from backend
async function fetchImages() {
    gallery.innerHTML = ""; // Clear current gallery

    try {
        const res = await fetch("http://localhost:5000/images");
        const images = await res.json();

        images.forEach(img => {
            const imageEl = document.createElement("img");
            imageEl.src = "http://localhost:5000" + img.imageUrl;
            gallery.appendChild(imageEl);
        });
    } catch (err) {
        console.error("Failed to fetch images:", err);
    }
}

// Fetch images on page load
window.onload = fetchImages;