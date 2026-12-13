import { operationGroup } from '../logic/operationMetadata.js';
import { seedLinearExample } from './linearExampleContext.js';
import { seedCurrentExample } from './currentExampleContext.js';
import { makeJavaStandalone } from './javaStandaloneContext.js';
import { getAstJava } from './astJava.js';
import { getDenseMatrixJava } from './denseMatrixJava.js';
import { getGeneralizedListJava } from './generalizedListJava.js';
import { getGraphJava } from './graphJava.js';
import { getLinearJava } from './linearJava.js';
import { getSpecializedJava } from './specializedJava.js';
import { getFibonacciHeapJava } from './fibonacciHeapJava.js';
import { linkedListJava } from './linkedListJava.js';
import { getSparseMatrixJava } from './sparseMatrixJava.js';
import { getPolynomialJava } from './polynomialJava.js';
import { getTreeJava } from './treeJava.js';
import { getSortingJava } from './sortingJava.js';

const basic = {
  'add-start': `void addAtStart(int value) {
    for (int i = size; i > 0; i--) {
        values[i] = values[i - 1];
    }
    values[0] = value;
    size++;
}`,
  'add-end': `void addAtEnd(int value) {
    values[size] = value;
    size++;
}`,
  'add-index': `void addAtIndex(int value, int index) {
    for (int i = size; i > index; i--) {
        values[i] = values[i - 1];
    }
    values[index] = value;
    size++;
}`,
  'set-index': `void updateAtIndex(int value, int index) {
    if (index >= 0 && index < size) {
        values[index] = value;
    }
}`,
  'remove-start': `int removeFromStart() {
    int removed = values[0];
    for (int i = 0; i < size - 1; i++) {
        values[i] = values[i + 1];
    }
    size--;
    return removed;
}`,
  'remove-end': `int removeFromEnd() {
    int removed = values[size - 1];
    size--;
    return removed;
}`,
  'remove-index': `int removeAtIndex(int index) {
    int removed = values[index];
    for (int i = index; i < size - 1; i++) {
        values[i] = values[i + 1];
    }
    size--;
    return removed;
}`,
  'remove-value': `boolean removeValue(int target) {
    for (int i = 0; i < size; i++) {
        if (values[i] == target) {
            removeAtIndex(i);
            return true;
        }
    }
    return false;
}`,
  find: `int find(int target) {
    for (int i = 0; i < size; i++) {
        if (values[i] == target) {
            return i;
        }
    }
    return -1;
}`,
  clear: `void clear() {
    size = 0;
}`,
  reset: `void reset() {
    size = initialSize;
    for (int i = 0; i < size; i++) {
        values[i] = initialValues[i];
    }
}`,
  push: `void push(int value) {
    top++;
    stack[top] = value;
}`,
  pop: `int pop() {
    int value = stack[top];
    top--;
    return value;
}`,
  peek: `int peek() {
    return stack[top];
}`,
  enqueue: `void enqueue(int value) {
    queue[size] = value;
    size++;
}`,
  dequeue: `int dequeue() {
    int first = queue[0];
    for (int i = 0; i < size - 1; i++) {
        queue[i] = queue[i + 1];
    }
    size--;
    return first;
}`,
  front: `int front() {
    return queue[0];
}`,
  'sorted-add': `void insertInOrder(int value) {
    int index = size;
    while (index > 0 && values[index - 1] > value) {
        values[index] = values[index - 1];
        index--;
    }
    values[index] = value;
    size++;
}`,
  'tree-add': `Node insert(Node node, int value) {
    if (node == null) {
        return new Node(value);
    }
    if (value < node.value) {
        node.left = insert(node.left, value);
    } else {
        node.right = insert(node.right, value);
    }
    return node;
}`,
  'heap-add': `void insertHeap(int value) {
    size++;
    int index = size - 1;
    heap[index] = value;

    while (index > 0) {
        int parent = (index - 1) / 2;
        if (heap[parent] >= heap[index]) break;
        int temp = heap[parent];
        heap[parent] = heap[index];
        heap[index] = temp;
        index = parent;
    }
}`,
  'heap-extract': `int removeRoot() {
    if (size == 0) {
        throw new IllegalStateException("Heap vacío");
    }

    int root = heap[0];
    heap[0] = heap[size - 1];
    size--;
    heapifyDown(0);
    return root;
}`,
  preorder: `void preorder(Node node) {
    if (node == null) return;
    System.out.println(node.value);
    preorder(node.left);
    preorder(node.right);
}`,
  inorder: `void inorder(Node node) {
    if (node == null) return;
    inorder(node.left);
    System.out.println(node.value);
    inorder(node.right);
}`,
  postorder: `void postorder(Node node) {
    if (node == null) return;
    postorder(node.left);
    postorder(node.right);
    System.out.println(node.value);
}`,
  'set-word': `void insertWord(String word) {
    TrieNode current = root;
    for (int i = 0; i < word.length(); i++) {
        int letter = word.charAt(i) - 'A';
        if (current.children[letter] == null) {
            current.children[letter] = new TrieNode();
        }
        current = current.children[letter];
    }
    current.isWord = true;
}`,
  'word-find': `boolean searchWord(String word) {
    TrieNode current = root;
    for (int i = 0; i < word.length(); i++) {
        int letter = word.charAt(i) - 'A';
        if (current.children[letter] == null) return false;
        current = current.children[letter];
    }
    return current.isWord;
}`,
  'remove-word': `void removeWord(String word) {
    TrieNode node = findNode(word);
    if (node != null) {
        node.isWord = false;
    }
}`,
  'range-update': `void update(int index, int value) {
    values[index] = value;
}`,
  'prefix-sum': `int prefixSum(int end) {
    int sum = 0;
    for (int i = 0; i <= end; i++) {
        sum = sum + values[i];
    }
    return sum;
}`,
  'range-min': `int minimumUntil(int end) {
    int minimum = values[0];
    for (int i = 1; i <= end; i++) {
        if (values[i] < minimum) minimum = values[i];
    }
    return minimum;
}`,
  'range-view': `void printLeaves() {
    for (int i = 0; i < size; i++) {
        System.out.println(keys[i]);
    }
}`,
  'merkle-root': `int calculateRoot() {
    int rootHash = 0;
    for (int i = 0; i < size; i++) {
        rootHash = rootHash + simpleHash(blocks[i]);
    }
    return rootHash;
}`,
  'set-expression': `Node makeExpressionTree(char operator, int a, int b) {
    Node root = new Node(operator);
    root.left = new Node(a);
    root.right = new Node(b);
    return root;
}`,
  evaluate: `int evaluate(Node node) {
    if (node.isNumber) return node.number;
    int left = evaluate(node.left);
    int right = evaluate(node.right);
    if (node.operator == '+') return left + right;
    if (node.operator == '-') return left - right;
    if (node.operator == '*') return left * right;
    return left / right;
}`,
  'hash-put': `void put(int key, int value) {
    int index = key % table.length;
    while (used[index]) {
        index = (index + 1) % table.length;
    }
    keys[index] = key;
    values[index] = value;
    used[index] = true;
}`,
  'vertex-add': `void addVertex(char name) {
    vertexNames[vertexCount] = name;
    vertexCount++;
}`,
  'vertex-remove': `void removeVertex(int vertex) {
    for (int row = vertex; row < vertexCount - 1; row++) {
        for (int column = 0; column < vertexCount; column++) {
            edges[row][column] = edges[row + 1][column];
        }
    }
    vertexCount--;
}`,
  'edge-add': `void addEdge(int from, int to, int weight) {
    edges[from][to] = weight;
    edges[to][from] = weight;
}`,
  'edge-remove': `void removeEdge(int from, int to) {
    edges[from][to] = 0;
    edges[to][from] = 0;
}`,
  'bfs-run': `void breadthFirst(int start) {
    int[] queue = new int[vertexCount];
    boolean[] visited = new boolean[vertexCount];
    int front = 0;
    int end = 0;
    queue[end++] = start;
    visited[start] = true;

    while (front < end) {
        int vertex = queue[front++];
        System.out.println(vertex);
        for (int next = 0; next < vertexCount; next++) {
            if (edges[vertex][next] != 0 && !visited[next]) {
                visited[next] = true;
                queue[end++] = next;
            }
        }
    }
}`,
  'dfs-run': `void depthFirst(int vertex, boolean[] visited) {
    visited[vertex] = true;
    System.out.println(vertex);

    for (int next = 0; next < vertexCount; next++) {
        if (edges[vertex][next] != 0 && !visited[next]) {
            depthFirst(next, visited);
        }
    }
}`,
  shuffle: `void shuffle() {
    for (int i = size - 1; i > 0; i--) {
        int other = (int) (Math.random() * (i + 1));
        int temp = values[i];
        values[i] = values[other];
        values[other] = temp;
    }
}`,
  sort: `void bubbleSort() {
    for (int end = size - 1; end > 0; end--) {
        for (int i = 0; i < end; i++) {
            if (values[i] > values[i + 1]) {
                int temp = values[i];
                values[i] = values[i + 1];
                values[i + 1] = temp;
            }
        }
    }
}`,
  calculate: `int fibonacci(int number) {
    if (number <= 1) return number;
    int left = fibonacci(number - 1);
    int right = fibonacci(number - 2);
    return left + right;
}`,
  'hanoi-set': `void createDisks(int amount) {
    if (amount < 1 || amount > 7) return;
    diskCount = amount;
    java.util.Arrays.fill(source, 0);
    java.util.Arrays.fill(target, 0);
    java.util.Arrays.fill(help, 0);
    for (int i = 0; i < amount; i++) {
        source[i] = amount - i;
    }
}`,
  'hanoi-solve': `void hanoi(int disks, char from, char to, char help) {
    if (disks == 0) return;
    hanoi(disks - 1, from, help, to);
    System.out.println("Move " + disks + " from " + from + " to " + to);
    hanoi(disks - 1, help, to, from);
}`,
  solve: `boolean solve(int row) {
    if (row == size) return true;
    for (int column = 0; column < size; column++) {
        if (isSafe(row, column)) {
            board[row] = column;
            if (solve(row + 1)) return true;
            board[row] = -1;
        }
    }
    return false;
}`,
  'step-solution': `boolean tryNextChoice(int row) {
    for (int column = lastColumn + 1; column < size; column++) {
        if (isSafe(row, column)) {
            board[row] = column;
            return true;
        }
    }
    return false;
}`,
  union: `void union(int first, int second) {
    int rootA = findRoot(first);
    int rootB = findRoot(second);
    if (rootA == rootB) return;
    if (rank[rootA] < rank[rootB]) {
        parent[rootA] = rootB;
    } else if (rank[rootA] > rank[rootB]) {
        parent[rootB] = rootA;
    } else {
        parent[rootB] = rootA;
        rank[rootA]++;
    }
}`,
  'find-root': `int findRoot(int value) {
    if (parent[value] != value) parent[value] = findRoot(parent[value]);
    return parent[value];
}`,
  'cache-put': `void put(int key, int value) {
    if (size == capacity) {
        removeOldest();
    }
    keys[size] = key;
    values[size] = value;
    size++;
}`,
  'cache-get': `int get(int key) {
    for (int i = 0; i < size; i++) {
        if (keys[i] == key) {
            return values[i];
        }
    }
    return -1;
}`,
  'bloom-add': `void add(String word) {
    int first = word.length() % bits.length;
    int second = word.charAt(0) % bits.length;
    bits[first] = true;
    bits[second] = true;
}`,
  'bloom-check': `boolean mightContain(String word) {
    int first = word.length() % bits.length;
    int second = word.charAt(0) % bits.length;
    return bits[first] && bits[second];
}`,
  'clear-bits': `void clearBits() {
    for (int i = 0; i < bits.length; i++) {
        bits[i] = false;
    }
}`,
};

