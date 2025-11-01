
const smartDev = {
  config: function(settings) {
    this.apiKey = settings.apiKey || "";
  },

  ai: {
    ask: async function(prompt) {
      const key = smartDev.apiKey;
      if (!key) return "Gemini";
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateText?key=${key}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "لا يوجد رد.";
    }
  },

  code: {
    check: function(code) {
      try {
        new Function(code);
        return "الكود سليم ولا يحتوي على أخطاء.";
      } catch (e) {
        return "خطأ في الكود: " + e.message;
      }
    }
  },

  ui: {
    improve: function() {
      document.querySelectorAll("button").forEach(btn => {
        btn.style.padding = "12px 20px";
        btn.style.borderRadius = "10px";
        btn.style.background = "#111";
        btn.style.color = "#fff";
        btn.style.border = "none";
        btn.style.cursor = "pointer";
        btn.onmouseover = () => btn.style.background = "#222";
        btn.onmouseout = () => btn.style.background = "#111";
      });
      return "تم تحسين الأزرار.";
    }
  },

  seo: {
    optimize: function() {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = document.title + " - موقع مدعوم بالذكاء الاصطناعي";
      document.head.appendChild(meta);
      return "تم تحسين SEO بنجاح.";
    }
  },

  lang: {
    set: function(lang) {
      const supported = { ar: "العربية", en: "English", ru: "Русский", hi: "हिंदी" };
      if (!supported[lang]) return "اللغة غير مدعومة.";
      document.documentElement.lang = lang;
      return "تم تغيير اللغة إلى " + supported[lang];
    }
  },

  device: {
    info: function() {
      return {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        online: navigator.onLine
      };
    }
  }
};
