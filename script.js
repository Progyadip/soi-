let highestZ = 1;

class Paper {
  constructor(paper) {
    this.paper = paper;
    this.holding = false;
    this.rotating = false;
    this.startX = 0;
    this.startY = 0;
    this.prevX = 0;
    this.prevY = 0;
    this.velX = 0;
    this.velY = 0;
    this.offsetX = 0;
    this.offsetY = 0;
    this.rotation = Math.random() * 30 - 15;

    this.init();
  }

  init() {
    // === Mouse support ===
    this.paper.addEventListener("mousedown", (e) => this.onStart(e));
    window.addEventListener("mousemove", (e) => this.onMove(e));
    window.addEventListener("mouseup", () => this.onEnd());

    // === Touch support ===
    this.paper.addEventListener("touchstart", (e) => this.onStart(e), { passive: false });
    window.addEventListener("touchmove", (e) => this.onMove(e), { passive: false });
    window.addEventListener("touchend", () => this.onEnd());
  }

  onStart(e) {
    e.preventDefault();

    this.holding = true;
    this.paper.style.zIndex = highestZ++;

    const point = this.getPoint(e);
    this.startX = point.x - this.offsetX;
    this.startY = point.y - this.offsetY;
    this.prevX = point.x;
    this.prevY = point.y;

    // Right-click (desktop) → rotation mode
    if (e.button === 2) {
      this.rotating = true;
    }

    // Two-finger touch → rotation mode
    if (e.touches && e.touches.length === 2) {
      this.rotating = true;
    }
  }

  onMove(e) {
    if (!this.holding) return;

    const point = this.getPoint(e);

    if (!this.rotating) {
      // Dragging
      this.velX = point.x - this.prevX;
      this.velY = point.y - this.prevY;

      this.offsetX = point.x - this.startX;
      this.offsetY = point.y - this.startY;
    } else {
      // Rotation (using movement direction)
      const dx = point.x - this.startX;
      const dy = point.y - this.startY;
      const angle = Math.atan2(dy, dx);
      this.rotation = (180 * angle) / Math.PI;
    }

    this.prevX = point.x;
    this.prevY = point.y;

    this.paper.style.transform =
      `translate(${this.offsetX}px, ${this.offsetY}px) rotate(${this.rotation}deg)`;
  }

  onEnd() {
    this.holding = false;
    this.rotating = false;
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
