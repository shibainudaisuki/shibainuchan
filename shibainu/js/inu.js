document.addEventListener("DOMContentLoaded", () => {
  const backButton = document.getElementById("backButton");

  const frames = [
    "../images/hover1.png",
    "../images/hover.png",
    "../images/hover2.png"
  ];

  let animationRunning = false;

  backButton.addEventListener("mouseover", () => {
    if (animationRunning) return;

    animationRunning = true;
    let frameIndex = 0;

    const showNextFrame = () => {
      if (frameIndex >= frames.length) {
        animationRunning = false;
        return;
      }

      backButton.style.backgroundImage = `url('${frames[frameIndex]}')`;
      frameIndex++;

      setTimeout(showNextFrame, 100);
    };

    showNextFrame();
  });

  backButton.addEventListener("mouseout", () => {
    animationRunning = false;
    backButton.style.backgroundImage = `url('${frames[0]}')`;
  });

  // Optional: クリックで一番上へスクロール
  backButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
