@import "tailwindcss";

@layer base {
  body {
    margin: 0;
    padding: 0;
    font-family: 'Poppins', 'Inter', system-ui, -apple-system, sans-serif;
    color: #5f2f43;
    overflow-x: hidden;
  }
}

/* Background video */
.bg-video-container {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  pointer-events: none;
  z-index: -20;
}

.bg-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bg-overlay {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: -10;
  background: rgba(12, 4, 8, 0.12);
  backdrop-filter: blur(1px);
  -webkit-backdrop-filter: blur(1px);
}

/* EXACT INVITATION SHELL & CARDS FROM ORIGINAL REPLIT APP */
.invite-shell {
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 28px 16px;
  position: relative;
  overflow-x: hidden;
}

.invite-shell:before,
.invite-shell:after {
  content: "✿";
  position: fixed;
  color: rgba(255, 255, 255, 0.65);
  font-size: 90px;
  pointer-events: none;
  line-height: 1;
  transform: rotate(-18deg);
  z-index: 1;
}

.invite-shell:before {
  top: 8vh;
  left: 5vw;
}

.invite-shell:after {
  right: 5vw;
  bottom: 9vh;
  font-size: 70px;
  transform: rotate(19deg);
}

.invite-card {
  width: min(100%, 610px);
  min-height: min(720px, calc(100dvh - 56px));
  /* Ultra-clean warm cream frosted glass so the background video shows through clearly */
  background: rgba(255, 252, 248, 0.48);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1.5px solid rgba(255, 255, 255, 0.75);
  border-radius: 30px;
  box-shadow: 0 25px 60px rgba(70, 20, 45, 0.22), 0 4px 18px rgba(0, 0, 0, 0.10), inset 0 1px 2px rgba(255, 255, 255, 0.7);
  padding: 25px clamp(22px, 6vw, 58px) 30px;
  display: flex;
  flex-direction: column;
  position: relative;
  isolation: isolate;
  z-index: 2;
}

.invite-card:before {
  content: "";
  position: absolute;
  inset: 10px;
  border: 1px dashed rgba(244, 143, 177, 0.55);
  border-radius: 23px;
  pointer-events: none;
  z-index: -1;
}

/* Floating Hearts Layer over the Main Card */
.floating-hearts-layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 20;
  border-radius: 30px;
}

.floating-heart-item {
  position: absolute;
  bottom: -20px;
  user-select: none;
  pointer-events: none;
  animation-name: float-up-heart;
  animation-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  animation-fill-mode: forwards;
  will-change: transform, opacity;
  filter: drop-shadow(0 3px 8px rgba(244, 143, 177, 0.4));
}

@keyframes float-up-heart {
  0% {
    transform: translateY(0) scale(0.5) rotate(0deg);
    opacity: 0;
  }
  15% {
    opacity: 0.95;
    transform: translateY(-50px) scale(1) rotate(6deg);
  }
  65% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(-620px) scale(1.15) rotate(-14deg);
    opacity: 0;
  }
}

.progress {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 18px;
  margin-bottom: 16px;
}

.progress-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #f7d2de;
  transition: transform 0.25s ease, background-color 0.25s ease;
}

.progress-dot.is-active {
  background: #c85a7b;
  transform: scale(1.4);
}

.step {
  flex: 1;
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  animation: appear 0.35s ease both;
}

.step.is-active {
  display: flex;
}

.step[data-step="1"] {
  justify-content: flex-start;
  padding-top: clamp(8px, 2vh, 22px);
}

.step-illustration {
  font-size: clamp(4rem, 13vw, 6.4rem);
  line-height: 1;
  margin: 6px 0 23px;
  filter: drop-shadow(0 8px 4px rgba(173, 74, 111, 0.1));
  animation: float 4s ease-in-out infinite;
}

.dog-photo {
  width: clamp(138px, 19vw, 180px);
  height: clamp(150px, 24vw, 215px);
  object-fit: cover;
  object-position: center 42%;
  border: 5px solid #fff;
  border-radius: 22px;
  box-shadow: 0 10px 24px rgba(137, 58, 91, 0.25);
  margin: 4px 0 17px;
}

h1,
h2 {
  color: #762b48;
  font-family: 'Playfair Display', Georgia, serif;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.13;
  margin: 0;
}