const special = {
  ...linkedListJava,
  'segment-tree:reset': `void reset() {
    size = initialSize;
    for (int i = 0; i < size; i++) values[i] = initialValues[i];
    if (size > 0) buildInitialSegmentTree(1, 0, size - 1);
}`,
  'fenwick-tree:reset': `void reset() {
    size = initialSize;
    values = new int[size];
    bit = new long[size + 1];
    for (int i = 0; i < size; i++) {
        values[i] = initialValues[i];
        int index = i + 1;
        while (index <= size) {
            bit[index] += values[i];
            index += index & -index;
        }
    }
}`,
  'dijkstra:reset': `void resetSearch(int[] map, int[] initialMap,
                 int[] distance, int[] previous, boolean[] visited) {
    for (int i = 0; i < distance.length; i++) {
        map[i] = initialMap[i];
        distance[i] = 999999;
        previous[i] = -1;
        visited[i] = false;
    }
}`,
  'a-star:reset': `void resetSearch(int[] map, int[] initialMap,
                 int[] g, int[] f, int[] previous,
                 boolean[] open, boolean[] closed) {
    for (int i = 0; i < g.length; i++) {
        map[i] = initialMap[i];
        g[i] = 999999;
        f[i] = 999999;
        previous[i] = -1;
        open[i] = false;
        closed[i] = false;
    }
}`,
  'hanoi:reset': `void resetTowers(int disks) {
    diskCount = disks;
    for (int i = 0; i < source.length; i++) {
        source[i] = i < disks ? disks - i : 0;
        target[i] = 0;
        help[i] = 0;
    }
}`,
  'n-reinas:reset': `void resetQueens(int boardSize) {
    size = boardSize;
    queens = new int[size];
    for (int row = 0; row < size; row++) queens[row] = -1;
}`,
  'laberinto:reset': `void resetPath() {
    for (int row = 0; row < 6; row++) {
        for (int column = 0; column < 6; column++) {
            path[row][column] = false;
        }
    }
}`,
  'sudoku:reset': `void resetBoard(int[][] initialBoard) {
    for (int row = 0; row < 9; row++) {
        for (int column = 0; column < 9; column++) {
            board[row][column] = initialBoard[row][column];
        }
    }
}`,
  'union-find:reset': `void resetSets() {
    int[] startingParents = {0, 0, 2, 2, 4, 4, 6, 6};
    size = startingParents.length;
    for (int value = 0; value < size; value++) {
        parent[value] = startingParents[value];
        rank[value] = 0;
    }
    for (int value = 0; value < size; value++) {
        int current = value;
        int depth = 0;
        while (parent[current] != current) {
            current = parent[current];
            depth++;
        }
        rank[current] = Math.max(rank[current], depth);
    }
}`,
  'merge-sort:sort': `void sort() {
    int[] help = new int[size];
    mergeSort(0, size - 1, help);
}`,
  'quick-sort:sort': `void sort() {
    quickSort(0, size - 1);
}`,
  'dijkstra:shortest-path': language => `int[] dijkstra(int[] map, int rows, int columns,
                       int start, int goal) {
    int total = rows * columns;
    int[] distance = new int[total];
    int[] previous = new int[total];
    boolean[] visited = new boolean[total];
    for (int i = 0; i < total; i++) {
        distance[i] = 999999; // ${language === 'en' ? 'infinity' : 'infinito'}
        previous[i] = -1;
    }
    distance[start] = 0;
    int[][] directions = {{-1,0},{0,1},{1,0},{0,-1}};

    for (int step = 0; step < total; step++) {
        int current = smallestDistance(distance, visited);
        if (current == -1) break;
        visited[current] = true;
        if (current == goal) break;

        int row = current / columns;
        int column = current % columns;
        for (int i = 0; i < 4; i++) {
            int nextRow = row + directions[i][0];
            int nextColumn = column + directions[i][1];
            if (nextRow < 0 || nextRow >= rows) continue;
            if (nextColumn < 0 || nextColumn >= columns) continue;

            int next = nextRow * columns + nextColumn;
            if (map[next] < 0 || visited[next]) continue;
            int newDistance = distance[current] + map[next];
            if (newDistance < distance[next]) {
                distance[next] = newDistance;
                previous[next] = current;
            }
        }
    }
    return reconstructPath(previous, start, goal);
}

int smallestDistance(int[] distance, boolean[] visited) {
    int best = -1;
    for (int i = 0; i < distance.length; i++) {
        if (!visited[i] && (best == -1 || distance[i] < distance[best])) {
            best = i;
        }
    }
    if (best != -1 && distance[best] == 999999) return -1;
    return best;
}

int[] reconstructPath(int[] previous, int start, int goal) {
    int length = 1;
    int current = goal;
    while (current != start && current != -1) {
        current = previous[current];
        length++;
    }
    if (current == -1) return new int[0];

    int[] path = new int[length];
    current = goal;
    for (int i = length - 1; i >= 0; i--) {
        path[i] = current;
        current = previous[current];
    }
    return path;
}`,
  'a-star:shortest-path': language => `int[] aStar(int[] map, int rows, int columns,
                    int start, int goal) {
    int total = rows * columns, minCost = minimumStepCost(map);
    int[] g = new int[total];       // ${language === 'en' ? 'cost so far' : 'costo recorrido'}
    int[] f = new int[total];       // g + ${language === 'en' ? 'heuristic' : 'heurística'}
    int[] previous = new int[total];
    boolean[] open = new boolean[total];
    boolean[] closed = new boolean[total];
    for (int i = 0; i < total; i++) {
        g[i] = 999999;
        f[i] = 999999;
        previous[i] = -1;
    }
    g[start] = 0;
    f[start] = heuristic(start, goal, columns, minCost);
    open[start] = true;
    int[][] directions = {{-1,0},{0,1},{1,0},{0,-1}};

    while (hasOpenCell(open)) {
        int current = smallestF(f, open);
        open[current] = false;
        closed[current] = true;
        if (current == goal) {
            return reconstructPath(previous, start, goal);
        }

        int row = current / columns;
        int column = current % columns;
        for (int i = 0; i < 4; i++) {
            int nextRow = row + directions[i][0];
            int nextColumn = column + directions[i][1];
            if (nextRow < 0 || nextRow >= rows) continue;
            if (nextColumn < 0 || nextColumn >= columns) continue;

            int next = nextRow * columns + nextColumn;
            if (map[next] < 0 || closed[next]) continue;
            int newG = g[current] + map[next];
            if (newG < g[next]) {
                previous[next] = current;
                g[next] = newG;
                f[next] = newG + heuristic(next, goal, columns, minCost);
                open[next] = true;
            }
        }
    }
    return new int[0]; // ${language === 'en' ? 'no path exists' : 'no existe una ruta'}
}

boolean hasOpenCell(boolean[] open) {
    for (int i = 0; i < open.length; i++) {
        if (open[i]) return true;
    }
    return false;
}

int smallestF(int[] f, boolean[] open) {
    int best = -1;
    for (int i = 0; i < f.length; i++) {
        if (open[i] && (best == -1 || f[i] < f[best])) best = i;
    }
    return best;
}

int minimumStepCost(int[] map) {
    int minimum = Integer.MAX_VALUE;
    for (int cost : map) {
        if (cost >= 0 && cost < minimum) minimum = cost;
    }
    return minimum == Integer.MAX_VALUE ? 0 : minimum;
}

int heuristic(int from, int goal, int columns, int minCost) {
    int fromRow = from / columns;
    int fromColumn = from % columns;
    int goalRow = goal / columns;
    int goalColumn = goal % columns;
    int vertical = fromRow > goalRow ? fromRow - goalRow : goalRow - fromRow;
    int horizontal = fromColumn > goalColumn ? fromColumn - goalColumn : goalColumn - fromColumn;
    return (vertical + horizontal) * minCost;
}

int[] reconstructPath(int[] previous, int start, int goal) {
    int length = 1;
    int current = goal;
    while (current != start && current != -1) {
        current = previous[current];
        length++;
    }
    if (current == -1) return new int[0];

    int[] path = new int[length];
    current = goal;
    for (int i = length - 1; i >= 0; i--) {
        path[i] = current;
        current = previous[current];
    }
    return path;
}`,
  'btree:sorted-add': `void insert(int value) {
    Node leaf = findLeaf(value);
    insertInOrder(leaf, value);

    if (leaf.keyCount > MAX_KEYS) {
        Node rightLeaf = splitLeaf(leaf);
        int separator = rightLeaf.keys[0];
        insertIntoParent(leaf, separator, rightLeaf);
    }
}`,
  'sudoku:solve': `boolean solveSudoku(int row, int column) {
    if (row == 9) return true; // base case: board completed
    if (column == 9) return solveSudoku(row + 1, 0);
    if (board[row][column] != 0) {
        return solveSudoku(row, column + 1);
    }

    for (int number = 1; number <= 9; number++) {
        if (isValid(row, column, number)) {
            board[row][column] = number; // choose
            if (solveSudoku(row, column + 1)) return true;
            board[row][column] = 0;      // undo: backtracking
        }
    }
    return false;
}

boolean isValid(int row, int column, int number) {
    for (int index = 0; index < 9; index++) {
        if (board[row][index] == number) return false;
        if (board[index][column] == number) return false;
    }

    int firstRow = (row / 3) * 3;
    int firstColumn = (column / 3) * 3;
    for (int r = firstRow; r < firstRow + 3; r++) {
        for (int c = firstColumn; c < firstColumn + 3; c++) {
            if (board[r][c] == number) return false;
        }
    }
    return true;
}`,
  'sudoku:step-solution': `boolean tryCell(int row, int column) {
    for (int number = 1; number <= 9; number++) {
        if (isValid(row, column, number)) {
            board[row][column] = number; // try a number
            if (solveSudoku(row, column + 1)) {
                return true;
            }
            board[row][column] = 0;      // it failed: undo it
        }
    }
    return false;
}

boolean isValid(int row, int column, int number) {
    for (int index = 0; index < 9; index++) {
        if (board[row][index] == number) return false;
        if (board[index][column] == number) return false;
    }
    int firstRow = (row / 3) * 3;
    int firstColumn = (column / 3) * 3;
    for (int r = firstRow; r < firstRow + 3; r++) {
        for (int c = firstColumn; c < firstColumn + 3; c++) {
            if (board[r][c] == number) return false;
        }
    }
    return true;
}`,
  'queens:solve': `int size;
int[] queens;

boolean solveQueens(int boardSize) {
    size = boardSize;
    queens = new int[size];
    for (int row = 0; row < size; row++) {
        queens[row] = -1; // this row has no queen yet
    }
    return placeQueen(0);
}

boolean placeQueen(int row) {
    if (row == size) return true; // base case

    for (int column = 0; column < size; column++) {
        if (isSafe(row, column)) {
            queens[row] = column; // choose
            if (placeQueen(row + 1)) return true; // recursion
            queens[row] = -1;     // undo: backtracking
        }
    }
    return false;
}

boolean isSafe(int row, int column) {
    for (int previousRow = 0; previousRow < row; previousRow++) {
        int previousColumn = queens[previousRow];
        if (previousColumn == column) return false; // same column
        int rowDistance = row - previousRow;
        int columnDistance = Math.abs(column - previousColumn);
        if (rowDistance == columnDistance) return false; // diagonal
    }
    return true;
}`,
  'queens:step-solution': `int size;
int[] queens;

boolean solveQueens(int boardSize) {
    size = boardSize;
    queens = new int[size];
    for (int row = 0; row < size; row++) {
        queens[row] = -1;
    }
    return placeQueen(0);
}

boolean placeQueen(int row) {
    if (row == size) return true;

    for (int column = 0; column < size; column++) {
        if (isSafe(row, column)) {
            queens[row] = column;
            if (placeQueen(row + 1)) return true;
            queens[row] = -1; // backtracking
        }
    }
    return false;
}

boolean isSafe(int row, int column) {
    for (int previousRow = 0; previousRow < row; previousRow++) {
        int previousColumn = queens[previousRow];
        if (previousColumn == column) return false;
        int rowDistance = row - previousRow;
        int columnDistance = Math.abs(column - previousColumn);
        if (rowDistance == columnDistance) return false;
    }
    return true;
}`,
  'maze:solve': `boolean solveMaze(int row, int column) {
    if (!isFree(row, column)) return false;

    path[row][column] = true; // choose this cell
    if (isExit(row, column)) return true; // base case
    if (solveMaze(row, column + 1)) return true;
    if (solveMaze(row + 1, column)) return true;
    if (solveMaze(row, column - 1)) return true;
    if (solveMaze(row - 1, column)) return true;

    path[row][column] = false; // dead end: backtracking
    return false;
}

boolean isFree(int row, int column) {
    if (row < 0 || row >= 6 || column < 0 || column >= 6) return false;
    return maze[row][column] == 0 && !path[row][column];
}

boolean isExit(int row, int column) {
    return row == 5 && column == 5;
}`,
  'maze:step-solution': `boolean solveMaze(int row, int column) {
    if (!isFree(row, column)) return false;
    path[row][column] = true;
    if (isExit(row, column)) return true;
    if (solveMaze(row, column + 1)) return true;
    if (solveMaze(row + 1, column)) return true;
    if (solveMaze(row, column - 1)) return true;
    if (solveMaze(row - 1, column)) return true;
    path[row][column] = false; // backtracking
    return false;
}

boolean isFree(int row, int column) {
    if (row < 0 || row >= 6 || column < 0 || column >= 6) return false;
    return maze[row][column] == 0 && !path[row][column];
}

boolean isExit(int row, int column) {
    return row == 5 && column == 5;
}`,
  'heap:peek': `int root() {
    return heap[0];
}`,
  'fibonacci-heap:heap-add': `void insertMinimum(int value) {
    values[size] = value;
    size++;
    for (int i = size - 1; i > 0 && values[i] < values[i - 1]; i--) {
        int temp = values[i];
        values[i] = values[i - 1];
        values[i - 1] = temp;
    }
}`,
  'fibonacci-heap:heap-extract': `int extractMinimum() {
    int minimum = values[0];
    for (int i = 0; i < size - 1; i++) {
        values[i] = values[i + 1];
    }
    size--;
    return minimum;
}`,
  'math:calculate:factorial': `int factorial(int number) {
    if (number < 0 || number > 10) throw new IllegalArgumentException("Use a number from 0 to 10");
    if (number <= 1) return 1;
    int smaller = factorial(number - 1);
    return number * smaller;
}`,
  'list:add-start': `Node addAtStart(Node head, int value) {
    Node newNode = new Node(value);
    newNode.next = head;
    return newNode;
}`,
  'list:add-end': `void addAtEnd(Node head, int value) {
    Node current = head;
    while (current.next != null) {
        current = current.next;
    }
    current.next = new Node(value);
}`,
  'list:find': `Node find(Node head, int target) {
    Node current = head;
    while (current != null) {
        if (current.value == target) return current;
        current = current.next;
    }
    return null;
}`,
  'tree:find': `Node search(Node node, int target) {
    if (node == null || node.value == target) return node;
    if (target < node.value) return search(node.left, target);
    return search(node.right, target);
}`,
  'tree:remove-value': `Node remove(Node node, int target) {
    if (node == null) return null;
    if (target < node.value) node.left = remove(node.left, target);
    else if (target > node.value) node.right = remove(node.right, target);
    else if (node.left == null) return node.right;
    else if (node.right == null) return node.left;
    return node;
}`,
};

