class Camera2D {
  constructor(viewW, viewH) {
    this.viewW = viewW;
    this.viewH = viewH;
    this.x = 0;
    this.y = 0;
    this.vx = 0; // camera velocity for smooth deceleration
    this.wobbleTime = 0; // for idle sway animation
    this.wobbleAmount = 0; // current wobble intensity
  }

  followSideScrollerX(targetX, lerpAmt, playerVx = 0) {
    const desired = targetX - this.viewW / 2;
    // When player is moving, catch up more aggressively
    if (Math.abs(playerVx) > 0.1) {
      const catchUpRate = lerpAmt * 1.5; // Faster catch-up when blob moves
      this.vx = lerp(this.vx, desired - this.x, catchUpRate);
      this.wobbleAmount = 0; // stop wobbling when moving
    } else {
      // When player stops, slowly decelerate camera velocity
      this.vx = lerp(this.vx, 0, 0.06);
      // Add wobble when stopped
      this.wobbleAmount = lerp(this.wobbleAmount, 3, 0.1); // sway amount
    }
    this.x += this.vx;

    // Apply wobble sway when stopped
    this.wobbleTime += 0.02;
    this.x += Math.sin(this.wobbleTime) * this.wobbleAmount;
  }

  clampToWorld(worldW, worldH) {
    const maxX = max(0, worldW - this.viewW);
    const maxY = max(0, worldH - this.viewH);
    this.x = constrain(this.x, 0, maxX);
    this.y = constrain(this.y, 0, maxY);
  }

  begin() {
    push();
    translate(-this.x, -this.y);
  }
  end() {
    pop();
  }
}