h1 {
  font-size: clamp(2rem, 7vw, 3.3rem);
  max-width: 500px;
}

h2 {
  font-size: clamp(1.8rem, 5vw, 2.65rem);
  max-width: 510px;
}

.step[data-step="1"] h1 {
  font-size: clamp(1.85rem, 5vw, 2.55rem);
}

.intro-copy {
  width: min(100%, 490px);
  margin-top: 15px;
  color: #88576a;
  font-size: clamp(0.79rem, 1.7vw, 0.91rem);
  line-height: 1.65;
  text-align: left;
}

.intro-copy p {
  margin: 0 0 11px;
}

.intro-copy p:last-child {
  margin-bottom: 0;
}

.intro-question {
  color: #762b48;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(1.55rem, 4vw, 2rem);
  font-weight: 700;
  margin: 12px 0 0;
}

.step-copy {
  color: #88576a;
  font-size: 1rem;
  line-height: 1.75;
  margin: 15px 0 24px;
}

.action-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  margin-top: 24px;
}

.pill-button {
  border: 0;
  border-radius: 999px;
  padding: 13px 24px;
  min-height: 48px;
  color: #fff;
  background: #f48fb1;
  box-shadow: 0 7px 16px rgba(201, 87, 124, 0.25);
  font-size: 0.87rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.pill-button:hover {
  transform: scale(1.04);
  background: #ed7fa5;
  box-shadow: 0 9px 20px rgba(201, 87, 124, 0.35);
}

.pill-button:active {
  transform: scale(0.98);
}

.pill-button:focus-visible,
.choice-card:focus-visible,
input:focus-visible,
select:focus-visible,
.link-button:focus-visible {
  outline: 3px solid rgba(194, 70, 112, 0.38);
  outline-offset: 4px;
}

.yes-button {
  min-width: 128px;
}

.link-button {
  border: 0;
  background: transparent;
  color: #a34969;
  cursor: pointer;
  font: inherit;
  font-size: 0.77rem;
  font-weight: 600;
  padding: 8px 10px;
  text-decoration: underline;
  text-underline-offset: 3px;
  margin-top: 8px;
}

.link-button:hover {
  color: #762b48;
}

.copy-status {
  min-height: 15px;
  color: #b95776;
  font-size: 0.72rem;
  margin: 0;
}

.no-zone {
  position: relative;
  width: 220px;
  min-height: 112px;
}

.no-button {
  position: fixed;
  z-index: 30;
  left: 14px;
  top: 16px;
  white-space: nowrap;
  visibility: hidden;
  will-change: left, top;
  transition: left 0.06s linear, top 0.06s linear;
}

.no-button.is-positioned {
  visibility: visible;
}

.date-form {
  width: min(100%, 390px);
  margin-top: 20px;
  text-align: left;
}

.field-label {
  display: block;
  color: #762b48;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin: 0 0 8px 4px;
  text-transform: uppercase;
}

.date-input,
.time-select {
  appearance: none;
  border: 1px solid rgba(242, 198, 213, 0.8);
  border-radius: 14px;
  background: rgba(255, 252, 250, 0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #5f2f43;
  min-height: 50px;
  padding: 0 15px;
  width: 100%;
}

.date-input:focus,
.time-select:focus {
  border-color: #dc7697;
  outline: none;
  background: rgba(255, 255, 255, 0.85);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.error-message {
  color: #b34868;
  font-size: 0.78rem;
  min-height: 18px;
  margin: 8px 3px 0;
}

.vibe-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 27px;
  width: min(100%, 420px);
}

.choice-card {
  border: 1.5px solid rgba(255, 255, 255, 0.75);
  border-radius: 18px;
  background: rgba(255, 252, 250, 0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #6f3049;
  min-height: 82px;
  padding: 13px 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(137, 58, 91, 0.08);
  transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.choice-card:hover {
  transform: translateY(-3px);
  border-color: #f09ab5;
  background: rgba(255, 245, 248, 0.75);
  box-shadow: 0 8px 20px rgba(137, 58, 91, 0.14);
}

.choice-card[aria-pressed="true"] {
  border-color: #c85a7b;
  background: rgba(253, 231, 239, 0.8);
  box-shadow: inset 0 0 0 1px #c85a7b;
}

.choice-emoji {
  display: block;
  font-size: 1.85rem;
  margin-bottom: 3px;
}

.receipt {
  border: 1.5px solid rgba(255, 255, 255, 0.8);
  border-radius: 14px;
  margin: 26px 0 3px;
  padding: 21px 20px 17px;
  width: min(100%, 360px);
  position: relative;
  background: rgba(255, 252, 250, 0.58);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  box-shadow: 0 10px 25px rgba(137, 58, 91, 0.1);
}

.receipt:before,
.receipt:after {
  content: "♥  ♥  ♥  ♥  ♥  ♥  ♥  ♥  ♥  ♥  ♥  ♥";
  position: absolute;
  left: 9px;
  right: 9px;
  overflow: hidden;
  color: #efb4c6;
  font-size: 8px;
  letter-spacing: 3px;
  line-height: 1;
  white-space: nowrap;
}

.receipt:before {
  top: 6px;
}

.receipt:after {
  bottom: 5px;
}

.receipt-line {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: baseline;
  padding: 7px 0;
}

.receipt-title {
  color: #762b48;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.2rem;
  font-weight: 700;
}

.receipt-total {
  color: #762b48;
  font-size: 1.8rem;
  font-weight: 700;
}

.receipt-label {
  color: #98667a;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.just-kidding {
  color: #98667a;
  font-size: 0.8rem;
  font-style: italic;
  margin: 12px 0 0;
}

.success-note {
  color: #b95776;
  font-size: 0.82rem;
  margin-top: 20px;
}

/* Notification Box & Glass Actions */
.notify-box {
  margin-top: 22px;
  width: min(100%, 420px);
  padding: 16px 18px;
  border-radius: 20px;
  background: rgba(255, 252, 250, 0.65);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1.5px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0 12px 30px rgba(137, 58, 91, 0.12);
  text-align: left;
}

.notify-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.notify-title {
  color: #762b48;
  font-weight: 700;
  font-size: 0.88rem;
  display: flex;
  align-items: center;
  gap: 6px;
}

.notify-badge {
  font-size: 0.65rem;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 999px;
  background: #fce7ee;
  color: #c85a7b;
  border: 1px solid #f2c6d5;
}

.notify-details {
  font-size: 0.78rem;
  color: #744b5b;
  line-height: 1.6;
  margin-bottom: 12px;
  padding: 8px 10px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 12px;
  border: 1px solid rgba(244, 143, 177, 0.25);
}

.notify-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.notify-action-btn {
  flex: 1;
  min-width: 120px;
  min-height: 38px;
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 0;
  transition: transform 0.15s ease, background 0.15s ease;
}

.notify-action-btn.whatsapp {
  background: #25D366;
  color: #fff;
  box-shadow: 0 4px 10px rgba(37, 211, 102, 0.25);
}

.notify-action-btn.whatsapp:hover {
  background: #22c35e;
  transform: scale(1.02);
}

.notify-action-btn.email {
  background: #f48fb1;
  color: #fff;
  box-shadow: 0 4px 10px rgba(244, 143, 177, 0.25);
}

.notify-action-btn.email:hover {
  background: #ed7fa5;
  transform: scale(1.02);
}

.notify-action-btn.copy {
  background: rgba(255, 255, 255, 0.85);
  color: #762b48;
  border: 1px solid #f2c6d5;
}

.notify-action-btn.copy:hover {
  background: #fff;
  transform: scale(1.02);
}

/* Floating top notification trigger */
.floating-notify-trigger {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  background: rgba(255, 252, 248, 0.65);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 6px 20px rgba(137, 58, 91, 0.15);
  color: #762b48;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;
}

.floating-notify-trigger:hover {
  transform: scale(1.04);
  background: rgba(255, 255, 255, 0.85);
}

/* EXACT INLINE CHAT STYLES FROM REPLIT APP */
.crush-inline-chat {
  --inline-ink: #762b48;
  --inline-body: #744b5b;
  --inline-muted: #a47787;
  --inline-pink: #c85a7b;
  width: min(100%, 610px);
  margin: 20px auto 0;
  overflow: hidden;
  border: 1.5px solid rgba(255, 255, 255, 0.75);
  border-radius: 23px;
  color: var(--inline-ink);
  /* Cream translucent frosted glass so background video is visible */
  background: rgba(255, 252, 248, 0.48);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 20px 45px rgba(70, 20, 45, 0.18), 0 3px 11px rgba(0, 0, 0, 0.08);
  font-family: 'Poppins', sans-serif;
  z-index: 2;
  position: relative;
}

.crush-inline-chat,
.crush-inline-chat * {
  box-sizing: border-box;
}

.crush-inline-chat button,
.crush-inline-chat input,
.crush-inline-chat textarea {
  font: inherit;
}

.crush-inline-chat button:focus-visible,
.crush-inline-chat input:focus-visible,
.crush-inline-chat textarea:focus-visible {
  outline: 3px solid rgba(194, 70, 112, 0.38);
  outline-offset: 3px;
}

.crush-inline-chat-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 19px 22px 15px;
}

.crush-inline-chat-icon {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 39px;
  height: 39px;
  border: 1px solid #f2cfdb;
  border-radius: 13px;
  color: #b34f70;
  background: #fff2f6;
  transform: rotate(-4deg);
}

.crush-inline-chat-heading > div {
  min-width: 0;
}

.crush-inline-chat-eyebrow {
  margin: 0 0 3px;
  color: #b36b83;
  font-size: 0.59rem;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.crush-inline-chat-heading h2 {
  margin: 0;
  color: var(--inline-ink);
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.35rem;
  line-height: 1.1;
}

.crush-inline-chat-subtitle {
  margin: 4px 0 0;
  color: #956779;
  font-size: 0.69rem;
}

.crush-inline-chat-presence {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  padding: 6px 9px;
  border: 1px solid #f3d8e1;
  border-radius: 999px;
  color: #9e6177;
  background: rgba(255, 248, 250, 0.9);
  font-size: 0.63rem;
  font-weight: 600;
  white-space: nowrap;
}

.crush-inline-chat-presence i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #d57c97;
  box-shadow: 0 0 0 3px #f9e5eb;
}

.crush-inline-chat-thread {
  max-height: 255px;
  min-height: 126px;
  overflow-y: auto;
  padding: 4px 20px 14px;
  scrollbar-color: #ecc7d4 transparent;
  scrollbar-width: thin;
}

.crush-inline-chat-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.crush-inline-chat-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 3px 0 10px;
  color: #b58a98;
  font-size: 0.59rem;
  font-weight: 600;
  letter-spacing: 0.06em;
}

.crush-inline-chat-divider:before,
.crush-inline-chat-divider:after {
  height: 1px;
  flex: 1;
  background: #f3e3e8;
  content: "";
}

.crush-inline-chat-message {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  max-width: min(88%, 470px);
  margin: 0 auto 10px 0;
  animation: inline-chat-arrive 0.22s ease both;
}

.crush-inline-chat-message.is-own {
  flex-direction: row-reverse;
  margin-right: 0;
  margin-left: auto;
}

.crush-inline-chat-avatar {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 25px;
  height: 25px;
  border: 1px solid #f1cfda;
  border-radius: 50%;
  color: #a24f6b;
  background: #fdebf1;
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 0.74rem;
  font-weight: 700;
}

.crush-inline-chat-message-body {
  min-width: 0;
}

.crush-inline-chat-meta {
  display: flex;
  align-items: baseline;
  gap: 7px;
  margin: 0 4px 4px;
  color: #995b71;
  font-size: 0.59rem;
  font-weight: 700;
}

.crush-inline-chat-meta time {
  color: #b89ba5;
  font-size: 0.56rem;
  font-weight: 400;
}

.crush-inline-chat-message.is-own .crush-inline-chat-meta {
  justify-content: flex-end;
}

.crush-inline-chat-bubble {
  padding: 8px 12px;
  border: 1px solid #f1dce3;
  border-radius: 4px 14px 14px;
  color: #684655;
  background: rgba(255, 247, 249, 0.95);
  font-size: 0.75rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.crush-inline-chat-bubble.is-rsvp {
  border: 1.5px solid rgba(244, 143, 177, 0.85);
  background: linear-gradient(135deg, rgba(255, 240, 245, 0.95), rgba(253, 231, 239, 0.95));
  color: #702e49;
  font-weight: 500;
  box-shadow: 0 4px 14px rgba(200, 90, 123, 0.15);
}

.crush-inline-chat-message.is-own .crush-inline-chat-bubble {
  border-color: #f2c6d5;
  border-radius: 14px 4px 14px 14px;
  color: #702e49;
  background: rgba(252, 231, 238, 0.95);
}

.crush-inline-chat-unsend {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 26px;
  height: 26px;
  margin-bottom: 1px;
  border: 1px solid #f1dce3;
  border-radius: 50%;
  color: #b36b83;
  background: #fffafb;
  cursor: pointer;
  opacity: 0.75;
}

.crush-inline-chat-unsend:hover:not(:disabled) {
  background: #fdebf1;
  opacity: 1;
}

.crush-inline-chat-unsend:disabled {
  cursor: wait;
  opacity: 0.45;
}

.crush-inline-chat-state {
  display: flex;
  min-height: 104px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 16px 10px;
  text-align: center;
}

.crush-inline-chat-state strong {
  color: var(--inline-ink);
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.08rem;
}

.crush-inline-chat-state > span {
  color: #956779;
  font-size: 0.69rem;
  line-height: 1.5;
}

.crush-inline-chat-composer {
  padding: 11px 18px 13px;
  border-top: 1px solid #f3e5ea;
  background: rgba(255, 251, 252, 0.85);
}

.crush-inline-chat-name {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 8px 2px;
}

.crush-inline-chat-name label {
  color: #9e6378;
  font-size: 0.61rem;
  font-weight: 700;
  white-space: nowrap;
}

.crush-inline-chat-name input {
  width: min(155px, 44%);
  min-width: 0;
  border: 0;
  border-bottom: 1px solid #edcfda;
  border-radius: 0;
  padding: 4px 1px;
  color: #754258;
  background: transparent;
  font-size: 0.66rem;
}

.crush-inline-chat-name input:focus {
  outline: none;
  border-bottom-color: #c85a7b;
}

.crush-inline-chat-name input::placeholder,
.crush-inline-chat-compose textarea::placeholder {
  color: #bd9ba7;
}

.crush-inline-chat-name > span {
  margin-left: auto;
  color: #b59aa4;
  font-size: 0.58rem;
  text-align: right;
}

.crush-inline-chat-compose {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  padding: 6px 6px 6px 12px;
  border: 1px solid #efd2dd;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 12px rgba(137, 58, 91, 0.05);
}

.crush-inline-chat-compose:focus-within {
  border-color: #dc91a8;
  box-shadow: 0 0 0 3px rgba(220, 145, 168, 0.15);
}

.crush-inline-chat-compose textarea {
  flex: 1;
  min-width: 0;
  min-height: 34px;
  max-height: 100px;
  resize: vertical;
  border: 0;
  outline: 0;
  padding: 8px 0 6px;
  color: #684655;
  background: transparent;
  font-size: 0.74rem;
  line-height: 1.45;
}

.crush-inline-chat-compose button {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 0;
  border-radius: 11px;
  color: #fff;
  background: #c85a7b;
  box-shadow: 0 4px 9px rgba(184, 74, 108, 0.22);
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.crush-inline-chat-compose button:hover:not(:disabled) {
  background: #b94e70;
}

.crush-inline-chat-compose button:disabled {
  cursor: not-allowed;
  opacity: 0.47;
  box-shadow: none;
}

.crush-inline-chat-foot {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin: 6px 3px 0;
  color: #b0929e;
  font-size: 0.56rem;
}

.crush-inline-chat-sr-only {
  position: absolute;
  overflow: hidden;
  width: 1px;
  height: 1px;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

@keyframes appear {
  0% {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%,
  to {
    transform: translateY(0) rotate(-2deg);
  }
  50% {
    transform: translateY(-6px) rotate(2deg);
  }
}

@keyframes inline-chat-arrive {
  0% {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 520px) {
  .invite-shell {
    padding: 12px;
    align-items: center;
  }
  .invite-card {
    min-height: calc(100dvh - 24px);
    border-radius: 24px;
    padding: 20px 17px 24px;
  }
  .invite-card:before {
    inset: 7px;
    border-radius: 18px;
  }
  .progress {
    margin-bottom: 8px;
  }
  .step-illustration {
    margin-top: 4px;
    margin-bottom: 18px;
  }
  .action-row {
    gap: 8px;
    margin-top: 20px;
  }
  .pill-button {
    padding-inline: 18px;
  }
  .no-zone {
    width: 176px;
    min-height: 86px;
  }
  .form-row {
    grid-template-columns: 1fr;
    gap: 9px;
  }
  .date-form {
    margin-top: 13px;
  }
  .vibe-grid {
    margin-top: 20px;
    gap: 9px;
  }
  .choice-card {
    min-height: 76px;
  }
  .receipt {
    margin-top: 21px;
  }
}

@keyframes float-fade {
  0% {
    opacity: 1;
    transform: translateY(0) scale(0.85);
  }
  50% {
    opacity: 0.9;
    transform: translateY(-24px) scale(1.15);
  }
  100% {
    opacity: 0;
    transform: translateY(-46px) scale(1);
  }
}

.animate-float-fade {
  animation: float-fade 1.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Admin / Creator Tools Styles */
.admin-creator-box {
  width: min(100%, 460px);
  margin: 16px auto 0;
  padding: 14px 16px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(244, 143, 177, 0.55);
  border-radius: 20px;
  box-shadow: 0 10px 24px rgba(137, 58, 91, 0.08);
  text-align: left;
}

.admin-creator-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.admin-creator-pill {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #b45309;
  background: rgba(254, 243, 199, 0.95);
  border: 1px solid rgba(251, 191, 36, 0.5);
  padding: 2px 7px;
  border-radius: 9999px;
}

.admin-creator-desc {
  margin: 0 0 10px;
  color: #88576a;
  font-size: 0.77rem;
  line-height: 1.45;
}

.admin-creator-actions {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}

@media (min-width: 480px) {
  .admin-creator-actions {
    grid-template-columns: 1.15fr 1fr;
  }
}

.admin-jump-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: linear-gradient(135deg, #e11d48, #be185d);
  color: #fff;
  border: 0;
  border-radius: 14px;
  padding: 9px 12px;
  font-size: 0.77rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(225, 29, 72, 0.25);
  transition: all 0.2s ease;
}

.admin-jump-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(225, 29, 72, 0.35);
  background: linear-gradient(135deg, #f43f5e, #db2777);
}

.admin-copy-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.92);
  color: #832b4f;
  border: 1px solid rgba(244, 143, 177, 0.65);
  border-radius: 14px;
  padding: 9px 12px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.admin-copy-btn:hover {
  background: #fff;
  border-color: #e11d48;
  color: #be185d;
}

/* Admin Responses Card on Step 6 */
.admin-responses-card {
  width: min(100%, 480px);
  margin: 16px auto 0;
  padding: 16px 18px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1.5px solid rgba(244, 143, 177, 0.55);
  border-radius: 24px;
  box-shadow: 0 12px 28px rgba(137, 58, 91, 0.1);
  text-align: left;
}

.admin-responses-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(244, 143, 177, 0.3);
}

.admin-selections-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 12px;
}

@media (max-width: 440px) {
  .admin-selections-grid {
    grid-template-columns: 1fr;
  }
}

.admin-selection-item {
  background: rgba(255, 245, 248, 0.85);
  border: 1px solid rgba(244, 143, 177, 0.35);
  border-radius: 14px;
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
}

.admin-label {
  font-size: 0.67rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #9f4a6b;
  letter-spacing: 0.04em;
  margin-bottom: 2px;
}

.admin-val {
  font-size: 0.84rem;
  font-weight: 600;
  color: #651f38;
}

.admin-chat-notice {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background: rgba(254, 242, 242, 0.92);
  border: 1px solid rgba(252, 165, 165, 0.55);
  border-radius: 14px;
  padding: 9px 12px;
  font-size: 0.77rem;
  color: #991b1b;
  line-height: 1.4;
  margin-bottom: 12px;
}

.admin-responses-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.admin-card-btn {
  flex: 1 1 calc(50% - 4px);
  min-width: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: #762b48;
  color: #fff;
  border: 0;
  border-radius: 12px;
  padding: 8px 12px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.admin-card-btn:hover {
  background: #5d1c34;
  transform: translateY(-1px);
}

.admin-card-btn.secondary {
  background: rgba(255, 255, 255, 0.92);
  color: #762b48;
  border: 1px solid rgba(118, 43, 72, 0.4);
}

.admin-card-btn.secondary:hover {
  background: #fff;
  border-color: #762b48;
}
