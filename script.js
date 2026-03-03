/* ========================================
   鄭弘翊 個人網頁 - JavaScript
   ======================================== */

// ===== 星空粒子背景 =====
class Starfield {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
    this.stars = [];
    this.shootingStars = [];
    this.starCount = 200;
    this.animationId = null;

    this.resize();
    this.createStars();
    this.animate();

    window.addEventListener("resize", () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createStars() {
    this.stars = [];
    for (let i = 0; i < this.starCount; i++) {
      this.stars.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        radius: Math.random() * 1.8 + 0.2,
        opacity: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinklePhase: Math.random() * Math.PI * 2,
      });
    }
  }

  spawnShootingStar() {
    if (Math.random() < 0.003) {
      this.shootingStars.push({
        x: Math.random() * this.canvas.width * 0.8,
        y: Math.random() * this.canvas.height * 0.3,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 6 + 4,
        angle: Math.PI / 6 + Math.random() * (Math.PI / 8),
        opacity: 1,
        decay: Math.random() * 0.015 + 0.01,
      });
    }
  }

  drawStars(time) {
    for (const star of this.stars) {
      const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase);
      const alpha = star.opacity * (0.6 + 0.4 * twinkle);

      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(200, 220, 255, ${alpha})`;
      this.ctx.fill();

      // Soft glow for brighter stars
      if (star.radius > 1.2) {
        this.ctx.beginPath();
        this.ctx.arc(star.x, star.y, star.radius * 3, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(150, 180, 255, ${alpha * 0.08})`;
        this.ctx.fill();
      }
    }
  }

  drawShootingStars() {
    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];

      const endX = s.x - Math.cos(s.angle) * s.length;
      const endY = s.y + Math.sin(s.angle) * s.length;

      const gradient = this.ctx.createLinearGradient(s.x, s.y, endX, endY);
      gradient.addColorStop(0, `rgba(200, 220, 255, ${s.opacity})`);
      gradient.addColorStop(1, `rgba(200, 220, 255, 0)`);

      this.ctx.beginPath();
      this.ctx.moveTo(s.x, s.y);
      this.ctx.lineTo(endX, endY);
      this.ctx.strokeStyle = gradient;
      this.ctx.lineWidth = 1.5;
      this.ctx.stroke();

      // Move the shooting star
      s.x += Math.cos(s.angle) * s.speed;
      s.y += Math.sin(s.angle) * s.speed;
      s.opacity -= s.decay;

      if (
        s.opacity <= 0 ||
        s.x > this.canvas.width ||
        s.y > this.canvas.height
      ) {
        this.shootingStars.splice(i, 1);
      }
    }
  }

  animate() {
    const time = performance.now();

    // Slight gradient background
    const bgGradient = this.ctx.createRadialGradient(
      this.canvas.width / 2,
      this.canvas.height / 2,
      0,
      this.canvas.width / 2,
      this.canvas.height / 2,
      this.canvas.width * 0.8,
    );
    bgGradient.addColorStop(0, "#0f1528");
    bgGradient.addColorStop(0.5, "#0a0e1a");
    bgGradient.addColorStop(1, "#060810");
    this.ctx.fillStyle = bgGradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Subtle nebula effect
    this.drawNebula();

    this.drawStars(time);
    this.spawnShootingStar();
    this.drawShootingStars();

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  drawNebula() {
    // Soft colored nebula patches
    const nebulaSpots = [
      {
        x: this.canvas.width * 0.2,
        y: this.canvas.height * 0.3,
        r: 200,
        color: "108, 140, 255",
      },
      {
        x: this.canvas.width * 0.8,
        y: this.canvas.height * 0.6,
        r: 250,
        color: "167, 139, 250",
      },
      {
        x: this.canvas.width * 0.5,
        y: this.canvas.height * 0.8,
        r: 180,
        color: "231, 76, 94",
      },
    ];

    for (const spot of nebulaSpots) {
      const gradient = this.ctx.createRadialGradient(
        spot.x,
        spot.y,
        0,
        spot.x,
        spot.y,
        spot.r,
      );
      gradient.addColorStop(0, `rgba(${spot.color}, 0.03)`);
      gradient.addColorStop(1, `rgba(${spot.color}, 0)`);
      this.ctx.fillStyle = gradient;
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

// ===== 打字機動畫 =====
class Typewriter {
  constructor(elementId, text, speed = 150) {
    this.element = document.getElementById(elementId);
    this.text = text;
    this.speed = speed;
    this.index = 0;
    this.element.textContent = "";
    this.type();
  }

  type() {
    if (this.index < this.text.length) {
      this.element.textContent += this.text.charAt(this.index);
      this.index++;
      setTimeout(() => this.type(), this.speed);
    } else {
      // Remove cursor after typing is done
      const cursor = document.querySelector(".typewriter-cursor");
      if (cursor) {
        setTimeout(() => {
          cursor.style.animation = "none";
          cursor.style.opacity = "0";
          cursor.style.transition = "opacity 0.5s ease";
        }, 1500);
      }
    }
  }
}

// ===== 即時時鐘 =====
class LiveClock {
  constructor(timeId, dateId) {
    this.timeEl = document.getElementById(timeId);
    this.dateEl = document.getElementById(dateId);
    this.update();
    setInterval(() => this.update(), 1000);
  }

  update() {
    const now = new Date();

    // Format time: HH:MM:SS with blinking colons
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    this.timeEl.innerHTML = `${hours}<span class="colon-blink">:</span>${minutes}<span class="colon-blink">:</span>${seconds}`;

    // Format date: YYYY / MM / DD — DAY
    const days = ["日", "一", "二", "三", "四", "五", "六"];
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const date = String(now.getDate()).padStart(2, "0");
    const dayName = days[now.getDay()];

    this.dateEl.textContent = `${year} / ${month} / ${date}  — 週${dayName}`;
  }
}

// ===== 初始化 =====
document.addEventListener("DOMContentLoaded", () => {
  // 星空背景
  new Starfield("starfield");

  // 打字機效果
  new Typewriter("name-zh", "鄭弘翊", 200);

  // 即時時鐘
  new LiveClock("clock-time", "clock-date");
});