const commonHelpers = {
  removeAtIndex: `void removeAtIndex(int index) {
    for (int i = index; i < size - 1; i++) {
        values[i] = values[i + 1];
    }
    size--;
}`,
  findNode: `TrieNode findNode(String word) {
    TrieNode current = root;
    for (int i = 0; i < word.length(); i++) {
        int letter = word.charAt(i) - 'A';
        if (current.children[letter] == null) return null;
        current = current.children[letter];
    }
    return current;
}`,
  findRoot: `int findRoot(int value) {
    if (parent[value] != value) parent[value] = findRoot(parent[value]);
    return parent[value];
}`,
  removeOldest: `void removeOldest() {
    for (int i = 0; i < size - 1; i++) {
        keys[i] = keys[i + 1];
        values[i] = values[i + 1];
    }
    size--;
}`,
  simpleHash: `int simpleHash(String text) {
    int hash = 7;
    byte[] bytes = text.getBytes(java.nio.charset.StandardCharsets.UTF_8);
    for (int i = 0; i < bytes.length; i++) {
        hash = hash * 31 + (bytes[i] & 0xff);
    }
    return hash;
}`,
  findLeaf: `Node findLeaf(int value) {
    Node current = root;
    while (!current.isLeaf) {
        int child = 0;
        while (child < current.keyCount
                && value > current.keys[child]) {
            child++;
        }
        current = current.children[child];
    }
    return current;
}`,
  insertInOrder: `void insertInOrder(Node node, int value) {
    int index = node.keyCount;
    while (index > 0 && node.keys[index - 1] > value) {
        node.keys[index] = node.keys[index - 1];
        index--;
    }
    node.keys[index] = value;
    node.keyCount++;
}`,
  splitLeaf: `Node splitLeaf(Node leaf) {
    Node right = new Node();
    right.isLeaf = true;
    int middle = leaf.keyCount / 2;

    for (int i = middle; i < leaf.keyCount; i++) {
        right.keys[right.keyCount] = leaf.keys[i];
        right.keyCount++;
    }
    leaf.keyCount = middle;
    right.next = leaf.next;
    leaf.next = right;
    return right;
}`,
  insertIntoParent: `void insertIntoParent(Node left, int separator, Node right) {
    if (left == root) {
        Node newRoot = new Node();
        newRoot.keys[0] = separator;
        newRoot.keyCount = 1;
        newRoot.children[0] = left;
        newRoot.children[1] = right;
        newRoot.isLeaf = false;
        root = newRoot;
        return;
    }

    Node parent = left.parent;
    insertInOrder(parent, separator);
    right.parent = parent;
}`,
  solveSudoku: `boolean solveSudoku(int row, int column) {
    if (row == 9) return true;
    if (column == 9) return solveSudoku(row + 1, 0);
    if (board[row][column] != 0) {
        return solveSudoku(row, column + 1);
    }

    for (int number = 1; number <= 9; number++) {
        if (isValid(row, column, number)) {
            board[row][column] = number;
            if (solveSudoku(row, column + 1)) return true;
            board[row][column] = 0;
        }
    }
    return false;
}`,
};

