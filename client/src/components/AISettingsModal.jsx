import { KeyRound, ShieldCheck, X } from "lucide-react";
import { useTranslation } from "react-i18next";

export function AISettingsModal({ providers, settings, onChange, onClose }) {
  const { t } = useTranslation();
  const availableProviders = settings.localOnly ? providers.filter((provider) => provider.isLocal) : providers;
  const selectedProvider = providers.find((provider) => provider.id === settings.provider) || availableProviders[0];
  const selectedKey = selectedProvider ? settings.apiKeys[selectedProvider.id] || "" : "";

  function updateProvider(providerId) {
    const provider = providers.find((item) => item.id === providerId);
    onChange({
      ...settings,
      provider: providerId,
      model: provider?.defaultModel || ""
    });
  }

  function updateLocalOnly(localOnly) {
    const nextProvider =
      localOnly && selectedProvider && !selectedProvider.isLocal
        ? providers.find((provider) => provider.isLocal)
        : selectedProvider;

    onChange({
      ...settings,
      localOnly,
      provider: nextProvider?.id || "",
      model: nextProvider?.defaultModel || ""
    });
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="ai-modal" role="dialog" aria-modal="true" aria-labelledby="ai-settings-title">
        <header>
          <div>
            <span className="modal-kicker">{t("ai.assistance")}</span>
            <h3 id="ai-settings-title">{t("ai.settings_title")}</h3>
          </div>
          <button className="icon-button" onClick={onClose} aria-label={t("ai.close_settings")}>
            <X size={18} />
          </button>
        </header>

        <label className="check-line">
          <input
            type="checkbox"
            checked={settings.localOnly}
            onChange={(event) => updateLocalOnly(event.target.checked)}
          />
          <span>
            <ShieldCheck size={16} />
            {t("ai.local_only")}
          </span>
        </label>

        <label className="field">
          <span>{t("ai.provider")}</span>
          <select
            value={selectedProvider?.id || ""}
            onChange={(event) => updateProvider(event.target.value)}
            disabled={!availableProviders.length}
          >
            {availableProviders.map((provider) => (
              <option key={provider.id} value={provider.id}>
                {provider.label}
                {provider.available === false ? ` (${t("ai.unavailable")})` : ""}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>{t("ai.model")}</span>
          <select
            value={settings.model}
            onChange={(event) => onChange({ ...settings, model: event.target.value })}
            disabled={!selectedProvider}
          >
            {(selectedProvider?.models || []).map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
          </select>
        </label>

        {selectedProvider?.requiresKey && (
          <label className="field">
            <span>
              <KeyRound size={14} />
              {t("ai.byok_token")}
            </span>
            <input
              type="password"
              autoComplete="off"
              value={selectedKey}
              onChange={(event) =>
                onChange({
                  ...settings,
                  apiKeys: {
                    ...settings.apiKeys,
                    [selectedProvider.id]: event.target.value
                  }
                })
              }
              placeholder={t("ai.byok_placeholder")}
            />
          </label>
        )}

        <p className="ai-note">{t("ai.memory_note")}</p>
      </section>
    </div>
  );
}
