import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from 'vite';
import { algorithms } from '../../src/data/algorithms.js';
import { getBeginnerJava } from '../../src/data/beginnerJava.js';
import { translateOperationLabel } from '../../src/data/operationLabels.js';
import { getOperationPseudocode } from '../../src/data/operationPseudocode.js';
import { getOperationDefinition } from '../../src/logic/operationMetadata.js';
import { executeOperation } from '../../src/logic/operations.js';

test('all controls have English labels except shared operation names', () => {
  const shared = new Set(['Push', 'Pop', 'Peek', 'Enqueue', 'Dequeue', 'Put', 'Get']);
  for (const algorithm of algorithms) {
    const { fields, actions } = getOperationDefinition(algorithm);
    for (const { label } of [...fields, ...actions]) {
      assert.equal(translateOperationLabel(label, 'es'), label);
      const en = translateOperationLabel(label, 'en');
      if (shared.has(label)) assert.equal(en, label);
      else assert.notEqual(en, label, algorithm.id + ': ' + label);
    }
  }
});

test('Java examples localize only the original teaching comments and preserve line numbers', () => {
  const examples = [
    ['dijkstra', 'shortest-path', '// infinito', '// infinity'],
    ['a-star', 'shortest-path', '// costo recorrido', '// cost so far'],
    ['a-star', 'shortest-path', '// g + heurística', '// g + heuristic'],
    ['a-star', 'shortest-path', '// no existe una ruta', '// no path exists'],
    ['fibonacci-heap', 'heap-add', '// Estructura y métodos auxiliares', '// Data structure and helper methods'],
    ['hash-open', 'hash-put', '// 0: vacía', '// 0: empty'],
    ['hash-table', 'hash-put', '// 0: vacía', '// 0: empty'],
  ];
  for (const [id, action, es, en] of examples) {
    const algorithm = algorithms.find(item => item.id === id);
    const spanish = getBeginnerJava(algorithm, action, 'es');
    const english = getBeginnerJava(algorithm, action, 'en');
    assert.ok(spanish.includes(es), id + ': ' + es);
    assert.ok(english.includes(en), id + ': ' + en);
    assert.ok(!english.includes(es));
    assert.equal(english.replace(/\/\/.*$/gm, ''), spanish.replace(/\/\/.*$/gm, ''));
  }
});

test('Stack messages, variable labels and pseudocode follow the selected language', async t => {
  const vite = await createServer({
    configFile: false, appType: 'custom', server: { middlewareMode: true, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => vite.close());
  const { translateLearningText, translateCodeText } = await vite.ssrLoadModule('/src/i18n.jsx');
  const algorithm = algorithms.find(item => item.id === 'pila');
  for (const { id: actionId } of getOperationDefinition(algorithm).actions) {
    const pseudo = getOperationPseudocode(algorithm, actionId, 'en');
    assert.equal(translateCodeText(pseudo, 'en', 'pseudo'), pseudo);
    assert.doesNotMatch(pseudo, /[áéíóúñ]|\b(si|devolver|mientras|pila)\b/i);
    for (const [values, value] of [[[], '1'], [[7, -2], '-2147483648'], [Array(15).fill(4), '2'], [[1], '']]) {
      const result = executeOperation({ algorithm, actionId, fields: { value }, values, edges: [] });
      for (const { message, variables = [] } of [...result.frames, result]) {
        assert.equal(translateLearningText(message, 'es'), message);
        const english = translateLearningText(message, 'en');
        assert.notEqual(english, message);
        assert.doesNotMatch(english, /[áéíóúñ]|\b(el|la|los|pila|tope|devuelve|recibe)\b/i);
        for (const { name } of variables) {
          assert.equal(translateLearningText(name, 'es'), name);
          assert.match(translateLearningText(name, 'en'), /^(top|size|value|MAX_SIZE|condition|removed|return value)$/);
        }
      }
    }
  }
  const line = 'if (valor == 0) return "siguiente";';
  assert.equal(translateLearningText('La condición de la línea 3 es verdadera: ' + line, 'en'),
    'The condition on line 3 is true: ' + line);
});