const contextualHelpers = {
  avl: {
    height: `int height(Node node) {
    if (node == null) return 0;
    return node.height;
}`,
  },
  heap: {
    heapifyDown: `void heapifyDown(int index) {
    while (true) {
        int left = index * 2 + 1;
        int right = index * 2 + 2;
        int largest = index;

        if (left < size && heap[left] > heap[largest]) {
            largest = left;
        }
        if (right < size && heap[right] > heap[largest]) {
            largest = right;
        }
        if (largest == index) {
            break;
        }

        int temp = heap[index];
        heap[index] = heap[largest];
        heap[largest] = temp;
        index = largest;
    }
}`,
    swap: `void swap(int first, int second) {
    int temporary = heap[first];
    heap[first] = heap[second];
    heap[second] = temporary;
}`,
  },
  'quick-sort': {
    quickSort: `void quickSort(int low, int high) {
    if (low >= high) {
        return;
    }

    int pivotIndex = partition(low, high);
    quickSort(low, pivotIndex - 1);
    quickSort(pivotIndex + 1, high);
}`,
    partition: `int partition(int low, int high) {
    int pivot = values[high];
    int smaller = low - 1;

    for (int current = low; current < high; current++) {
        if (values[current] <= pivot) {
            smaller++;
            swap(smaller, current);
        }
    }

    swap(smaller + 1, high);
    return smaller + 1;
}`,
    swap: `void swap(int first, int second) {
    int temporary = values[first];
    values[first] = values[second];
    values[second] = temporary;
}`,
  },
  'merge-sort': {
    mergeSort: `void mergeSort(int left, int right, int[] help) {
    if (left >= right) {
        return;
    }

    int middle = (left + right) / 2;
    mergeSort(left, middle, help);
    mergeSort(middle + 1, right, help);
    merge(left, middle, right, help);
}`,
    merge: `void merge(int left, int middle, int right, int[] help) {
    int i = left;
    int j = middle + 1;
    int k = left;

    while (i <= middle && j <= right) {
        if (values[i] <= values[j]) {
            help[k] = values[i];
            i++;
        } else {
            help[k] = values[j];
            j++;
        }
        k++;
    }

    while (i <= middle) {
        help[k] = values[i];
        i++;
        k++;
    }
    while (j <= right) {
        help[k] = values[j];
        j++;
        k++;
    }

    for (int index = left; index <= right; index++) {
        values[index] = help[index];
    }
}`,
  },
  'fibonacci-heap': {
    addToRootList: `void addToRootList(Node node) {
    if (minimum == null) {
        node.next = node;
        node.previous = node;
        minimum = node;
        return;
    }
    node.next = minimum.next;
    node.previous = minimum;
    minimum.next.previous = node;
    minimum.next = node;
}`,
  },
  'bplus-tree': {
    findFirstLeaf: `Leaf findFirstLeaf() {
    Node current = root;
    while (!current.isLeaf) {
        current = current.children[0];
    }
    return (Leaf) current;
}`,
  },
  'bstar-tree': {
    redistribute: `void redistribute(Node full, Node sibling) {
    int moved = full.keys[full.keyCount - 1];
    full.keyCount--;

    for (int i = sibling.keyCount; i > 0; i--) {
        sibling.keys[i] = sibling.keys[i - 1];
    }
    sibling.keys[0] = moved;
    sibling.keyCount++;
}`,
    splitTwoNodesIntoThree: `void splitTwoNodesIntoThree(Node left, Node right) {
    Node middle = new Node();
    int value = right.keys[0];
    middle.keys[0] = value;
    middle.keyCount = 1;

    for (int i = 0; i < right.keyCount - 1; i++) {
        right.keys[i] = right.keys[i + 1];
    }
    right.keyCount--;
}`,
  },
  'a-star': {
    heuristic: `int heuristic(int from, int goal, int columns) {
    int fromRow = from / columns;
    int fromColumn = from % columns;
    int goalRow = goal / columns;
    int goalColumn = goal % columns;
    return Math.abs(fromRow - goalRow)
            + Math.abs(fromColumn - goalColumn);
}`,
  },
  kruskal: {
    find: `int find(int value) {
    while (parent[value] != value) {
        value = parent[value];
    }
    return value;
}`,
  },
  laberinto: {
    isFree: `boolean isFree(int row, int column) {
    if (row < 0 || row >= 6) return false;
    if (column < 0 || column >= 6) return false;
    return maze[row][column] == 0 && !path[row][column];
}`,
    isExit: `boolean isExit(int row, int column) {
    return row == 5 && column == 5;
}`,
  },
  sudoku: {
    isValid: `boolean isValid(int row, int column, int number) {
    for (int index = 0; index < 9; index++) {
        if (board[row][index] == number) return false;
        if (board[index][column] == number) return false;
    }

    int firstRow = (row / 3) * 3;
    int firstColumn = (column / 3) * 3;
    for (int r = firstRow; r < firstRow + 3; r++) {
        for (int c = firstColumn; c < firstColumn + 3; c++) {
            if (board[r][c] == number) return false;
        }
    }
    return true;
}`,
    solveNext: `boolean solveNext(int row, int column) {
    if (column == 8) return solveSudoku(row + 1, 0);
    return solveSudoku(row, column + 1);
}`,
  },
  'lru-cache': {
    removeFromList: `void removeFromList(Node node) {
    if (node.prev != null) node.prev.next = node.next;
    if (node.next != null) node.next.prev = node.prev;
    if (node == head) head = node.next;
    if (node == tail) tail = node.prev;
}`,
  },
};

