let highestZ = 1;

class Paper {
  constructor(paper) {
    this.paper = paper;
    this.holding = false;
    this.startX = 0;
    this.startY = 0;
    this.offsetX = 0;
    this.offsetY = 0;
    this.rotation = Math.random() * 30 - 15;

    this.init();
  }

  init() {
    // Desktop
    this.paper.addEventListener("mousedown", (e) => this.startDrag(e));
    window.addEventListener("mousemove", (e) => this.onDrag(e));
    window.addEventListener("mouseup", () => this.endDrag());

    // Mobile
    this.paper.addEventListener("touchstart", (e) => this.startDrag(e), { passive: false });
    window.addEventListener("touchmove", (e) => this.onDrag(e), { passive: false });
    window.addEventListener("touchend", () => this.endDrag());
  }

  startDrag(e) {
    e.preventDefault();

    this.holding = true;
    this.paper.style.zIndex = highestZ++;

    const point = this.getPoint(e);
    this.startX = point.x - this.offsetX;
    this.startY = point.y - this.offsetY;
  }

  onDrag(e) {
    if (!this.holding) return;

    const point = this.getPoint(e);
    this.offsetX = point.x - this.startX;
    this.offsetY = point.y - this.startY;

    this.paper.style.transform =
      `translate(${this.offsetX}px, ${this.offsetY}px) rotate(${this.rotation}deg)`;
  }

  endDrag() {
    this.holding = false;
  }

  getPoint(e) {
    if (e.touches && e.touches.length > 0) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    } else {
      return { x: e.clientX, y: e.clientY };
    }
  }
}

document.querySelectorAll(".paper").forEach(paper => new Paper(paper));
