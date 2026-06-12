import { Bot, Lightbulb } from "lucide-react";
import { useTranslation } from "react-i18next";

export function AIHintButton({ mode, loading, disabled, onClick }) {
  const { t } = useTranslation();
  const Icon = mode === "explain" ? Bot : Lightbulb;
  const label = mode === "explain" ? t("ai.explanation_button") : t("ai.hint_button");

  return (
    <button className="secondary ai-action" onClick={onClick} disabled={disabled || loading}>
      <Icon size={16} />
      {loading ? t("ai.loading") : label}
    </button>
  );
}
