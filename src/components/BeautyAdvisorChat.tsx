import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowUpRight, Loader2, MessageCircle, Send, ShoppingBag, Sparkles, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  suggestedProductIds?: string[];
}

const STARTER_PROMPTS = [
  'Compare Sebamed Liquid Wash, Dove 0%, and St. Ives for sensitive skin.',
  'Mega Growth vs ORS Olive Oil relaxer — which is better for thick hair?',
  'Which perfume lasts longer: 24K White or Riggs London Dynamo?',
  'Molped vs Softcare vs Besense pads — which is most comfortable?',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Welcome to Nonnies Collection! Tell me what you are shopping for—or name 2 or 3 products you are confused between—and I will help you pick the best match for your skin, hair, or scent.',
};

interface BeautyAdvisorChatProps {
  mode: 'drawer' | 'page';
  onClose?: () => void;
}

export function BeautyAdvisorChat({ mode, onClose }: BeautyAdvisorChatProps) {
  const {
    compareIds,
    pendingAdvisorPrompt,
    consumePendingPrompt,
    addToBag,
  } = useStore();

  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setError(null);
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 35000);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory,
          compareProductIds: compareIds,
        }),
      });

      const rawText = await response.text();
      let data: {
        reply?: string;
        suggestedProductIds?: string[];
        error?: string;
      } | null = null;

      try {
        data = JSON.parse(rawText) as {
          reply?: string;
          suggestedProductIds?: string[];
          error?: string;
        };
      } catch {
        data = null;
      }

      if (!data) {
        throw new Error(
          response.status === 504 || response.status === 502 || response.status === 503
            ? 'Nonnie’s Beauty Advisor timed out or is temporarily busy. Please try sending your question again.'
            : 'Beauty Advisor service returned an unexpected response. Please try again in a moment.'
        );
      }

      const replyText = data.reply;
      if (!response.ok || !replyText) {
        throw new Error(data.error || 'Could not get a reply from Nonnie’s Beauty Advisor.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: replyText,
          suggestedProductIds: data.suggestedProductIds,
        },
      ]);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setError('Beauty Advisor took too long to respond. Please tap send to try again.');
      } else {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to connect to Nonnie’s Beauty Advisor right now.'
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (pendingAdvisorPrompt) {
      const prompt = pendingAdvisorPrompt;
      consumePendingPrompt();
      void sendMessage(prompt);
    }
  }, [pendingAdvisorPrompt]);

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div
      className={`flex flex-col bg-[#FFFDFB] ${
        mode === 'drawer'
          ? 'h-full'
          : 'rounded-3xl border border-[#EFE0E5] shadow-sm min-h-[560px] max-h-[720px] overflow-hidden'
      }`}
    >
      {/* Header */}
      <div className="px-5 py-4 bg-[#4A153B] text-white flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#E83E8C] flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-base font-bold leading-tight truncate">
              Nonnie’s Beauty Advisor
            </h2>
            <p className="text-xs text-[#F5C6DB] truncate">
              Compare 2–3 products or find your exact beauty match
            </p>
          </div>
        </div>
        {mode === 'drawer' && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Beauty Advisor"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-white/85 hover:bg-white/15 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Active Compare Context Notice */}
      {compareIds.length > 0 && (
        <div className="px-5 py-2.5 bg-[#FDF1F5] border-b border-[#EFE0E5] flex items-center justify-between gap-2 text-xs text-[#4A153B]">
          <span className="truncate">
            Comparing {compareIds.length} selected shelf items
          </span>
          <button
            type="button"
            onClick={() =>
              void sendMessage('Compare the products in my Compare list and tell me which one is best!')
            }
            className="font-semibold text-[#C81E68] hover:underline whitespace-nowrap shrink-0"
          >
            Compare Them Now
          </button>
        </div>
      )}

      {/* Messages Feed */}
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto px-5 py-5 space-y-4"
        aria-live="polite"
      >
        {messages.map((msg) => {
          const suggested = (msg.suggestedProductIds ?? [])
            .map((id) => PRODUCTS.find((p) => p.id === id))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[#C81E68] text-white rounded-br-sm'
                    : 'bg-white border border-[#EFE0E5] text-[#23141C] rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>

              {suggested.length > 0 && (
                <div className="mt-2.5 w-full max-w-[92%] space-y-2">
                  <p className="text-xs font-semibold text-[#664D59]">Mentioned on our shelves:</p>
                  <div className="grid grid-cols-1 gap-2">
                    {suggested.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#FDF4F6] border border-[#EFE0E5]"
                      >
                        <div className="min-w-0">
                          <Link
                            to={`/product/${item.id}`}
                            onClick={onClose}
                            className="text-xs font-semibold text-[#23141C] hover:text-[#C81E68] inline-flex items-center gap-1 truncate"
                          >
                            <span className="truncate">{item.name}</span>
                            <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                          </Link>
                          <p className="text-[11px] text-[#664D59] truncate">{item.brand} · {item.subCategory}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToBag(item.id)}
                          aria-label={`Add ${item.name} to Beauty Bag`}
                          className="px-2.5 py-1.5 rounded-lg bg-[#C81E68] hover:bg-[#A01451] text-white text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                        >
                          <ShoppingBag className="w-3 h-3" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-[#664D59] px-1">
            <Loader2 className="w-4 h-4 animate-spin text-[#C81E68]" aria-hidden="true" />
            <span>Nonnie’s Beauty Advisor is comparing our shelves for you...</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3.5 text-xs text-[#991B1B] flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {messages.length === 1 && (
          <div className="pt-2 space-y-2">
            <p className="text-xs font-semibold text-[#664D59]">Try asking a quick comparison:</p>
            <div className="flex flex-col gap-2">
              {STARTER_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendMessage(q)}
                  className="text-left px-3.5 py-2.5 rounded-xl bg-[#FDF4F6] hover:bg-[#FAE6EE] border border-[#EFE0E5] text-xs text-[#4A153B] font-medium transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="p-3.5 border-t border-[#EFE0E5] bg-white flex items-center gap-2"
      >
        <label htmlFor={`advisor-input-${mode}`} className="sr-only">
          Ask Nonnie’s Beauty Advisor a product question
        </label>
        <input
          id={`advisor-input-${mode}`}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask which product is best for you..."
          disabled={loading}
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#FFFDFB] border border-[#E5CED7] text-sm text-[#23141C] placeholder:text-[#967787] focus:border-[#C81E68] focus:outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send message to Beauty Advisor"
          className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#C81E68] hover:bg-[#A01451] disabled:opacity-50 text-white transition-colors shrink-0"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

export function FloatingBeautyAdvisor() {
  const { advisorOpen, setAdvisorOpen } = useStore();

  return (
    <>
      {!advisorOpen && (
        <button
          type="button"
          onClick={() => setAdvisorOpen(true)}
          aria-label="Open Nonnie’s Beauty Advisor Chatbot"
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#4A153B] hover:bg-[#C81E68] text-white text-xs sm:text-sm font-semibold shadow-lg transition-colors"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Beauty Advisor</span>
        </button>
      )}

      {advisorOpen && (
        <div
          className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-[400px] sm:h-[600px] z-50 sm:rounded-3xl overflow-hidden shadow-2xl border border-[#EFE0E5]"
          role="dialog"
          aria-label="Nonnie’s Beauty Advisor Chat"
        >
          <BeautyAdvisorChat mode="drawer" onClose={() => setAdvisorOpen(false)} />
        </div>
      )}
    </>
  );
}
