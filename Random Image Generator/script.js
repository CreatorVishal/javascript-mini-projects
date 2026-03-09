

    const img = document.getElementById('randomImage');
    const btn = document.getElementById('btn');

    function getRandomImage() {
      const randomNum = Math.floor(Math.random() * 1000);
      img.src = `https://picsum.photos/300/300?random=${randomNum}`;
    }

    // Load one image initially
    getRandomImage();

    // Load new image on click
    btn.addEventListener('click', getRandomImage);
