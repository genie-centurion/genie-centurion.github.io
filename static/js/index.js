// Play visible, muted demos without polling or a third-party viewport plugin.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      if (entry.isIntersecting) {
        // Browsers may require a user gesture. Native controls remain available.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  });
  document.querySelectorAll('video[autoplay][muted]').forEach(video => observer.observe(video));
}
