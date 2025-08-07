class Node {
    constructor(data) {
        this.data = data
        this.left = null
        this.right = null
        this.inorderList = []
    }
}

class Tree {
    constructor(arr) {
        const sortedArray = [...new Set(arr)].sort((a, b) => a - b);
        this.root = this.buildTree(sortedArray);
    }


    buildTree(arr) {
        if (arr.length === 0) return null;
        const mid = Math.floor(arr.length / 2)
        const node = new Node(arr[mid])
        node.left = this.buildTree(arr.slice(0, mid))
        node.right = this.buildTree(arr.slice(mid + 1))

        return node
    }

    // Функция для отображения дерева
    prettyPrint(node, prefix = '', isLeft = true) {
        if (node === null) {
            return;
        }
        if (node.right !== null) {
            this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        }
        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
        if (node.left !== null) {
            this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
        }
    };

    // Функция вставки элемента
    insert(key, node = this.root) {
        if (node === null) return new Node(key);

        if (key < node.data) {
            node.left = this.insert(key, node.left)
        } else if (key > node.data) {
            node.right = this.insert(key, node.right);
        }

        return node;
    }

    minValue(node) {
        let min = node.data;
        while (node.left != null) {
            min = node.left.data;
            node = node.left;
        }
        return min;
    }

    // Функция удаления элемента
    deleteItem(data, root = this.root) {
        if (root === null) return root;

        if (data < root.data) {
            root.left = this.deleteItem(data, root.left)
        } else if (data > root.data) {
            root.right = this.deleteItem(data, root.right)
        } else {
            if (root.left == null) {
                return root.right
            }
            if (root.right == null) {
                return root.left
            }

            root.data = this.minValue(root.right)
            root.right = this.deleteItem(root.data, root.right)
        }

        return root;
    }

    // Возвращает узел с заданным значением
    find(data, root = this.root) {
        if (data == root.data || root == null) return root;

        if (data < root.data) {
            return this.find(data, root.left);
        } else if (data > root.data) {
            return this.find(data, root.right)
        }
    }

    levelOrder(callback) {
        if (typeof callback !== "function") throw new Error('Callback required!');

        const queue = [];
        if (this.root !== null) queue.push(this.root);

        while (queue.length > 0) {
            const node = queue.shift();
            callback(node);
            if (node.left !== null) queue.push(node.left);
            if (node.right !== null) queue.push(node.right);
        }
    }

    preOrder(callback) {
        if (typeof callback !== "function") throw new Error('Callback required!');

        function traverse(node) {
            if (node === null) return;
            callback(node);
            traverse(node.left);
            traverse(node.right);
        }
        traverse(this.root)
    }

    inOrder(callback) {
        if (typeof callback !== "function") throw new Error('Callback required!');

        function traverse(node) {
            if (node === null) return;
            traverse(node.left);
            callback(node);
            traverse(node.right);
        }
        traverse(this.root)

    }

    postOrder(callback) {
        if (typeof callback !== "function") throw new Error('Callback required!');

        function traverse(node) {
            if (node === null) return;
            traverse(node.left);
            traverse(node.right);
            callback(node);
        }
        traverse(this.root)

    }

    height(node) {
        if (node === null) return 0;

        const leftHeigth = this.height(node.left);
        const rightHeigth = this.height(node.right);

        return Math.max(leftHeigth, rightHeigth) + 1;
    }

    depth(node, root = this.root) {
        if (root === null) return -1;

        if (root.data === node) return 0;

        if (node < root.data) {
            const leftDepth = this.depth(node, root.left);
            return leftDepth === -1 ? -1 : leftDepth + 1;
        }

        const rightDepth = this.depth(node, root.right);
        return rightDepth === -1 ? -1 : rightDepth + 1;
    }

    isBalanced(node) {
        if (node === null) {
            return { balanced: true, height: 0 };
        }

        const leftResult = this.isBalanced(node.left);
        const rightResult = this.isBalanced(node.right);

        const balanced = leftResult.balanced && rightResult.balanced &&
            Math.abs(leftResult.height - rightResult.height) <= 1;

        const height = Math.max(leftResult.height, rightResult.height) + 1;

        if (!balanced) {
            console.log("Дерево не сбалансировано");
        } else if (node === this.root) {
            console.log("Дерево сбалансировано");
        }

        return { balanced, height };
    }
}




const array = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const tree = new Tree(array);

function log(v) {
    console.log(v);
}

// tree.insert();
// tree.deleteItem();
tree.prettyPrint(tree.root);
// console.log(tree.find(4));
// tree.levelOrder(log)
// tree.preOrder(log)
// console.log(tree.height(tree.root));
// console.log(tree.depth(1));
tree.isBalanced(tree.root);




