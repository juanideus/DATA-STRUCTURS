const operationLabels = {
  Valor:'Value','Índice':'Index','Prioridad':'Priority',Palabra:'Word','Clave':'Key',Bloque:'Block','Expresión':'Expression',
  'Valor del padre':'Parent value','Coordenada X':'X coordinate','Coordenada Y':'Y coordinate','Coordenada Z':'Z coordinate',
  'Origen / vértice':'Source / vertex',Destino:'Destination',Peso:'Weight','Número n':'Number n','Cantidad de discos':'Number of disks',Tamaño:'Size',
  'Elemento A':'Element A','Elemento B':'Element B',Elemento:'Element',Fila:'Row',Columna:'Column',Coeficiente:'Coefficient',Exponente:'Exponent',
  'Punto / valor':'Point / value','Valor / delta':'Value / delta','Índice / límite':'Index / limit','Código Java simple':'Simple Java code',
  'Lista generalizada':'Generalized list','Agregar inicio':'Add at start','Agregar final':'Add at end','Agregar en índice':'Add at index',
  'Actualizar índice':'Update index','Eliminar inicio':'Remove start','Eliminar final':'Remove end','Eliminar índice':'Remove at index',
  Vaciar:'Clear','Ver frente':'View front','Agregar frente':'Add front','Quitar frente':'Remove front','Quitar final':'Remove end',
  'Insertar inicio':'Insert at start','Insertar final':'Insert at end','Insertar en índice':'Insert at index','Eliminar valor':'Remove value',Buscar:'Search',
  Insertar:'Insert',Eliminar:'Delete','Insertar nodo':'Insert node','Eliminar nodo':'Delete node',Preorden:'Preorder',Inorden:'Inorder',Postorden:'Postorder',
  'Inorden sin pila':'Inorder without stack','Insertar punto':'Insert point',Recorrer:'Traverse','Extraer raíz':'Extract root','Ver raíz':'View root',
  'Insertar palabra':'Insert word','Buscar palabra':'Search word','Eliminar palabra':'Delete word','Suma prefijo':'Prefix sum',
  'Texto / patrón':'Text / pattern','Reconstruir desde texto':'Rebuild from text','Buscar patrón':'Search pattern','Eliminar patrón':'Delete pattern',
  'Mínimo prefijo':'Prefix minimum',Restablecer:'Reset','Insertar clave':'Insert key','Eliminar clave':'Delete key','Recorrer hojas':'Traverse leaves','Recorrer claves':'Traverse keys',
  'Agregar bloque':'Add block','Quitar bloque':'Remove block','Calcular raíz':'Calculate root',Construir:'Build',Evaluar:'Evaluate',Prefija:'Prefix',Postfija:'Postfix',
  'Construir AST':'Build AST','Recorrer preorden':'Preorder traversal',Guardar:'Save','Buscar clave':'Search key','Agregar vértice':'Add vertex',
  'Eliminar vértice':'Remove vertex','Agregar arista':'Add edge','Eliminar arista':'Remove edge','Recorrer BFS':'Run BFS','Recorrer DFS':'Run DFS',
  'Buscar ruta':'Find path',Agregar:'Add',Mezclar:'Shuffle',Ordenar:'Sort',Calcular:'Calculate','Crear torres':'Create towers',Resolver:'Solve',
  'Ejecutar paso a paso':'Run step by step','Resolver recursivamente':'Solve recursively','Siguiente paso':'Next step','Resolver 9×9':'Solve 9×9',
  Unir:'Union','Encontrar raíz':'Find root',Comprobar:'Check','Limpiar bits':'Clear bits','Insertar / actualizar':'Insert / update',
  'Buscar posición':'Find position','Eliminar posición':'Delete position','Recorrer fila':'Traverse row','Recorrer columna':'Traverse column',
  'Vaciar matriz':'Clear matrix','Guardar valor':'Save value','Consultar celda':'Read cell',Transponer:'Transpose',Rellenar:'Fill',Limpiar:'Clear',
  'Insertar / agrupar en A':'Insert / combine in A','Insertar / agrupar en B':'Insert / combine in B','Eliminar de A':'Delete from A','Eliminar de B':'Delete from B',
  'Sumar A + B':'Add A + B','Limpiar C':'Clear C','Construir lista':'Build list','Obtener Head':'Get Head','Obtener Tail':'Get Tail',
  'Calcular longitud':'Calculate length','Calcular profundidad':'Calculate depth','Compartir raíz':'Share root','Liberar referencia':'Release reference',
  'Ejecutar DFS':'Run DFS','Ejecutar BFS':'Run BFS','Ejecutar Prim':'Run Prim','Ejecutar Kruskal':'Run Kruskal','Ejecutar Dijkstra':'Run Dijkstra','Ejecutar A*':'Run A*',
};

export function translateOperationLabel(value, language) {
  return language === 'en' ? (operationLabels[value] ?? value) : value;
}
