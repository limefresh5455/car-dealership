/**
 * Vehicle Chatbot Widget - Standalone JavaScript Implementation
 * Works on any website platform (WordPress, Dealer.com, DealerOn, etc.)
 * No dependencies required - pure vanilla JavaScript
 */

(function () {
  "use strict";

  console.log("VehicleChatbot: Script execution started");
  const CURRENT_SCRIPT = document.currentScript;
  if (!CURRENT_SCRIPT) {
    console.log("VehicleChatbot: document.currentScript is null (likely due to defer/async)");
  } else {
    console.log("VehicleChatbot: document.currentScript found", CURRENT_SCRIPT.src);
  }

  const CONFIG = {
    STORAGE_KEY_SESSION: "vehicle_chatbot_session",
    STORAGE_KEY_MINIMIZED: "vehicle_chatbot_minimized",
    SESSION_EXPIRY_DAYS: 30,
    ANIMATION_DURATION: 300,
    TYPING_INDICATOR_DELAY: 500,
    DEFAULT_DESKTOP_POSITION: 'center',
    DEFAULT_MOBILE_POSITION: 'center',
  };

  const STYLES = `
    .vc-widget-container {
      position: fixed;
      z-index: 999999;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 14px;
      line-height: 1.5;
    }

    .vc-widget-container * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    /* Chat Button - Hidden (Not Used) */
    .vc-chat-button {
      display: none !important;
    }

    .vc-chat-button:hover {
      /* Not used */
    }

    .vc-chat-button svg {
      width: 28px;
      height: 28px;
      fill: white;
    }

    .vc-chat-button.minimized {
      display: flex;
    }

    .vc-chat-button.hidden {
      display: none;
    }

    /* Notification Badge */
    .vc-notification-badge {
      position: absolute;
      top: -5px;
      right: -5px;
      background: #ef4444;
      color: white;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: bold;
      animation: vc-pulse 2s infinite;
    }

    @keyframes vc-pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }

    /* Chat Window */
    .vc-chat-window {
      position: fixed;
      bottom: 35px;
      width: 400px;
      height: 90vh;
      max-height: calc(100vh - 60px);
      background: white;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transition: opacity 0.3s, transform 0.3s;
      z-index: 999998;
    }

    /* Desktop positioning for chat window */
    .vc-chat-window.pos-left {
      left: 20px;
      right: auto;
      transform: none;
    }

    .vc-chat-window.pos-center {
      left: 50%;
      right: auto;
      transform: translateX(-50%);
    }

    .vc-chat-window.pos-right {
      right: 20px;
      left: auto;
      transform: none;
    }

    /* VDP Chat Window - Desktop */
    .vc-chat-window.vdp-mode.pos-left {
      left: 20px;
      right: auto;
      transform: none;
    }

    .vc-chat-window.vdp-mode.pos-center {
      left: 50%;
      right: auto;
      transform: translateX(-50%);
    }

    .vc-chat-window.vdp-mode.pos-right {
      right: 20px;
      left: auto;
      transform: none;
    }

    .vc-chat-window.hidden {
      opacity: 0;
      transform: translateY(20px) scale(0.95);
      pointer-events: none;
    }

    .vc-chat-window.visible {
      opacity: 1;
      transform: translateY(0) scale(1);
    }

    /* Header */
    .vc-header {
      background: linear-gradient(135deg, #585858ff 0%, #b9b9b9ff 100%);
      color: white;
      padding: 16px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: 16px 16px 0 0;
    }

    .vc-header-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .vc-header-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
    }

    .vc-header-text h3 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 2px;
    }

    .vc-header-text p {
      font-size: 12px;
      opacity: 0.9;
    }

    .vc-header-actions {
      display: flex;
      gap: 8px;
    }

    .vc-header-btn {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: white;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }

    .vc-header-btn:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    .vc-header-btn svg {
      width: 18px;
      height: 18px;
      fill: white;
    }

    /* Messages Container */
    .vc-messages {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding-left: 20px;
      padding-right: 20px;
      padding-top: 20px;
      padding-bottom: 20px;
      background: #f9fafb;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .vc-messages::-webkit-scrollbar {
      width: 6px;
    }

    .vc-messages::-webkit-scrollbar-track {
      background: transparent;
    }

    .vc-messages::-webkit-scrollbar-thumb {
      background: #d1d5db;
      border-radius: 3px;
    }

    .vc-messages::-webkit-scrollbar-thumb:hover {
      background: #9ca3af;
    }

    /* Message Bubble */
    .vc-message {
      display: flex;
      gap: 10px;
      animation: vc-message-in 0.3s ease-out;
    }

    @keyframes vc-message-in {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .vc-message.user {
      flex-direction: row-reverse;
    }

    .vc-message-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: linear-gradient(135deg, #585858ff 0%, #b9b9b9ff 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 14px;
      flex-shrink: 0;
    }

    .vc-message.user .vc-message-avatar {
      background: #6b7280;
    }

    .vc-message-content {
      max-width: 75%;
    }

    .vc-message-bubble {
      background: white;
      padding: 12px 16px;
      border-radius: 16px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      word-wrap: break-word;
    }

    .vc-message.user .vc-message-bubble {
      background: linear-gradient(135deg, #585858ff 0%, #b9b9b9ff 100%);
      color: white;
    }

    .vc-message-time {
      font-size: 11px;
      color: #9ca3af;
      margin-top: 4px;
      padding: 0 4px;
    }

    /* Typing Indicator */
    .vc-typing {
      display: flex;
      gap: 4px;
      padding: 12px 16px;
    }

    .vc-typing-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #9ca3af;
      animation: vc-typing 1.4s infinite;
    }

    .vc-typing-dot:nth-child(2) {
      animation-delay: 0.2s;
    }

    .vc-typing-dot:nth-child(3) {
      animation-delay: 0.4s;
    }

    @keyframes vc-typing {
      0%, 60%, 100% {
        transform: translateY(0);
      }
      30% {
        transform: translateY(-10px);
      }
    }

    /* Vehicle Cards */
    .vc-vehicle-card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      margin-top: 8px;
      transition: transform 0.2s, box-shadow 0.2s;
      cursor: pointer;
      min-width: 200px;
    }

    .vc-vehicle-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    }

    .vc-vehicle-image {
      width: 100%;
      height: 110px;
      object-fit: cover;
      background: #e5e7eb;
    }

    .vc-vehicle-info {
      padding: 8px;
    }

    .vc-vehicle-title {
      font-weight: 600;
      font-size: 13px;
      margin-bottom: 2px;
      color: #111827;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .vc-vehicle-price {
      color: #667eea;
      font-weight: 700;
      font-size: 14px;
      margin-bottom: 4px;
    }

    .vc-vehicle-details {
      display: flex;
      gap: 10px;
      font-size: 11px;
      color: #6b7280;
      margin-bottom: 6px;
    }

    .vc-vehicle-price-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
      padding: 0 2px;
    }

    .vc-vehicle-mileage {
      font-size: 12px;
      color: #4b5563;
      font-weight: 500;
    }

    .vc-vehicle-btn {
      width: 100%;
      background: linear-gradient(135deg, #585858ff 0%, #b9b9b9ff 100%);
      color: white;
      border: none;
      padding: 6px 8px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: opacity 0.2s;
    }

    .vc-vehicle-btn:hover {
      opacity: 0.9;
    }

    /* Carousel Enhancements */
    .vc-carousel-container {
      position: relative;
      margin-top: 4px;
      display: flex;
      align-items: center;
    }

    .vc-carousel-viewport {
      flex: 1;
      overflow-x: auto;
      scroll-behavior: smooth;
      display: flex;
      gap: 12px;
      padding: 4px;
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    .vc-carousel-viewport::-webkit-scrollbar {
      display: none;
    }

    .vc-carousel-arrow {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.9);
      border: 1px solid #e5e7eb;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      z-index: 10;
      transition: all 0.2s;
    }

    .vc-carousel-arrow:hover {
      background: white;
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    .vc-carousel-arrow-left { left: -12px; }
    .vc-carousel-arrow-right { right: 20px; }

    .vc-carousel-arrow svg {
      width: 16px;
      height: 16px;
      fill: #1f2937;
    }

    .vc-group-header {
      font-size: 12px;
      font-weight: 700;
      color: #6b7280;
      margin-top: 8px;
      margin-bottom: 4px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #f3f4f6;
      padding: 4px 10px;
      border-radius: 4px;
    }

    .vc-view-more {
      font-size: 11px;
      color: #374151;
      text-decoration: none;
      text-transform: none;
      font-weight: 600;
      cursor: pointer;
    }

    .vc-view-more:hover {
      text-decoration: underline;
    }

    /* Feedback Icons */
    .vc-feedback-row {
      display: flex;
      gap: 8px;
      margin-top: 8px;
    }

    .vc-feedback-btn {
      background: none;
      border: 1px solid #e5e7eb;
      border-radius: 6px;
      padding: 4px 8px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 4px;
      color: #6b7280;
    }

    .vc-feedback-btn:hover {
      background: #f9fafb;
      border-color: #d1d5db;
    }

    .vc-feedback-btn.active {
      background: #eff6ff;
      border-color: #3b82f6;
      color: #3b82f6;
    }

    /* Mobile Carousel Adjustment */
    @media (max-width: 480px) {
      .vc-vehicle-card {
        min-width: 75%;
      }
      .vc-carousel-arrow {
        display: none;
      }
    }

    /* Input Area */
    .vc-input-area {
      padding: 16px 20px;
      background: white;
      border-top: 1px solid #e5e7eb;
      display: flex;
      gap: 12px;
      align-items: flex-end;
    }

    .vc-input-wrapper {
      flex: 1;
      position: relative;
    }

    .vc-input {
      width: 100%;
      padding: 12px 16px;
      border: 1px solid #d1d5db;
      border-radius: 24px;
      font-size: 14px;
      font-family: inherit;
      resize: none;
      max-height: 100px;
      overflow-y: hidden;
      transition: border-color 0.2s;
      line-height: 1.4;
    }

    .vc-input:focus {
      outline: none;
      border-color: #667eea;
    }

    .vc-send-btn {
      background: linear-gradient(135deg, #585858ff 0%, #b9b9b9ff 100%);
      border: none;
      color: white;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s, opacity 0.2s;
      flex-shrink: 0;
    }

    .vc-send-btn-wrapper{
      padding-bottom: 5px;
    }
      
    .vc-send-btn:hover:not(:disabled) {
      transform: scale(1.05);
    }

    .vc-send-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .vc-send-btn svg {
      width: 20px;
      height: 20px;
      fill: white;
    }



    /* Welcome Message */
    .vc-welcome {
      text-align: center;
      justify-content: center;
      padding: 15px 15px;
      color: #6b7280;
    }

    .vc-welcome-icon {
      width: 64px;
      height: 64px;
      margin: 0 auto 16px;
      background: linear-gradient(135deg, #585858ff 0%, #b9b9b9ff 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .vc-welcome-icon svg {
      width: 32px;
      height: 32px;
      fill: white;
    }

    .vc-welcome h4 {
      font-size: 18px;
      color: #111827;
      margin-bottom: 8px;
    }

    .vc-welcome p {
      font-size: 14px;
      line-height: 1.6;
    }

    /* Mobile Responsive */
    @media (max-width: 480px) {
      /* Chat button stays bottom right on mobile */
      .vc-chat-button {
        bottom: 16px;
        right: 16px;
        width: 56px;
        height: 56px;
      }

      .vc-chat-window {
        bottom: 0;
        right: 0;
        left: 0;
        width: 100%;
        height: 100%;
        max-height: 100vh;
        border-radius: 0;
        transform: none;
      }

      .vc-chat-window.vdp-mode {
        left: 0;
        bottom: 0;
        width: 100% !important;
        transform: none !important;
        height: 100% !important;
      }

      .vc-header {
        border-radius: 0;
      }

      .vc-chat-button {
        width: 56px;
        height: 56px;
      }

      /* Hide regular chat button on VDP mobile */
      .vc-chat-button.vdp-mode {
        display: none !important;
      }

      /* Mobile positioning for VDP mobile button */
      .vc-vdp-mobile-btn {
        display: block;
      }

      .vc-vdp-mobile-btn.mobile-pos-left {
        left: 20px;
        right: auto;
      }

      .vc-vdp-mobile-btn.mobile-pos-center {
        left: 50%;
        right: auto;
        transform: translateX(-50%);
      }

      .vc-vdp-mobile-btn.mobile-pos-right {
        right: 20px;
        left: auto;
      }

      /* Mobile positioning for non-VDP mobile button */
      .vc-mobile-nonvdp-btn.mobile-pos-left {
        left: 20px;
        right: auto;
      }

      .vc-mobile-nonvdp-btn.mobile-pos-center {
        left: 50%;
        right: auto;
        transform: translateX(-50%);
      }

      .vc-mobile-nonvdp-btn.mobile-pos-right {
        right: 20px;
        left: auto;
      }

      /* Hide VDP desktop bar on mobile */
      .vc-vdp-bottom-bar {
        display: none;
      }

      /* Hide non-VDP bottom bar on VDP pages */
      .vc-bottom-bar.vdp-mode {
        display: none;
      }
    }

    /* Desktop - Hide VDP mobile button */
    @media (min-width: 481px) {
      .vc-vdp-mobile-btn {
        display: none !important;
      }

      /* Hide non-VDP bottom bar on VDP pages */
      .vc-bottom-bar.vdp-mode {
        display: none;
      }
    }

    /* VDP Block */
    .vc-vdp-block {
      background: #f3f4f6;
      border-bottom: 2px solid #e5e7eb;
      padding: 12px 20px;
      display: flex;
      gap: 12px;
      animation: vc-slide-down 0.3s ease-out;
    }

    @keyframes vc-slide-down {
      from { transform: translateY(-100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .vc-vdp-thumb {
      width: 80px;
      height: 60px;
      border-radius: 6px;
      object-fit: cover;
      background: #e5e7eb;
    }

    .vc-vdp-info {
      flex: 1;
      min-width: 0;
    }

    .vc-vdp-label {
      font-size: 11px;
      font-weight: 700;
      color: #6b7280;
      text-transform: uppercase;
      margin-bottom: 2px;
    }

    .vc-vdp-title {
      font-weight: 600;
      font-size: 13px;
      color: #111827;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .vc-vdp-price-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 6px;
    }

    .vc-vdp-price {
      font-weight: 700;
      color: #111827;
      font-size: 14px;
    }

    .vc-vdp-meta {
      font-size: 11px;
      color: #6b7280;
    }

    .vc-vdp-actions {
      display: flex;
      gap: 8px;
    }

    .vc-vdp-actions.vc-stacked {
      flex-direction: column;
      gap: 4px;
      width: 100%;
    }

    .vc-vdp-btn {
      flex: 1;
      padding: 5px 4px;
      font-size: 10px;
      font-weight: 700;
      text-align: center;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s;
      line-height: 1.1;
    }

    .vc-vdp-btn-primary {
      background: #2563eb;
      color: white;
      border: none;
    }

    .vc-vdp-btn-secondary {
      background: #2563eb;
      color: white;
      border: none;
    }

    /* VDP Bottom Bar - Desktop */
    .vc-vdp-bottom-bar {
      position: fixed;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      max-width: 600px;
      width: 90%;
      background: rgba(88, 88, 88, 0.95);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 16px;
      z-index: 999990;
      cursor: pointer;
      transition: transform 0.3s;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
	    border: 1px solid #d1d5db;
      border-radius: 8px 8px 0 0;
      padding: 12px 20px;
    }

    .vc-vdp-bottom-bar.hidden {
      transform: translateX(-50%) translateY(100%);
    }

    .vc-vdp-bottom-input {
      background: white;
      border: 2px solid transparent;
      border-radius: 8px;
      padding: 10px 16px;
      flex: 1;
      max-width: 400px;
      color: #111827;
      font-size: 14px;
      font-weight: 500;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      transition: all 0.2s;
      font-family: inherit;
    }

    .vc-vdp-bottom-input:focus {
      outline: none;
      border-color: #ef4444;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
    }

    .vc-vdp-bottom-btn {
      background: #ef4444;
      color: white;
      border: none;
      padding: 10px 24px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.2s;
      white-space: nowrap;
    }

    .vc-vdp-bottom-btn:hover {
      background: #dc2626;
    }

    /* VDP Mobile Button */
    .vc-vdp-mobile-btn {
      position: fixed;
      bottom: 20px;
      left: 20px;
      background: #ef4444;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
      transition: all 0.2s;
      z-index: 999999;
      display: none;
    }

    .vc-vdp-mobile-btn:hover {
      background: #dc2626;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(239, 68, 68, 0.5);
    }

    .vc-vdp-mobile-btn.hidden {
      display: none;
    }

    /* Bottom Bar (Non-VDP) */
    .vc-bottom-bar {
      position: fixed;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      max-width: 600px;
      width: 90%;
      background: rgba(88, 88, 88, 0.95);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 16px;
      z-index: 999990;
      cursor: pointer;
      transition: transform 0.3s;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      border: 1px solid #d1d5db;
      border-radius: 8px 8px 0 0;
      padding: 12px 20px;
    }

    .vc-bottom-bar.hidden {
      transform: translateY(100%);
    }

    .vc-bottom-bar-content {
      max-width: 800px;
      margin: 0 auto;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
    }

    .vc-bottom-bar-input {
      background: white;
      border: 2px solid transparent;
      border-radius: 8px;
      padding: 10px 16px;
      flex: 1;
      max-width: 400px;
      color: #111827;
      font-size: 14px;
      font-weight: 500;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      transition: all 0.2s;
    }

    .vc-bottom-bar-input:focus {
      outline: none;
      border-color: #ef4444;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
    }

    .vc-bottom-bar-btn {
      background: #ef4444;
      color: white;
      border: none;
      padding: 10px 24px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
      box-shadow: 0 2px 4px rgba(239, 68, 68, 0.2);
      white-space: nowrap;
    }

    .vc-bottom-bar-btn:hover {
      background: #dc2626;
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgba(239, 68, 68, 0.3);
    }

    /* Mobile Mobile Non-VDP Button */
    .vc-mobile-nonvdp-btn {
      position: fixed;
      bottom: 20px;
      left: 20px;
      background: #ef4444;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
      transition: all 0.2s;
      z-index: 999999;
      display: none;
    }

    .vc-mobile-nonvdp-btn:hover {
      background: #dc2626;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(239, 68, 68, 0.5);
    }

    @media (max-width: 480px) {
      .vc-chat-button {
        display: none !important;
      }

      .vc-chat-window {
        bottom: 0 !important;
        height: 100vh !important;
        width: 100% !important;
        max-height: 100vh !important;
        border-radius: 0 !important;
        left: 0 !important;
        transform: none !important;
      }

      /* Show mobile buttons instead of desktop bars on mobile */
      .vc-bottom-bar, .vc-vdp-bottom-bar {
        display: none !important;
      }

      .vc-mobile-nonvdp-btn, .vc-vdp-mobile-btn {
        display: block !important;
      }

      .vc-mobile-nonvdp-btn.hidden, .vc-vdp-mobile-btn.hidden {
        display: none;
      }
    }

    @media (min-width: 481px) {
      .vc-chat-window:not(.vdp-mode) {
        bottom: 40px; /* Space for bottom bar */
      }
      .vc-chat-window.vdp-mode {
        bottom: 40px; /* Space for VDP bottom bar */
      }
      
      /* Hide mobile buttons on desktop */
      .vc-mobile-nonvdp-btn, .vc-vdp-mobile-btn {
        display: none !important;
      }
    }

    .vc-mobile-nonvdp-btn.vdp-mode {
      display: none !important;
    }

    /* Scheduler Form */
    .vc-scheduler {
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 10px;
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .vc-scheduler-header {
      display: flex;
      gap: 16px;
      align-items: center;
      margin-bottom: 8px;
    }

    .vc-scheduler-header-text {
      flex: 1;
      font-size: 16px;
      font-weight: 700;
      color: #111827;
      line-height: 1.3;
    }

    .vc-scheduler-car-img {
      width: 100px;
      height: 80px;
      object-fit: cover;
      border-radius: 8px;
      background: #f3f4f6;
    }

    .vc-scheduler-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .vc-scheduler-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .vc-scheduler-full {
      grid-column: span 2;
    }

    .vc-scheduler input, .vc-scheduler select {
      width: 100%;
      padding: 10px 14px;
      border: none;
      background: #f3f4f6;
      border-radius: 8px;
      font-size: 14px;
      color: #111827;
      font-family: inherit;
    }

    .vc-scheduler-date-wrapper {
      position: relative;
    }

    .vc-scheduler-date-wrapper::after {
      content: '📅';
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      pointer-events: none;
      font-size: 16px;
    }

    .vc-scheduler-submit {
      background: #0066ff;
      color: white;
      border: none;
      padding: 8px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 16px;
      cursor: pointer;
      transition: background 0.2s;
      margin-top: 4px;
    }

    .vc-scheduler-submit:hover {
      background: #0052cc;
    }

    @media (max-width: 480px) {
      .vc-scheduler-grid {
        grid-template-columns: 1fr;
      }
      .vc-scheduler-full {
        grid-column: span 1;
      }
      .vc-scheduler-header {
        flex-direction: column-reverse;
        align-items: flex-start;
      }
      .vc-scheduler-car-img {
        width: 100%;
        height: 120px;
      }
    }

    /* Mobile Adjustments for Bottom Bar */
    @media (max-width: 768px) {
      .vc-bottom-bar-input  .vc-vdp-bottom-input {
        width: 150px;
      }
      .vc-bottom-bar-label .vc-vdp-bottom-bar-label{
        display: none;
      }
                
    }

    /* Loading State */
    .vc-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .vc-spinner {
      width: 24px;
      height: 24px;
      border: 3px solid #e5e7eb;
      border-top-color: #667eea;
      border-radius: 50%;
      animation: vc-spin 0.8s linear infinite;
    }

    @keyframes vc-spin {
      to { transform: rotate(360deg); }
    }

    /* Custom Alert */
    .vc-alert {
      position: absolute;
      top: 70px;
      left: 20px;
      right: 20px;
      padding: 12px 16px;
      border-radius: 12px;
      background: white;
      color: #1f2937;
      font-size: 13px;
      font-weight: 600;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
      z-index: 1000001;
      display: flex;
      align-items: center;
      gap: 12px;
      animation: vc-alert-in 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      border-left: 4px solid #ef4444;
    }

    .vc-alert.success {
      border-left-color: #10b981;
    }

    .vc-alert-icon {
      font-size: 18px;
      flex-shrink: 0;
    }

    @keyframes vc-alert-in {
      from { transform: translateY(-20px) scale(0.95); opacity: 0; }
      to { transform: translateY(0) scale(1); opacity: 1; }
    }

    .vc-alert.hidden {
      animation: vc-alert-out 0.3s ease-in forwards;
    }

    @keyframes vc-alert-out {
      from { transform: translateY(0) scale(1); opacity: 1; }
      to { transform: translateY(-20px) scale(0.95); opacity: 0; }
    }
  `;

  function getDealerInfo() {
    // Check for test configuration
    if (window.CHATBOT_TEST_CONFIG) {
      const config = window.CHATBOT_TEST_CONFIG;
      if (!config.apiBaseUrl && config.apiUrl) {
        try {
          config.apiBaseUrl = new URL(config.apiUrl).origin;
        } catch (e) {
          console.error("VehicleChatbot: Invalid apiUrl in test config", e);
        }
      }
      // Set default positions if not provided
      if (!config.desktopPosition) config.desktopPosition = CONFIG.DEFAULT_DESKTOP_POSITION;
      if (!config.mobilePosition) config.mobilePosition = CONFIG.DEFAULT_MOBILE_POSITION;
      return config;
    }

    const script =
      CURRENT_SCRIPT ||
      Array.from(document.querySelectorAll("script")).find((s) => {
        const src = s.getAttribute("src") || "";
        return src.includes("/dealer/") && src.includes("/chatbot");
      });

    if (!script) {
      console.log("VehicleChatbot: Could not find script tag with /dealer/.../chatbot in src");
      return null;
    }
    console.log("VehicleChatbot: Found script tag for configuration", script.src);

    try {
      const src = script.getAttribute("src");
      console.log("VehicleChatbot: Parsing script src:", src);
      const url = new URL(src, window.location.origin);
      console.log("VehicleChatbot: Parsed URL path:", url.pathname);
      const pathParts = url.pathname.split('/').filter(p => p);

      // Expected path: ['dealer', '{name}', '{id}', 'chatbot']
      const dealerIdx = pathParts.indexOf('dealer');

      if (dealerIdx !== -1 && pathParts.length >= dealerIdx + 3) {
        const dealerName = pathParts[dealerIdx + 1];
        const dealerId = pathParts[dealerIdx + 2];
        const apiBaseUrl = url.origin;

        // Check for old 'pos' parameter (percentage-based, for backward compatibility)
        const posPercent = url.searchParams.get('pos');

        // Get new position parameters (desktopPos and mobilePos)
        let desktopPos = url.searchParams.get('desktopPos');
        let mobilePos = url.searchParams.get('mobilePos');

        // If new parameters are not provided but old 'pos' exists, use it
        if (!desktopPos && !mobilePos && posPercent) {
          // Convert percentage to position
          // pos < 30 = left, pos > 60 = right, else center
          const pos = parseInt(posPercent, 10);
          if (!isNaN(pos)) {
            if (pos < 30) {
              desktopPos = 'left';
            } else if (pos > 60) {
              desktopPos = 'right';
            } else {
              desktopPos = 'center';
            }
            mobilePos = desktopPos; // Use same for mobile
          }
        }

        // Apply defaults if still not set
        desktopPos = desktopPos || CONFIG.DEFAULT_DESKTOP_POSITION;
        mobilePos = mobilePos || CONFIG.DEFAULT_MOBILE_POSITION;

        // Validate position values
        const validPositions = ['left', 'center', 'right'];
        const desktopPosition = validPositions.includes(desktopPos) ? desktopPos : CONFIG.DEFAULT_DESKTOP_POSITION;
        const mobilePosition = validPositions.includes(mobilePos) ? mobilePos : CONFIG.DEFAULT_MOBILE_POSITION;

        const result = {
          apiBaseUrl: apiBaseUrl,
          dealerName: dealerName,
          dealerId: dealerId,
          apiUrl: `${apiBaseUrl}/dealer/${dealerName}/${dealerId}/chatbot`,
          desktopPosition: desktopPosition,
          mobilePosition: mobilePosition,
          posPercent: posPercent // Keep for reference
        };
        console.log("VehicleChatbot: Successfully detected dealer info", result);
        return result;
      } else {
        console.log("VehicleChatbot: Path parts did not match expected pattern", pathParts);
      }
    } catch (e) {
      console.error("VehicleChatbot: Error parsing script URL", e);
    }

    return null;
  }

  function generateSessionId() {
    // Try to use crypto.randomUUID() for modern browsers
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }

    // Fallback UUID v4 generator for older environments
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  function getSessionId() {
    try {
      const stored = localStorage.getItem(CONFIG.STORAGE_KEY_SESSION);
      if (stored) {
        const parsed = JSON.parse(stored);
        const maxAge = CONFIG.SESSION_EXPIRY_DAYS * 86400000;

        if (Date.now() - parsed.timestamp < maxAge) {
          return parsed.id;
        }
      }
    } catch (_) { }

    const id = generateSessionId();
    localStorage.setItem(
      CONFIG.STORAGE_KEY_SESSION,
      JSON.stringify({ id, timestamp: Date.now() })
    );

    return id;
  }

  function resetSession() {
    localStorage.removeItem(CONFIG.STORAGE_KEY_SESSION);
    return getSessionId();
  }

  function getMinimizedState() {
    try {
      return localStorage.getItem(CONFIG.STORAGE_KEY_MINIMIZED) === "true";
    } catch (_) {
      return true;
    }
  }

  function setMinimizedState(minimized) {
    try {
      localStorage.setItem(CONFIG.STORAGE_KEY_MINIMIZED, minimized.toString());
    } catch (_) { }
  }

  function formatTime(date) {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes < 10 ? "0" + minutes : minutes;
    return `${displayHours}:${displayMinutes} ${ampm}`;
  }

  function escapeHtml(text) {
    if (!text) return "";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function detectVDPContext() {
    // Look for common VDP markers in the DOM
    const vehicle = {
      image: null,
      title: null,
      price: null,
      vin: null,
      stock: null
    };

    // Helper to check if element is visible
    const isVisible = (el) => {
      if (!el) return false;
      return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
    };

    // Try to find image (meta tags are checked first, then visible images)
    const imgMeta = document.querySelector('meta[property="og:image"]');
    const images = Array.from(document.querySelectorAll('img[src*="vehicle"], img[src*="car"], img[src*="inventory"]'));
    const visibleImg = images.find(isVisible);

    if (imgMeta) vehicle.image = imgMeta.getAttribute('content');
    else if (visibleImg) vehicle.image = visibleImg.src;

    // Try to find title (meta tags first, then visible h1/h2 with vehicle pattern)
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const headers = Array.from(document.querySelectorAll('h1, h2, .vehicle-title, .deck-title'));
    const visibleHeader = headers.find(h => {
      if (!isVisible(h)) return false;
      // Check for common vehicle title patterns (2020-2026 Kia Sorento etc)
      return /20[1-2][0-9]/.test(h.innerText);
    });

    if (ogTitle) vehicle.title = ogTitle.getAttribute('content');
    else if (visibleHeader) vehicle.title = visibleHeader.innerText;

    // Try to find price
    const priceEl = Array.from(document.querySelectorAll('[class*="price"], [id*="price"]')).find(isVisible);
    if (priceEl) {
      const priceMatch = priceEl.innerText.match(/\$[0-9,]+/);
      if (priceMatch) vehicle.price = priceMatch[0];
    }

    // Try to find VIN
    const visibleText = Array.from(document.querySelectorAll('div, span, p'))
      .filter(isVisible)
      .slice(0, 100)
      .map(el => el.innerText)
      .join(' ');
    const vinMatch = visibleText.match(/[A-Z0-9]{17}/);
    if (vinMatch) vehicle.vin = vinMatch[0];

    const isVDP = (vehicle.title && /20[1-2][0-9]/.test(vehicle.title)) || (vehicle.title && vehicle.image && vehicle.price);

    if (isVDP) {
      console.log("✅ VehicleChatbot: VDP Context Detected", vehicle);
      return vehicle;
    }

    return null;
  }

  class ChatbotAPI {
    constructor(dealerInfo) {
      this.dealer = dealerInfo;
      this.sessionId = getSessionId();
    }

    async send(message, extra = {}) {
      if (!message) throw new Error("Message required");

      const payload = {
        message,
        session_id: this.sessionId,
        page_url: window.location.href,
        ...extra,
      };

      const res = await fetch(this.dealer.apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "69420"
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`API failed: ${res.status}`);

      return res.json();
    }

    async getHistory(days = 30) {
      const url = `${this.dealer.apiBaseUrl}/dealer/${this.dealer.dealerName}/${this.dealer.dealerId}/${this.sessionId}/chat-history?days=${days}`;
      const res = await fetch(url, {
        headers: { "ngrok-skip-browser-warning": "69420" }
      });
      if (!res.ok) throw new Error(`API failed: ${res.status}`);
      return res.json();
    }

    resetSession() {
      this.sessionId = resetSession();
      return this.sessionId;
    }
  }

  class ChatbotUI {
    constructor(api, dealerInfo) {
      this.api = api;
      this.dealerInfo = dealerInfo;
      this.messages = [];
      this.isMinimized = getMinimizedState();
      this.isTyping = false;
      this.unreadCount = 0;

      this.render();
      this.attachEventListeners();

      // Load history
      this.loadHistory();
    }

    async loadHistory() {
      try {
        const data = await this.api.getHistory(30);
        // Handle nested messages structure: data.messages.messages
        const messagesData = data?.messages?.messages || [];

        if (messagesData.length > 0) {
          this.messagesContainer.innerHTML = '';

          // Ensure messages are sorted by created_at (ascending)
          const sortedMessages = [...messagesData].sort((a, b) =>
            new Date(a.created_at) - new Date(b.created_at)
          );

          sortedMessages.forEach(msg => {
            const type = msg.role === 'user' ? 'user' : 'bot';
            const text = msg.content || '';
            const timestamp = msg.created_at ? new Date(msg.created_at) : null;

            // Add text message if content exists
            if (text) {
              this.addMessage(type, text, false, timestamp);
            }

            // Add vehicle cards if this is an assistant message with vehicles
            if (msg.role === 'assistant' && msg.vehicles && msg.vehicles.length > 0) {
              this.addVehicleCards(msg.vehicles);
            }
          });
        } else {
          this.showWelcomeMessage();
        }
      } catch (error) {
        console.error("Error loading chat history:", error);
        this.showWelcomeMessage();
      }
    }

    render() {
      // Inject styles
      if (!document.getElementById("vc-styles")) {
        const styleEl = document.createElement("style");
        styleEl.id = "vc-styles";
        styleEl.textContent = STYLES;
        document.head.appendChild(styleEl);
      }

      // Detect if we're on a VDP page
      this.isVDP = !!detectVDPContext();

      // Get position classes
      const desktopPosClass = `pos-${this.dealerInfo.desktopPosition || 'center'}`;
      const mobilePosClass = `mobile-pos-${this.dealerInfo.mobilePosition || 'center'}`;

      // Create container
      this.container = document.createElement("div");
      this.container.className = "vc-widget-container";
      this.container.innerHTML = `
        <!-- Chat Button -->
        <button class="vc-chat-button ${this.isMinimized ? "minimized" : "hidden"} ${this.isVDP ? "vdp-mode" : ""}" id="vc-chat-btn">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
          </svg>
          <span class="vc-notification-badge" id="vc-badge" style="display: none;">0</span>
        </button>

        <!-- Chat Window -->
        <div class="vc-chat-window ${desktopPosClass} ${this.isMinimized ? "hidden" : "visible"} ${this.isVDP ? "vdp-mode" : ""}" id="vc-chat-window">
          <!-- Header -->
          <div class="vc-header">
            <div class="vc-header-content">
              <div class="vc-header-avatar">🚗</div>
              <div class="vc-header-text">
                <h3>${escapeHtml(this.dealerInfo.dealerName || "Vehicle Assistant")}</h3>
                <p>We're here to help!</p>
              </div>
            </div>
            <div class="vc-header-actions">
              <button class="vc-header-btn" id="vc-minimize-btn" title="Minimize">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 13H5v-2h14v2z"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- VDP Block (Hidden by default) -->
          <div class="vc-vdp-block" id="vc-vdp-block" style="display: none;">
            <!-- Content will be injected by updateVDPBlock -->
          </div>

          <!-- Messages -->
          <div class="vc-messages" id="vc-messages">
            <!-- Messages will be inserted here -->
          </div>

          <!-- Input Area -->
          <div class="vc-input-area">
            <div class="vc-input-wrapper">
              <textarea 
                class="vc-input" 
                id="vc-input" 
                placeholder="Ask about vehicles, test drives..."
                rows="1"
              ></textarea>
            </div>
            <div class="vc-send-btn-wrapper">
            <button class="vc-send-btn" id="vc-send-btn">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
            </div>
          </div>
        </div>

        <!-- VDP Bottom Bar (Desktop) -->
        ${this.isVDP ? `
        <div class="vc-bottom-bar ${this.isMinimized ? "" : "hidden"} " id="vc-vdp-bottom-bar">
          <div class="vc-bottom-bar-content">
              <input type="text" class="vc-bottom-bar-input" placeholder="Ask any question about this vehicle" id="vc-vdp-input">
              <button class="vc-bottom-bar-btn" id="vc-vdp-btn">Schedule Test Drive</button>
          </div>
        </div>
       ` : ''}

        <!-- VDP Mobile Button -->
         ${this.isVDP ? `
        <button class="vc-vdp-mobile-btn ${mobilePosClass} ${this.isMinimized ? "" : "hidden"}" id="vc-vdp-mobile-btn">
          Ask Any Question About This Vehicle
        </button>
         ` : ''}

        <!-- Bottom Bar (Non-VDP) -->
        <div class="vc-bottom-bar ${this.isMinimized ? "" : "hidden"} ${this.isVDP ? "vdp-mode" : ""}" id="vc-bottom-bar">
          <div class="vc-bottom-bar-content">
              <input type="text" class="vc-bottom-bar-input" placeholder="Show me all your AWD vehicles" id="vc-bar-input">
              <button class="vc-bottom-bar-btn" id="vc-bar-btn">Find The Right Vehicle Instantly</button>
          </div>
        </div>

        <!-- Mobile Non-VDP Button -->
        <button class="vc-mobile-nonvdp-btn ${mobilePosClass} ${this.isMinimized ? "" : "hidden"} ${this.isVDP ? "vdp-mode" : ""}" id="vc-mobile-nonvdp-btn">
          Find The Right Vehicle Instantly
        </button>
      `;

      document.body.appendChild(this.container);

      // Cache DOM elements
      this.chatBtn = document.getElementById("vc-chat-btn");
      this.chatWindow = document.getElementById("vc-chat-window");
      this.messagesContainer = document.getElementById("vc-messages");
      this.input = document.getElementById("vc-input");
      this.sendBtn = document.getElementById("vc-send-btn");
      this.minimizeBtn = document.getElementById("vc-minimize-btn");
      this.refreshBtn = document.getElementById("vc-refresh-btn");
      this.badge = document.getElementById("vc-badge");
      this.vdpBlock = document.getElementById("vc-vdp-block");
      this.bottomBar = document.getElementById("vc-bottom-bar");
      this.barInput = document.getElementById("vc-bar-input");
      this.barBtn = document.getElementById("vc-bar-btn");

      // VDP-specific elements
      if (this.isVDP) {
        this.vdpBottomBar = document.getElementById("vc-vdp-bottom-bar");
        this.vdpBottomInput = document.getElementById("vc-vdp-input");
        this.vdpBottomBtn = document.getElementById("vc-vdp-btn");
        this.vdpMobileBtn = document.getElementById("vc-vdp-mobile-btn");
      } else {
        this.nonVdpMobileBtn = document.getElementById("vc-mobile-nonvdp-btn");
      }

      // Initialize rotations
      this.initRotations();

      // Initial VDP check
      this.checkVDP();
    }

    initRotations() {
      // Rotation for mobile VDP button
      const isVDP = !!detectVDPContext();
      if (isVDP) {
        const texts = ["Ask Any Question About This Vehicle", "Schedule A Test Drive"];
        let idx = 0;
        setInterval(() => {
          idx = (idx + 1) % texts.length;
          if (this.barLabel) this.barLabel.innerText = texts[idx];
        }, 15000);
      }

      // Typing animation for desktop input
      const queries = isVDP
        ? ["How many people does this seat?", "What MPG does this get?", "Is it AWD?", "Current mileage?"]
        : ["Show me all your AWD vehicles", "Hybrid cars with low miles", "Families cars with 3rd row", "Trucks with towing package"];

      const targetInput = isVDP ? this.vdpBottomInput : this.barInput;
      if (!targetInput) return;

      let qIdx = 0;
      let charIdx = 0;
      let isDeleting = false;
      const type = () => {
        if (!this.isMinimized || document.activeElement === targetInput) return;

        const currentQ = queries[qIdx];
        if (isDeleting) {
          targetInput.placeholder = currentQ.substring(0, charIdx--);
          if (charIdx < 0) {
            isDeleting = false;
            qIdx = (qIdx + 1) % queries.length;
            setTimeout(type, 500);
          } else {
            setTimeout(type, 50);
          }
        } else {
          targetInput.placeholder = currentQ.substring(0, charIdx++);
          if (charIdx > currentQ.length) {
            isDeleting = true;
            setTimeout(type, 2000);
          } else {
            setTimeout(type, 100);
          }
        }
      };

      if (window.innerWidth > 768) type();
    }

    attachEventListeners() {
      // Toggle chat window
      this.chatBtn.addEventListener("click", () => this.toggleChat());
      this.minimizeBtn.addEventListener("click", () => this.toggleChat());

      // Send message
      this.sendBtn.addEventListener("click", () => this.sendMessage());
      this.input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          this.sendMessage();
        }
      });

      // Auto-resize textarea
      this.input.addEventListener("input", () => {
        this.input.style.height = "auto";
        const newHeight = this.input.scrollHeight;
        this.input.style.height = newHeight + "px";

        // Only show scrollbar if content exceeds max-height (100px)
        if (newHeight >= 100) {
          this.input.style.overflowY = "auto";
        } else {
          this.input.style.overflowY = "hidden";
        }
      });

      // Bottom Bar listeners (Non-VDP)
      if (this.bottomBar) {
        this.bottomBar.addEventListener("click", (e) => {
          this.toggleChat();
        });

        this.barInput.addEventListener("click", (e) => {
          e.stopPropagation();
          this.toggleChat();
        });

        this.barInput.addEventListener("keydown", (e) => {
          e.stopPropagation();
          if (e.key === "Enter") {
            this.handleBottomBarSearch();
          }
        });

        if (this.barBtn) {
          this.barBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.handleBottomBarSearch();
          });
        }
      }

      // VDP-specific listeners
      if (this.isVDP) {
        // VDP Bottom Bar (Desktop)
        if (this.vdpBottomBar) {
          this.vdpBottomBar.addEventListener("click", () => {
            this.toggleChat();
          });

          this.vdpBottomInput.addEventListener("click", (e) => {
            e.stopPropagation();
            this.toggleChat();
          });

          this.vdpBottomInput.addEventListener("keydown", (e) => {
            e.stopPropagation();
            if (e.key === "Enter") {
              const query = this.vdpBottomInput.value.trim();
              if (query) {
                this.toggleChat();
                setTimeout(() => {
                  this.input.value = query;
                  this.sendMessage();
                  this.vdpBottomInput.value = "";
                }, 300);
              }
            }
          });

          this.vdpBottomBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.toggleChat();
            setTimeout(() => {
              this.input.value = "I'd like to schedule a test drive for this vehicle";
              this.sendMessage();
            }, 300);
          });
        }

        // VDP Mobile Button
        if (this.vdpMobileBtn) {
          this.vdpMobileBtn.addEventListener("click", () => {
            this.toggleChat();
          });
        }
      } else {
        // Non-VDP Mobile Button
        if (this.nonVdpMobileBtn) {
          this.nonVdpMobileBtn.addEventListener("click", () => {
            this.toggleChat();
          });
        }
      }

      // Global event listener for scheduler buttons
      this.chatWindow.addEventListener("click", (e) => {
        const btn = e.target.closest(".vc-vehicle-btn, .vc-vdp-btn");
        if (btn && btn.innerText.toLowerCase().includes("schedule")) {
          let vehicle = null;

          // Try to get vehicle info from card
          const card = e.target.closest(".vc-vehicle-card");
          if (card) {
            vehicle = {
              title: card.dataset.title || card.querySelector(".vc-vehicle-title")?.innerText,
              image: card.querySelector(".vc-vehicle-image")?.src,
              vin: card.dataset.vin,
              year: card.dataset.year,
              make: card.dataset.make,
              model: card.dataset.model
            };
          } else {
            // Try to get vehicle info from VDP block
            const vdp = document.getElementById("vc-vdp-block");
            if (vdp && vdp.style.display !== "none") {
              vehicle = {
                title: vdp.dataset.title || vdp.querySelector(".vc-vdp-title")?.innerText,
                image: vdp.querySelector(".vc-vdp-thumb")?.src,
                vin: vdp.dataset.vin,
                year: vdp.dataset.year,
                make: vdp.dataset.make,
                model: vdp.dataset.model
              };
            }
          }

          this.addSchedulerForm(vehicle);
        }
      });
    }

    handleBottomBarSearch() {
      const text = this.barInput.value.trim();

      if (!text) {
        if (this.isMinimized) this.toggleChat();
        return;
      }

      this.barInput.value = "";
      if (this.isMinimized) this.toggleChat();

      this.input.value = text;
      this.sendMessage();
    }

    checkVDP() {
      const vehicle = detectVDPContext();
      if (vehicle) {
        this.updateVDPBlock(vehicle);
      } else {
        this.vdpBlock.style.display = "none";
      }
    }

    updateVDPBlock(vehicle) {
      this.vdpBlock.dataset.vin = vehicle.vin || "";
      this.vdpBlock.dataset.year = vehicle.year || "";
      this.vdpBlock.dataset.make = vehicle.make || "";
      this.vdpBlock.dataset.model = vehicle.model || "";
      this.vdpBlock.dataset.title = vehicle.title || "";
      this.vdpBlock.innerHTML = `
        <img src="${vehicle.image || ''}" class="vc-vdp-thumb" alt="Currently Viewing">
        <div class="vc-vdp-info">
          <div class="vc-vdp-label">Currently Viewing:</div>
          <p class="vc-vdp-title">${escapeHtml(vehicle.title)}</p>
          <div class="vc-vdp-price-row">
            <span class="vc-vdp-price">${vehicle.price || 'Contact for Price'}</span>
            ${vehicle.vin ? `<span class="vc-vdp-meta">VIN: ${vehicle.vin.slice(-8)}</span>` : ''}
          </div>
          <div class="vc-vdp-actions">
            <button class="vc-vdp-btn vc-vdp-btn-primary">Schedule Test Drive</button>
            <button class="vc-vdp-btn vc-vdp-btn-secondary" onclick="document.querySelector('#vc-input').value='I want to ask about this vehicle: ${escapeHtml(vehicle.title)}'; document.querySelector('#vc-input').focus()">Ask About This Vehicle</button>
          </div>
        </div>
      `;
      this.vdpBlock.style.display = "flex";
    }

    addSchedulerForm(vehicle = null) {
      const schedulerEl = document.createElement("div");
      schedulerEl.className = "vc-message bot";

      const vehicleName = vehicle?.title || "[Make - Model]";
      const vehicleImage = vehicle?.image || "";

      // Get today's date in YYYY-MM-DD format for min attribute
      const today = new Date();
      const minDate = today.toISOString().split('T')[0];

      schedulerEl.innerHTML = `
        <div class="vc-message-avatar">🤖</div>
        <div class="vc-message-content" style="width: 100%; max-width: 100%;">
          <div class="vc-message-bubble" style="width: 100%;">
            <form class="vc-scheduler" onsubmit="return false;">
              <div class="vc-scheduler-header">
                <div class="vc-scheduler-header-text">
                  Sure! Let's get your ${escapeHtml(vehicleName)} test drive scheduled!
                </div>
                ${vehicleImage ? `<img src="${escapeHtml(vehicleImage)}" class="vc-scheduler-car-img" alt="Vehicle">` : '<div class="vc-scheduler-car-img" style="display: flex; align-items: center; justify-content: center; font-size: 10px; color: #9ca3af;">Image Of Car</div>'}
              </div>
              
              <div class="vc-scheduler-grid">
                <div class="vc-scheduler-field vc-scheduler-full">
                  <div class="vc-scheduler-date-wrapper">
                    <input type="text" placeholder="Date" id="vc-sched-date-text" min="${minDate}" onfocus="(this.type='date')" onblur="if(!this.value)this.type='text'" required>
                  </div>
                </div>
                <div class="vc-scheduler-field">
                  <input type="text" placeholder="First Name" id="vc-get-first-name" required>
                </div>
                <div class="vc-scheduler-field">
                  <input type="text" placeholder="Last Name" id="vc-get-last-name" required>
                </div>
                <div class="vc-scheduler-field">
                  <input type="email" placeholder="Email" id="vc-get-email" required>
                </div>
                <div class="vc-scheduler-field">
                  <input type="tel" placeholder="Phone" id="vc-get-phone" required>
                </div>
              </div>
              
              <button type="submit" class="vc-scheduler-submit" id="vc-sched-submit">Schedule</button>
            </form>
          </div>
        </div>
      `;

      this.messagesContainer.appendChild(schedulerEl);
      this.scrollToBottom();

      const schedForm = schedulerEl.querySelector(".vc-scheduler");
      const submitBtn = schedulerEl.querySelector("#vc-sched-submit");

      submitBtn.addEventListener("click", async (e) => {
        if (!schedForm.checkValidity()) {
          schedForm.reportValidity();
          return;
        }

        const firstName = schedulerEl.querySelector("#vc-get-first-name").value;
        const lastName = schedulerEl.querySelector("#vc-get-last-name").value;
        const email = schedulerEl.querySelector("#vc-get-email").value;
        const phone = schedulerEl.querySelector("#vc-get-phone").value;
        const date = schedulerEl.querySelector("#vc-sched-date-text").value;

        submitBtn.disabled = true;
        submitBtn.innerText = "Processing...";

        try {
          // Heuristic extraction for year/make/model if missing
          let year = vehicle?.year || "";
          let make = vehicle?.make || "";
          let model = vehicle?.model || "";

          if ((!year || !make || !model) && vehicle?.title) {
            const parts = vehicle.title.trim().split(/\s+/);
            if (parts.length >= 3 && /^\d{4}$/.test(parts[0])) {
              if (!year) year = parts[0];
              if (!make) make = parts[1];
              if (!model) model = parts.slice(2).join(' ');
            }
            else if (parts.length >= 2) {
              if (!make) make = parts[0];
              if (!model) model = parts.slice(1).join(' ');
            }
          }

          const payload = {
            session_id: this.api.sessionId,
            dealer_id: parseInt(this.dealerInfo?.dealerId || 5, 10),
            vin: vehicle?.vin || "",
            year: year ? parseInt(year, 10) : 0,
            model: model,
            brand: make,
            appointment_date: date,
            first_name: firstName,
            last_name: lastName,
            email: email,
            phone: phone,
            link: vehicle?.link || window.location.href,
            image_link: vehicle?.image || vehicleImage || ""
          };

          const response = await fetch('https://51b3-182-70-240-84.ngrok-free.app/user/test_drive', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'ngrok-skip-browser-warning': '69420'
            },
            body: JSON.stringify(payload)
          });

          if (!response.ok) throw new Error('API Error');

          const responseData = await response.json();
          const successMessage = responseData.success || 'Test drive scheduled successfully!';

          schedulerEl.querySelector(".vc-scheduler").innerHTML = `
            <div style="text-align: center; padding: 10px;">
              <div style="font-size: 24px; margin-bottom: 8px;">✅</div>
              <h4 style="color: #059669; font-size: 18px; font-weight: 700;">Success!</h4>
              <p style="font-size: 14px; color: #6b7280; margin-top: 8px;">${escapeHtml(successMessage)}</p>
            </div>
          `;

          // Also send a signal to chatbot API
          this.api.send(`${vehicleName} on ${date}. Customer: ${firstName} ${lastName}`);

        } catch (error) {
          console.error("Test drive submission error:", error);
          submitBtn.disabled = false;
          submitBtn.innerText = "Schedule";
          this.showAlert("Sorry, there was an error scheduling your test drive. Please try again.");
        }
      });
    }

    toggleChat() {
      this.isMinimized = !this.isMinimized;
      setMinimizedState(this.isMinimized);

      if (this.isMinimized) {
        this.chatWindow.classList.remove("visible");
        this.chatWindow.classList.add("hidden");
        this.chatBtn.classList.remove("hidden");
        this.chatBtn.classList.add("minimized");

        // Handle VDP-specific UI
        if (this.isVDP) {
          if (this.vdpBottomBar) this.vdpBottomBar.classList.remove("hidden");
          if (this.vdpMobileBtn) this.vdpMobileBtn.classList.remove("hidden");
        } else {
          if (this.bottomBar) this.bottomBar.classList.remove("hidden");
          if (this.nonVdpMobileBtn) this.nonVdpMobileBtn.classList.remove("hidden");
        }
      } else {
        this.chatWindow.classList.remove("hidden");
        this.chatWindow.classList.add("visible");
        this.chatBtn.classList.add("hidden");
        this.chatBtn.classList.remove("minimized");

        // Handle VDP-specific UI
        if (this.isVDP) {
          if (this.vdpBottomBar) this.vdpBottomBar.classList.add("hidden");
          if (this.vdpMobileBtn) this.vdpMobileBtn.classList.add("hidden");
        } else {
          if (this.bottomBar) this.bottomBar.classList.add("hidden");
          if (this.nonVdpMobileBtn) this.nonVdpMobileBtn.classList.add("hidden");
        }

        this.input.focus();
        this.clearUnreadCount();
      }
    }

    showAlert(message, type = 'error', duration = 4000) {
      const alertEl = document.createElement("div");
      alertEl.className = `vc-alert ${type}`;

      const icon = type === 'success' ? '✅' : '⚠️';

      alertEl.innerHTML = `
        <div class="vc-alert-icon">${icon}</div>
        <div class="vc-alert-message">${escapeHtml(message)}</div>
      `;

      this.chatWindow.appendChild(alertEl);

      setTimeout(() => {
        alertEl.classList.add('hidden');
        setTimeout(() => alertEl.remove(), 300);
      }, duration);
    }

    showWelcomeMessage() {
      const vehicle = detectVDPContext();

      if (this.isVDP && vehicle) {
        // Dynamic VDP welcome message
        this.messagesContainer.innerHTML = `
          <div class="vc-welcome">
            <div class="vc-welcome-icon">🚗</div>
            <h4>Welcome!</h4>
            <p>I see you're interested in the <strong>${escapeHtml(vehicle.title)}</strong>. How can I help you with this vehicle today?</p>
          </div>
        `;

        // Suggest vehicle-specific actions
        setTimeout(() => {
          this.addMessage("bot", `Would you like to schedule a test drive for this ${escapeHtml(vehicle.title)}, or do you have specific questions about its features?`);
        }, 500);

      } else {
        // Regular welcome message for non-VDP pages
        this.messagesContainer.innerHTML = `
          <div class="vc-welcome">
            <div class="vc-welcome-icon">🚗</div>
            <h4>Welcome to ${escapeHtml(this.dealerInfo.dealerName || "Our Dealership")}!</h4>
            <p>I'm your virtual assistant. How can I help you today?</p>
          </div>
        `;

        // Suggest AWD vehicles as requested in prompt "Show me all your AWD vehicles"
        setTimeout(() => {
          this.addMessage("bot", "Hi there! Looking for the perfect vehicle? I can help you find exactly what you need. For example, would you like to see our AWD vehicles?");
        }, 500);
      }
    }

    async sendMessage() {
      const text = this.input.value.trim();
      if (!text || this.isTyping) return;

      // Add user message
      this.addMessage("user", text);
      this.input.value = "";
      this.input.style.height = "auto";

      // Show typing indicator
      this.showTyping();

      try {
        const response = await this.api.send(text);

        // Hide typing indicator
        this.hideTyping();

        // Add bot response
        if (response.response) {
          this.addMessage("bot", response.response);
        }

        // Add vehicle cards if any
        if (response.vehicles && response.vehicles.length > 0) {
          this.addVehicleCards(response.vehicles);
        }

        // Handle errors in response
        if (response.error) {
          this.addError(response.error);
        }

      } catch (error) {
        this.hideTyping();
        this.addError("Sorry, I'm having trouble connecting. Please try again.");
        console.error("Chatbot error:", error);
      }
    }

    addMessage(type, text, isNew = true, timestamp = null) {
      // Remove welcome message if exists
      if (isNew) {
        const welcome = this.messagesContainer.querySelector(".vc-welcome");
        if (welcome) welcome.remove();
      }

      const messageEl = document.createElement("div");
      messageEl.className = `vc-message ${type}`;

      const time = formatTime(timestamp || new Date());
      const avatar = type === "user" ? "👤" : "🤖";

      let feedbackHtml = '';
      if (type === "bot" && isNew) {
        const followUp = "What else can I help you with today?";
        text = text + "\n\n" + followUp;

        feedbackHtml = `
          <div class="vc-feedback-row">
            <button class="vc-feedback-btn" onclick="this.classList.toggle('active'); console.log('Feedback: Thumbs Up')">👍</button>
            <button class="vc-feedback-btn" onclick="this.classList.toggle('active'); console.log('Feedback: Thumbs Down')">👎</button>
          </div>
        `;
      }

      messageEl.innerHTML = `
        <div class="vc-message-avatar">${avatar}</div>
        <div class="vc-message-content">
          <div class="vc-message-bubble">${escapeHtml(text).replace(/\n/g, '<br>')}</div>
          ${feedbackHtml}
          <div class="vc-message-time">${time}</div>
        </div>
      `;

      this.messagesContainer.appendChild(messageEl);
      this.scrollToBottom();

      // Store message
      this.messages.push({ type, text, time: timestamp || new Date() });

      // Update unread count if minimized (only for new messages)
      if (this.isMinimized && type === "bot" && isNew) {
        this.incrementUnreadCount();
      }
    }

    addVehicleCards(vehicles, groupName = null) {
      const container = document.createElement("div");
      container.className = "vc-message bot";

      const avatar = document.createElement("div");
      avatar.className = "vc-message-avatar";
      avatar.innerText = "🤖";
      container.appendChild(avatar);

      const content = document.createElement("div");
      content.className = "vc-message-content";
      content.style.width = "100%";
      content.style.maxWidth = "100%";
      container.appendChild(content);

      // If groupName is provided, use it; otherwise use grouping logic
      let groups = {};
      if (groupName) {
        groups[groupName] = vehicles;
      } else if (vehicles.length > 10) {
        groups = vehicles.reduce((acc, v) => {
          const key = `${v.condition || 'Used'} ${v.model || 'Other'}`;
          if (!acc[key]) acc[key] = [];
          acc[key].push(v);
          return acc;
        }, {});
      } else {
        groups = { "all": vehicles };
      }

      // Sort groups by count descending
      const sortedKeys = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length);

      sortedKeys.forEach(groupKey => {
        // Show header if groupName was provided or if there are multiple groups
        if (groupName || vehicles.length > 10) {
          const header = document.createElement("div");
          header.className = "vc-group-header";
          header.innerHTML = `
            <span>${escapeHtml(groupKey)}</span>
            <span class="vc-view-more">View More ></span>
          `;
          content.appendChild(header);
        }

        const groupVehicles = groups[groupKey].sort((a, b) => (a.price || 0) - (b.price || 0));

        const carousel = document.createElement("div");
        carousel.className = "vc-carousel-container";

        const viewport = document.createElement("div");
        viewport.className = "vc-carousel-viewport";

        groupVehicles.forEach(v => {
          const card = document.createElement("div");
          card.className = "vc-vehicle-card";
          card.dataset.vin = v.vin || "";
          card.dataset.year = v.year || "";
          card.dataset.make = v.make || "";
          card.dataset.model = v.model || "";
          card.dataset.title = v.title || v.name || v.description || "";
          card.innerHTML = `
            ${(v.image_link || v.image) ? `<img src="${escapeHtml(v.image_link || v.image)}" alt="${escapeHtml(v.title || 'Vehicle')}" class="vc-vehicle-image">` : ''}
            <div class="vc-vehicle-info">
                <div class="vc-vehicle-title">
                ${escapeHtml(v.title || v.name || 'Vehicle')}
              </div>
              <div class="vc-vehicle-price-row">
                <span class="vc-vehicle-price">
                ${v.price_currency === 'USD' ? '$' : ''}${escapeHtml((v.price || 0).toLocaleString())}
                </span>

                ${v.mileage ? `
              <span class="vc-vehicle-mileage">
                🛣️ ${escapeHtml(v.mileage.toLocaleString())} ${escapeHtml(v.mileage_unit || 'mi')}
              </span>
            ` : ''}
           </div>

          <div style="display: flex; width: 100%;">
            <div class="vc-vdp-actions vc-stacked">
               <button class="vc-vdp-btn vc-vdp-btn-primary">Schedule Test Drive</button>
                 <button class="vc-vdp-btn vc-vdp-btn-secondary" onclick="window.open('${v.link || v.vdp_url || '#'}', '_blank')">Learn More</button>
            </div>
          </div>
         </div>

          `;
          viewport.appendChild(card);
        });

        carousel.appendChild(viewport);

        // Add arrows for desktop
        const leftArrow = document.createElement("button");
        leftArrow.className = "vc-carousel-arrow vc-carousel-arrow-left";
        leftArrow.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>';
        leftArrow.onclick = () => viewport.scrollBy({ left: -200, behavior: 'smooth' });

        const rightArrow = document.createElement("button");
        rightArrow.className = "vc-carousel-arrow vc-carousel-arrow-right";
        rightArrow.innerHTML = '<svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>';
        rightArrow.onclick = () => viewport.scrollBy({ left: 200, behavior: 'smooth' });

        carousel.appendChild(leftArrow);
        carousel.appendChild(rightArrow);

        content.appendChild(carousel);
      });

      this.messagesContainer.appendChild(container);
      this.scrollToBottom();
    }

    addError(message) {
      const errorEl = document.createElement("div");
      errorEl.className = "vc-error";
      errorEl.textContent = message;
      this.messagesContainer.appendChild(errorEl);
      this.scrollToBottom();
    }

    showTyping() {
      this.isTyping = true;
      this.sendBtn.disabled = true;

      const typingEl = document.createElement("div");
      typingEl.className = "vc-message bot";
      typingEl.id = "vc-typing-indicator";
      typingEl.innerHTML = `
        <div class="vc-message-avatar">🤖</div>
        <div class="vc-message-content">
          <div class="vc-message-bubble">
            <div class="vc-typing">
              <div class="vc-typing-dot"></div>
              <div class="vc-typing-dot"></div>
              <div class="vc-typing-dot"></div>
            </div>
          </div>
        </div>
      `;

      this.messagesContainer.appendChild(typingEl);
      this.scrollToBottom();
    }

    hideTyping() {
      this.isTyping = false;
      this.sendBtn.disabled = false;

      const typingEl = document.getElementById("vc-typing-indicator");
      if (typingEl) typingEl.remove();
    }

    scrollToBottom() {
      setTimeout(() => {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
      }, 100);
    }

    incrementUnreadCount() {
      this.unreadCount++;
      this.badge.textContent = this.unreadCount;
      this.badge.style.display = "flex";
    }

    clearUnreadCount() {
      this.unreadCount = 0;
      this.badge.style.display = "none";
    }

    resetConversation() {
      if (confirm("Start a new conversation? This will clear your chat history.")) {
        this.api.resetSession();
        this.messages = [];
        this.showWelcomeMessage();
      }
    }
  }

  function init() {
    console.log("VehicleChatbot: Initializing...");
    const dealerInfo = getDealerInfo();

    if (!dealerInfo) {
      console.error("VehicleChatbot: Unable to detect dealer configuration. Ensure the script tag has a valid /dealer/{name}/{id} URL or window.CHATBOT_TEST_CONFIG is set.");
      window.VehicleChatbot = {
        send: () => console.error("VehicleChatbot: Missing dealer configuration"),
        open: () => console.error("VehicleChatbot: Missing dealer configuration"),
        close: () => console.error("VehicleChatbot: Missing dealer configuration"),
        resetSession: () => console.error("VehicleChatbot: Missing dealer configuration"),
      };
      return;
    }

    try {
      const api = new ChatbotAPI(dealerInfo);
      const ui = new ChatbotUI(api, dealerInfo);

      // Expose API for advanced usage
      window.VehicleChatbot = {
        send: (message) => api.send(message),
        resetSession: () => api.resetSession(),
        open: () => ui.isMinimized && ui.toggleChat(),
        close: () => !ui.isMinimized && ui.toggleChat(),
        dealer: dealerInfo,
      };

      console.log("✅ VehicleChatbot initialized:", dealerInfo.dealerName);
    } catch (error) {
      console.error("VehicleChatbot initialization error:", error);
      // Fallback to error logging for advanced usage if initialization failed
      if (!window.VehicleChatbot) {
        window.VehicleChatbot = {
          send: () => console.error("VehicleChatbot: Initialization failed, send() unavailable"),
          open: () => console.error("VehicleChatbot: Initialization failed, open() unavailable"),
          close: () => console.error("VehicleChatbot: Initialization failed, close() unavailable"),
          resetSession: () => console.error("VehicleChatbot: Initialization failed, resetSession() unavailable"),
          error: error.message
        };
      }
    }
  }

  // Pre-define the object to avoid ReferenceErrors before init
  if (!window.VehicleChatbot) {
    window.VehicleChatbot = {
      send: () => console.warn("VehicleChatbot: Not yet initialized"),
      open: () => console.warn("VehicleChatbot: Not yet initialized"),
      close: () => console.warn("VehicleChatbot: Not yet initialized"),
      resetSession: () => console.warn("VehicleChatbot: Not yet initialized"),
    };
  }

  // Wait for DOM to be ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
