"use client";

export default function LanguageSwitcher() {
  // TODO: Sau này sẽ tích hợp next-intl hoặc i18next ở đây
  const handleSwitchLanguage = () => {
    alert("Chức năng đổi ngôn ngữ sẽ được tích hợp sau!");
  };

  return (
    
    <button 
      onClick={handleSwitchLanguage}
      className="px-3 py-1.5 text-xs font-semibold rounded-md border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
      VI / EN
    </button>
  );
}
