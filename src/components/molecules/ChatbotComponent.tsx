import { useState, useRef, useEffect, useCallback } from "react";
import { Bot, X, Send, Loader2, Copy, Check } from "lucide-react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import "./ChatbotComponent.css";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatbotComponentProps {
  locale?: "fr" | "en";
  apiEndpoint?: string;
}

/**
 * ChatbotComponent - Assistant IA flottant pour le portfolio
 * Thème : Portfolio bleu nuit (--color-background, --color-primary cyan, etc.)
 */
export function ChatbotComponent({
  locale = "fr",
  apiEndpoint = "/api/chat",
}: ChatbotComponentProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedMessageId, setCopiedMessageId] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Scroll auto vers le bas quand de nouveaux messages arrivent
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Focus l'input quand le chat s'ouvre
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Gestion de la touche Escape pour fermer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Envoyer un message à l'API
  const sendMessage = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = {
      role: "user",
      content: trimmed,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          locale,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Erreur serveur");
      }

      const assistantMessage: Message = {
        role: "assistant",
        content: data.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Erreur inconnue";
      setError(errorMessage);
      
      // Message d'erreur affiché dans le chat
      const errorMsg: Message = {
        role: "assistant",
        content: locale === "fr"
          ? `❌ **Erreur** : ${errorMessage}\n\n*Réessayez ou contactez-moi directement via le formulaire de contact.*`
          : `❌ **Error** : ${errorMessage}\n\n*Try again or contact me directly via the contact form.*`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Gestion Enter (Shift+Enter = nouvelle ligne)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Copier le contenu d'un message
  const copyMessage = async (content: string, index: number) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMessageId(index);
      setTimeout(() => setCopiedMessageId(null), 2000);
    } catch {
      // Fallback silencieux
    }
  };

  // Rendu markdown sécurisé
  const renderMarkdown = (content: string) => {
    const html = marked.parse(content, { async: false }) as string;
    const sanitized = DOMPurify.sanitize(html, {
      ADD_TAGS: ["pre", "code", "span"],
      ADD_ATTR: ["class", "data-language"],
    });
    return { __html: sanitized };
  };

  // Format heure
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
  };

  // Message de bienvenue initial
  const welcomeMessage = locale === "fr"
    ? `👋 **Salut !** Je suis l'assistant IA de **Jonica (j0n1c4)**, développeur FullStack & DevOps.

Je connais **tout son portfolio** : réalisations, compétences, expérience, articles de blog...

**Exemples de questions :**
- « Parle-moi du projet **e-auto-code** »
- « Quelles sont ses compétences **DevOps** ? »
- « Montre-moi son **expérience** professionnelle »
- « Quels articles **DevOps** a-t-il écrits récemment ? »
- « Comment le contacter ? »

*Pose-moi ta question !*`
    : `👋 **Hi!** I'm the AI assistant for **Jonica (j0n1c4)**, FullStack Developer & DevOps Engineer.

I know **the entire portfolio**: projects, skills, experience, blog posts...

**Example questions:**
- « Tell me about the **e-auto-code** project »
- « What are his **DevOps skills**? »
- « Show me his **professional experience** »
- « What **DevOps articles** has he written recently? »
- « How to contact him? »

*Ask me anything!*`;

  // Toggle chat
  const toggleChat = () => {
    setIsOpen((prev) => !prev);
    if (!isOpen && messages.length === 0) {
      // Ajouter message de bienvenue seulement à la première ouverture
      setMessages([
        {
          role: "assistant",
          content: welcomeMessage,
          timestamp: new Date(),
        },
      ]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-500 font-sans mb-10" ref={chatContainerRef}>
      {/* Bouton flottant d'ouverture - thème portfolio cyan (au coin) */}
      <button
        onClick={toggleChat}
        className={`
          fixed bottom-0 right-0 w-20 h-20 rounded-full shadow-xl
          bg-gradient-to-br from-primary to-accent-light
          text-background flex items-center justify-center
            transition-all duration-300
            hover:scale-110 hover:shadow-2xl
            focus:outline-none focus:ring-4 focus:ring-primary/50
            z-10
          ${isOpen ? "scale-0 pointer-events-none" : ""}
        `}
        aria-label={locale === "fr" ? "Ouvrir l'assistant IA" : "Open AI assistant"}
        aria-expanded={isOpen}
        type="button"
      >
        <Bot className="w-14 h-14" aria-hidden="true" />
        {/* Badge notification */}
        {!isOpen && messages.length > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce">
            {messages.length > 9 ? "9+" : messages.length}
          </span>
        )}
      </button>

      {/* Fenêtre de chat */}
      {isOpen && (
        <>
          {/* Overlay pour fermer en cliquant à l'extérieur (mobile) */}
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          
          <div className={`
            fixed bottom-0 right-0 w-full max-w-sm md:max-w-md
            bg-surface rounded-t-2xl shadow-2xl
            flex flex-col overflow-hidden
            border-t border-border
            chatbot-animate-slide-up
            z-50
          `} role="dialog" aria-label={locale === "fr" ? "Assistant IA du portfolio" : "Portfolio AI Assistant"}>
            
            {/* Header - gradient cyan portfolio */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-primary to-accent-light text-background">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-base">Jonica AI Assistant</h3>
                  <p className="text-xs opacity-80">FullStack & DevOps Portfolio</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                aria-label={locale === "fr" ? "Fermer le chat" : "Close chat"}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[450px] md:max-h-[550px] chatbot-scroll-area">
              {messages.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  <Bot className="w-12 h-12 mx-auto mb-3 opacity-50" aria-hidden="true" />
                  <p className="text-sm">
                    {locale === "fr" ? "Cliquez sur l'icône pour commencer" : "Click the icon to start"}
                  </p>
                </div>
              ) : (
                <>
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex gap-3 chatbot-animate-fade-in ${message.role === "user" ? "flex-row-reverse" : ""}`}
                    >
                      {/* Avatar */}
                      <div
                        className={`
                          flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
                          text-xs font-medium
                          ${message.role === "user"
                            ? "bg-primary/20 text-primary dark:bg-primary/30 dark:text-primary"
                            : "bg-gradient-to-br from-primary to-accent-light text-background"
                          }
                        `}
                        aria-hidden="true"
                      >
                        {message.role === "user" ? "👤" : <Bot className="w-5 h-5" />}
                      </div>

                      {/* Bulle de message */}
                      <div
                        className={`
                          max-w-[80%] px-4 py-2.5 rounded-2xl
                          ${message.role === "user"
                            ? "bg-primary text-background rounded-tr-sm"
                            : "bg-surface-2 text-foreground rounded-tl-sm border border-border"
                          }
                        `}
                      >
                        <div
                          className={message.role === "assistant" ? "chatbot-markdown text-sm" : ""}
                          dangerouslySetInnerHTML={message.role === "assistant" ? renderMarkdown(message.content) : { __html: message.content }}
                        />
                        {message.role === "user" && (
                          <div className="text-xs opacity-70 mt-1 text-right">{formatTime(message.timestamp)}</div>
                        )}
                        {message.role === "assistant" && (
                          <div className="flex items-center justify-end gap-1 mt-1">
                            <span className="text-xs opacity-50">{formatTime(message.timestamp)}</span>
                            <button
                              onClick={() => copyMessage(message.content, index)}
                              className="p-1 rounded hover:bg-border transition-colors"
                              aria-label={locale === "fr" ? "Copier la réponse" : "Copy response"}
                              title={copiedMessageId === index
                                ? (locale === "fr" ? "Copié !" : "Copied!")
                                : (locale === "fr" ? "Copier" : "Copy")}
                            >
                              {copiedMessageId === index ? (
                                <Check className="w-4 h-4 text-primary" aria-hidden="true" />
                              ) : (
                                <Copy className="w-4 h-4 opacity-60" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Indicateur de chargement */}
                  {isLoading && (
                    <div className="flex gap-3 chatbot-animate-fade-in">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent-light flex items-center justify-center" aria-hidden="true">
                        <Bot className="w-5 h-5 text-background" />
                      </div>
                      <div className="bg-surface-2 rounded-2xl rounded-tl-sm px-4 py-2.5 flex items-center gap-2 border border-border">
                        <Loader2 className="w-5 h-5 text-primary animate-spin" aria-hidden="true" />
                        <span className="text-sm text-muted-foreground">
                          {locale === "fr" ? "Jonica réfléchit..." : "Jonica is thinking..."}
                        </span>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </>
              )}

              {/* Erreur globale */}
              {error && !isLoading && (
                <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">
                  ⚠️ {error}
                </div>
              )}
            </div>

            {/* Input area - flexible jusqu'à 3 lignes */}
            <div className="p-4 border-t border-border bg-surface">
              <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="flex gap-2 items-end">
                <div className="flex-1 relative">
                  <textarea
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={locale === "fr" ? "Pose ta question... (Shift+Enter = nouvelle ligne)" : "Ask a question... (Shift+Enter = new line)"}
                    rows={1}
                    className={`
                      w-full px-4 py-2.5 bg-background border border-border
                      rounded-xl text-sm text-foreground placeholder:text-muted-foreground
                      resize-none transition-all duration-200
                      focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
                      disabled:opacity-50 disabled:cursor-not-allowed
                    `}
                    disabled={isLoading}
                    aria-label={locale === "fr" ? "Votre message" : "Your message"}
                    style={{
                      minHeight: "44px", // 1 ligne
                      maxHeight: "100px", // ~3 lignes
                      lineHeight: "1.5",
                    }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className={`
                    p-2.5 rounded-xl transition-all duration-200 shrink-0
                    flex items-center justify-center
                    ${!inputValue.trim() || isLoading
                      ? "bg-border text-muted-foreground cursor-not-allowed"
                      : "bg-primary text-background hover:bg-accent-light focus:outline-none focus:ring-2 focus:ring-primary"
                    }
                  `}
                  aria-label={locale === "fr" ? "Envoyer le message" : "Send message"}
                >
                  <Send className="w-5 h-5" aria-hidden="true" />
                </button>
              </form>
              <p className="text-xs text-center text-muted-foreground mt-2">
                {locale === "fr"
                  ? "Propulsé par Gemini • Données du portfolio uniquement"
                  : "Powered by Gemini • Portfolio data only"}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ChatbotComponent;