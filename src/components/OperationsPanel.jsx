import { useEffect, useState } from 'react';
import { getOperationDefinition } from '../logic/operationMetadata.js';
import { translateLearningText, translateOperationLabel, useLanguage } from '../i18n.jsx';

// Resolve the current topic name and language at render time, even after switching languages.
function operationText(notice, algorithm, language, t) {
  if (notice.key === 'exampleGenerated') {
    if (['dijkstra', 'a-star'].includes(algorithm.id)) {
      return language === 'en'
        ? `A new map was generated for ${algorithm.name}. The points changed location.`
        : `Se generó un mapa nuevo para ${algorithm.name}. Los puntos cambiaron de ubicación.`;
    }
    return language === 'en'
      ? `A new example was generated for ${algorithm.name}.`
      : `Se generó un nuevo ejemplo para ${algorithm.name}.`;
  }
  if (notice.key) return t(notice.key);
  if (language === 'en' && notice.messageEn) return notice.messageEn;
  return translateLearningText(notice.message, language);
}

export default function OperationsPanel({ algorithm, message, status = 'idle', activeOperation, onAction }) {
  const { language, t } = useLanguage();
  const definition = getOperationDefinition(algorithm);
  const [fields, setFields] = useState({ value: '', second: '', index: '' });

  useEffect(() => setFields({ value: '', second: '', index: '' }), [algorithm.id]);

  const run = actionId => {
    if (!actionId) return;
    onAction(actionId, fields);
  };

  return <section className="operations-panel" data-tour="operations">
    <div className="operation-fields">
      {definition.fields.map(input => <label key={input.id}>
        <span>{translateOperationLabel(input.label, language)}</span>
        <input aria-label={translateOperationLabel(input.label, language)} type={input.type} value={fields[input.id]} placeholder={input.type === 'number' ? '0' : t('typeHere')} onChange={event=>setFields({...fields,[input.id]:event.target.value})} onKeyDown={event=>{if(event.key==='Enter' && !event.nativeEvent.isComposing){event.preventDefault();run(definition.actions.some(action => action.id === activeOperation) ? activeOperation : definition.actions[0]?.id)}}} />
      </label>)}
    </div>
    <div className="operation-actions">
      {definition.actions.map(button => <button type="button" title={`${t('run')}: ${translateOperationLabel(button.label, language)}`} className={`${button.tone === 'danger' ? 'danger ' : ''}${activeOperation === button.id ? 'selected-operation' : ''}`} onClick={()=>run(button.id)} key={button.id}>{translateOperationLabel(button.label, language)}</button>)}
    </div>
    <div className={`operation-message ${status}`} role="status" aria-live="polite"><span>{status === 'error' ? t('review') : status === 'success' ? t('completedOperation') : status === 'running' ? t('running') : t('result')}</span><p>{operationText(message, algorithm, language, t)}</p></div>
  </section>;
}
