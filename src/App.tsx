import React, { useState, useRef, useLayoutEffect, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  MessageSquare,
  Send,
  Trash2,
  Bell,
  MessageCircle,
  Mail,
  Copy,
  Check,
  X,
  Sparkles,
  Crown,
  ArrowRight,
  ArrowLeft,
  Eye,
} from 'lucide-react';
import { InteractiveCatScene } from './components/InteractiveCatScene';
import { AnimatedTeddy } from './components/AnimatedTeddy';

// 1. FIREBASE IMPORTS ADD KIYE GAYE HAIN
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, set, remove } from 'firebase/database';

// 2. TUMHARA FIREBASE CONFIG YAHAN HAI
const firebaseConfig = {
  apiKey: "AIzaSyB1BjoXufp9C8dvHtqaQ64aHpkSE86vE_U",
  authDomain: "a-little-place-for-us1.firebaseapp.com",
  projectId: "a-little-place-for-us1",
  storageBucket: "a-little-place-for-us1.firebasestorage.app",
  messagingSenderId: "401912927528",
  appId: "1:401912927528:web:639d78d2c4e9ad23802c1d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

interface ChatItem {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  createdAt: string;
}

interface FloatingHeart {
  id: number;
  left: number;
  size: number;
  duration: number;
  icon: string;
}

const MEALS = [
  { name: 'Pizza', emoji: '🍕' },
  { name: 'Sushi', emoji: '🍣' },
  { name: 'Burgers', emoji: '🍔' },
  { name: 'Tacos', emoji: '🌮' },
  { name: 'Pasta', emoji: '🍝' },
  { name: 'Ramen', emoji: '🍜' },
];

const LOCAL_STORAGE_SENDER_ID = 'Your Crush's Name-chat-sender-id';
const LOCAL_STORAGE_DISPLAY_NAME = 'Your Crush's Name-chat-display-name';
const LOCAL_STORAGE_DATE = 'Your Crush's Name-date-choice';
const LOCAL_STORAGE_TIME = 'Your Crush's Name-time-choice';
const LOCAL_STORAGE_MEAL = 'Your Crush's Name-meal-choice';
const LOCAL_STORAGE_PAID = 'Your Crush's Name-paid-confirmed';
const LOCAL_STORAGE_IS_ADMIN = 'Your Crush's Name-invite-is-admin';

function getButtonBounds(el: HTMLElement) {
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  return {
    minLeft: 12,
    maxLeft: Math.max(12, window.innerWidth - w - 12),
    minTop: 12,
    maxTop: Math.max(12, window.innerHeight - h - 12),
  };
}

function clampPosition(pos: { left: number; top: number }, bounds: ReturnType<typeof getButtonBounds>) {
  const maxL = Math.max(bounds.minLeft, bounds.maxLeft);
  const maxT = Math.max(bounds.minTop, bounds.maxTop);
  return {
    left: Math.min(Math.max(pos.left, bounds.minLeft), maxL),
    top: Math.min(Math.max(pos.top, bounds.minTop), maxT),
  };
}

function isSafePosition(container: HTMLElement, btn: HTMLElement, target: { left: number; top: number }) {
  const box = {
    left: target.left,
    right: target.left + btn.offsetWidth,
    top: target.top,
    bottom: target.top + btn.offsetHeight,
  };
  return !Array.from(container.querySelectorAll('button:not(.no-button), a, input, textarea, select')).some((el) => {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    const padding = 5;
    return (
      box.left < rect.right + padding &&
      box.right > rect.left - padding &&
      box.top < rect.bottom + padding &&
      box.bottom > rect.top - padding
    );
  });
}

function calculateDodge(container: HTMLElement, btn: HTMLElement, currentPos: { left: number; top: number }) {
  const bounds = getButtonBounds(btn);
  for (let i = 0; i < 80; i++) {
    const candidate = {
      left: bounds.minLeft + Math.random() * Math.max(0, bounds.maxLeft - bounds.minLeft),
      top: bounds.minTop + Math.random() * Math.max(0, bounds.maxTop - bounds.minTop),
    };
    const distance = Math.hypot(candidate.left - currentPos.left, candidate.top - currentPos.top) > 90;
    if (isSafePosition(container, btn, candidate) && distance) {
      return { left: Math.round(candidate.left), top: Math.round(candidate.top) };
    }
  }
  return currentPos;
}

function formatChatTime(dateStr: string) {
  try {
    const d = new Date(dateStr);
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  } catch {
    return 'just now';
  }
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const adminParam = params.get('admin');
      const secretParam = params.get('secret');
      if (adminParam === 'logout' || adminParam === 'false' || adminParam === 'visitor') {
        localStorage.removeItem(LOCAL_STORAGE_IS_ADMIN);
        return false;
      }
      if (adminParam === 'true' || secretParam === 'true') {
        localStorage.setItem(LOCAL_STORAGE_IS_ADMIN, 'true');
        return true;
      }
      return localStorage.getItem(LOCAL_STORAGE_IS_ADMIN) === 'true';
    } catch {
      return false;
    }
  });

  const [secretTapCount, setSecretTapCount] = useState(0);

  const handleSecretTap = () => {
    const next = secretTapCount + 1;
    if (next >= 4) {
      setIsAdmin(true);
      try { localStorage.setItem(LOCAL_STORAGE_IS_ADMIN, 'true'); } catch {}
      setSecretTapCount(0);
    } else {
      setSecretTapCount(next);
      setTimeout(() => setSecretTapCount(0), 1800);
    }
  };

  const handleExitAdmin = () => {
    setIsAdmin(false);
    try {
      localStorage.removeItem(LOCAL_STORAGE_IS_ADMIN);
      const url = new URL(window.location.href);
      url.searchParams.delete('admin');
      url.searchParams.delete('secret');
      window.history.replaceState({}, '', url.toString());
    } catch {}
  };

  const [step, setStep] = useState<number>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const stepParam = params.get('step');
      const viewParam = params.get('view');
      const pageParam = params.get('page');
      const adminParam = params.get('admin');
      if (stepParam === '6' || viewParam === 'responses' || viewParam === 'last' || pageParam === 'last' || adminParam === 'true') {
        return 6;
      }
      if (stepParam && !isNaN(Number(stepParam))) {
        const s = Number(stepParam);
        if (s >= 1 && s <= 6) return s;
      }
    } catch {}
    return 1;
  });

  const [noPosition, setNoPosition] = useState<{ left: number; top: number } | null>(null);

  const [selectedDate, setSelectedDate] = useState(() => {
    try { return localStorage.getItem(LOCAL_STORAGE_DATE) || ''; } catch { return ''; }
  });

  const [selectedTime, setSelectedTime] = useState(() => {
    try { return localStorage.getItem(LOCAL_STORAGE_TIME) || ''; } catch { return ''; }
  });

  const [selectedMeal, setSelectedMeal] = useState(() => {
    try { return localStorage.getItem(LOCAL_STORAGE_MEAL) || ''; } catch { return ''; }
  });

  const [dateError, setDateError] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedAdminLink, setCopiedAdminLink] = useState(false);

  const [paid, setPaid] = useState(() => {
    try { return localStorage.getItem(LOCAL_STORAGE_PAID) === 'true'; } catch { return false; }
  });

  const [notificationCopied, setNotificationCopied] = useState(false);
  const [showNotifyModal, setShowNotifyModal] = useState(false);
  const [bgMode, setBgMode] = useState<'animated' | 'video'>('animated');
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    const icons = ['💖', '💕', '💗', '🌸', '✨', '💓', '🥰', '💝'];
    const interval = setInterval(() => {
      const newHeart: FloatingHeart = {
        id: Date.now() + Math.random(),
        left: Math.floor(Math.random() * 84) + 8,
        size: Math.floor(Math.random() * 10) + 16,
        duration: +(Math.random() * 1.5 + 3.8).toFixed(1),
        icon: icons[Math.floor(Math.random() * icons.length)],
      };
      setFloatingHearts((prev) => {
        const now = Date.now();
        const active = prev.filter((h) => now - h.id < h.duration * 1000);
        return [...active, newHeart];
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const [senderId, setSenderId] = useState('');
  const [storedName, setStoredName] = useState('');
  const [chatName, setChatName] = useState('');
  const [chatContent, setChatContent] = useState('');
  const [chatReady, setChatReady] = useState(false);
  const [messages, setMessages] = useState<ChatItem[]>([]);

  const containerRef = useRef<HTMLElement>(null);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      let sId = localStorage.getItem(LOCAL_STORAGE_SENDER_ID);
      if (!sId) {
        sId = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : 'user_' + Date.now();
        localStorage.setItem(LOCAL_STORAGE_SENDER_ID, sId);
      }
      const sName = localStorage.getItem(LOCAL_STORAGE_DISPLAY_NAME) ?? '';
      setSenderId(sId);
      setStoredName(sName);
      setChatName(sName);
      setChatReady(true);
    } catch {}
  }, []);

  // 3. FIREBASE REALTIME LISTENER YAHAN ADD KIYA GAYA HAI
  useEffect(() => {
    const messagesRef = ref(db, 'live_messages');
    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const msgs: ChatItem[] = Object.values(data);
        msgs.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        setMessages(msgs);
      } else {
        setMessages([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // 4. MESSAGE SEND KARNE KA FIREBASE LOGIC
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = chatName.trim();
    const trimmedContent = chatContent.trim();
    if (!trimmedName || !trimmedContent || !senderId) return;

    const shortName = trimmedName.slice(0, 32);
    localStorage.setItem(LOCAL_STORAGE_DISPLAY_NAME, shortName);
    setStoredName(shortName);

    const msgId = Date.now().toString();
    const newMsg: ChatItem = {
      id: msgId,
      senderId,
      senderName: shortName,
      content: trimmedContent,
      createdAt: new Date().toISOString(),
    };

    // Firebase me push karna
    set(ref(db, `live_messages/${msgId}`), newMsg);
    setChatContent('');
  };

  // 5. MESSAGE DELETE KARNE KA FIREBASE LOGIC
  const handleUnsendMessage = (id: string) => {
    remove(ref(db, `live_messages/${id}`));
  };

  useLayoutEffect(() => {
    const shell = containerRef.current;
    const yesBtn = yesButtonRef.current;
    const noBtn = noButtonRef.current;
    if (!shell || !yesBtn || !noBtn) return;
    const yesRect = yesBtn.getBoundingClientRect();
    const bounds = getButtonBounds(noBtn);
    setNoPosition(clampPosition({ left: yesRect.right + 16, top: yesRect.top }, bounds));
  }, []);

  useEffect(() => {
    const shell = containerRef.current;
    if (!shell) return;
    const handleResize = () => {
      const noBtn = noButtonRef.current;
      if (!noBtn) return;
      const bounds = getButtonBounds(noBtn);
      setNoPosition((prev) => {
        if (!prev) return prev;
        const clamped = clampPosition(prev, bounds);
        return isSafePosition(shell, noBtn, clamped) ? clamped : calculateDodge(shell, noBtn, clamped);
      });
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize);
    };
  }, []);

  const dodgeNo = () => {
    const shell = containerRef.current;
    const noBtn = noButtonRef.current;
    if (!shell || !noBtn) return;
    const rect = noBtn.getBoundingClientRect();
    const curr = noPosition ?? { left: rect.left, top: rect.top };
    setNoPosition(calculateDodge(shell, noBtn, curr));
  };

  const goToStep = (newStep: number) => {
    setStep(newStep);
    try {
      const url = new URL(window.location.href);
      if (newStep === 6) {
        url.searchParams.set('step', '6');
      } else if (newStep === 1) {
        url.searchParams.delete('step');
        url.searchParams.delete('admin');
        url.searchParams.delete('view');
        url.searchParams.delete('page');
      } else {
        url.searchParams.set('step', newStep.toString());
      }
      window.history.replaceState({}, '', url.toString());
    } catch {}
  };

  useEffect(() => {
    const handlePopState = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const stepParam = params.get('step');
        if (stepParam && !isNaN(Number(stepParam))) {
          const s = Number(stepParam);
          if (s >= 1 && s <= 6) setStep(s);
        } else {
          setStep(1);
        }
      } catch {
        setStep(1);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleYesClick = () => {
    confetti({
      particleCount: 90,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#ff4081', '#f06292', '#f48fb1', '#ff80ab', '#ffffff', '#ffd166'],
    });
    setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#c2185b', '#e91e63', '#ff80ab'],
      });
    }, 280);
    goToStep(2);
  };

  const copyInviteLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('step');
      url.searchParams.delete('view');
      url.searchParams.delete('admin');
      url.searchParams.delete('secret');
      url.searchParams.delete('page');
      const cleanUrl = url.toString();
      await navigator.clipboard.writeText(cleanUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    } catch {
      const url = new URL(window.location.href);
      url.searchParams.delete('step');
      url.searchParams.delete('admin');
      window.prompt('Copy invite link for Your Crush's Name (Visitor View):', url.toString());
    }
  };

  const copyAdminLastPageLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('admin', 'true');
      url.searchParams.set('step', '6');
      const adminUrl = url.toString();
      await navigator.clipboard.writeText(adminUrl);
      setCopiedAdminLink(true);
      setTimeout(() => setCopiedAdminLink(false), 3000);
    } catch {
      const url = new URL(window.location.href);
      url.searchParams.set('admin', 'true');
      url.searchParams.set('step', '6');
      window.prompt('Direct Admin link to last page (responses & chat):', url.toString());
    }
  };

  const handleDateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      setDateError('Pick both a date and a time first ♥');
      return;
    }
    setDateError('');
    try {
      localStorage.setItem(LOCAL_STORAGE_DATE, selectedDate);
      localStorage.setItem(LOCAL_STORAGE_TIME, selectedTime);
    } catch {}
    goToStep(4);
  };

  const generateNotificationSummary = () => {
    const dateText = selectedDate || 'To be decided';
    const timeText = selectedTime || '6:00 PM';
    const mealText = selectedMeal || 'Surprise treat';
    return (
      `💖 Your Crush's Name said YES to your date invite! 💖\n\n` +
      `📅 Date: ${dateText}\n` +
      `⏰ Time: ${timeText}\n` +
      `🍽️ Craving: ${mealText}\n` +
      `🚗 Ready by 6 PM!\n\n` +
      `Can't wait! ♥`
    );
  };

  // 6. AUTO NOTIFICATION KO BHI FIREBASE ME SET KARNA
  const postAutoNotificationToChat = (overrideDate?: string, overrideTime?: string, overrideMeal?: string) => {
    const d = overrideDate || selectedDate || 'To be decided';
    const t = overrideTime || selectedTime || '6:00 PM';
    const m = overrideMeal || selectedMeal || 'Surprise treat';
    const notifyContent =
      `💖 RSVP Confirmed: Your Crush's Name said YES! 💖\n\n` +
      `📅 Date: ${d}\n` +
      `⏰ Time: ${t}\n` +
      `🍽️ Craving: ${m}\n` +
      `🚗 Ready by 6 PM! Can't wait! 🥰✨`;

    const msgId = 'Your Crush's Name_admin_msg';
    const newMsg: ChatItem = {
      id: msgId,
      senderId: 'Your Crush's Name_auto_rsvp',
      senderName: 'Your Crush's Name (RSVP)',
      content: notifyContent,
      createdAt: new Date().toISOString(),
    };
    set(ref(db, `live_messages/${msgId}`), newMsg);
  };

  useEffect(() => {
    if (step === 6) {
      postAutoNotificationToChat();
    }
  }, [step, selectedDate, selectedTime, selectedMeal]);

  const handleNotifyWhatsApp = () => {
    const text = encodeURIComponent(generateNotificationSummary());
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleNotifyEmail = () => {
    const subject = encodeURIComponent('Your Crush's Name said YES! 💖 (Date Invite RSVP)');
    const body = encodeURIComponent(generateNotificationSummary());
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
  };

  const handleCopyNotification = () => {
    navigator.clipboard.writeText(generateNotificationSummary());
    setNotificationCopied(true);
    setTimeout(() => setNotificationCopied(false), 3000);
  };

  const isFormValid = chatReady && chatName.trim().length > 0 && chatContent.trim().length > 0;

  return (
    <>
      {bgMode === 'animated' ? (
        <InteractiveCatScene />
      ) : (
        <div className="bg-video-container" aria-hidden="true">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="bg-video"
            src="/cat-bg.mp4"
          >
            <source src="/cat-bg.mp4" type="video/mp4" />
            <source src="/cat-seamless.mp4" type="video/mp4" />
          </video>
        </div>
      )}
      <div className="bg-overlay" aria-hidden="true" />

      <button
        type="button"
        onClick={() => setBgMode(bgMode === 'animated' ? 'video' : 'animated')}
        className="fixed bottom-4 left-4 z-40 text-[11px] font-semibold px-3 py-1.5 rounded-full bg-white/75 hover:bg-white/90 backdrop-blur-md border border-white/80 shadow-md text-slate-700 transition-all cursor-pointer flex items-center gap-1.5"
        title="Toggle between HD cursor-following cat animation and video"
      >
        <Sparkles size={12} className="text-pink-500" />
        <span>{bgMode === 'animated' ? '🐱 Eyes Follow Cursor (HD)' : '🎬 Video Mode'}</span>
        <span className="text-[10px] text-rose-600 font-bold underline">Switch</span>
      </button>

      {step >= 2 && (
        <button
          type="button"
          className="floating-notify-trigger"
          onClick={() => setShowNotifyModal(true)}
          aria-label="View choices summary"
        >
          <Bell size={14} className="text-pink-600 animate-pulse" />
          <span>Choices Summary 🔔</span>
        </button>
      )}

      {isAdmin && (
        <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
          {step !== 6 ? (
            <button
              type="button"
              onClick={() => goToStep(6)}
              className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-rose-300 shadow-md text-rose-900 transition-all flex items-center gap-1.5"
              title="Admin: View Your Crush's Name's selected choices & chat on the last page"
            >
              <Crown size={14} className="text-amber-500 group-hover:scale-110 transition-transform" />
              <span>Admin: Responses &amp; Chat</span>
              <ArrowRight size={12} className="text-rose-500" />
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white backdrop-blur-md shadow-md flex items-center gap-1">
                <Crown size={13} />
                <span>Admin View (Step 6)</span>
              </span>
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="text-xs font-semibold px-2.5 py-1.5 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-rose-200 shadow-sm text-slate-700 transition-all flex items-center gap-1"
                title="Preview Step 1 Invitation"
              >
                <ArrowLeft size={12} />
                <span>Step 1</span>
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={handleExitAdmin}
            className="text-[10px] font-semibold px-2.5 py-1.5 rounded-full bg-slate-800/85 hover:bg-slate-900 text-white backdrop-blur-md shadow-sm transition-all cursor-pointer"
            title="Exit admin mode and switch to normal visitor view"
          >
            Visitor View
          </button>
        </div>
      )}

      <main className="invite-shell" ref={containerRef}>
        <section className="invite-card" aria-label="A little date invitation">
          <div className="floating-hearts-layer" aria-hidden="true">
            {floatingHearts.map((heart) => (
              <span
                key={heart.id}
                className="floating-heart-item"
                style={{
                  left: `${heart.left}%`,
                  fontSize: `${heart.size}px`,
                  animationDuration: `${heart.duration}s`,
                }}
              >
                {heart.icon}
              </span>
            ))}
          </div>

          <div
            className="progress"
            role="progressbar"
            aria-label={`Step ${step} of 6`}
            aria-valuenow={step}
            aria-valuemin={1}
            aria-valuemax={6}
            onClick={handleSecretTap}
            title={isAdmin ? 'Admin Mode Active' : undefined}
          >
            {Array.from({ length: 6 }, (_, idx) => (
              <span
                key={idx}
                className={`progress-dot${step === idx + 1 ? ' is-active' : ''}`}
              />
            ))}
          </div>

          <section className={`step${step === 1 ? ' is-active' : ''}`} data-step="1">
            <AnimatedTeddy />
            <h1>Your Crush's Name, I like you so much.</h1>
            <div className="intro-copy">
              <p>
                Actually, I’ve liked you since the very first time I saw you in 11th. The moment I saw you, I fell for you… like I was falling into a black hole. Till 12th I was stuck in the event...
              </p>
              <p>So this is it.</p>
            </div>
            <p className="intro-question">Will you be mine?</p>
            <div className="action-row">
              <button
                ref={yesButtonRef}
                className="pill-button yes-button"
                type="button"
                onClick={handleYesClick}
                data-testid="button-yes"
              >
                YES ♥
              </button>
              <div className="no-zone" aria-hidden="true" />
            </div>
            <button
              className="link-button"
              type="button"
              onClick={copyInviteLink}
              data-testid="button-copy-invite"
            >
              Copy private invite link ♥
            </button>
            <p className="copy-status" aria-live="polite">
              {copiedLink ? 'Invite link copied ♥' : ''}
            </p>

            {isAdmin && (
              <div className="admin-creator-box" aria-label="Admin creator tools">
                <div className="admin-creator-header">
                  <div className="flex items-center gap-1.5 font-bold text-xs text-amber-900">
                    <Crown size={15} className="text-amber-600" />
                    <span>Admin / Creator Tools</span>
                  </div>
                  <span className="admin-creator-pill">Secret Admin Mode</span>
                </div>
                <p className="admin-creator-desc">
                  Check what Your Crush's Name selected (date, time, food vibe) &amp; what she wants to talk about.
                </p>
                <div className="admin-creator-actions">
                  <button
                    type="button"
                    className="admin-jump-btn"
                    onClick={() => goToStep(6)}
                    data-testid="button-admin-last-page"
                  >
                    <Eye size={14} />
                    <span>View Responses &amp; Chat (Last Page) →</span>
                  </button>
                  <button
                    type="button"
                    className="admin-copy-btn"
                    onClick={copyAdminLastPageLink}
                    data-testid="button-copy-admin-link"
                  >
                    {copiedAdminLink ? (
                      <>
                        <Check size={14} className="text-emerald-700" />
                        <span className="text-emerald-800 font-semibold">Secret Admin Link Copied! ✓</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy Secret Link to Last Page 📋</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </section>

          <section className={`step${step === 2 ? ' is-active' : ''}`} data-step="2">
            <div className="step-illustration" aria-hidden="true">🧽</div>
            <h2>WAIT YOU ACTUALLY SAID YES??</h2>
            <p className="step-copy">I was so ready for you to say no 😂</p>
            <button
              className="pill-button"
              type="button"
              onClick={() => goToStep(3)}
              data-testid="button-okay-okay"
            >
              okay okay! →
            </button>
          </section>

          <section className={`step${step === 3 ? ' is-active' : ''}`} data-step="3">
            <div className="step-illustration" aria-hidden="true">📅</div>
            <h2>So... when are you free?</h2>
            <form className="date-form" onSubmit={handleDateSubmit}>
              <div className="form-row">
                <div>
                  <label className="field-label" htmlFor="date-input">pick a date</label>
                  <input
                    className="date-input"
                    id="date-input"
                    type="date"
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    data-testid="input-date"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="time-select">pick a time</label>
                  <select
                    className="time-select"
                    id="time-select"
                    required
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    data-testid="select-time"
                  >
                    <option value="" disabled>select time</option>
                    {Array.from({ length: 9 }, (_, idx) => {
                      const hr = idx + 12;
                      const label = hr === 12 ? '12:00 PM' : `${hr - 12}:00 PM`;
                      return (
                        <option key={hr} value={label}>
                          {label}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>
              <p className="error-message" aria-live="polite">
                {dateError}
              </p>
              <button className="pill-button" type="submit" data-testid="button-set-date">
                set the date! ♥
              </button>
            </form>
          </section>

          <section className={`step${step === 4 ? ' is-active' : ''}`} data-step="4">
            <h2>What are we feeling? 🍽✨</h2>
            <p className="step-copy">pick your vibe</p>
            <div className="vibe-grid" role="group" aria-label="Choose what to eat">
              {MEALS.map((meal) => (
                <button
                  key={meal.name}
                  className="choice-card"
                  type="button"
                  aria-pressed={selectedMeal === meal.name}
                  onClick={() => {
                    setSelectedMeal(meal.name);
                    try { localStorage.setItem(LOCAL_STORAGE_MEAL, meal.name); } catch {}
                    goToStep(5);
                  }}
                  data-testid={`choice-meal-${meal.name.toLowerCase()}`}
                >
                  <span className="choice-emoji" aria-hidden="true">{meal.emoji}</span>
                  {meal.name}
                </button>
              ))}
            </div>
          </section>

          <section className={`step${step === 5 ? ' is-active' : ''}`} data-step="5">
            <div className="step-illustration" aria-hidden="true">🚗</div>
            <h2>glad you didn't say no. be ready by 6, I'm coming to get you 🚗</h2>
            <button
              className="pill-button"
              type="button"
              onClick={() => goToStep(6)}
              data-testid="button-accept"
            >
              ok I accept ✨
            </button>
          </section>

          <section className={`step${step === 6 ? ' is-active' : ''}`} data-step="6">
            <div className="step-illustration" aria-hidden="true">💌</div>
            <h2>one small fee</h2>
            <p className="step-copy">it is a normal transaction.</p>
            <div className="receipt" aria-label="Date Agreement receipt">
              <div className="receipt-line">
                <span className="receipt-title">Date Agreement™</span>
                <span className="receipt-label">due today</span>
              </div>
              <div className="receipt-line">
                <span className="receipt-label">total</span>
                <span className="receipt-total">$499</span>
              </div>
            </div>
            <button
              className="pill-button"
              type="button"
              onClick={() => {
                setPaid(true);
                try { localStorage.setItem(LOCAL_STORAGE_PAID, 'true'); } catch {}
              }}
              data-testid="button-pay-joke"
            >
              pay $499 & confirm ♥
            </button>
            <p className="just-kidding">Just kidding! No payment needed ♥</p>
            <a className="link-button" href="#shared-chat" data-testid="link-open-chat">
              Open our shared chat ♥
            </a>
            {paid && (
              <p className="success-note" role="status">
                paid in affection. ♥
              </p>
            )}

            {isAdmin && (
              <div className="admin-responses-card" aria-label="Admin responses summary">
                <div className="admin-responses-top">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                    <Crown size={15} className="text-amber-600" />
                    <span>Admin Panel: What Your Crush's Name Selected &amp; Chat</span>
                  </div>
                  <span className="text-[11px] font-semibold text-rose-700 bg-rose-100/90 px-2 py-0.5 rounded-full border border-rose-200/80">
                    Confirmed Choices
                  </span>
                </div>

                <div className="admin-selections-grid">
                  <div className="admin-selection-item">
                    <span className="admin-label">💍 Status</span>
                    <span className="admin-val font-bold text-rose-700">She said YES! 💖</span>
                  </div>
                  <div className="admin-selection-item">
                    <span className="admin-label">📅 Chosen Date</span>
                    <span className="admin-val">{selectedDate || 'Waiting for Your Crush's Name to pick'}</span>
                  </div>
                  <div className="admin-selection-item">
                    <span className="admin-label">⏰ Chosen Time</span>
                    <span className="admin-val">{selectedTime || 'Evening (6:00 PM)'}</span>
                  </div>
                  <div className="admin-selection-item">
                    <span className="admin-label">🍽️ Food Vibe</span>
                    <span className="admin-val">{selectedMeal || 'Waiting for craving'}</span>
                  </div>
                </div>

                <div className="admin-chat-notice">
                  <MessageSquare size={14} className="text-pink-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>What she wants to talk about:</strong> Check her live messages in the chat section below or send her a reply!
                  </span>
                </div>

                <div className="admin-responses-btns">
                  <button
                    type="button"
                    onClick={copyAdminLastPageLink}
                    className="admin-card-btn"
                    title="Copy direct link to this responses &amp; chat page"
                  >
                    {copiedAdminLink ? (
                      <>
                        <Check size={13} className="text-emerald-400" />
                        <span>Last Page Link Copied! ✓</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Last Page Link (For Admin) 📋</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={copyInviteLink}
                    className="admin-card-btn secondary"
                    title="Copy clean invitation link for Your Crush's Name"
                  >
                    {copiedLink ? (
                      <>
                        <Check size={13} className="text-emerald-600" />
                        <span>Invite Link Copied! ✓</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Your Crush's Name's Invite Link 💌</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="admin-card-btn secondary"
                    style={{ flex: '1 1 100%' }}
                    title="Preview the invitation from step 1"
                  >
                    <ArrowLeft size={13} />
                    <span>Preview Step 1 (Invitation Letter)</span>
                  </button>
                </div>
              </div>
            )}

            <div className="notify-box" aria-label="Notification details">
              <div className="notify-header">
                <span className="notify-title">
                  <Bell size={16} /> Notification Summary
                </span>
                <span className="notify-badge">Auto-Sent to Chat Below ✓</span>
              </div>
              <div className="notify-details">
                <p>
                  <strong>Status:</strong> She said YES! 💖
                </p>
                <p>
                  <strong>Date &amp; Time:</strong> {selectedDate || 'Not specified'} at {selectedTime || 'Evening'}
                </p>
                <p>
                  <strong>Food Craving:</strong> {selectedMeal || 'Not specified'}
                </p>
              </div>

              <div className="mb-3 text-xs font-medium text-rose-800 bg-rose-100/70 p-2.5 rounded-xl border border-rose-200/70 flex items-center justify-between">
                <span>💬 Auto-sent to our conversation below!</span>
                <a href="#shared-chat" className="underline font-bold text-rose-900 hover:text-rose-950">
                  View in chat ↓
                </a>
              </div>

              <div className="notify-actions">
                <button
                  type="button"
                  onClick={handleNotifyWhatsApp}
                  className="notify-action-btn whatsapp"
                  title="Share on WhatsApp"
                >
                  <MessageCircle size={14} /> Send on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleNotifyEmail}
                  className="notify-action-btn email"
                  title="Email choices"
                >
                  <Mail size={14} /> Email Choices
                </button>
                <button
                  type="button"
                  onClick={handleCopyNotification}
                  className="notify-action-btn copy"
                  title="Copy choices summary"
                >
                  {notificationCopied ? (
                    <>
                      <Check size={14} className="text-emerald-600" />
                      <span>Copied! ♥</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>
        </section>

        {step === 1 && (
          <button
            ref={noButtonRef}
            className={`pill-button no-button${noPosition ? ' is-positioned' : ''}`}
            type="button"
            style={noPosition ? { left: noPosition.left, top: noPosition.top } : undefined}
            onPointerEnter={dodgeNo}
            onFocus={dodgeNo}
            onClick={dodgeNo}
            data-testid="button-no"
          >
            no ☁
          </button>
        )}

        {step === 6 && (
          <section
            id="shared-chat"
            className="Your Crush's Name-inline-chat"
            aria-label="Our shared conversation"
            data-testid="section-inline-chat"
          >
            <header className="Your Crush's Name-inline-chat-heading">
              <span className="Your Crush's Name-inline-chat-icon" aria-hidden="true">
                <MessageSquare size={18} />
              </span>
              <div>
                <p className="Your Crush's Name-inline-chat-eyebrow">A little space for us</p>
                <h2>Our conversation</h2>
                <p className="Your Crush's Name-inline-chat-subtitle">The date invite, continued.</p>
              </div>
              <span className="Your Crush's Name-inline-chat-presence">
                <i aria-hidden="true" />
                just us
              </span>
            </header>

            <div
              className="Your Crush's Name-inline-chat-thread"
              aria-label="Messages"
              aria-live="polite"
              aria-relevant="additions text"
            >
              {messages.length === 0 ? (
                <div className="Your Crush's Name-inline-chat-state" data-testid="status-inline-chat-empty">
                  <strong>Say the first thing.</strong>
                  <span>Plans, questions, little thoughts — they can all start here.</span>
                </div>
              ) : (
                <div className="Your Crush's Name-inline-chat-list">
                  <div className="Your Crush's Name-inline-chat-divider">
                    <span>today</span>
                  </div>
                  {messages.map((msg) => {
                    const isOwn = msg.senderId === senderId;
                    const isRsvp = msg.senderId === 'Your Crush's Name_auto_rsvp' || msg.content.includes('RSVP Confirmed');
                    return (
                      <article
                        key={msg.id}
                        className={`Your Crush's Name-inline-chat-message${isOwn ? ' is-own' : ''}`}
                        data-testid={`inline-chat-message-${msg.id}`}
                      >
                        {!isOwn && (
                          <span className="Your Crush's Name-inline-chat-avatar" aria-hidden="true">
                            {isRsvp ? '💖' : (msg.senderName.trim().slice(0, 1).toUpperCase() || '?')}
                          </span>
                        )}
                        <div className="Your Crush's Name-inline-chat-message-body">
                          <div className="Your Crush's Name-inline-chat-meta">
                            <span>{isOwn ? 'You' : msg.senderName}</span>
                            <time dateTime={msg.createdAt}>{formatChatTime(msg.createdAt)}</time>
                          </div>
                          <div className={`Your Crush's Name-inline-chat-bubble${isRsvp ? ' is-rsvp' : ''}`}>
                            {msg.content}
                          </div>
                        </div>
                        {isOwn && !isRsvp && (
                          <button
                            className="Your Crush's Name-inline-chat-unsend"
                            type="button"
                            onClick={() => handleUnsendMessage(msg.id)}
                            aria-label={`Unsend message`}
                            title="Unsend message"
                          >
                            <Trash2 size={13} aria-hidden="true" />
                          </button>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            <form className="Your Crush's Name-inline-chat-composer" onSubmit={handleSendMessage}>
              <div className="Your Crush's Name-inline-chat-name">
                <label htmlFor="Your Crush's Name-inline-chat-name">Your name</label>
                <input
                  id="Your Crush's Name-inline-chat-name"
                  type="text"
                  value={chatName}
                  onChange={(e) => setChatName(e.target.value.slice(0, 32))}
                  placeholder="What should they call you?"
                  maxLength={32}
                  autoComplete="nickname"
                  data-testid="input-inline-chat-name"
                />
                <span>{storedName ? 'saved for next time' : 'only shown in this chat'}</span>
              </div>

              <div className="Your Crush's Name-inline-chat-compose">
                <label className="Your Crush's Name-inline-chat-sr-only" htmlFor="Your Crush's Name-inline-chat-message">
                  Write a message
                </label>
                <textarea
                  id="Your Crush's Name-inline-chat-message"
                  value={chatContent}
                  onChange={(e) => setChatContent(e.target.value.slice(0, 1000))}
                  placeholder="Write something sweet..."
                  rows={1}
                  maxLength={1000}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage(e);
                    }
                  }}
                  data-testid="input-inline-chat-message"
                />
                <button
                  type="submit"
                  disabled={!isFormValid}
                  aria-label="Send message"
                  data-testid="button-inline-chat-send"
                >
                  <Send size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="Your Crush's Name-inline-chat-foot">
                <span>Enter to send · Shift + Enter for a new line</span>
                <span>{chatContent.length}/1000</span>
              </div>
            </form>
          </section>
        )}
      </main>

      {showNotifyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={() => setShowNotifyModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl p-6 shadow-2xl relative"
            style={{
              background: 'rgba(255, 252, 248, 0.88)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1.5px solid rgba(255, 255, 255, 0.9)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-rose-100">
              <div className="flex items-center gap-2">
                <Bell size={18} className="text-pink-600" />
                <h3 className="text-base font-bold text-slate-800">What She Chose 💖</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowNotifyModal(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X size={18} />
              </button>
            </div>

            <div className="py-4 space-y-2.5 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-white/70 border border-rose-100/60">
                <p className="font-semibold text-rose-700">Status: She Said YES! ♥</p>
                <p className="mt-1">
                  <strong>Date:</strong> {selectedDate || 'Pending pick'}
                </p>
                <p>
                  <strong>Time:</strong> {selectedTime || 'Pending pick'}
                </p>
                <p>
                  <strong>Meal / Vibe:</strong> {selectedMeal || 'Pending pick'}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleNotifyWhatsApp}
                className="w-full py-2.5 px-4 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 shadow-sm cursor-pointer"
              >
                <MessageCircle size={15} />
                <span>Share on WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={handleNotifyEmail}
                className="w-full py-2.5 px-4 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-2 bg-rose-400 hover:bg-rose-500 shadow-sm cursor-pointer"
              >
                <Mail size={15} />
                <span>Email Summary</span>
              </button>
              <button
                type="button"
                onClick={handleCopyNotification}
                className="w-full py-2 px-4 rounded-xl text-slate-700 bg-white/80 hover:bg-white text-xs font-semibold flex items-center justify-center gap-2 border border-rose-200"
              >
                <Copy size={14} />
                <span>{notificationCopied ? 'Copied to Clipboard! ♥' : 'Copy Summary'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