const arrayJava = {
  'add-start': `int[] addAtStart(int[] values, int value) {
    int n = values.length;
    int[] result = new int[n + 1];

    for (int i = 0; i < n; i++) {
        result[i + 1] = values[i];
    }

    result[0] = value;
    return result;
}`,
  'add-end': `int[] addAtEnd(int[] values, int value) {
    int n = values.length;
    int[] result = new int[n + 1];

    for (int i = 0; i < n; i++) {
        result[i] = values[i];
    }

    result[n] = value;
    return result;
}`,
  'add-index': `int[] addAtIndex(int[] values, int value, int index) {
    int n = values.length;
    if (index < 0 || index > n) {
        return values;
    }

    int[] result = new int[n + 1];
    for (int i = 0; i < n; i++) {
        int destination = i;
        if (i >= index) {
            destination = i + 1;
        }
        result[destination] = values[i];
    }

    result[index] = value;
    return result;
}`,
  'set-index': `boolean updateAtIndex(int[] values, int value, int index) {
    int n = values.length;
    if (index < 0 || index >= n) {
        return false;
    }

    values[index] = value;
    return true;
}`,
  'remove-start': `int[] removeFromStart(int[] values) {
    int n = values.length;
    if (n == 0) {
        return values;
    }

    int[] result = new int[n - 1];
    for (int i = 0; i < n - 1; i++) {
        result[i] = values[i + 1];
    }
    return result;
}`,
  'remove-end': `int[] removeFromEnd(int[] values) {
    int n = values.length;
    if (n == 0) {
        return values;
    }

    int[] result = new int[n - 1];
    for (int i = 0; i < n - 1; i++) {
        result[i] = values[i];
    }
    return result;
}`,
  'remove-index': `int[] removeAtIndex(int[] values, int index) {
    int n = values.length;
    if (index < 0 || index >= n) {
        return values;
    }

    int[] result = new int[n - 1];
    for (int i = 0; i < n - 1; i++) {
        int source = i;
        if (i >= index) {
            source = i + 1;
        }
        result[i] = values[source];
    }
    return result;
}`,
};

