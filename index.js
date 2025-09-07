document.addEventListener('DOMContentLoaded', () => {
    const uploadForm = document.getElementById('uploadForm');
    const imageUploadForm = document.getElementById('imageUploadForm');

    uploadForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = new FormData(uploadForm);

        try {
            const response = await fetch('/upload', {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                alert('Audio file uploaded successfully');
            } else {
                alert('Audio upload failed');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred during audio upload');
        }
    });

    imageUploadForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = new FormData(imageUploadForm);

        try {
            const response = await fetch('/image-upload', {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                alert('Image file uploaded successfully');
            } else {
                alert('Image upload failed');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred during image upload');
        }
    });

    const musicData = [
        "song1.mp3", "song2.mp3", "song3.mp3",
        "song4.mp3", "song5.mp3", "song6.mp3",
        "song7.mp3", "song8.mp3", "song9.mp3"
    ];

    const musicContainers = document.querySelectorAll(".co");

    musicContainers.forEach((container, index) => {
        let audio = new Audio(musicData[index]);
        let playButton = container.querySelector(".play-btn");
        let pauseButton = container.querySelector(".pause-btn");

        playButton.addEventListener("click", () => {
            audio.play();
        });

        pauseButton.addEventListener("click", () => {
            audio.pause();
        });
    });
});