function definedMethods(source) {
  return new Set(
    [...source.matchAll(/(?:^|\n)\s*(?:(?:public|private|protected|static|final)\s+)*(?:[\w<>\[\],?]+\s+)+([A-Za-z_]\w*)\s*\([^;{}]*\)\s*\{/g)]
      .map(match => match[1]),
  );
}

function calledMethods(source) {
  const languageWords = new Set(['if', 'for', 'while', 'switch', 'catch', 'return', 'new', 'throw', 'super', 'this']);
  const classNames = new Set([...source.matchAll(/\bclass\s+([A-Za-z_]\w*)/g)].map(match => match[1]));
  const calls = new Set();
  const cleanSource = source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  for (const match of cleanSource.matchAll(/\b([A-Za-z_]\w*)\s*\(/g)) {
    const name = match[1];
    const prefix = cleanSource.slice(Math.max(0, match.index - 6), match.index);
    if (languageWords.has(name) || classNames.has(name) || cleanSource[match.index - 1] === '.' || /\bnew\s+$/.test(prefix)) continue;
    calls.add(name);
  }
  return calls;
}

export function completeJavaSnippet(source, contextId = '') {
  let completed = source.trim();
  const appended = new Set();

  while (true) {
    const definitions = definedMethods(completed);
    const missing = [...calledMethods(completed)].filter(name => !definitions.has(name) && !appended.has(name));
    const method = missing.find(name => contextualHelpers[contextId]?.[name] || commonHelpers[name]);
    if (!method) break;

    const helper = contextualHelpers[contextId]?.[method] ?? commonHelpers[method];
    completed += `\n\n// Método auxiliar utilizado arriba: ${method}\n${helper}`;
    appended.add(method);
  }
  return completed;
}

export function getBeginnerJava(algorithm, actionId, language = 'es') {
  const group = operationGroup(algorithm);
  let source;
  const sparseMatrixSource = algorithm.id === 'matriz-dispersa'
    ? getSparseMatrixJava(actionId)
    : null;
  const denseMatrixSource = sparseMatrixSource ? null : algorithm.id === 'matriz' ? getDenseMatrixJava(actionId) : null;
  const polynomialSource = sparseMatrixSource || denseMatrixSource ? null : algorithm.id === 'polinomios' ? getPolynomialJava(actionId) : null;
  const generalizedListSource = sparseMatrixSource || denseMatrixSource || polynomialSource ? null : algorithm.id === 'listas-generalizadas' ? getGeneralizedListJava(actionId) : null;
  const sortingSource = sparseMatrixSource || denseMatrixSource || polynomialSource || generalizedListSource ? null : getSortingJava(algorithm.id, actionId);
  const fibonacciSource = algorithm.id === 'fibonacci-heap' ? getFibonacciHeapJava(actionId, language) : null;
  const specializedSource = sparseMatrixSource || denseMatrixSource || polynomialSource || generalizedListSource || sortingSource ? null : getSpecializedJava(algorithm.id, actionId, algorithm.values, algorithm.hashTable, language);
  const graphSource = sparseMatrixSource || denseMatrixSource || polynomialSource || generalizedListSource || sortingSource || specializedSource ? null : getGraphJava(algorithm.id, actionId);
  const astSource = sparseMatrixSource || denseMatrixSource || polynomialSource || generalizedListSource || graphSource ? null : algorithm.id === 'ast' ? getAstJava(actionId) : null;
  const linearSource = sparseMatrixSource || denseMatrixSource || polynomialSource || generalizedListSource || graphSource || astSource ? null : getLinearJava(algorithm.id, actionId);
  const treeSource = sparseMatrixSource || denseMatrixSource || polynomialSource || generalizedListSource || graphSource || astSource || linearSource ? null : getTreeJava(algorithm.id, actionId);
  if (fibonacciSource) {
    source = fibonacciSource;
  } else if (sparseMatrixSource) {
    source = sparseMatrixSource;
  } else if (denseMatrixSource) {
    source = denseMatrixSource;
  } else if (polynomialSource) {
    source = polynomialSource;
  } else if (generalizedListSource) {
    source = generalizedListSource;
  } else if (sortingSource) {
    source = sortingSource;
  } else if (specializedSource) {
    source = specializedSource;
  } else if (graphSource) {
    source = graphSource;
  } else if (astSource) {
    source = astSource;
  } else if (linearSource) {
    source = linearSource;
  } else if (treeSource) {
    source = treeSource;
  } else if (algorithm.id === 'array') {
    source = arrayJava[actionId] ?? basic[actionId];
  } else if (algorithm.id === 'trie' && actionId === 'clear') {
    source = `void clear() {
    root = new TrieNode();
}`;
  } else if (algorithm.id === 'factorial' && actionId === 'calculate') {
    source = special['math:calculate:factorial'];
  } else if (algorithm.id === 'sudoku' && actionId === 'step-solution') {
    source = special['sudoku:solve'];
  } else {
    source = special[`${algorithm.id}:${actionId}`] ?? special[`${group}:${actionId}`] ?? basic[actionId] ?? `void operation() {
    // Follow the visual steps.
}`;
  }
  if (typeof source === 'function') source = source(language);
  return seedCurrentExample(seedLinearExample(makeJavaStandalone(completeJavaSnippet(source, algorithm.id), algorithm.id, algorithm.values), algorithm), algorithm);
}
