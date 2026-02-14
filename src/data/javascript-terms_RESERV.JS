export const javascriptTerms = [
  {
    name: 'array.at(index)',
    description:
      'Метод at() возвращает элемент массива по указанному индексу. Он принимает значение индекса и возвращает соответствующий элемент массива. При передаче отрицательного индекса он вернёт элемент с конца массива.',
    params: [
      {
        name: 'index',
        description:
          'Целое число, представляющее позицию индекса элемента, который будет возвращён. Может быть положительным или отрицательным числом. Отрицательные значения указывают на индексы с конца массива.'
      }
    ],
    example:
      "const fruits = ['apple', 'banana', 'orange'];\nconsole.log(fruits.at(0)); // 'apple'\nconsole.log(fruits.at(-1)); // 'orange'"
  },
  {
    name: 'array.concat(...items)',
    description:
      'Метод concat() используется для объединения двух или более массивов. Он не изменяет существующие массивы, а возвращает новый массив, содержащий элементы из этого массива, за которыми следуют элементы из других массивов.',
    params: [
      {
        name: '...items',
        description:
          'Элементы для объединения с целевым массивом. Если не указаны, то возвращается поверхностная копия оригинального массива. Может быть любым количеством массивов или значений.'
      }
    ],
    example:
      "const arr1 = ['a', 'b', 'c'];\nconst arr2 = ['d', 'e', 'f'];\nconst newArr = arr1.concat(arr2);\nconsole.log(newArr); // ['a', 'b', 'c', 'd', 'e', 'f']"
  },
  {
    name: 'array.copyWithin(target, start, end)',
    description:
      'Метод copyWithin() копирует часть массива в другую его часть, не изменяя длину массива. Он копирует элементы массива в новую позицию внутри массива, начиная с индекса start до индекса end (не включая end), и помещает их в позицию target.',
    params: [
      {
        name: 'target',
        description:
          'Целевой индекс, по которому будут скопированы элементы. Если значение отрицательное, отсчет начинается с конца массива. Если target >= arr.length, ничего не копируется.'
      },
      {
        name: 'start',
        description:
          'Индекс начала копирования. По умолчанию равен 0. Если значение отрицательное, отсчет начинается с конца массива. Если start >= arr.length, ничего не копируется.'
      },
      {
        name: 'end',
        description:
          'Индекс окончания копирования (не включая этот элемент). По умолчанию равен arr.length. Если значение отрицательное, отсчет начинается с конца массива.'
      }
    ],
    example:
      'const arr = [1, 2, 3, 4, 5];\narr.copyWithin(0, 3, 4);\nconsole.log(arr); // [4, 2, 3, 4, 5]'
  },
  {
    name: 'array.entries()',
    description:
      'Метод entries() возвращает новый объект Array Iterator, который содержит пары ключ/значение для каждого индекса в массиве. Каждый элемент итератора представляет собой массив из двух элементов: индекса и значения.',
    params: [],
    example:
      "const arr = ['a', 'b', 'c'];\nconst iterator = arr.entries();\n\nfor (const entry of iterator) {\n  console.log(entry); // [0, 'a'], [1, 'b'], [2, 'c']\n}"
  },
  {
    name: 'array.every(callback(element, index, array), thisArg)',
    description:
      'Метод every() проверяет, удовлетворяют ли все элементы массива условию, определенному в передаваемой функции. Он возвращает true, если все элементы удовлетворяют условию, иначе false.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива. Функция принимает три аргумента: element (текущий обрабатываемый элемент), index (индекс текущего обрабатываемого элемента), array (массив, для которого вызывается метод every()).'
      },
      {
        name: 'thisArg',
        description:
          'Необязательный параметр. Значение, используемое в качестве this при выполнении callback-функции.'
      }
    ],
    example:
      'const numbers = [1, 2, 3, 4, 5];\nconst allPositive = numbers.every(num => num > 0);\nconsole.log(allPositive); // true\n\nconst mixedNumbers = [1, 2, -3, 4, 5];\nconst allPositive2 = mixedNumbers.every(num => num > 0);\nconsole.log(allPositive2); // false'
  },
  {
    name: 'array.fill(value, start, end)',
    description:
      'Метод fill() заполняет все элементы массива от начального индекса до конечного индекса (не включая его) статическим значением. Если начальный и/или конечный индекс не указаны, используются начальные и/или конечные индексы массива.',
    params: [
      {
        name: 'value',
        description: 'Значение, которым будут заполнены элементы массива.'
      },
      {
        name: 'start',
        description:
          'Начальный индекс, с которого начинается заполнение. По умолчанию равен 0. Если отрицательный, отсчет начинается с конца массива.'
      },
      {
        name: 'end',
        description:
          'Конечный индекс (не включая его), которым заканчивается заполнение. По умолчанию равен длине массива. Если отрицательный, отсчет начинается с конца массива.'
      }
    ],
    example:
      'const arr = [1, 2, 3, 4, 5];\narr.fill(0, 2, 4);\nconsole.log(arr); // [1, 2, 0, 0, 5]'
  },
  {
    name: 'array.filter(callback(element, index, array), thisArg)',
    description:
      'Метод filter() создает новый массив со всеми элементами, которые прошли проверку, реализованную в переданной функции. Он не изменяет исходный массив.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива. Должна вернуть true для сохранения элемента в результирующем массиве, или false для его исключения. Принимает три аргумента: element (текущий обрабатываемый элемент), index (индекс текущего обрабатываемого элемента), array (массив, для которого вызывается метод filter().'
      },
      {
        name: 'thisArg',
        description:
          'Необязательный параметр. Значение, используемое в качестве this при выполнении callback-функции.'
      }
    ],
    example:
      'const numbers = [1, 2, 3, 4, 5, 6];\nconst evenNumbers = numbers.filter(num => num % 2 === 0);\nconsole.log(evenNumbers); // [2, 4, 6]'
  },
  {
    name: 'array.find(callback(element, index, array), thisArg)',
    description:
      'Метод find() возвращает значение первого найденного в массиве элемента, которое удовлетворяет условию переданной функции. Если ни один элемент не удовлетворяет условию, возвращается undefined.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива. Должна вернуть true для элемента, который удовлетворяет условию. Принимает три аргумента: element (текущий обрабатываемый элемент), index (индекс текущего обрабатываемого элемента), array (массив, для которого вызывается метод find().'
      },
      {
        name: 'thisArg',
        description:
          'Необязательный параметр. Значение, используемое в качестве this при выполнении callback-функции.'
      }
    ],
    example:
      'const numbers = [1, 2, 3, 4, 5];\nconst found = numbers.find(num => num > 3);\nconsole.log(found); // 4\n\nconst notFound = numbers.find(num => num > 10);\nconsole.log(notFound); // undefined'
  },
  {
    name: 'array.findIndex(callback(element, index, array), thisArg)',
    description:
      'Метод findIndex() возвращает индекс первого элемента в массиве, который удовлетворяет условию переданной функции. Если ни один элемент не удовлетворяет условию, возвращается -1.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива. Должна вернуть true для элемента, который удовлетворяет условию. Принимает три аргумента: element (текущий обрабатываемый элемент), index (индекс текущего обрабатываемого элемента), array (массив, для которого вызывается метод findIndex().'
      },
      {
        name: 'thisArg',
        description:
          'Необязательный параметр. Значение, используемое в качестве this при выполнении callback-функции.'
      }
    ],
    example:
      'const numbers = [1, 2, 3, 4, 5];\nconst index = numbers.findIndex(num => num === 3);\nconsole.log(index); // 2\n\nconst notFound = numbers.findIndex(num => num === 10);\nconsole.log(notFound); // -1'
  },
  {
    name: 'array.findLast(callback(element, index, array), thisArg)',
    description:
      'Метод findLast() возвращает значение последнего найденного в массиве элемента, которое удовлетворяет условию переданной функции. Если ни один элемент не удовлетворяет условию, возвращается undefined. Этот метод был добавлен в ES2023.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива в обратном порядке. Должна вернуть true для элемента, который удовлетворяет условию. Принимает три аргумента: element (текущий обрабатываемый элемент), index (индекс текущего обрабатываемого элемента), array (массив, для которого вызывается метод findLast().'
      },
      {
        name: 'thisArg',
        description:
          'Необязательный параметр. Значение, используемое в качестве this при выполнении callback-функции.'
      }
    ],
    example:
      'const numbers = [1, 2, 3, 4, 5, 4, 3];\nconst found = numbers.findLast(num => num > 3);\nconsole.log(found); // 4 (последнее значение больше 3)\n\nconst notFound = numbers.findLast(num => num > 10);\nconsole.log(notFound); // undefined'
  },
  {
    name: 'array.findLastIndex(callback(element, index, array), thisArg)',
    description:
      'Метод findLastIndex() возвращает индекс последнего элемента в массиве, который удовлетворяет условию переданной функции. Если ни один элемент не удовлетворяет условию, возвращается -1. Этот метод был добавлен в ES2023.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива в обратном порядке. Должна вернуть true для элемента, который удовлетворяет условию. Принимает три аргумента: element (текущий обрабатываемый элемент), index (индекс текущего обрабатываемого элемента), array (массив, для которого вызывается метод findLastIndex().'
      },
      {
        name: 'thisArg',
        description:
          'Необязательный параметр. Значение, используемое в качестве this при выполнении callback-функции.'
      }
    ],
    example:
      'const numbers = [1, 2, 3, 4, 5, 4, 3];\nconst index = numbers.findLastIndex(num => num === 4);\nconsole.log(index); // 5 (индекс последнего элемента со значением 4)\n\nconst notFound = numbers.findLastIndex(num => num === 10);\nconsole.log(notFound); // -1'
  },
  {
    name: 'array.flat(depth)',
    description:
      'Метод flat() создает новый массив, в котором все элементы вложенных подмассивов рекурсивно объединяются до указанной глубины. Он позволяет преобразовать многомерный массив в одномерный или уменьшить его размерность.',
    params: [
      {
        name: 'depth',
        description:
          'Необязательный параметр. Указывает, на какую глубину вложенности следует разглаживать массив. По умолчанию равен 1. Для полного разглаживания всех уровней вложенности можно использовать Number.POSITIVE_INFINITY.'
      }
    ],
    example:
      'const arr = [1, [2, [3, [4]], 5]];\nconst flattened1 = arr.flat();\nconsole.log(flattened1); // [1, 2, [3, [4]], 5]\n\nconst flattened2 = arr.flat(2);\nconsole.log(flattened2); // [1, 2, 3, [4], 5]\n\nconst flattened3 = arr.flat(Infinity);\nconsole.log(flattened3); // [1, 2, 3, 4, 5]'
  },
  {
    name: 'array.flatMap(callback(element, index, array), thisArg)',
    description:
      'Метод flatMap() сначала применяет функцию к каждому элементу массива, а затем разглаживает результат на глубину 1. Это эквивалентно вызову map(), за которым следует вызов flat() с глубиной 1, но немного более эффективно.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива. Она может вернуть одно значение или массив значений. Функция принимает три аргумента: element (текущий обрабатываемый элемент), index (индекс текущего обрабатываемого элемента), array (массив, для которого вызывается метод flatMap()).'
      },
      {
        name: 'thisArg',
        description:
          'Необязательный параметр. Значение, используемое в качестве this при выполнении callback-функции.'
      }
    ],
    example:
      "const arr1 = [1, 2, 3];\nconst doubledAndFlat = arr1.flatMap(x => [x, x * 2]);\nconsole.log(doubledAndFlat); // [1, 2, 2, 4, 3, 6]\n\nconst arr2 = ['hello world', 'foo bar'];\nconst splitAndFlat = arr2.flatMap(str => str.split(' '));\nconsole.log(splitAndFlat); // ['hello', 'world', 'foo', 'bar']"
  },
  {
    name: 'array.forEach(callback(element, index, array), thisArg)',
    description:
      'Метод forEach() вызывает предоставленную функцию один раз для каждого элемента массива. Метод не возвращает новый массив, а просто выполняет операции с каждым элементом. Он не изменяет исходный массив.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива. Она принимает три аргумента: element (текущий обрабатываемый элемент), index (индекс текущего обрабатываемого элемента), array (массив, для которого вызывается метод forEach()).'
      },
      {
        name: 'thisArg',
        description:
          'Необязательный параметр. Значение, используемое в качестве this при выполнении callback-функции.'
      }
    ],
    example:
      "const arr = ['a', 'b', 'c'];\narr.forEach((element, index) => {\n  console.log(`Индекс ${index}: ${element}`);\n});\n// Вывод:\n// Индекс 0: a\n// Индекс 1: b\n// Индекс 2: c"
  },
  {
    name: 'array.includes(searchElement, fromIndex)',
    description:
      'Метод includes() определяет, содержит ли массив определенный элемент. Возвращает true, если элемент найден в массиве, и false в противном случае. Метод использует сравнение SameValueZero для проверки равенства.',
    params: [
      {
        name: 'searchElement',
        description: 'Элемент, который будет искаться в массиве.'
      },
      {
        name: 'fromIndex',
        description:
          'Позиция в массиве, с которой начинается поиск. По умолчанию равна 0. Если fromIndex больше или равен длине массива, метод возвращает false. Если fromIndex отрицательный, используется индекс с конца массива.'
      }
    ],
    example:
      'const arr = [1, 2, 3, 4, 5];\nconsole.log(arr.includes(3)); // true\nconsole.log(arr.includes(6)); // false\nconsole.log(arr.includes(3, 3)); // false (поиск начнется с индекса 3)\nconsole.log(arr.includes(1, -3)); // false (поиск начнется с индекса 2)\nconsole.log(arr.includes(4, -3)); // true (поиск начнется с индекса 2)'
  },
  {
    name: 'array.indexOf(searchElement, fromIndex)',
    description:
      'Метод indexOf() возвращает первый индекс, по которому данный элемент может быть найден в массиве, или -1, если такого индекса нет. Поиск производится с использованием строгого равенства (===).',
    params: [
      {
        name: 'searchElement',
        description: 'Элемент, который будет искаться в массиве.'
      },
      {
        name: 'fromIndex',
        description:
          'Позиция в массиве, с которой начинается поиск. По умолчанию равна 0. Если fromIndex больше или равен длине массива, метод возвращает -1. Если fromIndex отрицательный, используется индекс с конца массива, но поиск все равно происходит слева направо.'
      }
    ],
    example:
      'const arr = [1, 2, 3, 4, 3, 5];\nconsole.log(arr.indexOf(3)); // 2\nconsole.log(arr.indexOf(6)); // -1\nconsole.log(arr.indexOf(3, 3)); // 4 (поиск начнется с индекса 3)\nconsole.log(arr.indexOf(1, -3)); // -1 (поиск начнется с индекса 2)'
  },
  {
    name: 'array.join(separator)',
    description:
      'Метод join() объединяет все элементы массива в строку. Если элемент массива является undefined, null или пустым, он преобразуется в пустую строку. По умолчанию элементы разделяются запятой.',
    params: [
      {
        name: 'separator',
        description:
          "Строка, разделяющая каждый элемент массива при объединении. Необязательный параметр. По умолчанию используется запятая (',')."
      }
    ],
    example:
      "const arr = ['fire', 'wind', 'water'];\nconsole.log(arr.join()); // 'fire,wind,water'\nconsole.log(arr.join('')); // 'firewindwater'\nconsole.log(arr.join('-')); // 'fire-wind-water'\nconsole.log(arr.join(' + ')); // 'fire + wind + water'"
  },
  {
    name: 'array.keys()',
    description:
      'Метод keys() возвращает новый объект Array Iterator, который содержит ключи (индексы) для каждого элемента в массиве. Итератор может быть использован для перебора индексов массива.',
    params: [],
    example:
      "const arr = ['a', 'b', 'c'];\nconst keysIterator = arr.keys();\n\nfor (const key of keysIterator) {\n  console.log(key); // 0, 1, 2\n}\n\n// Также можно преобразовать в массив:\nconst keysArray = [...arr.keys()];\nconsole.log(keysArray); // [0, 1, 2]"
  },
  {
    name: 'array.lastIndexOf(searchElement, fromIndex)',
    description:
      'Метод lastIndexOf() возвращает последний индекс, по которому данный элемент может быть найден в массиве, или -1, если такого индекса нет. Поиск производится с использованием строгого равенства (===) и начинается с конца массива или с указанной позиции.',
    params: [
      {
        name: 'searchElement',
        description: 'Элемент, который будет искаться в массиве.'
      },
      {
        name: 'fromIndex',
        description:
          'Позиция в массиве, с которой начинается обратный поиск. По умолчанию равна длине массива минус 1 (последний элемент). Если fromIndex больше или равен длине массива, поиск начинается с последнего элемента. Если fromIndex отрицательный, используется индекс с конца массива.'
      }
    ],
    example:
      'const arr = [1, 2, 3, 4, 3, 5];\nconsole.log(arr.lastIndexOf(3)); // 4\nconsole.log(arr.lastIndexOf(6)); // -1\nconsole.log(arr.lastIndexOf(3, 3)); // 2 (поиск будет происходить с индекса 3 в обратном порядке)\nconsole.log(arr.lastIndexOf(1, -3)); // 0 (поиск начнется с индекса 2 в обратном порядке)'
  },
  {
    name: 'array.map(callback(element, index, array), thisArg)',
    description:
      'Метод map() создаёт новый массив с результатом вызова указанной функции для каждого элемента в вызывающем массиве. Он не изменяет исходный массив, а возвращает новый массив той же длины.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива. Результат этой функции будет элементом нового массива. Функция принимает три аргумента: element (текущий обрабатываемый элемент), index (индекс текущего обрабатываемого элемента), array (массив, для которого вызывается метод map()).'
      },
      {
        name: 'thisArg',
        description:
          'Необязательный параметр. Значение, используемое в качестве this при выполнении callback-функции.'
      }
    ],
    example:
      "const numbers = [1, 2, 3, 4];\nconst doubled = numbers.map(num => num * 2);\nconsole.log(doubled); // [2, 4, 6, 8]\n\nconst arr = ['a', 'b', 'c'];\nconst mapped = arr.map((element, index) => `${index}: ${element}`);\nconsole.log(mapped); // ['0: a', '1: b', '2: c']"
  },
  {
    name: 'array.pop()',
    description:
      'Метод pop() удаляет последний элемент из массива и возвращает его значение. Этот метод изменяет длину массива. Если массив пуст, возвращается undefined.',
    params: [],
    example:
      "const arr = ['a', 'b', 'c'];\nconst removedElement = arr.pop();\nconsole.log(removedElement); // 'c'\nconsole.log(arr); // ['a', 'b']\n\nconst emptyArr = [];\nconst result = emptyArr.pop();\nconsole.log(result); // undefined\nconsole.log(emptyArr); // []"
  },
  {
    name: 'array.push(...items)',
    description:
      'Метод push() добавляет один или несколько элементов в конец массива и возвращает новую длину массива. Этот метод изменяет исходный массив.',
    params: [
      {
        name: '...items',
        description:
          'Элементы, которые будут добавлены в конец массива. Можно передать любое количество элементов.'
      }
    ],
    example:
      "const arr = ['a', 'b'];\nconst newLength = arr.push('c');\nconsole.log(newLength); // 3\nconsole.log(arr); // ['a', 'b', 'c']\n\nconst arr2 = ['a', 'b'];\nconst newLength2 = arr2.push('c', 'd', 'e');\nconsole.log(newLength2); // 5\nconsole.log(arr2); // ['a', 'b', 'c', 'd', 'e']"
  },
  {
    name: 'array.reduce(callback(accumulator, element, index, array), initialValue)',
    description:
      'Метод reduce() применяет функцию к аккумулятору и каждому значению массива (слева направо), сводя его к одному значению. Если аргумент initialValue не предоставлен, используется первое значение в массиве.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива. Она принимает четыре аргумента: accumulator (аккумулятор, значение, возвращённое предыдущим вызовом callback), element (текущий обрабатываемый элемент), index (индекс текущего обрабатываемого элемента), array (массив, для которого вызывается метод reduce()).'
      },
      {
        name: 'initialValue',
        description:
          'Объект, используемый в качестве первого аргумента при первом вызове функции callback. Если не указан, используется первый элемент массива.'
      }
    ],
    example:
      'const numbers = [1, 2, 3, 4];\nconst sum = numbers.reduce((acc, curr) => acc + curr, 0);\nconsole.log(sum); // 10\n\nconst arr = [1, 2, 3];\nconst flattened = [[0, 1], [2, 3], [4, 5]].reduce(\n  (acc, curr) => acc.concat(curr),\n  []\n);\nconsole.log(flattened); // [0, 1, 2, 3, 4, 5]'
  },
  {
    name: 'array.reduceRight(callback(accumulator, element, index, array), initialValue)',
    description:
      'Метод reduceRight() применяет функцию к аккумулятору и каждому значению массива (справа налево), сводя его к одному значению. Он работает аналогично методу reduce(), но обходит элементы в обратном порядке.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива. Она принимает четыре аргумента: accumulator (аккумулятор, значение, возвращённое предыдущим вызовом callback), element (текущий обрабатываемый элемент), index (индекс текущего обрабатываемого элемента), array (массив, для которого вызывается метод reduceRight()).'
      },
      {
        name: 'initialValue',
        description:
          'Объект, используемый в качестве первого аргумента при первом вызове функции callback. Если не указан, используется последний элемент массива.'
      }
    ],
    example:
      'const arr = [[0, 1], [2, 3], [4, 5]];\nconst flattened = arr.reduceRight((acc, curr) => acc.concat(curr), []);\nconsole.log(flattened); // [4, 5, 2, 3, 0, 1]\n\nconst numbers = [1, 2, 3, 4];\nconst result = numbers.reduceRight((acc, curr) => acc - curr, 0);\nconsole.log(result); // -10 (0 - 4 - 3 - 2 - 1)'
  },
  {
    name: 'array.reverse()',
    description:
      'Метод reverse() изменяет порядок элементов в массиве на обратный. Первый элемент становится последним, а последний — первым. Метод изменяет исходный массив и возвращает ссылку на него.',
    params: [],
    example:
      "const arr = [1, 2, 3, 4, 5];\nconst reversed = arr.reverse();\nconsole.log(reversed); // [5, 4, 3, 2, 1]\nconsole.log(arr); // [5, 4, 3, 2, 1] (исходный массив также изменен)\n\nconst letters = ['a', 'b', 'c'];\nletters.reverse();\nconsole.log(letters); // ['c', 'b', 'a']"
  },
  {
    name: 'array.shift()',
    description:
      'Метод shift() удаляет первый элемент из массива и возвращает его значение. Этот метод изменяет длину массива.',
    params: [],
    example:
      'const arr = [1, 2, 3];\nconst shifted = arr.shift();\nconsole.log(shifted); // 1\nconsole.log(arr); // [2, 3]'
  },
  {
    name: 'array.slice(start, end)',
    description:
      'Метод slice() возвращает новый массив, содержащий копию части исходного массива, выбранной от start до (но не включая) end. Исходный массив не изменяется.',
    params: [
      {
        name: 'start',
        description:
          'Индекс, с которого начинается извлечение. Если отрицательный, то отсчет ведется с конца массива.'
      },
      {
        name: 'end',
        description:
          'Индекс, которым заканчивается извлечение (не включая элемент с этим индексом). Если опущен, то извлекаются все элементы до конца массива.'
      }
    ],
    example:
      'const arr = [1, 2, 3, 4, 5];\nconst sliced = arr.slice(1, 3);\nconsole.log(sliced); // [2, 3]\nconsole.log(arr); // [1, 2, 3, 4, 5]'
  },
  {
    name: 'array.some(callback(element, index, array), thisArg)',
    description:
      'Метод some() проверяет, удовлетворяет ли хотя бы один элемент в массиве условию, определённому в передаваемой функции. Возвращает true, если вызов callback вернет true хотя бы для одного элемента массива, иначе false.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая будет вызвана для каждого элемента массива. Принимает три аргумента: element (текущий элемент), index (индекс текущего элемента), array (массив, который перебирается)'
      },
      {
        name: 'thisArg',
        description:
          'Необязательный аргумент, который будет использоваться как this при вызове функции callback.'
      }
    ],
    example:
      'const arr = [1, 2, 3, 4, 5];\nconst hasEven = arr.some(num => num % 2 === 0);\nconsole.log(hasEven); // true'
  },
  {
    name: 'array.sort(compareFn)',
    description:
      'Метод sort() сортирует элементы массива на месте и возвращает отсортированный массив. Если compareFn не указан, элементы преобразуются в строки и сравниваются в порядке UTF-16.',
    params: [
      {
        name: 'compareFn',
        description:
          'Необязательная функция сравнения. Определяет порядок сортировки. Принимает два аргумента (a, b) и должна возвращать число: отрицательное если a < b, положительное если a > b, и 0 если равны.'
      }
    ],
    example:
      'const arr = [3, 1, 4, 1, 5];\narr.sort((a, b) => a - b);\nconsole.log(arr); // [1, 1, 3, 4, 5]'
  },
  {
    name: 'array.splice(start, deleteCount, ...items)',
    description:
      'Метод splice() изменяет содержимое массива, удаляя, заменяя или добавляя элементы. Возвращает массив удаленных элементов.',
    params: [
      {
        name: 'start',
        description:
          'Индекс, по которому начинается изменение массива. Если больше длины массива, то фактически будет равен длине массива. Если отрицательный, то отсчет ведется с конца.'
      },
      {
        name: 'deleteCount',
        description:
          'Целое число, указывающее количество удаляемых элементов. Если равно 0, то ничего не удаляется. Если опущено, то все элементы от start до конца массива будут удалены.'
      },
      {
        name: '...items',
        description:
          'Необязательные элементы, которые будут добавлены в массив начиная с позиции start.'
      }
    ],
    example:
      "const arr = [1, 2, 3, 4, 5];\nconst removed = arr.splice(2, 2, 'a', 'b');\nconsole.log(arr); // [1, 2, 'a', 'b', 5]\nconsole.log(removed); // [3, 4]"
  },
  {
    name: 'array.toLocaleString(locales, options)',
    description:
      'Метод toLocaleString() возвращает строковое представление элементов массива. Элементы преобразуются в строки и объединяются с помощью локализованного разделителя (обычно запятой).',
    params: [
      {
        name: 'locales',
        description:
          'Строка или массив строк с языковыми метками для локализации. Если не указан, используется локаль по умолчанию.'
      },
      {
        name: 'options',
        description:
          'Объект с настройками форматирования чисел или дат, в зависимости от типа элементов массива.'
      }
    ],
    example:
      "const arr = [1234.5, 'hello', new Date()];\nconst str = arr.toLocaleString('ru-RU');\nconsole.log(str); // '1 234,5,hello,2.2.2026, 16:49:30'"
  },
  {
    name: 'array.toReversed(compareFn)',
    description:
      'Метод toReversed() возвращает новый массив с элементами в обратном порядке. Исходный массив не изменяется. Это нестандартный метод, который может быть недоступен в некоторых реализациях JavaScript.',
    params: [
      {
        name: 'compareFn',
        description:
          'Этот параметр не используется в методе toReversed(), он приведен здесь для совместимости с шаблоном. Фактически, toReversed() просто меняет порядок элементов на противоположный.'
      }
    ],
    example:
      'const arr = [1, 2, 3, 4, 5];\nconst reversed = arr.toReversed();\nconsole.log(reversed); // [5, 4, 3, 2, 1]\nconsole.log(arr); // [1, 2, 3, 4, 5]'
  },
  {
    name: 'array.toSorted(compareFn)',
    description:
      'Метод toSorted() возвращает новый массив с элементами, отсортированными в правильном порядке. Исходный массив не изменяется. Это нестандартный метод, который может быть недоступен в некоторых реализациях JavaScript.',
    params: [
      {
        name: 'compareFn',
        description:
          'Функция сравнения, определяющая порядок сортировки. .�сли опущена, элементы преобразуются в строки и сравниваются в порядке UTF-16.'
      }
    ],
    example:
      'const arr = [3, 1, 4, 1, 5];\nconst sorted = arr.toSorted((a, b) => a - b);\nconsole.log(sorted); // [1, 1, 3, 4, 5]\nconsole.log(arr); // [3, 1, 4, 1, 5]'
  },
  {
    name: 'array.toSpliced(start, deleteCount, ...items)',
    description:
      'Метод toSpliced() возвращает новый массив с элементами, удаленными или замененными. Исходный массив не изменяется. Это нестандартный метод, который может быть недоступен в некоторых реализациях JavaScript.',
    params: [
      {
        name: 'start',
        description: 'Индекс, по которому начинается изменение массива.'
      },
      {
        name: 'deleteCount',
        description:
          'Количество элементов, которые нужно удалить. Если равно 0, то ничего не удаляется.'
      },
      {
        name: '...items',
        description: 'Элементы, которые будут добавлены в массив начиная с позиции start.'
      }
    ],
    example:
      "const arr = [1, 2, 3, 4, 5];\nconst spliced = arr.toSpliced(2, 2, 'a', 'b');\nconsole.log(spliced); // [1, 2, 'a', 'b', 5]\nconsole.log(arr); // [1, 2, 3, 4, 5]"
  },
  {
    name: 'array.toString()',
    description:
      'Метод toString() возвращает строку, представляющую элементы массива. Элементы преобразуются в строки и объединяются через запятую.',
    params: [],
    example:
      "const arr = [1, 2, 'hello', true];\nconst str = arr.toString();\nconsole.log(str); // '1,2,hello,true'"
  },
  {
    name: 'array.unshift(...items)',
    description:
      'Метод unshift() добавляет один или более элементов в начало массива и возвращает новую длину массива.',
    params: [
      {
        name: '...items',
        description: 'Элементы, которые будут добавлены в начало массива.'
      }
    ],
    example:
      'const arr = [2, 3, 4];\nconst length = arr.unshift(1);\nconsole.log(arr); // [1, 2, 3, 4]\nconsole.log(length); // 4'
  },
  {
    name: 'array.values()',
    description:
      'Метод values() возвращает новый объект Array Iterator, содержащий значения для каждого индекса в массиве.',
    params: [],
    example:
      "const arr = ['a', 'b', 'c'];\nconst iterator = arr.values();\nfor (const value of iterator) {\n  console.log(value);\n}\n// 'a', 'b', 'c'"
  },
  {
    name: 'array.with(index, value)',
    description:
      "Метод with() возвращает новый массив с замененным значением по указанному индексу. Исходный массив не изменяется. Это экспериментальный метод, часть предложения 'Indexed Collections Methods'.",
    params: [
      {
        name: 'index',
        description:
          'Индекс элемента, который нужно заменить. Может быть отрицательным, тогда отсчет ведется с конца.'
      },
      {
        name: 'value',
        description: 'Новое значение, которое будет установлено по указанному индексу.'
      }
    ],
    example:
      'const arr = [1, 2, 3, 4, 5];\nconst newArr = arr.with(2, 99);\nconsole.log(newArr); // [1, 2, 99, 4, 5]\nconsole.log(arr); // [1, 2, 3, 4, 5]'
  },
  {
    name: 'arraySymbol.iterator',
    description:
      'Symbol.iterator позволяет использовать массив в циклах for...of и других конструкциях, использующих итераторы. Это свойство возвращает функцию, которая возвращает итератор для массива.',
    params: [],
    example:
      'const arr = [1, 2, 3];\nconst iterator = arr[Symbol.iterator]();\nconsole.log(iterator.next()); // { value: 1, done: false }\nconsole.log(iterator.next()); // { value: 2, done: false }'
  },
  {
    name: 'Array Свойства: array.length',
    description:
      'Свойство length возвращает количество элементов в массиве. Также может быть использовано для изменения длины массива.',
    params: [],
    example:
      'const arr = [1, 2, 3];\nconsole.log(arr.length); // 3\narr.length = 2;\nconsole.log(arr); // [1, 2]'
  },
  {
    name: 'string.at(index)',
    description:
      'Метод at() возвращает значение элемента по указанному индексу в строке. Может принимать как положительные, так и отрицательные значения индекса.',
    params: [
      {
        name: 'index',
        description:
          'Индекс элемента в строке. Может быть положительным (начиная с начала строки) или отрицательным (начиная с конца строки).'
      }
    ],
    example: "const str = 'hello';\nconsole.log(str.at(0)); // 'h'\nconsole.log(str.at(-1)); // 'o'"
  },
  {
    name: 'string.charAt(index)',
    description:
      'Метод charAt() возвращает указанный символ (код единичного символа UTF-16) из строки по указанному индексу. Индексация начинается с 0. Если индекс выходит за границы строки, возвращается пустая строка.',
    params: [
      {
        name: 'index',
        description:
          'Целое число от 0 до (длина строки - 1), указывающее позицию символа, который нужно получить. Если индекс отрицательный или больше/равен длине строки, возвращается пустая строка.'
      }
    ],
    example:
      "const str = 'hello';\nconsole.log(str.charAt(0)); // 'h'\nconsole.log(str.charAt(4)); // 'o'\nconsole.log(str.charAt(10)); // ''"
  },
  {
    name: 'string.charCodeAt(index)',
    description:
      'Метод charCodeAt() возвращает числовое значение Юникода для символа по указанному индексу в строке. Возвращает значение от 0 до 65535 (UTF-16).',
    params: [
      {
        name: 'index',
        description:
          'Целое число от 0 до (длина строки - 1), указывающее позицию символа, чье значение кода Юникода нужно получить. Если индекс выходит за границы строки, возвращается NaN.'
      }
    ],
    example:
      "const str = 'hello';\nconsole.log(str.charCodeAt(0)); // 104 (код 'h')\nconsole.log(str.charCodeAt(1)); // 101 (код 'e')\nconsole.log(str.charCodeAt(10)); // NaN"
  },
  {
    name: 'string.codePointAt(pos)',
    description:
      'Метод codePointAt() возвращает неотрицательное целое число, представляющее собой кодовый пункт Юникода символа, находящегося по указанной позиции в строке. В отличие от charCodeAt(), корректно обрабатывает символы, состоящие из суррогатных пар (например, эмодзи).',
    params: [
      {
        name: 'pos',
        description:
          'Позиция в строке, отсчитываемая от нуля, для которой нужно получить кодовый пункт. Если позиция отрицательная или больше/равна длине строки, возвращается undefined.'
      }
    ],
    example:
      "const str = 'ABC';\nconsole.log(str.codePointAt(0)); // 65 (код 'A')\nconsole.log(str.codePointAt(1)); // 66 (код 'B')\n\n// Для эмодзи, состоящих из суррогатных пар\nconst emoji = '😀';\nconsole.log(emoji.codePointAt(0)); // 128512 (код 😀)"
  },
  {
    name: 'string.concat(...strings)',
    description:
      'Метод concat() объединяет текст из одной или нескольких строк и возвращает новую строку. Не изменяет исходную строку.',
    params: [
      {
        name: '...strings',
        description:
          'Одна или несколько строк, которые будут объединены с исходной строкой. Можно передавать любое количество строк в качестве аргументов.'
      }
    ],
    example:
      "const str1 = 'hello';\nconst str2 = 'world';\nconst result = str1.concat(' ', str2, '!');\nconsole.log(result); // 'hello world!'\nconsole.log(str1); // 'hello' (исходная строка не изменилась)"
  },
  {
    name: 'string.endsWith(searchString, length)',
    description:
      'Метод endsWith() определяет, заканчивается ли строка символами указанной подстроки, возвращая true или false. Поиск производится с конца строки.',
    params: [
      {
        name: 'searchString',
        description:
          'Строка, которую нужно найти в конце исходной строки. Если searchString является пустой строкой, метод всегда возвращает true.'
      },
      {
        name: 'length',
        description:
          'Необязательный параметр. Длина исходной строки, в которой будет происходить поиск. Если этот параметр опущен, используется вся строка.'
      }
    ],
    example:
      "const str = 'hello world';\nconsole.log(str.endsWith('world')); // true\nconsole.log(str.endsWith('hello')); // false\nconsole.log(str.endsWith('lo', 5)); // true (поиск в 'hello')"
  },
  {
    name: 'string.includes(searchString, position)',
    description:
      'Метод includes() определяет, содержит ли строка другую строку, возвращая true или false. Поиск чувствителен к регистру.',
    params: [
      {
        name: 'searchString',
        description:
          'Строка, которую нужно найти внутри исходной строки. Если searchString является пустой строкой, метод всегда возвращает true.'
      },
      {
        name: 'position',
        description:
          'Необязательный параметр. Позиция в строке, с которой начинается поиск. По умолчанию 0. Если position больше длины строки, поиск не производится и возвращается false.'
      }
    ],
    example:
      "const str = 'hello world';\nconsole.log(str.includes('world')); // true\nconsole.log(str.includes('hello')); // true\nconsole.log(str.includes('foo')); // false\nconsole.log(str.includes('o', 5)); // true (поиск 'o' начиная с позиции 5)"
  },
  {
    name: 'string.indexOf(searchString, position)',
    description:
      'Метод indexOf() возвращает индекс первого вхождения указанной подстроки в строке. Если подстрока не найдена, возвращается -1. Поиск производится слева направо.',
    params: [
      {
        name: 'searchString',
        description:
          'Строка, которую нужно найти в исходной строке. Если searchString является пустой строкой, возвращается индекс начала поиска или 0, если позиция не указана.'
      },
      {
        name: 'position',
        description:
          'Необязательный параметр. Позиция в строке, с которой начинается поиск. По умолчанию 0. Если position больше длины строки, возвращается -1. Если position отрицательный, используется как 0.'
      }
    ],
    example:
      "const str = 'hello world hello';\nconsole.log(str.indexOf('hello')); // 0\nconsole.log(str.indexOf('hello', 1)); // 12\nconsole.log(str.indexOf('foo')); // -1\nconsole.log(str.indexOf('l', 3)); // 3"
  },
  {
    name: 'string.isWellFormed()',
    description:
      'Метод isWellFormed() проверяет, правильно ли сформирована строка в терминах суррогатных пар UTF-16. Возвращает true, если строка корректно сформирована, и false в противном случае.',
    params: [],
    example:
      "const validStr = 'hello';\nconst invalidStr = String.fromCodePoint(0xD83D) + 'garbage'; // Непарная суррогатная пара\n\nconsole.log(validStr.isWellFormed()); // true\nconsole.log(invalidStr.isWellFormed()); // false"
  },
  {
    name: 'string.lastIndexOf(searchString, position)',
    description:
      'Метод lastIndexOf() возвращает индекс последнего вхождения указанной подстроки в строке. Поиск производится справа налево. Если подстрока не найдена, возвращается -1.',
    params: [
      {
        name: 'searchString',
        description:
          'Строка, которую нужно найти в исходной строке. Если searchString является пустой строкой, возвращается минимальное значение между длиной строки и указанной позицией.'
      },
      {
        name: 'position',
        description:
          'Необязательный параметр. Позиция в строке, с которой начинается обратный поиск. По умолчанию - длина строки. Если position больше длины строки, поиск производится во всей строке. Если position отрицательный, используется как 0.'
      }
    ],
    example:
      "const str = 'hello world hello';\nconsole.log(str.lastIndexOf('hello')); // 12\nconsole.log(str.lastIndexOf('l')); // 14\nconsole.log(str.lastIndexOf('l', 10)); // 9\nconsole.log(str.lastIndexOf('foo')); // -1"
  },
  {
    name: 'string.localeCompare(compareString, locales, options)',
    description:
      'Метод localeCompare() сравнивает две строки в соответствии с правилами локали и возвращает число, указывающее, какая строка лексикографически больше. Используется для сортировки строк с учетом локали.',
    params: [
      {
        name: 'compareString',
        description: 'Строка, с которой нужно сравнить вызывающую строку.'
      },
      {
        name: 'locales',
        description:
          'Необязательный параметр. Тег языка или массив тегов, определяющий локаль для сравнения строк. Если не указан, используется локаль по умолчанию.'
      },
      {
        name: 'options',
        description:
          'Необязательный параметр. Объект с настройками для форматирования, например чувствительность к регистру, акцентам и т.д.'
      }
    ],
    example:
      "const str1 = 'apple';\nconst str2 = 'banana';\nconsole.log(str1.localeCompare(str2)); // Отрицательное число (str1 < str2)\nconsole.log(str2.localeCompare(str1)); // Положительное число (str2 > str1)\nconsole.log(str1.localeCompare('apple')); // 0 (строки равны)\n\n// С локалями\nconsole.log('ä'.localeCompare('z', 'de')); // Отрицательное или положительное число в зависимости от локали"
  },
  {
    name: 'string.match(regexp)',
    description:
      'Метод match() извлекает результаты сопоставления строки с регулярным выражением. Возвращает массив совпадений или null, если совпадений нет.',
    params: [
      {
        name: 'regexp',
        description:
          'Объект регулярного выражения (RegExp) или строка, которая будет преобразована в регулярное выражение. Если regexp не имеет флага g, возвращается первый результат с дополнительной информацией. Если есть флаг g, возвращается массив всех совпадений.'
      }
    ],
    example:
      "const str = 'The quick brown fox jumps over the lazy dog.';\nconst result1 = str.match(/quick/);\nconsole.log(result1); // ['quick', index: 4, input: '...', groups: undefined]\n\nconst result2 = str.match(/o/g);\nconsole.log(result2); // ['o', 'o', 'o']"
  },
  {
    name: 'string.matchAll(regexp)',
    description:
      'Метод matchAll() возвращает итератор, содержащий все совпадения регулярного выражения со строкой, включая группы захвата. Работает только с регулярными выражениями, имеющими флаг g, m, s.',
    params: [
      {
        name: 'regexp',
        description:
          'Объект регулярного выражения (RegExp) с флагом глобального поиска (g), многострочности (m) или точки (s). Если regexp не имеет этих флагов, будет выброшена ошибка.'
      }
    ],
    example:
      'const str = \'He said: "Hello", "World"\';\nconst regexp = /"(.*?)"/g;\nconst matches = str.matchAll(regexp);\n\nfor (const match of matches) {\n  console.log(`Found: ${match[0]}, Captured: ${match[1]}`);\n}\n// Found: "Hello", Captured: Hello\n// Found: "World", Captured: World'
  },
  {
    name: 'string.normalize(form)',
    description:
      'Метод normalize() возвращает юникод-нормализованную форму строки. Используется для нормализации различных способов представления символов в Юникоде.',
    params: [
      {
        name: 'form',
        description:
          "Необязательный параметр. Указывает форму нормализации. Возможные значения: 'NFC' (по умолчанию), 'NFD', 'NFKC', 'NFKD'. Если параметр не указан, используется 'NFC'."
      }
    ],
    example:
      "const str1 = 'café'; // с e с диакритическим знаком\nconst str2 = 'café'; // с e и отдельным диакритическим знаком\nconsole.log(str1 === str2); // false\n\nconst normalized1 = str1.normalize();\nconst normalized2 = str2.normalize();\nconsole.log(normalized1 === normalized2); // true"
  },
  {
    name: 'string.padEnd(targetLength, padString)',
    description:
      'Метод padEnd() дополняет строку другой строкой (несколько раз, если необходимо) до заданной длины. Дополнение добавляется в конец строки.',
    params: [
      {
        name: 'targetLength',
        description:
          'Целое число, определяющее длину дополненной строки. Если эта длина меньше длины исходной строки, возвращается исходная строка без изменений.'
      },
      {
        name: 'padString',
        description:
          'Необязательный параметр. Строка, которой нужно дополнить исходную строку. По умолчанию - пробел. Если строка слишком длинная и превышает требуемую длину, она будет усечена.'
      }
    ],
    example:
      "const str = 'hello';\nconsole.log(str.padEnd(10, '-')); // 'hello-----'\nconsole.log(str.padEnd(10)); // 'hello     '\nconsole.log(str.padEnd(3, '*')); // 'hello' (длина не изменилась, т.к. targetLength < длины строки)\nconsole.log(str.padEnd(10, 'abc')); // 'helloabca'"
  },
  {
    name: 'string.padStart(targetLength, padString)',
    description:
      'Метод добавляет в начало строки определенное количество символов до достижения заданной длины. Заполняющие символы добавляются в начало строки слева.',
    params: [
      {
        name: 'targetLength',
        description:
          'Необходимая длина строки после дополнения. Если значение меньше длины исходной строки, то возвращается исходная строка без изменений.'
      },
      {
        name: 'padString',
        description:
          'Строка, которой будет производиться заполнение. По умолчанию используется пробел. Если передаваемая строка слишком длинная и превышает требуемую длину, она будет усечена.'
      }
    ],
    example: 'const str = "5";\nconsole.log(str.padStart(3, "0")); // "005"'
  },
  {
    name: 'string.repeat(count)',
    description: 'Метод создает новую строку, повторяя исходную строку указанное количество раз.',
    params: [
      {
        name: 'count',
        description:
          'Число, указывающее, сколько раз нужно повторить строку. Должно быть неотрицательным числом. Максимально допустимое значение составляет примерно 2^31-1.'
      }
    ],
    example: 'const str = "hello";\nconsole.log(str.repeat(3)); // "hellohellohello"'
  },
  {
    name: 'string.replace(searchFor, replaceWith)',
    description:
      'Метод возвращает новую строку с заменой первого вхождения подстроки или регулярного выражения на новую подстроку. Заменяется только первое совпадение.',
    params: [
      {
        name: 'searchFor',
        description:
          'Подстрока или регулярное выражение, которое нужно заменить. Если передается строка, то будет заменено только первое вхождение.'
      },
      {
        name: 'replaceWith',
        description:
          'Строка, которая будет заменять найденное совпадение. Может содержать специальные последовательности для вставки частей совпадения.'
      }
    ],
    example:
      'const str = "hello world";\nconsole.log(str.replace("world", "JavaScript")); // "hello JavaScript"'
  },
  {
    name: 'string.replaceAll(searchFor, replaceWith)',
    description:
      'Метод возвращает новую строку с заменой всех вхождений подстроки или регулярного выражения на новую подстроку. В отличие от replace(), заменяет все совпадения.',
    params: [
      {
        name: 'searchFor',
        description:
          'Подстрока или регулярное выражение, которое нужно заменить. Если передается строка, то будут заменены все вхождения этой строки.'
      },
      {
        name: 'replaceWith',
        description:
          'Строка, которая будет заменять найденные совпадения. Может содержать специальные последовательности для вставки частей совпадения.'
      }
    ],
    example:
      'const str = "hello world world";\nconsole.log(str.replaceAll("world", "JavaScript")); // "hello JavaScript JavaScript"'
  },
  {
    name: 'string.search(regexp)',
    description:
      'Метод выполняет поиск соответствия между регулярным выражением и строкой. Возвращает индекс первого совпадения или -1, если совпадение не найдено.',
    params: [
      {
        name: 'regexp',
        description:
          'Регулярное выражение, с которым будет происходить сравнение строки. Если передается строка, она автоматически преобразуется в регулярное выражение.'
      }
    ],
    example:
      'const str = "hello world";\nconsole.log(str.search(/world/)); // 6\nconsole.log(str.search(/javascript/)); // -1'
  },
  {
    name: 'string.slice(start, end)',
    description:
      'Метод извлекает часть строки и возвращает новую строку без изменения оригинальной строки. Диапазон задается начальной и конечной позициями.',
    params: [
      {
        name: 'start',
        description:
          'Индекс, с которого начинается извлечение. Если значение отрицательное, отсчет начинается с конца строки. Если параметр не указан, извлечение начинается с начала строки.'
      },
      {
        name: 'end',
        description:
          'Индекс, на котором заканчивается извлечение (не включая этот символ). Если значение отрицательное, отсчет начинается с конца строки. Если параметр не указан, извлечение продолжается до конца строки.'
      }
    ],
    example:
      'const str = "hello world";\nconsole.log(str.slice(0, 5)); // "hello"\nconsole.log(str.slice(6)); // "world"\nconsole.log(str.slice(-5, -1)); // "worl"'
  },
  {
    name: 'string.split(separator, limit)',
    description:
      'Метод разбивает строку на массив подстрок, используя указанный разделитель. Возвращает новый массив без изменения оригинальной строки.',
    params: [
      {
        name: 'separator',
        description:
          'Строка или регулярное выражение, определяющее, где должна происходить разбивка строки. Если опущен, вся строка становится единственным элементом массива.'
      },
      {
        name: 'limit',
        description:
          'Необязательный параметр, ограничивающий количество элементов в возвращаемом массиве. Если количество разделенных элементов превышает лимит, остальные элементы игнорируются.'
      }
    ],
    example:
      'const str = "hello world javascript";\nconsole.log(str.split(" ")); // ["hello", "world", "javascript"]\nconsole.log(str.split(" ", 2)); // ["hello", "world"]\nconsole.log(str.split(/o/)); // ["hell", " w", "rld javascr", "pt"]'
  },
  {
    name: 'string.startsWith(searchString, position)',
    description:
      'Метод определяет, начинается ли строка с указанных символов, возвращая логическое значение. Проверка может начинаться с определенной позиции в строке.',
    params: [
      {
        name: 'searchString',
        description:
          'Строка, с которой проверяется начало исходной строки. Не может быть больше длины исходной строки.'
      },
      {
        name: 'position',
        description:
          'Необязательная позиция в строке, с которой начинается проверка. По умолчанию равна 0. Если значение больше длины строки, результат всегда будет false.'
      }
    ],
    example:
      'const str = "hello world";\nconsole.log(str.startsWith("hello")); // true\nconsole.log(str.startsWith("world")); // false\nconsole.log(str.startsWith("world", 6)); // true'
  },

  {
    name: 'string.substring(start, end)',
    description:
      'Метод substring() возвращает подстроку строки между двумя индексами (или от указанного индекса до конца строки). Метод извлекает символы от индекса start до (но не включая) индекс end. Если start больше, чем end, метод меняет местами эти два аргумента. Индексы не могут быть отрицательными - они будут интерпретированы как 0.',
    params: [
      {
        name: 'start',
        description:
          'Индекс, с которого начинается извлечение. Если значение больше или равно длине строки, результат будет пустой строкой. Значение не может быть отрицательным.'
      },
      {
        name: 'end',
        description:
          'Необязательный параметр. Индекс, перед которым заканчивается извлечение. Если опущен, извлечение продолжается до конца строки. Если значение больше или равно длине строки, извлечение также продолжается до конца строки.'
      }
    ],
    example: `let str = 'Mozilla';
console.log(str.substring(0, 1)); // 'M'
console.log(str.substring(1, 4)); // 'ozo'
console.log(str.substring(4)); // 'lla'
console.log(str.substring(4, 1)); // 'ozo' (м��тод меняет местами аргументы)`
  },
  {
    name: 'string.toLocaleLowerCase(locales)',
    description:
      'Метод toLocaleLowerCase() преобразует строку в нижний регистр, учитывая локализованные правила преобразования регистра. Этот метод полезен при работе с языками, где правила преобразования регистра отличаются от стандартных правил Unicode. В отличие от метода toLowerCase(), этот метод учитывает специфичные для языка особенности преобразования регистра.',
    params: [
      {
        name: 'locales',
        description:
          'Необязательный параметр. Строка с тегом языка или массив таких строк, указывающих, какие локали использовать для преобразования регистра. Если не указан, используется локаль по умолчанию.'
      }
    ],
    example: `let str = 'ALPHABET';
console.log(str.toLocaleLowerCase()); // 'alphabet'
// Для турецкого языка
console.log('İstanbul'.toLocaleLowerCase('tr')); // 'i̇stanbul'`
  },
  {
    name: 'string.toLocaleUpperCase(locales)',
    description:
      'Метод toLocaleUpperCase() преобразует строку в верхний регистр, учитывая локализованные правила преобразования регистра. Этот метод полезен при работе с языками, где правила преобразования регистра отличаются от стандартных правил Unicode. В отличие от метода toUpperCase(), этот метод учитывает специфичные для языка особенности преобразования регистра.',
    params: [
      {
        name: 'locales',
        description:
          'Необязательный параметр. Строка с тегом языка или массив таких строк, указывающих, какие локали использовать для преобразования регистра. Если не указан, используется локаль по умолчанию.'
      }
    ],
    example: `let str = 'alphabet';
console.log(str.toLocaleUpperCase()); // 'ALPHABET'
// Для немецкого языка
console.log('straße'.toLocaleUpperCase('de-DE')); // 'STRASSE'`
  },
  {
    name: 'string.toLowerCase()',
    description:
      'Метод toLowerCase() возвращает значение строки, преобразованное в нижний регистр. Преобразование происходит согласно правилам преобразования регистра в Юникоде. Метод не изменяет исходную строку, а возвращает новую строку.',
    params: [],
    example: `let str = 'ALPHABET';
console.log(str.toLowerCase()); // 'alphabet'

let mixedCase = 'AlPhAbEt';
console.log(mixedCase.toLowerCase()); // 'alphabet'`
  },
  {
    name: 'string.toString()',
    description:
      'Метод toString() возвращает строковое представление объекта String. Этот метод переопределяет метод Object.prototype.toString() и позволяет получить строковое значение объекта String. Метод возвращает значение самой строки, на которой он вызывается.',
    params: [],
    example: `let str = new String('Hello world');
console.log(str.toString()); // 'Hello world'

let primitiveStr = 'Hello world';
console.log(primitiveStr.toString()); // 'Hello world'

// Полезно при преобразовании значений других типов в строку
let num = 123;
console.log(num.toString()); // '123'`
  },
  {
    name: 'string.toUpperCase()',
    description:
      'Метод toUpperCase() возвращает значение строки, преобразованное в верхний регистр. Преобразование происходит согласно правилам преобразования регистра в Юникоде. Метод не изменяет исходную строку, а возвращает новую строку.',
    params: [],
    example: `let str = 'alphabet';
console.log(str.toUpperCase()); // 'ALPHABET'

let mixedCase = 'AlPhAbEt';
console.log(mixedCase.toUpperCase()); // 'ALPHABET'`
  },
  {
    name: 'string.toWellFormed()',
    description:
      'Метод toWellFormed() возвращает новую строку, в которой все недействительные UTF-16 суррогатные пары заменены символами замены U+FFFD (). Этот метод помогает обрабатывать строки, содержащие поврежденные или неправильно закодированные символы Unicode, обеспечивая корректность строки с точки зрения формата UTF-16.',
    params: [],
    example: `// Создадим строку с неправильной суррогатной парой
let brokenString = 'a\\uD800b'; // Начальный суррогат без завершающего
console.log(brokenString.toWellFormed()); // 'ab'

let wellFormedString = 'Hello World';
console.log(wellFormedString.toWellFormed()); // 'Hello World' (без изменений)

// Строка с правильной суррогатной парой
let validSurrogate = 'a\\uD83D\\uDE0b'; // Улыбающееся лицо
console.log(validSurrogate.toWellFormed()); // 'a😀b' (без изменений)`
  },
  {
    name: 'string.trim()',
    description:
      'Метод trim() удаляет пробельные символы с начала и конца строки. Пробельные символы включают пробел, табуляцию, символы новой строки и другие пробельные символы Unicode (например, неразрывный пробел). Метод не изменяет исходную строку, а возвращает новую строку.',
    params: [],
    example: `let str = '   Hello world   ';
console.log(str.trim()); // 'Hello world'

let stringWithTabs = '\\t\\n  JavaScript  \\t';
console.log(stringWithTabs.trim()); // 'JavaScript'

// Полезно при обработке пользовательского ввода
let userInput = '   example@email.com   ';
let email = userInput.trim(); // 'example@email.com'`
  },
  {
    name: 'string.trimEnd()',
    description:
      'Метод trimEnd() (также известный как trimRight()) удаляет пробельные символы только с конца строки. Пробельные символы включают пробел, табуляцию, символы новой строки и другие пробельные символы Unicode. Метод не изменяет исходную строку, а возвращает новую строку.',
    params: [],
    example: `let str = '   Hello world   ';
console.log(str.trimEnd()); // '   Hello world'

let stringWithSpaces = 'JavaScript   ';
console.log(stringWithSpaces.trimEnd()); // 'JavaScript'

// Альтернатива через alias
console.log(str.trimRight()); // '   Hello world' (то же самое)`
  },
  {
    name: 'string.trimStart()',
    description:
      'Метод удаляет пробельные символы только с начала строки и возвращает новую строку без изменений исходной строки.',
    params: [],
    example: "let str = '   Hello World   '\nconsole.log(str.trimStart()) // 'Hello World   '"
  },
  {
    name: 'string.valueOf()',
    description:
      'Метод возвращает примитивное значение строкового объекта или саму строку, если она уже является примитивом. Обычно вызывается внутренне движком JavaScript.',
    params: [],
    example: "let str = new String('Hello')\nconsole.log(str.valueOf()) // 'Hello'"
  },
  {
    name: 'String Iterator Symbol',
    description:
      'Символ, определяющий метод итератора для строк, позволяющий итерировать строку по символам Unicode. Используется в циклах for...of и других итерационных контекстах.',
    params: [],
    example: "let str = 'Hello'\nfor (let char of str) {\n  console.log(char)\n} // H, e, l, l, o"
  },
  {
    name: 'string.length',
    description:
      'Свойство, возвращающее количество символов в строке. Это свойство доступно только для чтения и не может быть изменено напрямую.',
    params: [],
    example: "let str = 'Hello World'\nconsole.log(str.length) // 11"
  },
  {
    name: 'object.toString()',
    description:
      'Метод возвращает строковое представление объекта. Может быть переопределен для настройки вывода при преобразовании объекта в строку.',
    params: [],
    example: "let obj = {name: 'John'}\nconsole.log(obj.toString()) // '[object Object]'"
  },
  {
    name: 'object.valueOf()',
    description:
      'Метод возвращает примитивное значение объекта. Используется движком JavaScript при попытке преобразовать объект к примитивному типу.',
    params: [],
    example: "let obj = {name: 'John', valueOf: () => 42}\nconsole.log(obj.valueOf()) // 42"
  },
  {
    name: 'object.hasOwnProperty(property)',
    description:
      'Метод проверяет, содержит ли объект указанное свойство как собственное (не унаследованное от прототипа). Возвращает булевое значение.',
    params: [
      {
        name: 'property',
        description: 'Имя свойства для проверки'
      }
    ],
    example:
      "let obj = {name: 'John'}\nconsole.log(obj.hasOwnProperty('name')) // true\nconsole.log(obj.hasOwnProperty('toString')) // false"
  },
  {
    name: 'object.isPrototypeOf(object2)',
    description:
      'Метод проверяет, находится ли объект в цепочке прототипов другого объекта. Возвращает булевое значение.',
    params: [
      {
        name: 'object2',
        description: 'Объект, цепочку прототипов которого нужно проверить'
      }
    ],
    example:
      'let parent = {}\nlet child = Object.create(parent)\nconsole.log(parent.isPrototypeOf(child)) // true'
  },
  {
    name: 'object.propertyIsEnumerable(property)',
    description:
      'Метод проверяет, является ли указанное свойство перечисляемым и содержится ли оно непосредственно в объекте (а не в цепочке прототипов).',
    params: [
      {
        name: 'property',
        description: 'Имя свойства для проверки'
      }
    ],
    example:
      "let obj = {name: 'John'}\nconsole.log(obj.propertyIsEnumerable('name')) // true\nconsole.log(obj.propertyIsEnumerable('toString')) // false"
  },
  {
    name: 'Object.keys(object)',
    description:
      'Статический метод, который возвращает массив перечисляемых свойств объекта в том же порядке, в котором они бы перечислялись циклом for...in. Метод возвращает только собственные свойства, не включая унаследованные.',
    params: [
      {
        name: 'object',
        description: 'Объект, чьи собственные перечисляемые свойства будут возвращены'
      }
    ],
    example: "let obj = {name: 'John', age: 30}\nconsole.log(Object.keys(obj)) // ['name', 'age']"
  },
  {
    name: 'Object.values(object)',
    description:
      'Статический метод, который возвращает массив значений перечисляемых свойств объекта в том же порядке, что и цикл for...in. Метод возвращает значения только собственных свойств, не включая унаследованные.',
    params: [
      {
        name: 'object',
        description: 'Объект, чьи собственные перечисляемые значения свойств будут возвращены'
      }
    ],
    example: "let obj = {name: 'John', age: 30}\nconsole.log(Object.values(obj)) // ['John', 30]"
  },
  {
    name: 'Object.entries(object)',
    description:
      'Статический метод, который возвращает массив собственных перечисляемых пар [ключ, значение] свойств объекта в том же порядке, что и цикл for...in. Каждый элемент массива - это массив с двумя элементами: ключом и значением.',
    params: [
      {
        name: 'object',
        description: 'Объект, чьи собственные перечисляемые пары [ключ, значение] будут возвращены'
      }
    ],
    example:
      "let obj = {name: 'John', age: 30}\nconsole.log(Object.entries(obj)) // [['name', 'John'], ['age', 30]]"
  },
  {
    name: 'Object.assign(target, ...sources)',
    description:
      'Статический метод, который копирует значения всех собственных перечисляемых свойств из одного или более исходных объектов в целевой объект. После копирования возвращает целевой объект. Если свойства совпадают, то значения из исходных объектов перезаписывают значения целевого объекта.',
    params: [
      {
        name: 'target',
        description: 'Целевой объект, в который будут скопированы свойства'
      },
      {
        name: '...sources',
        description:
          'Один или несколько исходных объектов, чьи свойства будут скопированы в целевой объект'
      }
    ],
    example:
      'let target = {a: 1}\nlet source = {b: 2, c: 3}\nlet result = Object.assign(target, source)\nconsole.log(result) // {a: 1, b: 2, c: 3}'
  },
  {
    name: 'Object.create(prototype, properties)',
    description:
      'Статический метод, который создает новый объект с указанным объектом прототипа и, при необходимости, дополнительными свойствами. Метод позволяет установить прототип нового объекта и определить его свойства с помощью дескрипторов.',
    params: [
      {
        name: 'prototype',
        description: 'Объект, который будет прототипом создаваемого объекта. Может быть null'
      },
      {
        name: 'properties',
        description: 'Необязательный объект, содержащий дескрипторы свойств нового объекта'
      }
    ],
    example:
      "let parent = {name: 'parent'}\nlet child = Object.create(parent)\nconsole.log(child.name) // 'parent'\nconsole.log(Object.getPrototypeOf(child) === parent) // true"
  },
  {
    name: 'Object.freeze(object)',
    description:
      'Статический метод, который замораживает объект, предотвращая добавление новых свойств, удаление существующих и изменение существующих свойств (значений и дескрипторов). Возвращает замороженный объект. После заморозки объект становится неизменяемым.',
    params: [
      {
        name: 'object',
        description: 'Объект, который будет заморожен'
      }
    ],
    example:
      "let obj = {name: 'John'}\nObject.freeze(obj)\nobj.name = 'Jane' // Не работает в strict mode\nobj.age = 30 // Не работает в strict mode\nconsole.log(obj.name) // 'John'\ndelete obj.name // Не работает в strict mode"
  },
  {
    name: 'Object.getOwnPropertyNames(object)',
    description:
      'Метод возвращает массив всех свойств (без наследуемых), найденных в указанном объекте. В отличие от Object.keys(), он включает в себя имена свойств, которые не перечисляются (non-enumerable).',
    params: [
      {
        name: 'object',
        description: 'Объект, из которого будут извлекаться имена собственных свойств.'
      }
    ],
    example: `const obj = { a: 1, b: 2 };
Object.defineProperty(obj, 'c', {
  value: 3,
  enumerable: false
});
console.log(Object.getOwnPropertyNames(obj)); // ['a', 'b', 'c']`
  },
  {
    name: 'Object.getPrototypeOf(object)',
    description:
      'Метод возвращает прототип (то есть значение внутреннего свойства [[Prototype]]) указанного объекта. Это позволяет получить ссылку на объект, который используется как прототип для другого объекта.',
    params: [
      {
        name: 'object',
        description: 'Объект, прототип которого нужно вернуть.'
      }
    ],
    example: `const proto = {};
const obj = Object.create(proto);
console.log(Object.getPrototypeOf(obj) === proto); // true`
  },
  {
    name: 'Object.is(value1, value2)',
    description:
      'Метод определяет, являются ли два значения одинаковыми. Два значения считаются одинаковыми, если они соответствуют следующим условиям: оба undefined, оба null, оба true или оба false, одинаковые строки одного размера с одинаковым содержимым, одинаковые числа и оба не равны NaN, или оба одинаковые объекты.',
    params: [
      {
        name: 'value1',
        description: 'Первое значение для сравнения.'
      },
      {
        name: 'value2',
        description: 'Второе значение для сравнения.'
      }
    ],
    example: `console.log(Object.is(25, 25)); // true
console.log(Object.is('foo', 'foo')); // true
console.log(Object.is([], [])); // false
console.log(Object.is(0, -0)); // false
console.log(Object.is(NaN, NaN)); // true`
  },
  {
    name: 'Object.seal(object)',
    description:
      'Метод запечатывает объект, предотвращая добавление новых свойств к объекту и делая все существующие свойства неудаляемыми. Существующие свойства могут быть изменены только если они writable. После запечатывания объекта невозможно распечатать его стандартными средствами.',
    params: [
      {
        name: 'object',
        description: 'Объект, который будет запечатан.'
      }
    ],
    example: `const obj = { prop: 42 };
Object.seal(obj);
obj.prop = 33; // работает
console.log(obj.prop); // 33
obj.newProp = 'test'; // игнорируется в строгом режиме вызывает ошибку
delete obj.prop; // игнорируется в строгом режиме вызывает ошибку`
  },
  {
    name: 'number.toString(radix)',
    description:
      'Метод возвращает строковое представление указанного числа. Необязательный параметр radix указывает основание системы счисления, используемое для представления числового значения.',
    params: [
      {
        name: 'radix',
        description:
          'Необязательный параметр. Целое число между 2 и 36, представляющее основание системы счисления для представления числа. По умолчанию 10.'
      }
    ],
    example: `let num = 255;
console.log(num.toString()); // '255'
console.log(num.toString(16)); // 'ff'
console.log(num.toString(2)); // '11111111'`
  },
  {
    name: 'number.toFixed(digits)',
    description:
      'Метод форматирует число с использованием нотации фиксированной точки. Возвращает строковое представление числа, округленного до указанного количества знаков после запятой.',
    params: [
      {
        name: 'digits',
        description:
          'Число цифр после десятичной точки. Значение должно быть между 0 и 20, хотя реализации могут поддерживать другие диапазоны.'
      }
    ],
    example: `let num = 123.456;
console.log(num.toFixed(2)); // '123.46'
console.log(num.toFixed(0)); // '123'
console.log((123.4).toFixed(3)); // '123.400'`
  },
  {
    name: 'number.toPrecision(precision)',
    description:
      'Метод возвращает строку, представляющую число с указанной точностью. Работает с научной нотацией в зависимости от величины числа и требуемой точности.',
    params: [
      {
        name: 'precision',
        description:
          'Число значащих цифр в числе. Если указано, результат будет представлен в экспоненциальной записи, если precision меньше числа целых цифр.'
      }
    ],
    example: `let num = 1234.567;
console.log(num.toPrecision()); // '1234.567'
console.log(num.toPrecision(4)); // '1.235e+3'
console.log(num.toPrecision(2)); // '1.2e+3'
console.log(num.toPrecision(1)); // '1e+3'`
  },
  {
    name: 'number.toLocaleString(locales, options)',
    description:
      'Метод возвращает строку с языко-зависимым представлением числа. Этот метод позволяет адаптировать формат числа для различных языков и региональных стандартов.',
    params: [
      {
        name: 'locales',
        description:
          'Строка с тегом языка BCP 47 или массив таких строк. Определяет язык, используемый для форматирования числа.'
      },
      {
        name: 'options',
        description:
          'Объект с настройками форматирования, например, style (currency, percent, decimal), currency (валюта при форматировании валюты), maximumFractionDigits и другие.'
      }
    ],
    example: `let num = 1234.567;
console.log(num.toLocaleString('ru-RU')); // '1 234,567'
console.log(num.toLocaleString('en-US')); // '1,234.567'
console.log(num.toLocaleString('de-DE')); // '1.234,567'
console.log(num.toLocaleString('ru-RU', { style: 'currency', currency: 'EUR' })); // '1 234,57 €'`
  },
  {
    name: 'Number.isFinite(number)',
    description:
      'Метод определяет, является ли переданное значение конечным числом. Это более надежная версия глобального isFinite() для проверки чисел.',
    params: [
      {
        name: 'number',
        description: 'Значение, которое будет проверяться на конечность.'
      }
    ],
    example: `console.log(Number.isFinite(Infinity)); // false
console.log(Number.isFinite(NaN)); // false
console.log(Number.isFinite(-Infinity)); // false
console.log(Number.isFinite(0)); // true
console.log(Number.isFinite(2e64)); // true
console.log(Number.isFinite('0')); // false`
  },
  {
    name: 'Number.isInteger(number)',
    description:
      'Метод определяет, является ли переданное значение целым числом. Возвращает true, если значение является числом и равно конечному целому числу, иначе false.',
    params: [
      {
        name: 'number',
        description: 'Значение, которое будет проверяться на целочисленность.'
      }
    ],
    example: `console.log(Number.isInteger(0)); // true
console.log(Number.isInteger(1)); // true
console.log(Number.isInteger(-100000)); // true
console.log(Number.isInteger(0.1)); // false
console.log(Number.isInteger(Math.PI)); // false
console.log(Number.isInteger(NaN)); // false
console.log(Number.isInteger(Infinity)); // false`
  },
  {
    name: 'Number.isNaN(number)',
    description:
      'Метод определяет, является ли переданное значение NaN (Not-a-Number). Это более надежная версия глобального isNaN() для проверки чисел.',
    params: [
      {
        name: 'number',
        description: 'Значение, которое будет проверяться на NaN.'
      }
    ],
    example: `console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN(Number.NaN)); // true
console.log(Number.isNaN(0 / 0)); // true
console.log(Number.isNaN('NaN')); // false
console.log(Number.isNaN(undefined)); // false
console.log(Number.isNaN({})); // false
console.log(Number.isNaN('blabla')); // false`
  },
  {
    name: 'Number.isSafeInteger(number)',
    description:
      'Метод определяет, является ли переданное значение безопасным целым числом. Безопасное целое число может быть точно представлено в системе с плавающей запятой IEEE-754 и его можно безопасно использовать в вычислениях без потери точности.',
    params: [
      {
        name: 'number',
        description: 'Значение, которое будет проверяться на безопасную целочисленность.'
      }
    ],
    example: `console.log(Number.isSafeInteger(3)); // true
console.log(Number.isSafeInteger(Math.pow(2, 53))); // false
console.log(Number.isSafeInteger(Math.pow(2, 53) - 1)); // true
console.log(Number.isSafeInteger(NaN)); // false
console.log(Number.isSafeInteger(Infinity)); // false
console.log(Number.isSafeInteger(3.1)); // false
console.log(Number.isSafeInteger(3.0)); // true`
  },
  {
    name: 'Number.parseFloat(string)',
    description:
      'Метод преобразует строку в число с плавающей запятой. Это более строгая и современная альтернатива глобальному parseFloat().',
    params: [
      {
        name: 'string',
        description: 'Строка, которую нужно преобразовать в число с плавающей запятой.'
      }
    ],
    example: `console.log(Number.parseFloat('3.14')); // 3.14
console.log(Number.parseFloat('3.14more non-digit characters')); // 3.14
console.log(Number.parseFloat('  3.14  ')); // 3.14
console.log(Number.parseFloat('FF')); // NaN
console.log(Number.parseFloat('3.14FF')); // 3.14`
  },
  {
    name: 'Number.parseInt(string, radix)',
    description:
      'Статический метод объекта Number, который преобразует строку в целое число. Аналогичен глобальной функции parseInt(), но обеспечивает более ясный синтаксис при работе с числовыми операциями. Метод извлекает числовое значение из строки, начиная с начала строки, игнорируя пробелы, до тех пор, пока не встретит символ, который не может быть частью числа.',
    params: [
      {
        name: 'string',
        description:
          'Строка, которую нужно преобразовать в целое число. Если переданный аргумент не является строкой, он будет преобразован в строку с помощью ToString абстрактной операции.'
      },
      {
        name: 'radix',
        description:
          "Целое число от 2 до 36, представляющее основание системы счисления, в которой представлено число в строке. Например, 10 для десятичной системы, 2 для двоичной, 16 для шестнадцатеричной. Если параметр опущен, предполагается, что система счисления - десятичная (основание 10), за исключением случаев, когда строка начинается с '0x' или '0X', тогда используется шестнадцатеричная система."
      }
    ],
    example:
      "Number.parseInt('42'); // 42\nNumber.parseInt('42', 10); // 42\nNumber.parseInt('10', 2); // 2 (двоичное число)\nNumber.parseInt('A', 16); // 10 (шестнадцатеричное число)\nNumber.parseInt('xyz'); // NaN"
  },

  {
    name: 'Array.from(arrayLike, mapFn, thisArg)',
    description:
      'Статический метод, который создаёт новый экземпляр Array из массивоподобного или итерируемого объекта.',
    params: [
      {
        name: 'arrayLike',
        description: 'Массивоподобный или итерируемый объект, преобразуемый в Array.'
      },
      {
        name: 'mapFn',
        description:
          'Необязательная функция, вызываемая для каждого элемента в создаваемом массиве.'
      },
      {
        name: 'thisArg',
        description: 'Значение, используемое в качестве this при выполнении функции mapFn.'
      }
    ],
    example:
      'Array.from("hello"); // ["h", "e", "l", "l", "o"]\nArray.from([1, 2, 3], x => x * 2); // [2, 4, 6]'
  },
  {
    name: 'Array.of(...items)',
    description:
      'Создает новый экземпляр Array со списком аргументов переменной длины, независимо от количества или типа аргументов.',
    params: [
      {
        name: '...items',
        description: 'Элементы, из которых создается массив.'
      }
    ],
    example: 'Array.of(1, 2, 3); // [1, 2, 3]\nArray.of(7); // [7]'
  },
  {
    name: 'array.concat(...arrays)',
    description:
      'Возвращает новый массив, состоящий из элементов этого массива, объединённых с другими массивами и/или значениями.',
    params: [
      {
        name: '...arrays',
        description: 'Массивы и/или значения, объединяемые с этим массивом.'
      }
    ],
    example: 'const arr1 = [1, 2];\nconst arr2 = [3, 4];\narr1.concat(arr2); // [1, 2, 3, 4]'
  },
  {
    name: 'array.forEach(callback, thisArg)',
    description: 'Вызывает функцию один раз для каждого элемента в массиве.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, вызываемая для каждого элемента. Принимает аргументы: currentValue, index, array.'
      },
      {
        name: 'thisArg',
        description: 'Значение, используемое в качестве this при выполнении callback.'
      }
    ],
    example: 'const arr = [1, 2, 3];\narr.forEach(element => console.log(element)); // 1, 2, 3'
  },
  {
    name: 'array.map(callback, thisArg)',
    description:
      'Создаёт новый массив с результатами вызова указанной функции для каждого элемента в массиве.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, создающая элемент нового массива. Принимает аргументы: currentValue, index, array.'
      },
      {
        name: 'thisArg',
        description: 'Значение, используемое в качестве this при выполнении callback.'
      }
    ],
    example: 'const arr = [1, 2, 3];\narr.map(x => x * 2); // [2, 4, 6]'
  },
  {
    name: 'array.filter(callback, thisArg)',
    description:
      'Создаёт новый массив со всеми элементами, которые прошли проверку, реализованную в передаваемой функции.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая проверяет каждый элемент. Возвращает true для сохранения элемента, false для пропуска.'
      },
      {
        name: 'thisArg',
        description: 'Значение, используемое в качестве this при выполнении callback.'
      }
    ],
    example: 'const arr = [1, 2, 3, 4];\narr.filter(x => x > 2); // [3, 4]'
  },
  {
    name: 'array.reduce(callback, initialValue)',
    description:
      'Вызывает функцию редуктора для каждого элемента массива, возвращая одно результирующее значение.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая выполняет операцию редукции. Принимает аргументы: accumulator, currentValue, currentIndex, array.'
      },
      {
        name: 'initialValue',
        description:
          'Значение, используемое в качестве первого аргумента для первого вызова callback.'
      }
    ],
    example: 'const arr = [1, 2, 3, 4];\narr.reduce((acc, curr) => acc + curr, 0); // 10'
  },
  {
    name: 'array.reduceRight(callback, initialValue)',
    description:
      'Применяет функцию к аккумулятору и каждому значению массива (справа налево), сворачивая его в одно значение.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, которая выполняет операцию редукции. Принимает аргументы: accumulator, currentValue, currentIndex, array.'
      },
      {
        name: 'initialValue',
        description:
          'Значение, используемое в качестве первого аргумента для первого вызова callback.'
      }
    ],
    example:
      'const arr = [[0, 1], [2, 3], [4, 5]];\narr.reduceRight((acc, curr) => acc.concat(curr), []); // [4, 5, 2, 3, 0, 1]'
  },
  {
    name: 'array.every(callback, thisArg)',
    description:
      'Проверяет, удовлетворяют ли все элементы массива условию, заданному в передаваемой функции.',
    params: [
      {
        name: 'callback',
        description: 'Функция, проверяющая каждый элемент. Возвращает true или false.'
      },
      {
        name: 'thisArg',
        description: 'Значение, используемое в качестве this при выполнении callback.'
      }
    ],
    example:
      'const arr = [1, 2, 3, 4];\narr.every(x => x > 0); // true\narr.every(x => x > 2); // false'
  },
  {
    name: 'array.some(callback, thisArg)',
    description:
      'Проверяет, удовлетворяет ли хотя бы один элемент массива условию, заданному в передаваемой функции.',
    params: [
      {
        name: 'callback',
        description: 'Функция, проверяющая каждый элемент. Возвращает true или false.'
      },
      {
        name: 'thisArg',
        description: 'Значение, используемое в качестве this при выполнении callback.'
      }
    ],
    example:
      'const arr = [1, 2, 3, 4];\narr.some(x => x > 3); // true\narr.some(x => x > 10); // false'
  },
  {
    name: 'array.find(callback, thisArg)',
    description:
      'Возвращает значение первого найденного в массиве элемента, которое удовлетворяет условию, заданному в передаваемой функции. В противном случае возвращает undefined.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, проверяющая каждый элемент. Возвращает true, если элемент удовлетворяет условию.'
      },
      {
        name: 'thisArg',
        description: 'Значение, используемое в качестве this при выполнении callback.'
      }
    ],
    example: 'const arr = [1, 2, 3, 4];\narr.find(x => x > 2); // 3'
  },
  {
    name: 'array.findIndex(callback, thisArg)',
    description:
      'Возвращает индекс первого элемента в массиве, который удовлетворяет условию, заданному в передаваемой функции. В противном случае возвращает -1.',
    params: [
      {
        name: 'callback',
        description:
          'Функция, проверяющая каждый элемент. Возвращает true, если элемент удовлетворяет условию.'
      },
      {
        name: 'thisArg',
        description: 'Значение, используемое в качестве this при выполнении callback.'
      }
    ],
    example: 'const arr = [1, 2, 3, 4];\narr.findIndex(x => x > 2); // 2'
  },
  {
    name: 'array@@iterator',
    description:
      'Символ @@iterator определяет метод итератора по умолчанию для массива, позволяющий использовать его в конструкциях, таких как for...of.',
    params: [],
    example:
      'const arr = [1, 2, 3];\nfor (const element of arr) {\n  console.log(element);\n} // 1, 2, 3'
  },
  {
    name: 'array[@@unscopables]',
    description:
      'Свойство, содержащее имена свойств, которые не должны быть включены в блок with для массива. Это позволяет предотвратить попадание некоторых методов в область видимости с помощью with.',
    params: [],
    example:
      '// Свойство @@unscopables скрывает некоторые методы от блока with\n// Это свойство определено по умолчанию для Array.prototype\nArray.prototype[Symbol.unscopables]; // { copyWithin: true, entries: true, fill: true, ... }'
  },

  {
    name: 'String.fromCharCode(...codePoints)',
    description:
      'Статический метод объекта String, который возвращает строку, созданную из указанной последовательности значений кодовых точек Unicode. Метод принимает любое количество аргументов, каждый из которых представляет собой значение кодовой точки Unicode.',
    params: [
      {
        name: '...codePoints',
        description:
          'Одно или несколько значений кодовых точек Unicode (целые числа от 0 до 65535 или от 0 до 1114111 для суррогатных пар)'
      }
    ],
    example:
      "String.fromCharCode(65, 66, 67); // Возвращает 'ABC'\nString.fromCharCode(97, 98, 99); // Возвращает 'abc'\nString.fromCharCode(0x2665, 0x2666); // Возвращает '♥♦'"
  },
  {
    name: 'String.fromCodePoint(...codePoints)',
    description:
      'Статический метод объекта String, который возвращает строку, созданную из указанной последовательности значений кодовых точек Unicode. В отличие от String.fromCharCode(), этот метод может обрабатывать значения вне основной многоязыковой плоскости (BMP), то есть значения выше 0xFFFF.',
    params: [
      {
        name: '...codePoints',
        description:
          'Одно или несколько значений кодовых точек Unicode, включая значения вне BMP (до 1114111)'
      }
    ],
    example:
      "String.fromCodePoint(65, 66, 67); // Возвращает 'ABC'\nString.fromCodePoint(128512); // Возвращает '😀'\nString.fromCodePoint(0x1F4A9); // Возвращает '💩'"
  },
  {
    name: 'string.replace(searchValue, replaceValue)',
    description:
      'Метод строки, который возвращает новую строку с первым вхождением шаблона, заменённым на указанное значение. Если шаблон не найден, возвращается копия исходной строки.',
    params: [
      {
        name: 'searchValue',
        description: 'Шаблон, который будет заменён. Может быть строкой или регулярным выражением.'
      },
      {
        name: 'replaceValue',
        description:
          'Значение, которое будет подставлено вместо найденного шаблона. Может быть строкой или функцией.'
      }
    ],
    example:
      "const str = 'Привет мир';\nstr.replace('мир', 'Вселенная'); // Возвращает 'Привет Вселенная'\nstr.replace(/мир/g, 'Вселенная'); // Возвращает 'Привет Вселенная'"
  },
  {
    name: 'string.replaceAll(searchValue, replaceValue)',
    description:
      'Метод строки, который возвращает новую строку с заменой всех вхождений шаблона на указанное значение. Если шаблон не найден, возвращается копия исходной строки.',
    params: [
      {
        name: 'searchValue',
        description:
          'Шаблон, который будет заменён. Может быть строкой или регулярным выражением с флагом g. Если это регулярное выражение без флага g, будет выброшена ошибка.'
      },
      {
        name: 'replaceValue',
        description:
          'Значение, которое будет подставлено вместо найденного шаблона. Может быть строкой или функцией.'
      }
    ],
    example:
      "const str = 'Привет мир, мир';\nstr.replaceAll('мир', 'Вселенная'); // Возвращает 'Привет Вселенная, Вселенная'\nstr.replaceAll(/мир/g, 'Вселенная'); // Возвращает 'Привет Вселенная, Вселенная'"
  },
  {
    name: 'string.substr(start, length)',
    description:
      'Метод строки, который возвращает часть строки между указанным начальным индексом и количеством символов. Этот метод устарел, рекомендуется использовать slice().',
    params: [
      {
        name: 'start',
        description:
          'Индекс первого символа для извлечения. Если значение отрицательное, отсчёт начинается с конца строки.'
      },
      {
        name: 'length',
        description:
          'Количество символов для извлечения. Если опущено, извлекаются все символы от начального индекса до конца строки.'
      }
    ],
    example:
      "const str = 'Привет мир';\nstr.substr(0, 7); // Возвращает 'Привет '\nstr.substr(7); // Возвращает 'мир'\nstr.substr(-3, 3); // Возвращает 'мир'"
  },
  {
    name: 'string@@iterator',
    description:
      'Символ @@iterator позволяет строкам быть итерируемыми. Это означает, что строки можно использовать в циклах for...of и других конструкциях, требующих итерации.',
    params: [],
    example:
      "const str = 'ABC';\nfor (const char of str) {\n  console.log(char); // Выводит 'A', затем 'B', затем 'C'\n}\n\nconst iterator = str[Symbol.iterator]();\nconsole.log(iterator.next().value); // Выводит 'A'\nconsole.log(iterator.next().value); // Выводит 'B'"
  },
  {
    name: 'Object.create(proto, properties)',
    description:
      'Статический метод, создающий новый объект с указанным прототипом и, опционально, свойствами объекта.',
    params: [
      {
        name: 'proto',
        description: 'Объект, который станет прототипом вновь созданного объекта. Может быть null.'
      },
      {
        name: 'properties',
        description:
          'Необязательный объект, содержащий дескрипторы свойств, которые будут добавлены к новому объекту.'
      }
    ],
    example:
      'const parent = { x: 1 };\nconst child = Object.create(parent);\nchild.y = 2;\nconsole.log(child.x); // 1 (наследуется от родителя)\nconsole.log(child.y); // 2 (локальное свойство)'
  },
  {
    name: 'Object.defineProperties(obj, props)',
    description:
      'Метод, который определяет новые или изменяет существующие свойства непосредственно на объекте, возвращая этот объект.',
    params: [
      {
        name: 'obj',
        description: 'Объект, на котором будут определены или изменены свойства.'
      },
      {
        name: 'props',
        description:
          'Объект, чьи собственные перечисляемые свойства указывают дескрипторы соответствующих свойств.'
      }
    ],
    example:
      "const obj = {};\nObject.defineProperties(obj, {\n  'property1': {\n    value: 42,\n    writable: true\n  },\n  'property2': {\n    value: 'Hello',\n    writable: false\n  }\n});\nconsole.log(obj.property1); // 42\nconsole.log(obj.property2); // 'Hello'"
  },
  {
    name: 'Object.defineProperty(obj, prop, descriptor)',
    description:
      'Метод, который определяет новое или изменяет существующее свойство непосредственно на объекте, возвращая этот объект.',
    params: [
      {
        name: 'obj',
        description: 'Объект, на котором будет определено или изменено свойство.'
      },
      {
        name: 'prop',
        description: 'Имя или Symbol свойства, которое будет определено или изменено.'
      },
      {
        name: 'descriptor',
        description: 'Дескриптор свойства, который будет определено или изменено.'
      }
    ],
    example:
      "const obj = {};\nObject.defineProperty(obj, 'property1', {\n  value: 42,\n  writable: true,\n  enumerable: true,\n  configurable: true\n});\nconsole.log(obj.property1); // 42"
  },
  {
    name: 'Object.entries(obj)',
    description:
      'Метод, который возвращает массив собственных перечисляемых пар [ключ, значение] объекта в том же порядке, что и в цикле for...in.',
    params: [
      {
        name: 'obj',
        description: 'Объект, чьи собственные перечисляемые пары [ключ, значение] будут возвращены.'
      }
    ],
    example:
      "const obj = { a: 1, b: 2, c: 3 };\nconst entries = Object.entries(obj);\nconsole.log(entries); // [['a', 1], ['b', 2], ['c', 3]]"
  },
  {
    name: 'Object.freeze(obj)',
    description:
      'Метод, который замораживает объект: это значит, что он предотвращает добавление новых свойств к объекту, удаление старых свойств из объекта и изменение существующих свойств.',
    params: [
      {
        name: 'obj',
        description: 'Объект, который будет заморожен.'
      }
    ],
    example:
      'const obj = {\n  prop: 42\n};\nObject.freeze(obj);\nobj.prop = 33; // Не имеет эффекта в строгом режиме (throw)\nconsole.log(obj.prop); // 42'
  },
  {
    name: 'Object.fromEntries(iterable)',
    description: 'Метод, который преобразует итерируемый объект пар ключ-значение в объект.',
    params: [
      {
        name: 'iterable',
        description: 'Итерируемый объект, элементами которого являются пары [ключ, значение].'
      }
    ],
    example:
      "const pairs = [['a', 1], ['b', 2], ['c', 3]];\nconst obj = Object.fromEntries(pairs);\nconsole.log(obj); // { a: 1, b: 2, c: 3 }"
  },
  {
    name: 'Object.getOwnPropertyDescriptor(obj, prop)',
    description: 'Метод, который возвращает дескриптор свойства для указанного свойства объекта.',
    params: [
      {
        name: 'obj',
        description: 'Объект, в котором будет искаться свойство.'
      },
      {
        name: 'prop',
        description: 'Имя или Symbol свойства, чей дескриптор должен быть получен.'
      }
    ],
    example:
      "const obj = { prop: 42 };\nconst descriptor = Object.getOwnPropertyDescriptor(obj, 'prop');\nconsole.log(descriptor.value); // 42\nconsole.log(descriptor.writable); // true"
  },
  {
    name: 'Object.getOwnPropertyDescriptors(obj)',
    description:
      'Метод, который возвращает объект, содержащий все собственные дескрипторы свойств объекта.',
    params: [
      {
        name: 'obj',
        description: 'Объект, чьи собственные дескрипторы свойств будут возвращены.'
      }
    ],
    example:
      'const obj = { prop: 42 };\nconst descriptors = Object.getOwnPropertyDescriptors(obj);\nconsole.log(descriptors.prop.value); // 42'
  },
  {
    name: 'Object.getOwnPropertyNames(obj)',
    description:
      'Метод, который возвращает массив всех собственных имен свойств объекта без свойств, доступных через его цепочку прототипов.',
    params: [
      {
        name: 'obj',
        description: 'Объект, чьи собственные имена свойств будут возвращены.'
      }
    ],
    example:
      "const obj = { a: 1, b: 2 };\nobj[Symbol('c')] = 3;\nconst propertyNames = Object.getOwnPropertyNames(obj);\nconsole.log(propertyNames); // ['a', 'b']"
  },
  {
    name: 'Object.getOwnPropertySymbols(obj)',
    description: 'Метод, который возвращает массив всех собственных символьных свойств объекта.',
    params: [
      {
        name: 'obj',
        description: 'Объект, чьи собственные символьные свойства будут возвращены.'
      }
    ],
    example:
      "const obj = {};\nconst sym1 = Symbol('a');\nconst sym2 = Symbol('b');\nobj[sym1] = 1;\nobj[sym2] = 2;\nconst symbols = Object.getOwnPropertySymbols(obj);\nconsole.log(symbols); // [Symbol(a), Symbol(b)]"
  },
  {
    name: 'Object.getPrototypeOf(obj)',
    description:
      'Метод, который возвращает прототип (т.е. внутреннее свойство [[Prototype]]) указанного объекта.',
    params: [
      {
        name: 'obj',
        description: 'Объект, прототип которого должен быть возвращен.'
      }
    ],
    example:
      'const proto = {};\nconst obj = Object.create(proto);\nconsole.log(Object.getPrototypeOf(obj) === proto); // true'
  },
  {
    name: 'Object.is(obj1, obj2)',
    description:
      'Метод, который определяет, равны ли два значения. Это более строгое сравнение, чем оператор == и ===.',
    params: [
      {
        name: 'obj1',
        description: 'Первое значение для сравнения.'
      },
      {
        name: 'obj2',
        description: 'Второе значение для сраj�нения.'
      }
    ],
    example:
      "console.log(Object.is(25, 25)); // true\nconsole.log(Object.is('foo', 'foo')); // true\nconsole.log(Object.is([], [])); // false\nconsole.log(Object.is(+0, -0)); // false\nconsole.log(Object.is(NaN, NaN)); // true"
  },
  {
    name: 'Object.isExtensible(obj)',
    description:
      'Метод, который определяет, является ли объект расширяемым (т.е. можно ли к нему добавлять новые свойства).',
    params: [
      {
        name: 'obj',
        description: 'Объект, который проверяется на расширяемость.'
      }
    ],
    example:
      'const obj = {};\nconsole.log(Object.isExtensible(obj)); // true\nObject.preventExtensions(obj);\nconsole.log(Object.isExtensible(obj)); // false'
  },
  {
    name: 'Object.isFrozen(obj)',
    description: 'Метод, который определяет, заморожен ли объект.',
    params: [
      {
        name: 'obj',
        description: 'Объект, который проверяется на заморозку.'
      }
    ],
    example:
      'const obj = { prop: 42 };\nconsole.log(Object.isFrozen(obj)); // false\nObject.freeze(obj);\nconsole.log(Object.isFrozen(obj)); // true'
  },

  {
    name: 'Object.isSealed(obj)',
    description:
      'Метод определяет, является ли объект запечатанным. Объект считается запечатанным, если он не расширяем и все его собственные свойства не настраиваемы (нельзя удалить или изменить дескрипторы), но значения изменяемых свойств всё ещё могут быть изменены.',
    params: [
      {
        name: 'obj',
        description: 'Объект, который проверяется на запечатанность'
      }
    ],
    example:
      'const obj = { prop: "value" };\nObject.seal(obj);\nconsole.log(Object.isSealed(obj)); // true'
  },
  {
    name: 'Object.keys(obj)',
    description:
      'Возвращает массив строк, содержащий имена всех собственных перечисляемых свойств указанного объекта. Свойства перечисляются в том же порядке, что и при ручном переборе через цикл for...in.',
    params: [
      {
        name: 'obj',
        description: 'Объект, чьи собственные перечисляемые свойства будут возвращены'
      }
    ],
    example: 'const obj = { a: 1, b: 2, c: 3 };\nconsole.log(Object.keys(obj)); // ["a", "b", "c"]'
  },
  {
    name: 'Object.preventExtensions(obj)',
    description:
      'Делает объект нерасширяемым, то есть предотвращает добавление новых свойств к объекту. После вызова этого метода невозможно будет добавить новые свойства к объекту, но существующие свойства можно изменять и удалять.',
    params: [
      {
        name: 'obj',
        description: 'Объект, который становится нерасширяемым'
      }
    ],
    example:
      'const obj = {};\nObject.preventExtensions(obj);\nobj.newProp = "test"; // В строгом режиме выбросит ошибку\nconsole.log(Object.isExtensible(obj)); // false'
  },
  {
    name: 'Object.seal(obj)',
    description:
      'Запечатывает объект, предотвращая добавление новых свойств к объекту и делая все существующие свойства не настраиваемыми. Значения существующих свойств всё ещё могут быть изменены, если они записываемые.',
    params: [
      {
        name: 'obj',
        description: 'Объект, который будет запечатан'
      }
    ],
    example:
      'const obj = { prop: "value" };\nObject.seal(obj);\nobj.prop = "new value"; // Работает\nobj.newProp = "test"; // Не работает в строгом режиме\nconsole.log(Object.isSealed(obj)); // true'
  },
  {
    name: 'Object.setPrototypeOf(obj, proto)',
    description:
      'Устанавливает прототип (т.е. внутреннее свойство [[Prototype]]) указанного объекта. Прототип может быть установлен в объект или null.',
    params: [
      {
        name: 'obj',
        description: 'Объект, которому будет установлен прототип'
      },
      {
        name: 'proto',
        description: 'Новый прототип для объекта. Может быть объектом или null'
      }
    ],
    example:
      'const obj = {};\nconst prototypeObj = { x: 42 };\nObject.setPrototypeOf(obj, prototypeObj);\nconsole.log(obj.x); // 42'
  },
  {
    name: 'Object.values(obj)',
    description:
      'Возвращает массив значений всех собственных перечисляемых свойств указанного объекта. Значения возвращаются в том же порядке, что и ключи в Object.keys().',
    params: [
      {
        name: 'obj',
        description: 'Объект, чьи собственные перечисляемые значения свойств будут возвращены'
      }
    ],
    example: 'const obj = { a: 1, b: 2, c: 3 };\nconsole.log(Object.values(obj)); // [1, 2, 3]'
  },
  {
    name: 'obj.hasOwnProperty(prop)',
    description:
      'Возвращает логическое значение, указывающее, содержит ли объект указанное свойство. Метод проверяет наличие свойства непосредственно в объекте, а не в цепочке прототипов.',
    params: [
      {
        name: 'prop',
        description: 'Имя свойства для проверки'
      }
    ],
    example:
      'const obj = { prop: "value" };\nconsole.log(obj.hasOwnProperty("prop")); // true\nconsole.log(obj.hasOwnProperty("toString")); // false'
  },
  {
    name: 'obj.propertyIsEnumerable(prop)',
    description:
      'Возвращает логическое значение, указывающее, является ли указанное свойство перечисляемым и находится ли оно непосредственно в объекте (не в цепочке прототипов).',
    params: [
      {
        name: 'prop',
        description: 'Имя свойства для проверки'
      }
    ],
    example:
      'const obj = { prop: "value" };\nconsole.log(obj.propertyIsEnumerable("prop")); // true\nconsole.log(obj.propertyIsEnumerable("toString")); // false'
  },
  {
    name: 'obj.toString()',
    description:
      'Возвращает строковое представление объекта. Этот метод обычно переопределяется в производных объектах для предоставления более полезного представления объекта.',
    params: [],
    example:
      'const obj = {};\nconsole.log(obj.toString()); // "[object Object]"\n\nconst arr = [1, 2, 3];\nconsole.log(arr.toString()); // "1,2,3"'
  },
  {
    name: 'obj.valueOf()',
    description:
      'Возвращает примитивное значение объекта. Метод используется для получения значения объекта, которое может быть использовано в выражениях.',
    params: [],
    example:
      'const obj = { value: 42 };\nconsole.log(obj.valueOf()); // { value: 42 }\n\nconst date = new Date();\nconsole.log(date.valueOf()); // Число миллисекунд с эпохи Unix'
  },
  {
    name: 'obj@@iterator',
    description:
      'Символьное свойство @@iterator указывает метод, возвращающий итератор для объекта. Объекты с этим свойством считаются итерируемыми.',
    params: [],
    example:
      'const myIterable = {\n  *[Symbol.iterator]() {\n    yield 1;\n    yield 2;\n    yield 3;\n  }\n};\n\nfor (const value of myIterable) {\n  console.log(value); // 1, 2, 3\n}'
  },
  {
    name: 'function.apply(thisArg, argsArray)',
    description:
      'Вызывает функцию с заданным значением this и передает аргументы в виде массива. Это позволяет вызвать функцию с произвольным контекстом и списком аргументов.',
    params: [
      {
        name: 'thisArg',
        description: 'Значение this, передаваемое в функцию при вызове'
      },
      {
        name: 'argsArray',
        description: 'Массив (или массивоподобный объект) аргументов, передаваемых в функцию'
      }
    ],
    example:
      'function greet(greeting, punctuation) {\n  return greeting + " " + this.name + punctuation;\n}\n\nconst person = { name: "John" };\nconst args = ["Hello", "!"];\nconsole.log(greet.apply(person, args)); // "Hello John!"'
  },
  {
    name: 'function.bind(thisArg, ...args)',
    description:
      'Создает новую функцию, которая при вызове устанавливает своё значение this в предоставленное значение, с предоставленными аргументами, перед поставленными перед любыми аргументами, которые были предоставлены при первоначальном вызове.',
    params: [
      {
        name: 'thisArg',
        description: 'Значение this, которое будет передано в новую связанную функцию'
      },
      {
        name: '...args',
        description: 'Аргументы, которые будут частично применены к новой функции'
      }
    ],
    example:
      'function multiply(a, b) {\n  return a * b * this.factor;\n}\n\nconst boundFunc = multiply.bind({ factor: 2 });\nconsole.log(boundFunc(5, 6)); // 60'
  },
  {
    name: 'function.call(thisArg, ...args)',
    description:
      'Вызывает функцию с заданным значением this и передает аргументы по отдельности. Похож на apply(), но аргументы передаются как отдельные параметры, а не как массив.',
    params: [
      {
        name: 'thisArg',
        description: 'Значение this, передаваемое в функцию при вызове'
      },
      {
        name: '...args',
        description: 'Аргументы, передаваемые в функцию по отдельности'
      }
    ],
    example:
      'function greet(greeting, punctuation) {\n  return greeting + " " + this.name + punctuation;\n}\n\nconst person = { name: "John" };\nconsole.log(greet.call(person, "Hello", "!")); // "Hello John!"'
  },
  {
    name: 'function.toString()',
    description:
      "Возвращает строковое представление функции. Для встроенных функций возвращается строка '[native code]', а для пользовательских функций возвращается исходный код функции.",
    params: [],
    example:
      'function myFunction() {\n  return "Hello World";\n}\n\nconsole.log(myFunction.toString());\n// Выведет весь исходный код функции в виде строки'
  },

  {
    name: 'Date.now()',
    description:
      'Статический метод Date.now() возвращает числовое значение, соответствующее текущему времени - количество миллисекунд, прошедших с начала эпохи Unix (00:00:00 UTC, 1 января 1970 года).',
    params: [],
    example: 'console.log(Date.now()); // Пример вывода: 1708234567890'
  },

  {
    name: 'Date.parse(dateString)',
    description:
      'Статический метод Date.parse() анализирует строковое представление даты и возвращает количество миллисекунд, прошедших с начала эпохи Unix (00:00:00 UTC, 1 января 1970 года). Если строка не может быть распознана как действительная дата, возвращается NaN.',
    params: [
      {
        name: 'dateString',
        description:
          'Строка, представляющая дату и время. Может быть в различных форматах, включая ISO 8601, RFC2822 или другие общепринятые форматы даты/времени.'
      }
    ],
    example: `const timestamp = Date.parse('2023-01-01');
console.log(timestamp); // 1672531200000

const timestamp2 = Date.parse('2023-01-01T10:30:00Z');
console.log(timestamp2); // 1672569000000

const invalid = Date.parse('invalid date');
console.log(isNaN(invalid)); // true`
  },

  {
    name: 'Date.UTC(year, month, date, hours, minutes, seconds, ms)',
    description:
      'Статический метод Date.UTC() возвращает количество миллисекунд с начала эпохи Unix (00:00:00 UTC, 1 января 1970 года) для заданной даты и времени в формате UTC. В отличие от конструктора Date, этот метод использует только UTC, а не локальное время.',
    params: [
      {
        name: 'year',
        description:
          'Год, представленный четырьмя цифрами (например, 2023). Значения от 0 до 99 будут интерпретированы как годы с 1900 по 1999.'
      },
      {
        name: 'month',
        description: 'Месяц в году, от 0 (январь) до 11 (декабрь).'
      },
      {
        name: 'date',
        description: 'День месяца, от 1 до 31. По умолчанию 1.'
      },
      {
        name: 'hours',
        description: 'Часы дня, от 0 до 23. По умолчанию 0.'
      },
      {
        name: 'minutes',
        description: 'Минуты, от 0 до 59. По умолчанию 0.'
      },
      {
        name: 'seconds',
        description: 'Секунды, от 0 до 59. По умолчанию 0.'
      },
      {
        name: 'ms',
        description: 'Миллисекунды, от 0 до 999. По умолчанию 0.'
      }
    ],
    example: `const utcTimestamp = Date.UTC(2023, 0, 1); // 1672531200000 (январь - это 0)
console.log(new Date(utcTimestamp)); // Sun Jan 01 2023 03:00:00 GMT+0300 (для московского времени)

const utcTimestamp2 = Date.UTC(2023, 0, 1, 10, 30, 0, 0); // 1672569000000
console.log(new Date(utcTimestamp2)); // Sun Jan 01 2023 13:30:00 GMT+0300`
  },

  {
    name: 'date.toDateString()',
    description:
      'Метод toDateString() возвращает часть даты (день, месяц, год) объекта Date в виде легко читаемой строки в американском английском формате.',
    params: [],
    example: `const date = new Date();
console.log(date.toDateString()); // Пример: 'Mon Feb 06 2026'

const specificDate = new Date('2023-05-15');
console.log(specificDate.toDateString()); // 'Mon May 15 2023'`
  },

  {
    name: 'date.toISOString()',
    description:
      'Метод toISOString() возвращает строку в формате ISO 8601, представляющую дату в часовом поясе UTC. Формат строки: YYYY-MM-DDTHH:mm:ss.sssZ.',
    params: [],
    example: `const date = new Date();
console.log(date.toISOString()); // Пример: '2026-02-06T15:01:49.541Z'

const specificDate = new Date('2023-05-15T10:30:00');
console.log(specificDate.toISOString()); // '2023-05-15T10:30:00.000Z'`
  },

  {
    name: 'date.toJSON()',
    description:
      'Метод toJSON() возвращает строковое представление объекта Date. При сериализации объекта Date в JSON, этот метод вызывается автоматически.',
    params: [],
    example: `const date = new Date('2023-05-15T10:30:00');
console.log(date.toJSON()); // '2023-05-15T10:30:00.000Z'

const obj = { birthDate: new Date('1990-01-01'), now: new Date() };
console.log(JSON.stringify(obj));
// '{"birthDate":"1990-01-01T00:00:00.000Z","now":"2026-02-06T15:01:49.541Z"}'`
  },

  {
    name: 'date.toLocaleDateString(locales, options)',
    description:
      'Метод toLocaleDateString() возвращает строковое представление только даты части указанного объекта Date в строковом формате, принятом в указанной локали (языке).',
    params: [
      {
        name: 'locales',
        description:
          'Необязательный параметр. Строка тега языка BCP 47 или массив таких строк, определяющих локаль, в которой необходимо отформатировать дату. Если аргумент не задан, используется локаль по умолчанию.'
      },
      {
        name: 'options',
        description:
          'Необязательный объект, определяющий форматирование даты. Может содержать такие свойства как weekday, year, month, day и другие.'
      }
    ],
    example: `const date = new Date('2023-05-15');
console.log(date.toLocaleDateString()); // '5/15/2023' (для en-US локали)

console.log(date.toLocaleDateString('ru-RU')); // '15.05.2023'

console.log(date.toLocaleDateString('ru-RU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
// 'понедельник, 15 мая 2023 г.'`
  },

  {
    name: 'date.toLocaleString(locales, options)',
    description:
      'Метод toLocaleString() возвращает строковое представление объекта Date в строковом формате, принятом в указанной локали (языке), включая информацию о дате и времени.',
    params: [
      {
        name: 'locales',
        description:
          'Необязательный параметр. Строка тега языка BCP 47 или массив таких строк, определяющих локаль, в которой необходимо отформатировать дату и время.'
      },
      {
        name: 'options',
        description:
          'Необязательный объект, определяющий форматирование даты и времени. Может содержать свойства, влияющие на отображение года, месяца, дня, часа, минут и т.д.'
      }
    ],
    example: `const date = new Date('2023-05-15T10:30:00');
console.log(date.toLocaleString()); // '5/15/2023, 10:30:00 AM' (для en-US локали)

console.log(date.toLocaleString('ru-RU')); // '15.05.2023, 10:30:00'

console.log(date.toLocaleString('ru-RU', { dateStyle: 'full', timeStyle: 'short' }));
// 'понедельник, 15 мая 2023 г., 10:30'`
  },

  {
    name: 'date.toLocaleTimeString(locales, options)',
    description:
      'Метод toLocaleTimeString() возвращает строковое представление только времени части указанного объекта Date в строковом формате, принятом в указанной локали (языке).',
    params: [
      {
        name: 'locales',
        description:
          'Необязательный параметр. Строка тега языка BCP 47 или массив таких строк, определяющих локаль, в которой необходимо отформатировать время.'
      },
      {
        name: 'options',
        description:
          'Необязательный объект, определяющий форматирование времени. Может содержать такие свойства как hour, minute, second и другие.'
      }
    ],
    example: `const date = new Date('2023-05-15T10:30:45');
console.log(date.toLocaleTimeString()); // '10:30:45 AM' (для en-US локали)

console.log(date.toLocaleTimeString('ru-RU')); // '10:30:45'

console.log(date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
// '10:30:45'`
  },

  {
    name: 'date.toString()',
    description:
      'Метод toString() возвращает строковое представление объекта Date в удобочитаемом формате. Возвращаемое значение является строкой в местном часовом поясе и имеет фиксированный формат.',
    params: [],
    example: `const date = new Date();
console.log(date.toString()); // Пример: 'Mon Feb 06 2026 18:01:49 GMT+0300 (Москва, стандартное время)'

const specificDate = new Date('2023-05-15T10:30:00');
console.log(specificDate.toString()); // 'Mon May 15 2023 10:30:00 GMT+0300'`
  },

  {
    name: 'date.toTimeString()',
    description:
      'Метод toTimeString() возвращает часть времени (часы, минуты, секунды и миллисекунды) объекта Date в виде легко читаемой строки.',
    params: [],
    example: `const date = new Date();
console.log(date.toTimeString()); // Пример: '18:01:49 GMT+0300 (Москва, стандартное время)'

const specificDate = new Date('2023-05-15T10:30:45');
console.log(specificDate.toTimeString()); // '10:30:45 GMT+0300'`
  },

  {
    name: 'date.toUTCString()',
    description:
      'Метод toUTCString() возвращает строку, представляющую дату в формате времени по Гринвичу (UTC).',
    params: [],
    example: `const date = new Date();
console.log(date.toUTCString()); // Пример: 'Mon, 06 Feb 2026 15:01:49 GMT'

const specificDate = new Date('2023-05-15T10:30:45');
console.log(specificDate.toUTCString()); // 'Mon, 15 May 2023 07:30:45 GMT'`
  },

  {
    name: 'date.valueOf()',
    description:
      'Метод valueOf() возвращает примитивное значение объекта Date в виде числа, равного количеству миллисекунд, прошедших с начала эпохи Unix (00:00:00 UTC, 1 января 1970 года).',
    params: [],
    example: `const date = new Date();
console.log(date.valueOf()); // Пример: 1708234567890

const date2 = new Date('2023-01-01');
console.log(date2.valueOf()); // 1672531200000

// Метод автоматически вызывается при числовых операциях
const now = new Date();
const yesterday = new Date(now.valueOf() - 86400000); // 86400000 миллисекунд в одном дне
console.log(yesterday); // Дата вчерашt�его дня`
  },

  {
    name: 'regexp.exec(string)',
    description:
      'Метод exec() выполняет поиск совпадений между регулярным выражением и строкой. Возвращает массив с результатами или null, если совпадений не найдено. Метод также обновляет свойства регулярного выражения, такие как lastIndex при использовании флага g.',
    params: [
      {
        name: 'string',
        description:
          'Строка, в которой будет производиться поиск совпадений с регулярным выражением.'
      }
    ],
    example: `const regex = /\\w+/g;
const str = 'Hello world!';
const result = regex.exec(str);
console.log(result); // ['Hello', index: 0, input: 'Hello world!', groups: undefined]

// При повторном вызове с флагом g
const result2 = regex.exec(str);
console.log(result2); // ['world', index: 6, input: 'Hello world!', groups: undefined]

const noMatch = /\\d+/.exec('Hello');
console.log(noMatch); // null`
  },

  {
    name: 'regexp.test(string)',
    description:
      'Метод test() выполняет поиск совпадений между регулярным выражением и строкой. Возвращает true, если совпадение найдено, и false в противном случае. При каждом вызове метод также обновляет свойство lastIndex регулярного выражения при использовании флага g.',
    params: [
      {
        name: 'string',
        description:
          'Строка, в которой будет производиться проверка на совпадение с регулярным выражением.'
      }
    ],
    example: `const regex = /\\d+/;
console.log(regex.test('Hello123')); // true
console.log(regex.test('Hello')); // false

// С флагом g и повторным использованием
const globalRegex = /\\w+/g;
const str = 'Hello world';
console.log(globalRegex.test(str)); // true
console.log(globalRegex.lastIndex); // 5 (позиция после 'Hello')
console.log(globalRegex.test(str)); // true
console.log(globalRegex.lastIndex); // 10 (позиция после 'world')
console.log(globalRegex.test(str)); // false (больше совпадений нет)`
  },

  {
    name: 'regexp.toString()',
    description:
      'Метод toString() возвращает строковое представление регулярного выражения. Возвращаемая строка имеет формат /pattern/flags.',
    params: [],
    example: `const regex1 = /hello/i;
console.log(regex1.toString()); // '/hello/i'

const regex2 = new RegExp('world', 'g');
console.log(regex2.toString()); // '/world/g'

const regex3 = /[0-9]+/gi;
console.log(regex3.toString()); // '/[0-9]+/gi'`
  },

  {
    name: 'regexp[@@match]',
    description:
      'Символьное свойство @@match определяет метод, используемый для сопоставления регулярного выражения со строкой. Вызывается методом String.prototype.match() при сопоставлении регулярного выражения со строкой.',
    params: [
      {
        name: 'string',
        description: 'Строка, с которой будет сопоставлено регулярное выражение.'
      }
    ],
    example: `const regex = /\\w+/g;
const str = 'Hello world!';
const result = str[regex[Symbol.match]](str);
console.log(result); // ['Hello', 'world']

// Прямой вызов через Symbol
const result2 = 'test123'.match(/\\d+/g);
console.log(result2); // ['123']`
  },

  {
    name: 'regexp[@@matchAll]',
    description:
      'Символьное свойство @@matchAll определяет метод, используемый для поиска всех совпадений регулярного выражения со строкой, включая группировки захвата. Вызывается методом String.prototype.matchAll().',
    params: [
      {
        name: 'string',
        description:
          'Строка, с которой будет сопоставлено регулярное выражение для поиска всех совпадений.'
      }
    ],
    example: `const regex = /t(e)(st(\\d?))/g;
const str = 'test1test2';
const matches = str.matchAll(regex);

for (const match of matches) {
  console.log(match);
}
// Выводит:
// ['test1', 'e', 'st1', '1', index: 0, input: 'test1test2', groups: undefined]
// ['test2', 'e', 'st2', '2', index: 5, input: 'test1test2', groups: undefined]`
  },

  {
    name: 'regexp[@@replace](string, replaceValue)',
    description:
      'Символьное свойство @@replace определяет метод, используемый для замены совпадающих подстрок в строке. Вызывается методом String.prototype.replace() при замене подстрок в строке с использованием регулярного выражения.',
    params: [
      {
        name: 'string',
        description: 'Строка, в которой будут производиться замены.'
      },
      {
        name: 'replaceValue',
        description:
          'Значение, которое будет подставлено вместо найденных совпадений. Может быть строкой или функцией.'
      }
    ],
    example: `const regex = /\\w+/g;
const str = 'Hello world!';
const result = str[regex[Symbol.replace]](str, 'Hi');
console.log(result); // 'Hi Hi!'

// Использование функции для замены
const result2 = 'Hello world'.replace(/(\\w+) (\\w+)/, (match, p1, p2) => \`\${p2}, \${p1}!\`);
console.log(result2); // 'world, Hello!'`
  },

  {
    name: 'regexp[@@search]',
    description:
      'Символьное свойство @@search определяет метод, используемый для поиска совпадения между регулярным выражением и строкой. Возвращает индекс первого совпадения или -1, если совпадений не найдено. Вызывается методом String.prototype.search().',
    params: [
      {
        name: 'string',
        description: 'Строка, в которой будет произведен поиск совпадений.'
      }
    ],
    example: `const regex = /world/;
const str = 'Hello world!';
const index = str[regex[Symbol.search]](str);
console.log(index); // 6

// Прямой вызов через метод строки
const index2 = 'Hello world!'.search(/world/);
console.log(index2); // 6

const index3 = 'Hello!'.search(/world/);
console.log(index3); // -1`
  },

  {
    name: 'regexp[@@split](string, limit)',
    description:
      'Символьное свойство @@split определяет метод, используемый для разделения строки на массив подстрок по совпадениям регулярного выражения. Вызывается методом String.prototype.split().',
    params: [
      {
        name: 'string',
        description: 'Строка, которая будет разделена на подстроки.'
      },
      {
        name: 'limit',
        description:
          'Необязательное целое число, определяющее максимальное количество возвращаемых подстрок.'
      }
    ],
    example: `const regex = /\\s+/;
const str = 'Hello world JavaScript';
const result = str[regex[Symbol.split]](str);
console.log(result); // ['Hello', 'world', 'JavaScript']

// Прямой вызов через метод строки
const result2 = 'a,b,c,d'.split(/[,]/);
console.log(result2); // ['a', 'b', 'c', 'd']

// С ограничением
const result3 = 'a,b,c,d'.split(/[,]/, 2);
console.log(result3); // ['a', 'b']`
  },

  {
    name: 'Object.getOwnPropertyNames(object)',
    description:
      'Метод возвращает массив всех собственных имен свойств объекта, включая неперечисляемые. В отличие от Object.keys(), который возвращает только перечисляемые свойства, этот метод возвращает все собственные свойства объекта.',
    params: [
      {
        name: 'object',
        description: 'Объект, из которого будут извлекаться имена собственных свойств'
      }
    ],
    example:
      'const obj = { a: 1, b: 2 };\nObject.defineProperty(obj, "c", { value: 3, enumerable: false });\nconsole.log(Object.getOwnPropertyNames(obj)); // ["a", "b", "c"]'
  },
  {
    name: 'Object.getPrototypeOf(object)',
    description:
      'Метод возвращает прототип объекта (значение внутреннего свойства [[Prototype]]). Это стандартный способ получить ссылку на прототип объекта.',
    params: [
      {
        name: 'object',
        description: 'Объект, прототип которого нужно получить'
      }
    ],
    example:
      'const obj = {};\nconsole.log(Object.getPrototypeOf(obj) === Object.prototype); // true'
  },
  {
    name: 'Object.is(value1, value2)',
    description:
      'Метод определяет, являются ли два значения одинаковыми. Это более строгая версия оператора сравнения ===, которая учитывает особые случаи, такие как NaN и -0/+0.',
    params: [
      {
        name: 'value1',
        description: 'Первое значение для сравнения'
      },
      {
        name: 'value2',
        description: 'Второе значение для сравнения'
      }
    ],
    example:
      'console.log(Object.is(0, -0)); // false\nconsole.log(Object.is(NaN, NaN)); // true\nconsole.log(Object.is("foo", "foo")); // true'
  },
  {
    name: 'Object.seal(object)',
    description:
      'Метод запечатывает объект, предотвращая добавление новых свойств к объекту и делая все существующие свойства ненастраиваемыми. Существующие свойства можно изменять, но нельзя удалять или изменять их дескрипторы.',
    params: [
      {
        name: 'object',
        description: 'Объект, который нужно запечатать'
      }
    ],
    example:
      'const obj = { prop: 1 };\nObject.seal(obj);\nobj.prop = 2; // разрешено\nobj.newProp = 3; // не разрешено в strict mode\nconsole.log(obj.newProp); // undefined'
  },
  {
    name: 'number.toString(radix)',
    description:
      'Метод возвращает строковое представление числа с возможностью указания системы счисления. Радиус определяет основание системы счисления, в которой будет представлено число.',
    params: [
      {
        name: 'radix',
        description:
          'Необязательный параметр. Целое число между 2 и 36, представляющее систему счисления. По умолчанию 10.'
      }
    ],
    example:
      'let num = 255;\nconsole.log(num.toString()); // "255"\nconsole.log(num.toString(16)); // "ff"\nconsole.log(num.toString(2)); // "11111111"'
  },
  {
    name: 'number.toFixed(digits)',
    description:
      'Метод форматирует число, используя обозначение с фиксированной запятой. Он форматирует число с указанным количеством знаков после запятой и возвращает строковое представление.',
    params: [
      {
        name: 'digits',
        description:
          'Количество цифр после десятичной точки. Значение должно быть в диапазоне от 0 до 20. По умолчанию 0.'
      }
    ],
    example:
      'let num = 123.456;\nconsole.log(num.toFixed(2)); // "123.46"\nconsole.log(num.toFixed(0)); // "123"'
  },
  {
    name: 'number.toPrecision(precision)',
    description:
      'Метод возвращает строку, представляющую число с указанной точностью. Точность определяет общее количество значащих цифр в числе.',
    params: [
      {
        name: 'precision',
        description:
          'Количество значащих цифр. Если указано, результат будет в экспоненциальной записи, если степень экспоненты больше 21 или меньше -7.'
      }
    ],
    example:
      'let num = 123.456;\nconsole.log(num.toPrecision(3)); // "123"\nconsole.log(num.toPrecision(5)); // "123.46"'
  },
  {
    name: 'number.toLocaleString(locales, options)',
    description:
      'Метод возвращает строку с языко-зависимым представлением числа. Этот метод позволяет форматировать числа в соответствии с локальными стандартами.',
    params: [
      {
        name: 'locales',
        description:
          'Строка тега локали BCP 47 или массив таких строк. Указывает, какие локали использовать для форматирования.'
      },
      {
        name: 'options',
        description:
          'Объект с настройками форматирования, например, стиль валюты, проценты, единицы измерения и т.д.'
      }
    ],
    example:
      'let num = 12345.67;\nconsole.log(num.toLocaleString("ru-RU")); // "12 345,67"\nconsole.log(num.toLocaleString("en-US", { style: "currency", currency: "USD" })); // "$12,345.67"'
  },
  {
    name: 'Number.isFinite(number)',
    description:
      'Метод определяет, является ли переданное значение конечным числом. Это более безопасная версия глобального метода isFinite(), которая не преобразует аргумент в число.',
    params: [
      {
        name: 'number',
        description: 'Значение для проверки на конечность'
      }
    ],
    example:
      'console.log(Number.isFinite(Infinity)); // false\nconsole.log(Number.isFinite(NaN)); // false\nconsole.log(Number.isFinite(-1)); // true\nconsole.log(Number.isFinite(0)); // true\nconsole.log(Number.isFinite(2e64)); // true\nconsole.log(Number.isFinite("0")); // false'
  },
  {
    name: 'Number.isInteger(number)',
    description:
      'Метод определяет, является ли переданное значение целым числом. Число считается целым, если оно не имеет дробной части.',
    params: [
      {
        name: 'number',
        description: 'Значение для проверки на целочисленность'
      }
    ],
    example:
      'console.log(Number.isInteger(0)); // true\nconsole.log(Number.isInteger(1)); // true\nconsole.log(Number.isInteger(-100000)); // true\nconsole.log(Number.isInteger(0.1)); // false\nconsole.log(Number.isInteger(Math.PI)); // false\nconsole.log(Number.isInteger("10")); // false'
  },
  {
    name: 'Number.isNaN(number)',
    description:
      'Метод определяет, является ли переданное значение NaN (Not-a-Number). Это более надежная версия глобального метода isNaN(), которая не преобразует аргумент в число перед проверкой.',
    params: [
      {
        name: 'number',
        description: 'Значение для проверки на NaN'
      }
    ],
    example:
      'console.log(Number.isNaN(NaN)); // true\nconsole.log(Number.isNaN(Number.NaN)); // true\nconsole.log(Number.isNaN(0 / 0)); // true\nconsole.log(Number.isNaN("NaN")); // false\nconsole.log(Number.isNaN(undefined)); // false\nconsole.log(Number.isNaN({})); // false'
  },
  {
    name: 'Number.isSafeInteger(number)',
    description:
      'Метод определяет, является ли переданное значение безопасным целым числом. Безопасное целое число - это целое число, которое может быть представлено точно в double precision IEEE-754 без округления.',
    params: [
      {
        name: 'number',
        description: 'Значение для проверки на безопасную целочисленность'
      }
    ],
    example:
      'console.log(Number.isSafeInteger(3)); // true\nconsole.log(Number.isSafeInteger(Math.pow(2, 53))); // false\nconsole.log(Number.isSafeInteger(Math.pow(2, 53) - 1)); // true\nconsole.log(Number.isSafeInteger(NaN)); // false\nconsole.log(Number.isSafeInteger(Infinity)); // false'
  },
  {
    name: 'Number.parseFloat(string)',
    description:
      'Метод принимает строку в качестве аргумента и возвращает первое число, найденное в строке. Это статический метод, эквивалентный глобальному методу parseFloat(), но принадлежащий Number в целях модульности.',
    params: [
      {
        name: 'string',
        description: 'Строка для анализа'
      }
    ],
    example:
      'console.log(Number.parseFloat("3.14")); // 3.14\nconsole.log(Number.parseFloat("3.14more non-digit characters")); // 3.14\nconsole.log(Number.parseFloat("FF")); // NaN'
  },

  {
    name: 'Math.pow(x, y)',
    description:
      'Метод Math.pow() возвращает основание, возведенное в степень показателя (основание^показатель).',
    params: [
      {
        name: 'x',
        description: 'Основание - число, которое будет возведено в степень.'
      },
      {
        name: 'y',
        description: 'Показатель степени - число, в которое возводится основание.'
      }
    ],
    example: 'Math.pow(2, 3); // 8\nMath.pow(4, 0.5); // 2\nMath.pow(10, -1); // 0.1'
  },
  {
    name: 'Math.random()',
    description:
      'Метод Math.random() возвращает псевдослучайное число с плавающей запятой из диапазона [0, 1), то есть от 0 (включительно) до 1 (не включительно).',
    params: [],
    example:
      'Math.random(); // Пример: 0.8472301985432\nMath.random() * 10; // Случайное число от 0 до 10 (не включая 10)\nMath.floor(Math.random() * 6) + 1; // Случайное целое число от 1 до 6'
  },
  {
    name: 'Math.round(x)',
    description:
      'Метод Math.round() возвращает значение числа, округленное до ближайшего целого. Если дробная часть числа равна 0.5, число округляется вверх до ближайшего большего целого.',
    params: [
      {
        name: 'x',
        description: 'Число, которое будет округлено до ближайшего целого.'
      }
    ],
    example:
      'Math.round(20.49); // 20\nMath.round(20.5); // 21\nMath.round(-20.5); // -20\nMath.round(-20.51); // -21'
  },
  {
    name: 'Math.sign(x)',
    description:
      'Метод Math.sign() возвращает знак числа, указывающий, является ли число положительным, отрицательным или нулем. Возвращает 1, -1, 0, -0 или NaN.',
    params: [
      {
        name: 'x',
        description: 'Число, знак которого нужно определить.'
      }
    ],
    example:
      'Math.sign(3); // 1\nMath.sign(-3); // -1\nMath.sign(0); // 0\nMath.sign(-0); // -0\nMath.sign("foo"); // NaN'
  },
  {
    name: 'Math.sin(x)',
    description: 'Метод Math.sin() возвращает синус числа. Параметр передается в радианах.',
    params: [
      {
        name: 'x',
        description: 'Число, представляющее угол в радианах, синус которого нужно вычислить.'
      }
    ],
    example:
      'Math.sin(0); // 0\nMath.sin(1); // 0.8414709848078965\nMath.sin(Math.PI / 2); // 1 (угол 90 градусов в радианах)'
  },
  {
    name: 'Math.sinh(x)',
    description: 'Метод Math.sinh() возвращает гиперболический синус числа.',
    params: [
      {
        name: 'x',
        description: 'Число, гиперболический синус которого нужно вычислить.'
      }
    ],
    example:
      'Math.sinh(0); // 0\nMath.sinh(1); // 1.1752011936438014\nMath.sinh(-1); // -1.1752011936438014'
  },
  {
    name: 'Math.sqrt(x)',
    description:
      'Метод Math.sqrt() возвращает положительный квадратный корень числа. Если переданное число отрицательно, метод возвращает NaN.',
    params: [
      {
        name: 'x',
        description: 'Число, квадратный корень которого нужно вычислить.'
      }
    ],
    example:
      'Math.sqrt(9); // 3\nMath.sqrt(2); // 1.4142135623730951\nMath.sqrt(0); // 0\nMath.sqrt(-1); // NaN'
  },
  {
    name: 'Math.tan(x)',
    description: 'Метод Math.tan() возвращает тангенс числа. Параметр передается в радианах.',
    params: [
      {
        name: 'x',
        description: 'Число, представляющее угол в радианах, тангенс которого нужно вычислить.'
      }
    ],
    example:
      'Math.tan(0); // 0\nMath.tan(1); // 1.5574077246549023\nMath.tan(Math.PI / 4); // 0.9999999999999999 (приблизительно 1, что соответствует 45 градусам)'
  },
  {
    name: 'Math.tanh(x)',
    description: 'Метод Math.tanh() возвращает гиперболический тангенс числа.',
    params: [
      {
        name: 'x',
        description: 'Число, гиперболический тангенс которого нужно вычислить.'
      }
    ],
    example:
      'Math.tanh(0); // 0\nMath.tanh(1); // 0.7615941559557649\nMath.tanh(-1); // -0.7615941559557649'
  },
  {
    name: 'Math.trunc(x)',
    description:
      'Метод Math.trunc() возвращает целую часть числа, удаляя дробную часть. Метод не округляет число, а просто отбрасывает дробную часть.',
    params: [
      {
        name: 'x',
        description: 'Число, целая часть которого будет возвращена.'
      }
    ],
    example:
      'Math.trunc(13.37); // 13\nMath.trunc(42.84); // 42\nMath.trunc(-0.123); // -0\nMath.trunc("-1.123"); // -1'
  },
  {
    name: 'JSON.parse(text, reviver)',
    description:
      'Метод JSON.parse() разбирает строку JSON, возможно с преобразованием полученного значения возвращаемого значения.',
    params: [
      {
        name: 'text',
        description: 'Строка JSON для разбора.'
      },
      {
        name: 'reviver',
        description:
          'Необязательная функция, которая принимает два параметра (ключ и значение) и возвращает преобразованное значение или undefined для удаления пары ключ-значение.'
      }
    ],
    example:
      'JSON.parse(\'{"name":"John", "age":30}\'); // {name: "John", age: 30}\nJSON.parse(\'[1, 2, 3]\'); // [1, 2, 3]\nJSON.parse(\'{"p": 5}\', (key, value) => typeof value === "number" ? value * 2 : value); // {p: 10}'
  },
  {
    name: 'JSON.stringify(value, replacer, space)',
    description:
      'Метод JSON.stringify() преобразует значение JavaScript в строку JSON. Объекты, массивы, числа, логические значения и null преобразуются в соответствующий формат JSON.',
    params: [
      {
        name: 'value',
        description: 'Значение JavaScript, которое будет преобразовано в строку JSON.'
      },
      {
        name: 'replacer',
        description:
          'Необязательная функция, которая указывает, какие значения в объекте должны быть сериализованы, или массив строк с указанием имен свойств, которые должны быть включены в объект.'
      },
      {
        name: 'space',
        description:
          'Необязательное количество пробелов для использования в качестве отступа при форматировании вывода JSON. Может быть числом от 0 до 10 или строкой длиной до 10 символов.'
      }
    ],
    example:
      'JSON.stringify({name: "John", age: 30}); // \'{"name":"John","age":30}\'\nJSON.stringify([1, 2, 3]); // \'[1,2,3]\'\nJSON.stringify({name: "John", age: 30}, null, 2); // Форматированная строка с отступами'
  },
  {
    name: 'Promise',
    description:
      'Promise (промис) - это объект, представляющий окончательное завершение или сбой асинхронной операции и её результирующее значение. Promise позволяет асинхронному методу возвращать значение так, как если бы синхронный метод возвращал значение. Вместо этого асинхронный метод возвращает promise, который в какой-то момент предоставит значение.',
    params: [],
    example:
      'const myPromise = new Promise((resolve, reject) => {\n  setTimeout(() => {\n    resolve("Успех!");\n  }, 1000);\n});\nmyPromise.then(result => console.log(result)); // "Успех!" через 1 секунду'
  },
  {
    name: 'Promise.all(iterable)',
    description:
      'Метод Promise.all() возвращает один Promise, который разрешается, когда все переданные Promise разрешаются, или отклоняется, когда любой из переданных Promise отклоняется.',
    params: [
      {
        name: 'iterable',
        description:
          'Итерируемый объект (например, массив), содержащий Promise объекты. Если в итерируемом объекте содержатся не Promise объекты, они преобразуются в Promise с помощью Promise.resolve().'
      }
    ],
    example:
      'const promise1 = Promise.resolve(3);\nconst promise2 = 42;\nconst promise3 = new Promise((resolve, reject) => {\n  setTimeout(resolve, 100, "foo");\n});\nPromise.all([promise1, promise2, promise3]).then(values => console.log(values)); // [3, 42, "foo"]'
  },
  {
    name: 'Promise.allSettled(iterable)',
    description:
      'Метод Promise.allSettled() возвращает один Promise, который разрешается, когда все переданные Promise разрешаются или отклоняются. Возвращает массив объектов с состоянием каждого Promise.',
    params: [
      {
        name: 'iterable',
        description:
          'Итерируемый объект (например, массив), содержащий Promise объекты. Если в итерируемом объекте содержатся не Promise объекты, они преобразуются в Promise с помощью Promise.resolve().'
      }
    ],
    example:
      'const promise1 = Promise.resolve(3);\nconst promise2 = new Promise((resolve, reject) => setTimeout(reject, 100, "ошибка"));\nPromise.allSettled([promise1, promise2]).then(results => console.log(results)); // [{status: "fulfilled", value: 3}, {status: "rejected", reason: "ошибка"}]'
  },
  {
    name: 'Promise.any(iterable)',
    description:
      'Метод Promise.any() принимает итерируемый объект Promise и возвращает один Promise, который разрешается со значением первого успешно разрешенного Promise, или отклоняется AggregateError, если все Promise отклонены.',
    params: [
      {
        name: 'iterable',
        description:
          'Итерируемый объект (например, массив), содержащий Promise объекты. Если в итерируемом объекте содержатся не Promise объекты, они преобразуются в Promise с помощью Promise.resolve().'
      }
    ],
    example:
      'const promise1 = Promise.reject(new Error("Ошибка 1"));\nconst promise2 = Promise.reject(new Error("Ошибка 2"));\nconst promise3 = Promise.resolve("Успех!");\nPromise.any([promise1, promise2, promise3]).then(value => console.log(value)); // "Успех!"'
  },
  {
    name: 'Promise.race(iterable)',
    description:
      'Метод Promise.race() возвращает один Promise, который разрешается или отклоняется со значением/причиной первого разрешенного Promise из итерируемого объекта.',
    params: [
      {
        name: 'iterable',
        description:
          'Итерируемый объект (например, массив), содержащий Promise объекты. Если в итерируемом объекте содержатся не Promise объекты, они преобразуются в Promise с помощью Promise.resolve().'
      }
    ],
    example:
      'const promise1 = new Promise(resolve => setTimeout(resolve, 500, "первый"));\nconst promise2 = new Promise((resolve, reject) => setTimeout(reject, 100, "ошибка"));\nPromise.race([promise1, promise2]).catch(error => console.log(error)); // "ошибка" - так как второй Promise отклоняется быстрее'
  },
  {
    name: 'Promise.resolve(value)',
    description:
      'Метод Promise.resolve() возвращает Promise, который разрешается с указанным значением. Если переданный объект является Promise, возвращается этот же объект Promise. Если переданный объект является thenable, Promise будет следовать этому thenable, разрешаясь или отклоняясь с тем же значением или причиной.',
    params: [
      {
        name: 'value',
        description:
          'Аргумент, с которым разрешается Promise. Может быть любым значением (число, строка, объект, Promise и т.д.).'
      }
    ],
    example:
      'Promise.resolve("успех").then(value => console.log(value)); // "успех"\nPromise.resolve(Promise.resolve("успех")).then(value => console.log(value)); // "успех"'
  },
  {
    name: 'Promise.reject(reason)',
    description:
      'Метод Promise.reject() возвращает Promise, который отклоняется с указанной причиной.',
    params: [
      {
        name: 'reason',
        description:
          'Причина отклонения Promise. Может быть любым значением (число, строка, объект, Error и т.д.).'
      }
    ],
    example:
      'Promise.reject(new Error("ошибка")).catch(error => console.log(error.message)); // "ошибка"'
  },
  {
    name: 'promise.catch(onRejected)',
    description:
      'Метод promise.catch() возвращает Promise и обрабатывает отклонения (ошибки) для Promise. Это удобный способ обработки ошибок в цепочке Promise.',
    params: [
      {
        name: 'onRejected',
        description:
          'Функция, которая вызывается, когда Promise отклоняется. Принимает один аргумент - причину отклонения (обычно объект ошибки).'
      }
    ],
    example:
      'Promise.reject(new Error("ошибка")).catch(error => console.log(error.message)); // "ошибка"\nPromise.resolve("успех").catch(error => console.log("не будет вызвано")); // не выполнится, так как Promise разрешается успешно'
  },
  {
    name: 'promise.finally(onFinally)',
    description:
      'Метод promise.finally() возвращает Promise, который вызывает предоставленную функцию при завершении Promise (будь то успешное разрешение или отклонение). Метод полезен для очистки ресурсов или выполнения кода, который должен выполниться в любом случае.',
    params: [
      {
        name: 'onFinally',
        description:
          'Функция, которая будет выполнена при завершении Promise (успешно или с ошибкой). У функции нет параметров.'
      }
    ],
    example:
      'Promise.resolve("успех").finally(() => console.log("завершено")).then(result => console.log(result)); // "завершено", затем "успех"\nPromise.reject("ошибка").finally(() => console.log("завершено")).catch(error => console.log(error)); // "завершено", затем "ошибка"'
  },
  {
    name: 'promise.then(onFulfilled, onRejected)',
    description:
      'Метод promise.then() добавляет обработчики для успешного разрешения или отклонения Promise и возвращает новый Promise, разрешение которого соответствует возвращаемому значению вызванного обработчика.',
    params: [
      {
        name: 'onFulfilled',
        description:
          'Необязательная функция, которая вызывается, когда Promise успешно разрешается. Принимает один аргумент - значение разрешения.'
      },
      {
        name: 'onRejected',
        description:
          'Необязательная функция, которая вызывается, когда Promise отклоняется. Принимает один аргумент - причину отклонения.'
      }
    ],
    example:
      'Promise.resolve("успех").then(result => console.log(result)); // "успех"\nPromise.reject("ошибка").then(null, error => console.log(error)); // "ошибка"'
  },

  {
    name: 'WeakMap.get(key)',
    description:
      'Метод возвращает значение, связанное с указанным ключом в WeakMap. Если ключ не найден, возвращается undefined.',
    params: [
      {
        name: 'key',
        description: 'Объект, который используется в качестве ключа для поиска значения в WeakMap'
      }
    ],
    example:
      "const wm = new WeakMap();\nconst obj = {};\nwm.set(obj, 'value');\nconsole.log(wm.get(obj)); // 'value'\nconsole.log(wm.get({})); // undefined"
  },
  {
    name: 'WeakMap.has(key)',
    description:
      'Метод проверяет, содержит ли WeakMap элемент с указанным ключом. Возвращает true, если элемент существует, иначе false.',
    params: [
      {
        name: 'key',
        description: 'Объект, который проверяется на наличие в WeakMap'
      }
    ],
    example:
      "const wm = new WeakMap();\nconst obj = {};\nwm.set(obj, 'value');\nconsole.log(wm.has(obj)); // true\nconsole.log(wm.has({})); // false"
  },
  {
    name: 'WeakMap.set(key, value)',
    description:
      'Метод устанавливает значение для указанного ключа в WeakMap и возвращает сам WeakMap объект. Ключ должен быть объектом.',
    params: [
      {
        name: 'key',
        description: 'Объект, который будет использоваться в качестве ключа в WeakMap'
      },
      {
        name: 'value',
        description: 'Значение, которое будет связано с ключом в WeakMap'
      }
    ],
    example:
      "const wm = new WeakMap();\nconst obj = {};\nwm.set(obj, 'value');\nconsole.log(wm.get(obj)); // 'value'"
  },
  {
    name: 'WeakMap.delete(key)',
    description:
      'Метод удаляет указанный элемент из WeakMap по ключу. Возвращает true, если элемент был успешно удален, иначе false.',
    params: [
      {
        name: 'key',
        description: 'Объект, который будет удален из WeakMap'
      }
    ],
    example:
      "const wm = new WeakMap();\nconst obj = {};\nwm.set(obj, 'value');\nconsole.log(wm.has(obj)); // true\nconsole.log(wm.delete(obj)); // true\nconsole.log(wm.has(obj)); // false"
  },
  {
    name: 'WeakSet',
    description:
      'WeakSet - это коллекция, которая позволяет хранить только уникальные объекты. В отличие от Set, WeakSet является слабой ссылкой на свои элементы, что позволяет избежать утечек памяти.',
    params: [],
    example:
      'const ws = new WeakSet();\nconst obj1 = {};\nconst obj2 = {};\nws.add(obj1);\nws.add(obj2);\nconsole.log(ws.has(obj1)); // true\nobj1 = null; // объект может быть удален сборщиком мусора'
  },
  {
    name: 'WeakSet.add(value)',
    description:
      'Метод добавляет новый объект в WeakSet. Если объект уже содержится в коллекции, он не будет добавлен снова.',
    params: [
      {
        name: 'value',
        description:
          'Объект, который будет добавлен в WeakSet. Только объекты могут быть добавлены в WeakSet.'
      }
    ],
    example:
      'const ws = new WeakSet();\nconst obj = {};\nws.add(obj);\nconsole.log(ws.has(obj)); // true'
  },
  {
    name: 'WeakSet.has(value)',
    description:
      'Метод проверяет, содержит ли WeakSet указанный объект. Возвращает true, если объект присутствует, иначе false.',
    params: [
      {
        name: 'value',
        description: 'Объект, который проверяется на наличие в WeakSet'
      }
    ],
    example:
      'const ws = new WeakSet();\nconst obj = {};\nws.add(obj);\nconsole.log(ws.has(obj)); // true\nconsole.log(ws.has({})); // false'
  },
  {
    name: 'WeakSet.delete(value)',
    description:
      'Метод удаляет указанный объект из WeakSet. Возвращает true, если объект был успешно удален, иначе false.',
    params: [
      {
        name: 'value',
        description: 'Объект, который будет удален из WeakSet'
      }
    ],
    example:
      'const ws = new WeakSet();\nconst obj = {};\nws.add(obj);\nconsole.log(ws.has(obj)); // true\nconsole.log(ws.delete(obj)); // true\nconsole.log(ws.has(obj)); // false'
  },
  {
    name: 'Map.get(key)',
    description:
      'Метод возвращает значение, связанное с указанным ключом в Map. Если ключ не найден, возвращается undefined.',
    params: [
      {
        name: 'key',
        description:
          'Ключ, по которому производится поиск значения в Map. Может быть любого типа данных.'
      }
    ],
    example:
      "const myMap = new Map();\nmyMap.set('key1', 'value1');\nconsole.log(myMap.get('key1')); // 'value1'\nconsole.log(myMap.get('nonexistent')); // undefined"
  },
  {
    name: 'Map.has(key)',
    description:
      'Метод проверяет, содержит ли Map элемент с указанным ключом. Возвращает true, если элемент существует, иначе false.',
    params: [
      {
        name: 'key',
        description: 'Ключ, который проверяется на наличие в Map. Может быть любого типа данных.'
      }
    ],
    example:
      "const myMap = new Map();\nmyMap.set('key1', 'value1');\nconsole.log(myMap.has('key1')); // true\nconsole.log(myMap.has('key2')); // false"
  },
  {
    name: 'Map.set(key, value)',
    description:
      'Метод устанавливает значение для указанного ключа в Map и возвращает сам Map объект. Ключ может быть любого типа данных.',
    params: [
      {
        name: 'key',
        description:
          'Ключ, который будет ассоциирован со значением в Map. Может быть любого типа данных.'
      },
      {
        name: 'value',
        description: 'Значение, которое будет связано с ключом в Map'
      }
    ],
    example:
      "const myMap = new Map();\nmyMap.set('key1', 'value1');\nmyMap.set(42, 'numeric key');\nmyMap.set({}, 'object key');\nconsole.log(myMap.size); // 3"
  },
  {
    name: 'Map.delete(key)',
    description:
      'Метод удаляет указанный элемент из Map по ключу. Возвращает true, если элемент был успешно удален, иначе false.',
    params: [
      {
        name: 'key',
        description: 'Ключ элемента, который будет удален из Map'
      }
    ],
    example:
      "const myMap = new Map();\nmyMap.set('key1', 'value1');\nconsole.log(myMap.has('key1')); // true\nconsole.log(myMap.delete('key1')); // true\nconsole.log(myMap.has('key1')); // false"
  },
  {
    name: 'Map.clear()',
    description: 'Метод удаляет все элементы из Map, очищая коллекцию полностью.',
    params: [],
    example:
      "const myMap = new Map();\nmyMap.set('key1', 'value1');\nmyMap.set('key2', 'value2');\nconsole.log(myMap.size); // 2\nmyMap.clear();\nconsole.log(myMap.size); // 0\nconsole.log(myMap.has('key1')); // false"
  },
  {
    name: 'Map.entries()',
    description:
      'Метод возвращает новый итератор, содержащий пары [ключ, значение] для каждого элемента в Map в порядке их вставки.',
    params: [],
    example:
      "const myMap = new Map();\nmyMap.set('key1', 'value1');\nmyMap.set('key2', 'value2');\nfor (const entry of myMap.entries()) {\n  console.log(entry); // ['key1', 'value1'], ['key2', 'value2']\n}\n// Или через деструктуризацию\nfor (const [key, value] of myMap.entries()) {\n  console.log(`${key}: ${value}`); // 'key1: value1', 'key2: value2'\n}"
  },
  {
    name: 'Map.keys()',
    description:
      'Метод возвращает новый итератор, содержащий ключи для каждого элемента в Map в порядке их вставки.',
    params: [],
    example:
      "const myMap = new Map();\nmyMap.set('key1', 'value1');\nmyMap.set('key2', 'value2');\nfor (const key of myMap.keys()) {\n  console.log(key); // 'key1', 'key2'\n}\n// Также можно преобразовать в массив\nconst keysArray = Array.from(myMap.keys());\nconsole.log(keysArray); // ['key1', 'key2']"
  },
  {
    name: 'Map.values()',
    description:
      'Метод возвращает новый итератор, содержащий значения для каждого элемента в Map в порядке их вставки.',
    params: [],
    example:
      "const myMap = new Map();\nmyMap.set('key1', 'value1');\nmyMap.set('key2', 'value2');\nfor (const value of myMap.values()) {\n  console.log(value); // 'value1', 'value2'\n}\n// Также можно преобразовать в массив\nconst valuesArray = Array.from(myMap.values());\nconsole.log(valuesArray); // ['value1', 'value2']"
  },
  {
    name: 'Map[@@iterator]',
    description:
      'Возвращает итератор, который при каждом вызове метода next() возвращает пару [ключ, значение] для каждого элемента в Map в порядке их вставки. Это позволяет использовать Map в циклах for...of.',
    params: [],
    example:
      "const myMap = new Map();\nmyMap.set('key1', 'value1');\nmyMap.set('key2', 'value2');\n// Использование Map[@@iterator] через for...of\nfor (const [key, value] of myMap) {\n  console.log(`${key}: ${value}`); // 'key1: value1', 'key2: value2'\n}\n// Равносильно использованию myMap.entries()\nfor (const [key, value] of myMap.entries()) {\n  console.log(`${key}: ${value}`); // 'key1: value1', 'key2: value2'\n}"
  },

  {
    name: 'set.add(value)',
    description: 'Добавляет новое уникальное значение в конец объекта Set',
    params: [
      {
        name: 'value',
        description: 'Значение, которое нужно добавить в Set'
      }
    ],
    example:
      "const mySet = new Set(); mySet.add(1); mySet.add('строка'); console.log(mySet); // Set(2) {1, 'строка'}"
  },
  {
    name: 'set.has(value)',
    description: 'Проверяет, существует ли элемент с указанным значением в объекте Set',
    params: [
      {
        name: 'value',
        description: 'Значение для проверки наличия в Set'
      }
    ],
    example: 'const mySet = new Set([1, 2, 3]); console.log(mySet.has(2)); // true'
  },
  {
    name: 'set.delete(value)',
    description: 'Удаляет элемент с указанным значением из объекта Set',
    params: [
      {
        name: 'value',
        description: 'Значение для удаления из Set'
      }
    ],
    example:
      'const mySet = new Set([1, 2, 3]); mySet.delete(2); console.log(mySet); // Set(2) {1, 3}'
  },
  {
    name: 'set.clear()',
    description: 'Удаляет все элементы из объекта Set',
    params: [],
    example: 'const mySet = new Set([1, 2, 3]); mySet.clear(); console.log(mySet); // Set(0) {}'
  },
  {
    name: 'set.entries()',
    description:
      'Возвращает новый объект итератора, который содержит пары [значение, значение] для каждого элемента в Set',
    params: [],
    example:
      "const mySet = new Set(['a', 'b', 'c']); for(const [key, value] of mySet.entries()) {console.log(key, value); // 'a' 'a'; 'b' 'b'; 'c' 'c'}"
  },
  {
    name: 'set.keys()',
    description: 'Возвращает новый объект итератора, который содержит значения элементов Set',
    params: [],
    example:
      "const mySet = new Set(['a', 'b', 'c']); for(const key of mySet.keys()) {console.log(key); // 'a'; 'b'; 'c'}"
  },
  {
    name: 'set.values()',
    description: 'Возвращает новый объект итератора, который содержит значения элементов Set',
    params: [],
    example:
      "const mySet = new Set(['a', 'b', 'c']); for(const value of mySet.values()) {console.log(value); // 'a'; 'b'; 'c'}"
  },
  {
    name: 'set[@@iterator]()',
    description: 'Возвращает новый объект итератора, который содержит значения элементов Set',
    params: [],
    example:
      "const mySet = new Set(['a', 'b', 'c']); for(const item of mySet) {console.log(item); // 'a'; 'b'; 'c'}"
  },

  {
    name: 'ArrayBuffer.prototype.slice(begin, end)',
    description:
      'Метод slice() возвращает новый объект ArrayBuffer, содержимое которого является копией байтов указанного ArrayBuffer, начиная с индекса begin до индекса end.',
    params: [
      {
        name: 'begin',
        description:
          'Индекс, с которого начинается извлечение. Если отрицательный, отсчет идет с конца массива.'
      },
      {
        name: 'end',
        description:
          'Необязательный параметр. Индекс, которым заканчивается извлечение (не включая этот индекс). По умолчанию - длина буфера.'
      }
    ],
    example: `let buffer = new ArrayBuffer(8);
let slicedBuffer = buffer.slice(2, 5);
console.log(slicedBuffer.byteLength); // 3`
  },
  {
    name: 'DataView.prototype.getUint8(byteOffset, littleEndian)',
    description:
      'Метод getUint8() получает 8-битное беззнаковое целое число (unsigned byte) по указанному смещению байта из DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Смещение в байтах от начала DataView, с которого следует получить 8-битное целое число.'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Определяет, интерпретировать ли 8-битное целое число как little-endian. По умолчанию false (big-endian).'
      }
    ],
    example: `let buffer = new ArrayBuffer(16);
let view = new DataView(buffer);
view.setUint8(0, 255);
console.log(view.getUint8(0)); // 255`
  },
  {
    name: 'DataView.prototype.getInt8(byteOffset, littleEndian)',
    description:
      'Метод getInt8() получает 8-битное знаковое целое число (signed byte) по указанному смещению байта из DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Смещение в байтах от начала DataView, с которого следует получить 8-битное целое число.'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Определяет, интерпретировать ли 8-битное целое число как little-endian. По умолчанию false (big-endian).'
      }
    ],
    example: `let buffer = new ArrayBuffer(16);
let view = new DataView(buffer);
view.setInt8(0, -1);
console.log(view.getInt8(0)); // -1`
  },
  {
    name: 'DataView.prototype.getUint16(byteOffset, littleEndian)',
    description:
      'Метод getUint16() получает 16-битное беззнаковое целое число (unsigned short) по указанному смещению байта из DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Смещение в байтах от начала DataView, с которого следует получить 16-битное целое число. Должно быть кратно 2 для корректного выравнивания.'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Определяет, интерпретировать ли 16-битное целое число как little-endian. По умолчанию false (big-endian).'
      }
    ],
    example: `let buffer = new ArrayBuffer(16);
let view = new DataView(buffer);
view.setUint16(0, 65535);
console.log(view.getUint16(0)); // 65535`
  },
  {
    name: 'DataView.prototype.getInt16(byteOffset, littleEndian)',
    description:
      'Метод getInt16() получает 16-битное знаковое целое число (signed short) по указанному смещению байта из DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Смещение в байтах от начала DataView, с которого следует получить 16-битное целое число. Должно быть кратно 2 для корректного выравнивания.'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Определяет, интерпретировать ли 16-битное целое число как little-endian. По умолчанию false (big-endian).'
      }
    ],
    example: `let buffer = new ArrayBuffer(16);
let view = new DataView(buffer);
view.setInt16(0, -32768);
console.log(view.getInt16(0)); // -32768`
  },
  {
    name: 'DataView.prototype.getUint32(byteOffset, littleEndian)',
    description:
      'Метод getUint32() получает 32-битное беззнаковое целое число (unsigned long) по указанному смещению байта из DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Смещение в байтах от начала DataView, с которого следует получить 32-битное целое число. Должно быть кратно 4 для корректного выравнивания.'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Определяет, интерпретировать ли 32-битное целое число как little-endian. По умолчанию false (big-endian).'
      }
    ],
    example: `let buffer = new ArrayBuffer(16);
let view = new DataView(buffer);
view.setUint32(0, 4294967295);
console.log(view.getUint32(0)); // 4294967295`
  },
  {
    name: 'DataView.prototype.getInt32(byteOffset, littleEndian)',
    description:
      'Метод getInt32() получает 32-битное знаковое целое число (signed long) по указанному смещению байта из DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Смещение в байтах от начала DataView, с которого следует получить 32-битное целое число. Должно быть кратно 4 для корректного выравнивания.'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Определяет, интерпретировать ли 32-битное целое число как little-endian. По умолчанию false (big-endian).'
      }
    ],
    example: `let buffer = new ArrayBuffer(16);
let view = new DataView(buffer);
view.setInt32(0, -2147483648);
console.log(view.getInt32(0)); // -2147483648`
  },
  {
    name: 'DataView.prototype.getFloat32(byteOffset, littleEndian)',
    description:
      'Метод getFloat32() получает 32-битное значение с плавающей запятой (float) по указанному смещению байта из DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Смещение в байтах от начала DataView, с которого следует получить 32-битное значение с плавающей запятой. Должно быть кратно 4 для корректного выравнивания.'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Определяет, интерпретировать ли 32-битное значение с плавающей запятой как little-endian. По умолчанию false (big-endian).'
      }
    ],
    example: `let buffer = new ArrayBuffer(16);
let view = new DataView(buffer);
view.setFloat32(0, 3.14159);
console.log(view.getFloat32(0)); // приблизительно 3.14159`
  },
  {
    name: 'DataView.prototype.getFloat64(byteOffset, littleEndian)',
    description:
      'Метод getFloat64() получает 64-битное значение с плавающей запятой (double) по указанному смещению байта из DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Смещение в байтах от начала DataView, с которого следует получить 64-битное значение с плавающей запятой. Должно быть кратно 8 для корректного выравнивания.'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Определяет, интерпретировать ли 64-битное значение с плавающей запятой как little-endian. По умолчанию false (big-endian).'
      }
    ],
    example: `let buffer = new ArrayBuffer(16);
let view = new DataView(buffer);
view.setFloat64(0, 123.456789);
console.log(view.getFloat64(0)); // 123.456789`
  },
  {
    name: 'DataView.prototype.setUint8(byteOffset, value, littleEndian)',
    description:
      'Метод setUint8() сохраняет 8-битное беззнаковое целое число (unsigned byte) по указанному смещению байта в DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Смещение в байтах от начала DataView, по которому следует сохранить 8-битное целое число.'
      },
      {
        name: 'value',
        description:
          'Значение, которое будет сохранено. Значение будет обрезано до 8-битного беззнакового целого числа.'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Не используется для 8-битных значений, так как порядок байтов не имеет значения для однобайтовых данных.'
      }
    ],
    example: `let buffer = new ArrayBuffer(16);
let view = new DataView(buffer);
view.setUint8(0, 255);
console.log(view.getUint8(0)); // 255`
  },
  {
    name: 'DataView.prototype.setInt8(byteOffset, value, littleEndian)',
    description:
      'Метод setInt8() сохраняет 8-битное знаковое целое число (signed byte) по указанному смещению байта в DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Смещение в байтах от начала DataView, по которому следует сохранить 8-битное целое число.'
      },
      {
        name: 'value',
        description:
          'Значение, которое будет сохранено. Значение будет обрезано до 8-битного знакового целого числа.'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Не используется для 8-битных значений, так как порядок байтов не имеет значения для однобайтовых данных.'
      }
    ],
    example: `let buffer = new ArrayBuffer(16);
let view = new DataView(buffer);
view.setInt8(0, -1);
console.log(view.getInt8(0)); // -1`
  },
  {
    name: 'DataView.prototype.setUint16(byteOffset, value, littleEndian)',
    description:
      'Метод setUint16() сохраняет 16-битное беззнаковое целое число (unsigned short) по указанному смещению байта в DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Смещение в байтах от начала DataView, по которому следует сохранить 16-битное целое число. Должно быть кратно 2 для корректного выравнивания.'
      },
      {
        name: 'value',
        description:
          'Значение, которое будет сохранено. Значение будет обрезано до 16-битного беззнакового целого числа.'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Определяет, использовать ли формат little-endian при сохранении 16-битного целого числа. По умолчанию false (big-endian).'
      }
    ],
    example: `let buffer = new ArrayBuffer(16);
let view = new DataView(buffer);
view.setUint16(0, 65535);
console.log(view.getUint16(0)); // 65535`
  },

  {
    name: 'dataview.setInt16(byteOffset, value, littleEndian)',
    description:
      'Метод setInt16() сохраняет 16-битное целое число со знаком (от -32768 до 32767) в указанную позицию байтового смещения в представлении данных DataView. Использует формат двух дополнений для представления отрицательных значений.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Позиция в байтах, по которой следует сохранить значение. Должна быть в пределах от 0 до длины буфера DataView минус 2 (поско)�ьку int16 занимает 2 байта)'
      },
      {
        name: 'value',
        description: 'Целое число со знаком в диапазоне от -32768 до 32767, которое нужно сохранить'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Если true, то значение сохраняется в формате с прямым порядком байтов (младший байт первый). По умолчанию false (обратный порядок байтов)'
      }
    ],
    example: `// Создание буфера 8 байт
const buffer = new ArrayBuffer(8);
const dataview = new DataView(buffer);

// Сохраняем значение 32767 по смещению 0
dataview.setInt16(0, 32767);

// Сохраняем отрицательное значение по смещению 2
dataview.setInt16(2, -1000);

console.log(dataview.getInt16(0)); // Выведет: 32767
console.log(dataview.getInt16(2)); // Выведет: -1000`
  },
  {
    name: 'dataview.setUint32(byteOffset, value, littleEndian)',
    description:
      'Метод setUint32() сохраняет 32-битное целое число без знака (от 0 до 4294967295) в указанную позицию байтового смещения в представлении данных DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Позиция в байтах, по которой следует сохранить значение. Должна быть в пределах от 0 до длины буфера DataView минус 4 (поскольку uint32 занимает 4 байта)'
      },
      {
        name: 'value',
        description: 'Целое число без знака в диапазоне от 0 до 4294967295, которое нужно сохранить'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Если true, то значение сохраняется в формате с прямым порядком байтов (младший байт первый). По умолчанию false (обратный порядок байтов)'
      }
    ],
    example: `// Создание буфера 8 байт
const buffer = new ArrayBuffer(8);
const dataview = new DataView(buffer);

// Сохраняем максимальное значение uint32 по смещению 0
dataview.setUint32(0, 4294967295);

// Сохраняем обычное значение по смещению 4
dataview.setUint32(4, 123456);

console.log(dataview.getUint32(0)); // Выведет: 4294967295
console.log(dataview.getUint32(4)); // Выведет: 123456`
  },
  {
    name: 'dataview.setInt32(byteOffset, value, littleEndian)',
    description:
      'Метод setInt32() сохраняет 32-битное целое число со знаком (от -2147483648 до 2147483647) в указанную позицию байтового смещения в представлении данных DataView. Использует формат двух дополнений для представления отрицательных значений.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Позиция в байтах, по которой следует сохранить значение. Должна быть в пределах от 0 до длины буфера DataView минус 4 (поскольку int32 занимает 4 байта)'
      },
      {
        name: 'value',
        description:
          'Целое число со знаком в диапазоне от -2147483648 до 2147483647, которое нужно сохранить'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Если true, то значение сохраняется в формате с прямым порядком байтов (младший байт первый). По умолчанию false (обратный порядок байтов)'
      }
    ],
    example: `// Создание буфера 8 байт
const buffer = new ArrayBuffer(8);
const dataview = new DataView(buffer);

// Сохраняем максимальное значение int32 по смещению 0
dataview.setInt32(0, 2147483647);

// Сохраняем отрицательное значение по смещению 4
dataview.setInt32(4, -1000000);

console.log(dataview.getInt32(0)); // Выведет: 2147483647
console.log(dataview.getInt32(4)); // Выведет: -1000000`
  },
  {
    name: 'dataview.setFloat32(byteOffset, value, littleEndian)',
    description:
      'Метод setFloat32() сохраняет 32-битное число с плавающей точкой в соответствии со стандартом IEEE 754 в указанную позицию байтового смещения в представлении данных DataView.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Позиция в байтах, по которой следует сохранить значение. Должна быть в пределах от 0 до длины буфера DataView минус 4 (поскольку float32 занимает 4 байта)'
      },
      {
        name: 'value',
        description: 'Число с плавающей точкой, которое нужно сохранить'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Если true, то значение сохраняется в формате с прямым порядком байтов (младший байт первый). По умолчанию false (обратный порядок байтов)'
      }
    ],
    example: `// Создание буфера 8 байт
const buffer = new ArrayBuffer(8);
const dataview = new DataView(buffer);

// Сохраняем дробное значение по смещению 0
dataview.setFloat32(0, 3.14159);

// Сохраняем отрицательное дробное значение по смещению 4
dataview.setFloat32(4, -2.71828);

console.log(dataview.getFloat32(0)); // Выведет приближенно: 3.14159
console.log(dataview.getFloat32(4)); // Выведет приближенно: -2.71828`
  },
  {
    name: 'dataview.setFloat64(byteOffset, value, littleEndian)',
    description:
      'Метод setFloat64() сохраняет 64-битное число с плавающей точкой двойной точности в соответствии со стандартом IEEE 754 в указанную позицию байтового смещения в представлении данных DataView. Обеспечивает большую точность по сравнению с float32.',
    params: [
      {
        name: 'byteOffset',
        description:
          'Позиция в байтах, по которой следует сохранить значение. Должна быть в пределах от 0 до длины буфера DataView минус 8 (поскольку float64 занимает 8 байт)'
      },
      {
        name: 'value',
        description: 'Число с плавающей точкой двойной точности, которое нужно сохранить'
      },
      {
        name: 'littleEndian',
        description:
          'Необязательный параметр. Если true, то значение сохраняется в формате с прямим порядком байтов (младший байт первый). По умолчанию false (обратный порядок байтов)'
      }
    ],
    example: `// Создание буфера 16 байт
const buffer = new ArrayBuffer(16);
const dataview = new DataView(buffer);

// Сохраняем дробное значение по смещению 0
dataview.setFloat64(0, 3.141592653589793);

// Сохраняем отрицательное дробное значение по смещению 8
dataview.setFloat64(8, -2.718281828459045);

console.log(dataview.getFloat64(0)); // Выведет: 3.141592653589793
console.log(dataview.getFloat64(8)); // Выведет: -2.718281828459045`
  },

  {
    name: 'Int8Array.subarray(begin, end)',
    description:
      'Метод subarray() создает новый объект Int8Array, который является представлением части исходного массива. Он возвращает новый экземпляр Int8Array, который ссылается на ту же область памяти, что и оригинальный массив, но с ограниченным диапазоном элементов.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала подмассива (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца подмассива (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let int8 = new Int8Array([1, 2, 3, 4, 5]);
let sub = int8.subarray(1, 3);
console.log(sub); // Int8Array(2) [2, 3]`
  },
  {
    name: 'Int8Array.slice(begin, end)',
    description:
      'Метод slice() возвращает новый объект Int8Array, содержащий копию элементов из исходного массива. В отличие от subarray(), slice() создает новый буфер данных, а не просто представление существующего.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала извлечения (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца извлечения (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let int8 = new Int8Array([1, 2, 3, 4, 5]);
let sliced = int8.slice(1, 3);
console.log(sliced); // Int8Array(2) [2, 3]
// sliced имеет собственный буфер, независимый от исходного`
  },
  {
    name: 'Uint8Array.subarray(begin, end)',
    description:
      'Метод subarray() создает новый объект Uint8Array, который является представлением части исходного массива. Он возвращает новый экземпляр Uint8Array, который ссылается на ту же область памяти, что и оригинальный массив, но с ограниченным диапазоном элементов.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала подмассива (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца подмассива (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let uint8 = new Uint8Array([1, 2, 3, 4, 5]);
let sub = uint8.subarray(1, 3);
console.log(sub); // Uint8Array(2) [2, 3]`
  },
  {
    name: 'Uint8Array.slice(begin, end)',
    description:
      'Метод slice() возвращает новый объект Uint8Array, содержащий копию элементов из исходного массива. В отличие от subarray(), slice() создает новый буфер данных, а не просто представление существующего.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала извлечения (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца извлечения (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let uint8 = new Uint8Array([1, 2, 3, 4, 5]);
let sliced = uint8.slice(1, 3);
console.log(sliced); // Uint8Array(2) [2, 3]
// sliced имеет собственный буфер, независимый от исходного`
  },
  {
    name: 'Uint8ClampedArray.subarray(begin, end)',
    description:
      'Метод subarray() создает новый объект Uint8ClampedArray, который является представлением части исходного массива. Он возвращает новый экземпляр Uint8ClampedArray, который ссылается на ту же область памяти, что и оригинальный массив, но с ограниченным диапазоном элементов. При присваивании значений они будут ограничены диапазоном от 0 до 255.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала подмассива (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца подмассива (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let uint8c = new Uint8ClampedArray([1, 2, 3, 4, 5]);
let sub = uint8c.subarray(1, 3);
console.log(sub); // Uint8ClampedArray(2) [2, 3]`
  },
  {
    name: 'Uint8ClampedArray.slice(begin, end)',
    description:
      'Метод slice() возвращает новый объект Uint8ClampedArray, содержащий копию элементов из исходного массива. В отличие от subarray(), slice() создает новый буфер данных, а не просто представление существующего. При присваивании значений они будут ограничены диапазоном от 0 до 255.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала извлечения (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца извлечения (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let uint8c = new Uint8ClampedArray([1, 2, 3, 4, 5]);
let sliced = uint8c.slice(1, 3);
console.log(sliced); // Uint8ClampedArray(2) [2, 3]
// sliced имеет собственный буфер, независимый от исходного`
  },
  {
    name: 'Int16Array.subarray(begin, end)',
    description:
      'Метод subarray() создает новый объект Int16Array, который является представлением части исходного массива. Он возвращает новый экземпляр Int16Array, который ссылается на ту же область памяти, что и оригинальный массив, но с ограниченным диапазоном элементов.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала подмассива (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца подмассива (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let int16 = new Int16Array([100, 200, 300, 400, 500]);
let sub = int16.subarray(1, 3);
console.log(sub); // Int16Array(2) [200, 300]`
  },
  {
    name: 'Int16Array.slice(begin, end)',
    description:
      'Метод slice() возвращает новый объект Int16Array, содержащий копию элементов из исходного массива. В отличие от subarray(), slice() создает новый буфер данных, а не просто представление существующего.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала извлечения (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца извлечения (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let int16 = new Int16Array([100, 200, 300, 400, 500]);
let sliced = int16.slice(1, 3);
console.log(sliced); // Int16Array(2) [200, 300]
// sliced имеет собственный буфер, независимый от исходного`
  },
  {
    name: 'Uint16Array.subarray(begin, end)',
    description:
      'Метод subarray() создает новый объект Uint16Array, который является представлением части исходного массива. Он возвращает новый экземпляр Uint16Array, который ссылается на ту же область памяти, что и оригинальный массив, но с ограниченным диапазоном элементов.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала подмассива (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца подмассива (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let uint16 = new Uint16Array([100, 200, 300, 400, 500]);
let sub = uint16.subarray(1, 3);
console.log(sub); // Uint16Array(2) [200, 300]`
  },
  {
    name: 'Uint16Array.slice(begin, end)',
    description:
      'Метод slice() возвращает новый объект Uint16Array, содержащий копию элементов из исходного массива. В отличие от subarray(), slice() создает новый буфер данных, а не просто представление существующего.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала извлечения (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца извлечения (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let uint16 = new Uint16Array([100, 200, 300, 400, 500]);
let sliced = uint16.slice(1, 3);
console.log(sliced); // Uint16Array(2) [200, 300]
// sliced имеет собственный буфер, независимый от исходного`
  },
  {
    name: 'Int32Array.subarray(begin, end)',
    description:
      'Метод subarray() создает новый объект Int32Array, который является представлением части исходного массива. Он возвращает новый экземпляр Int32Array, который ссылается на ту же область памяти, что и оригинальный массив, но с ограниченным диапазоном элементов.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала подмассива (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца подмассива (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let int32 = new Int32Array([1000, 2000, 3000, 4000, 5000]);
let sub = int32.subarray(1, 3);
console.log(sub); // Int32Array(2) [2000, 3000]`
  },
  {
    name: 'Int32Array.slice(begin, end)',
    description:
      'Метод slice() возвращает новый объект Int32Array, содержащий копию элементов из исходного массива. В отличие от subarray(), slice() создает новый буфер данных, а не просто представление существующего.',
    params: [
      {
        name: 'begin',
        description: 'Индекс начала извлечения (включительно). Если не указан, начинает с 0.'
      },
      {
        name: 'end',
        description:
          'Индекс конца извлечения (не включая этот элемент). Если не указан, продолжается до конца массива.'
      }
    ],
    example: `let int32 = new Int32Array([1000, 2000, 3000, 4000, 5000]);
let sliced = int32.slice(1, 3);
console.log(sliced); // Int32Array(2) [2000, 3000]
// sliced имеет собственный буфер, независимый от исходного`
  },

  {
    name: 'uint32array.subarray(begin, end)',
    description:
      'Метод subarray() создает новый объект Uint32Array, который является представлением части исходного массива. Он возвращает новый экземпляр Uint32Array, который ссылается на ту же область памяти, что и оригинальный массив, но с ограниченным диапазоном элементов. В отличие от slice(), subarray() не создает копию данных, а предоставляет представление части существующего буфера.',
    params: [
      {
        name: 'begin',
        description:
          'Индекс начала подмассива (включительно). Если не указан, начинает с 0. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      },
      {
        name: 'end',
        description:
          'Индекс конца подмассива (не включая этот элемент). Если не указан, продолжается до конца массива. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      }
    ],
    example: `let uint32 = new Uint32Array([1000000, 2000000, 3000000, 4000000, 5000000]);
let sub = uint32.subarray(1, 3);
console.log(sub); // Uint32Array(2) [2000000, 3000000]

// Изменение элемента в подмассиве также изменяет исходный массив
sub[0] = 999999;
console.log(uint32); // Uint32Array(5) [1000000, 999999, 3000000, 4000000, 5000000]`
  },
  {
    name: 'uint32array.slice(begin, end)',
    description:
      'Метод slice() возвращает новый объект Uint32Array, содержащий копию элементов из исходного массива. В отличие от subarray(), slice() создает новый буфер данных, а не просто представление существующего. Новый массив содержит копии элементов из указанного диапазона исходного массива.',
    params: [
      {
        name: 'begin',
        description:
          'Индекс начала извлечения (включительно). Если не указан, начинает с 0. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      },
      {
        name: 'end',
        description:
          'Индекс конца извлечения (не включая этот элемент). Если не указан, продолжается до конца массива. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      }
    ],
    example: `let uint32 = new Uint32Array([1000000, 2000000, 3000000, 4000000, 5000000]);
let sliced = uint32.slice(1, 3);
console.log(sliced); // Uint32Array(2) [2000000, 3000000]

// Изменение элемента в копии не влияет на исходный массив
sliced[0] = 999999;
console.log(uint32); // Uint32Array(5) [1000000, 2000000, 3000000, 4000000, 5000000]`
  },
  {
    name: 'float32array.subarray(begin, end)',
    description:
      'Метод subarray() создает новый объект Float32Array, который является представлением части исходного массива. Он возвращает новый экземпляр Float32Array, который ссылается на ту же область памяти, что и оригинальный массив, но с ограниченным диапазоном элементов. В отличие от slice(), subarray() не создает копию данных, а предоставляет представление части существующего буфера.',
    params: [
      {
        name: 'begin',
        description:
          'Индекс начала подмассива (включительно). Если не указан, начинает с 0. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      },
      {
        name: 'end',
        description:
          'Индекс конца подмассива (не включая этот элемент). Если не указан, продолжается до конца массива. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      }
    ],
    example: `let float32 = new Float32Array([1.1, 2.2, 3.3, 4.4, 5.5]);
let sub = float32.subarray(1, 3);
console.log(sub); // Float32Array(2) [2.2, 3.3]

// Изменение элемента в подмассиве также изменяет исходный массив
sub[0] = 9.9;
console.log(float32); // Float32Array(5) [1.1, 9.9, 3.3, 4.4, 5.5]`
  },
  {
    name: 'float32array.slice(begin, end)',
    description:
      'Метод slice() возвращает новый объект Float32Array, содержащий копию элементов из исходного массива. В отличие от subarray(), slice() создает новый буфер данных, а не просто представление существующего. Новый массив содержит копии элементов из указанного диапазона исходного массива.',
    params: [
      {
        name: 'begin',
        description:
          'Индекс начала извлечения (включительно). Если не указан, начинает с 0. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      },
      {
        name: 'end',
        description:
          'Индекс конца извлечения (не включая этот элемент). Если не указан, продолжается до конца массива. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      }
    ],
    example: `let float32 = new Float32Array([1.1, 2.2, 3.3, 4.4, 5.5]);
let sliced = float32.slice(1, 3);
console.log(sliced); // Float32Array(2) [2.2, 3.3]

// Изменение элемента в копии не влияет на исходный массив
sliced[0] = 9.9;
console.log(float32); // Float32Array(5) [1.1, 2.2, 3.3, 4.4, 5.5]`
  },
  {
    name: 'float64array.subarray(begin, end)',
    description:
      'Метод subarray() создает новый объект Float64Array, который является представлением части исходного массива. Он возвращает новый экземпляр Float64Array, который ссылается на ту же область памяти, что и оригинальный массив, но с ограниченным диапазоном элементов. В отличие от slice(), subarray() не создает копию данных, а предоставляет представление части существующего буфера.',
    params: [
      {
        name: 'begin',
        description:
          'Индекс начала подмассива (включительно). Если не указан, начинает с 0. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      },
      {
        name: 'end',
        description:
          'Индекс конца подмассива (не включая этот элемент). Если не указан, продолжается до конца массива. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      }
    ],
    example: `let float64 = new Float64Array([1.1, 2.2, 3.3, 4.4, 5.5]);
let sub = float64.subarray(1, 3);
console.log(sub); // Float64Array(2) [2.2, 3.3]

// Изменение элемента в подмассиве также изменяет исходный массив
sub[0] = 9.9;
console.log(float64); // Float64Array(5) [1.1, 9.9, 3.3, 4.4, 5.5]`
  },
  {
    name: 'float64array.slice(begin, end)',
    description:
      'Метод slice() возвращает новый объект Float64Array, содержащий копию элементов из исходного массива. В отличие от subarray(), slice() создает новый буфер данных, а не просто представление существующего. Новый массив содержит копии элементов из указанного диапазона исходного массива.',
    params: [
      {
        name: 'begin',
        description:
          'Индекс начала извлечения (включительно). Если не указан, начинает с 0. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      },
      {
        name: 'end',
        description:
          'Индекс конца извлечения (не включая этот элемент). Если не указан, продолжается до конца массива. Может быть отрицательным, тогда отсчет ведется с конца массива.'
      }
    ],
    example: `let float64 = new Float64Array([1.1, 2.2, 3.3, 4.4, 5.5]);
let sliced = float64.slice(1, 3);
console.log(sliced); // Float64Array(2) [2.2, 3.3]

// Изменение элемента в копии не влияет на исходный массив
sliced[0] = 9.9;
console.log(float64); // Float64Array(5) [1.1, 2.2, 3.3, 4.4, 5.5]`
  },

  {
    name: 'FormData.append(name, value, filename)',
    description:
      'Метод добавляет новую пару ключ/значение в объект FormData. Если ключ уже существует, пара добавляется как новая, не заменяя существующие значения.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, которое будет связано с значением.'
      },
      {
        name: 'value',
        description:
          'Значение, которое будет привязано к имени поля. Может быть строкой, Blob или File.'
      },
      {
        name: 'filename',
        description:
          "Необязательный параметр. Имя файла, которое будет использоваться при отправке данных типа Blob или File. По умолчанию используется 'blob'."
      }
    ],
    example:
      "const formData = new FormData();\nformData.append('username', 'john_doe');\nformData.append('avatar', fileInput.files[0], 'profile.jpg');"
  },
  {
    name: 'FormData.delete(name)',
    description: 'Метод удаляет пару ключ/значение из объекта FormData по указанному имени.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, которое нужно удалить из FormData.'
      }
    ],
    example: "formData.delete('username');"
  },
  {
    name: 'FormData.entries()',
    description:
      'Метод возвращает новый объект Iterator, содержащий пары ключ/значение для всех записей в FormData.',
    params: [],
    example: 'for (let [key, value] of formData.entries()) {\n  console.log(key, value);\n}'
  },
  {
    name: 'FormData.get(name)',
    description:
      'Метод возвращает первое значение, связанное с указанным именем в объекте FormData.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, значение которого нужно получить.'
      }
    ],
    example: "const username = formData.get('username');"
  },
  {
    name: 'FormData.getAll(name)',
    description:
      'Метод возвращает массив всех значений, связанных с указанным именем в объекте FormData.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, значения которого нужно получить.'
      }
    ],
    example: "const hobbies = formData.getAll('hobby');"
  },
  {
    name: 'FormData.has(name)',
    description:
      'Метод возвращает логическое значение, указывающее, существует ли пара ключ/значение с указанным именем в объекте FormData.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, существование которого нужно проверить.'
      }
    ],
    example: "if (formData.has('email')) {\n  console.log('Email field exists');\n}"
  },
  {
    name: 'FormData.set(name, value, filename)',
    description:
      'Метод устанавливает значение для ключа в FormData. Если ключ уже существует, он заменяет все существующие значения этим новым значением. Если ключ не существует, создается новая пара ключ/значение.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, которое будет связано с значением.'
      },
      {
        name: 'value',
        description:
          'Значение, которое будет привязано к имени поля. Может быть строкой, Blob или File.'
      },
      {
        name: 'filename',
        description:
          "Необязательный параметр. Имя файла, которое будет использоваться при отправке данных типа Blob или File. По умолчанию используется 'blob'."
      }
    ],
    example:
      "formData.set('username', 'jane_doe');\nformData.set('avatar', fileInput.files[0], 'profile.jpg');"
  },
  {
    name: 'FormData[@@iterator]',
    description:
      'Специальный метод, позволяющий использовать FormData в циклах for...of. Возвращает пары ключ/значение.',
    params: [],
    example: 'for (let pair of formData) {\n  console.log(pair[0], pair[1]);\n}'
  },
  {
    name: 'AbortController.abort(reason)',
    description:
      'Метод сигнализирует о прекращении операции, которая может быть отменена через объект AbortSignal, связанный с этим контроллером.',
    params: [
      {
        name: 'reason',
        description:
          'Необязательный параметр. Причина отмены операции, которая будет передана в событие abort. По умолчанию используется DOMException с кодом AbortError.'
      }
    ],
    example:
      "const controller = new AbortController();\nsetTimeout(() => controller.abort(), 5000);\nfetch('/api/data', { signal: controller.signal });"
  },
  {
    name: 'AbortController.signal',
    description:
      'Свойство возвращает объект AbortSignal, который связан с этим AbortController и может использоваться для отслеживания сигналов отмены.',
    params: [],
    example:
      "const controller = new AbortController();\nconst signal = controller.signal;\n// Передача сигнала в fetch или другой API\nfetch('/api/data', { signal });"
  },

  {
    name: 'xhr.abort()',
    description:
      'Метод прерывает текущий запрос XMLHttpRequest. Если запрос уже завершен или не был отправлен, этот метод не выполняет никаких действий. После вызова abort() запрос считается отмененным, и свойство readyState устанавливается в 0 (UNSENT).',
    params: [],
    example:
      "const xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/data');\nxhr.send();\n// При необходимости отменить запрос\nxhr.abort();"
  },
  {
    name: 'xhr.addEventListener(type, listener, options)',
    description:
      "Метод добавляет обработчик события к объекту XMLHttpRequest. Позволяет подписаться на различные события, такие как 'load', 'error', 'progress', 'readystatechange' и другие. Это современный способ обработки событий, предпочтительный перед установкой свойств напрямую.",
    params: [
      {
        name: 'type',
        description:
          'Строка, указывающая тип события для прослушивания (например, "load", "error", "progress", "readystatechange")'
      },
      {
        name: 'listener',
        description: 'Функция, которая будет вызвана при возникновении события'
      },
      {
        name: 'options',
        description:
          'Необязательный параметр, который может содержать дополнительные опции для прослушивания событий (такие как once, passive, capture)'
      }
    ],
    example:
      "const xhr = new XMLHttpRequest();\nxhr.addEventListener('load', function() {\n  console.log('Загрузка завершена:', xhr.responseText);\n});\nxhr.addEventListener('error', function() {\n  console.error('Произошла ошибка при загрузке');\n});\nxhr.open('GET', '/api/data');\nxhr.send();"
  },
  {
    name: 'xhr.dispatchEvent(event)',
    description:
      'Метод отправляет событие указанного типа к элементу XMLHttpRequest. Событие синхронно распространяется по пути распространения события. Этот метод обычно используется для создания пользовательских событий.',
    params: [
      {
        name: 'event',
        description: 'Объект события, которое должно быть отправлено'
      }
    ],
    example:
      "const xhr = new XMLHttpRequest();\nconst customEvent = new Event('customLoad');\nxhr.addEventListener('customLoad', function() {\n  console.log('Пользовательское событие сработало');\n});\nxhr.dispatchEvent(customEvent);"
  },
  {
    name: 'xhr.removeEventListener(type, listener, options)',
    description:
      'Метод удаляет обработчик события, который ранее был установлен с помощью addEventListener(). Если указанный обработчик не найден, метод ничего не делает.',
    params: [
      {
        name: 'type',
        description:
          'Тип события, для которого удаляется обработчик (например, "load", "error", "progress")'
      },
      {
        name: 'listener',
        description: 'Функция-обработчик, которую нужно удалить'
      },
      {
        name: 'options',
        description:
          'Необязательный параметр, который должен соответствовать параметрам, использованным при добавлении обработчика'
      }
    ],
    example:
      "const xhr = new XMLHttpRequest();\nfunction loadHandler() {\n  console.log('Загрузка завершена');\n}\nxhr.addEventListener('load', loadHandler);\n// Позже удаляем обработчик\nxhr.removeEventListener('load', loadHandler);"
  },
  {
    name: 'xhr.open(method, url, async, user, password)',
    description:
      'Метод инициализирует новый запрос XMLHttpRequest. Он должен быть вызван перед вызовом send(). Метод определяет HTTP-метод, URL, асинхронность и учетные данные для запроса.',
    params: [
      {
        name: 'method',
        description: 'HTTP-метод для запроса (GET, POST, PUT, DELETE, HEAD, OPTIONS, PATCH и др.)'
      },
      {
        name: 'url',
        description: 'URL-адрес, по которому будет выполнен запрос'
      },
      {
        name: 'async',
        description:
          'Логическое значение, указывающее, является ли запрос асинхронным (true) или синхронным (false). По умолчанию true'
      },
      {
        name: 'user',
        description: 'Необязательное имя пользователя для HTTP-аутентификации'
      },
      {
        name: 'password',
        description: 'Необязательный пароль для HTTP-аутентификации'
      }
    ],
    example:
      "const xhr = new XMLHttpRequest();\n// Асинхронный GET-запрос\nxhr.open('GET', '/api/users', true);\n// Синхронный GET-запрос\n// xhr.open('GET', '/api/users', false);\n// Запрос с учетными данными\n// xhr.open('GET', '/api/users', true, 'username', 'password');"
  },
  {
    name: 'xhr.overrideMimeType(mimeType)',
    description:
      'Метод переопределяет MIME-тип, возвращаемый сервером. Должен быть вызван после open(), но до send(). Иногда бывает полезен для обхода неправильных MIME-типов, возвращаемых сервером.',
    params: [
      {
        name: 'mimeType',
        description:
          'Строка, представляющая MIME-тип, который должен быть использован вместо MIME-типа, возвращенного сервером'
      }
    ],
    example:
      "const xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/data');\n// Принудительно интерпретировать ответ как текст\nxhr.overrideMimeType('text/plain');\nxhr.send();"
  },
  {
    name: 'xhr.send(data)',
    description:
      'Метод отправляет запрос XMLHttpRequest. Если запрос был настроен как асинхронный, метод возвращает управление немедленно. Если синхронный - метод блокирует выполнение до завершения запроса. Может принимать тело запроса для методов POST, PUT и других.',
    params: [
      {
        name: 'data',
        description:
          'Необязательные данные для отправки с запросом. Может быть строкой, объектом FormData, Blob, ArrayBuffer, Document или другими поддерживаемыми типами данных'
      }
    ],
    example:
      "// GET-запрос без данных\nconst xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/users');\nxhr.send();\n\n// POST-запрос с данными\nconst xhr2 = new XMLHttpRequest();\nxhr2.open('POST', '/api/users');\nxhr2.setRequestHeader('Content-Type', 'application/json');\nconst userData = JSON.stringify({ name: 'John', age: 30 });\nxhr2.send(userData);"
  },
  {
    name: 'xhr.setRequestHeader(header, value)',
    description:
      'Метод устанавливает HTTP-заголовок запроса для использования с запросом. Должен быть вызван после open() и до send(). Некоторые заголовки нельзя изменить из соображений безопасности.',
    params: [
      {
        name: 'header',
        description: 'Имя HTTP-заголовка, который нужно установить'
      },
      {
        name: 'value',
        description: 'Значение HTTP-заголовка'
      }
    ],
    example:
      "const xhr = new XMLHttpRequest();\nxhr.open('POST', '/api/users');\nxhr.setRequestHeader('Content-Type', 'application/json');\nxhr.setRequestHeader('Authorization', 'Bearer token123');\nxhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');\nconst data = JSON.stringify({ name: 'John' });\nxhr.send(data);"
  },
  {
    name: 'xhr.getResponseHeader(header)',
    description:
      'Метод возвращает значение указанного HTTP-заголовка ответа. Заголовки чувствительны к регистру. Возвращает null, если заголовок не существует или если запрос еще не завершен.',
    params: [
      {
        name: 'header',
        description: 'Имя HTTP-заголовка ответа, значение которого нужно получить'
      }
    ],
    example:
      "const xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/data');\nxhr.onload = function() {\n  const contentType = xhr.getResponseHeader('Content-Type');\n  const server = xhr.getResponseHeader('Server');\n  console.log('Content-Type:', contentType);\n  console.log('Server:', server);\n};\nxhr.send();"
  },
  {
    name: 'xhr.getAllResponseHeaders()',
    description:
      "Метод возвращает все HTTP-заголовки ответа в виде строки. Каждая пара имя-значение заголовка находится на отдельной строке в формате 'имя: значение'. Возвращает null, если запрос еще не завершен.",
    params: [],
    example:
      "const xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/data');\nxhr.onload = function() {\n  const allHeaders = xhr.getAllResponseHeaders();\n  console.log('Все заголовки ответа:\\n' + allHeaders);\n};\nxhr.send();"
  },
  {
    name: 'xhr.setDisableHeaderCheck(disable)',
    description:
      'Метод позволяет отключить проверку заголовков, устанавливаемых через setRequestHeader(). По умолчанию XMLHttpRequest проверяет и не позволяет устанавливать определенные заголовки из соображений безопасности. Использование этого метода может быть опасным и не рекомендуется в большинстве случаев.',
    params: [
      {
        name: 'disable',
        description:
          'Логическое значение, указывающее, следует ли отключить проверку заголовков (true) или включить обратно (false)'
      }
    ],
    example:
      "const xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/data');\n// Отключить проверку заголовков (не рекомендуется)\nxhr.setDisableHeaderCheck(true);\nxhr.setRequestHeader('User-Agent', 'CustomAgent');\nxhr.send();"
  },

  {
    name: 'URLSearchParams.append(name, value)',
    description:
      'Добавляет новую пару имя-значение к существующим параметрам. Если параметр с таким именем уже существует, новое значение будет добавлено к списку значений.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра, которое будет добавлено.'
      },
      {
        name: 'value',
        description: 'Значение параметра, которое будет добавлено.'
      }
    ],
    example:
      "const urlParams = new URLSearchParams('name=John');\nurlParams.append('age', '30');\nconsole.log(urlParams.toString()); // 'name=John&age=30'"
  },
  {
    name: 'URLSearchParams.delete(name)',
    description: 'Удаляет указанный параметр из объекта URLSearchParams.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра, который нужно удалить.'
      }
    ],
    example:
      "const urlParams = new URLSearchParams('name=John&age=30');\nurlParams.delete('age');\nconsole.log(urlParams.toString()); // 'name=John'"
  },
  {
    name: 'URLSearchParams.entries()',
    description:
      'Возвращает итератор, который позволяет пройтись по всем парам имя-значение в объекте URLSearchParams.',
    params: [],
    example:
      "const urlParams = new URLSearchParams('name=John&age=30');\nfor (const [key, value] of urlParams.entries()) {\n  console.log(key + ': ' + value);\n}\n// Выводит: \n// name: John\n// age: 30"
  },
  {
    name: 'URLSearchParams.get(name)',
    description:
      'Возвращает значение первого найденного параметра с указанным именем. Если параметр не найден, возвращает null.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра, значение которого нужно получить.'
      }
    ],
    example:
      "const urlParams = new URLSearchParams('name=John&age=30');\nconsole.log(urlParams.get('name')); // 'John'\nconsole.log(urlParams.get('gender')); // null"
  },
  {
    name: 'URLSearchParams.getAll(name)',
    description: 'Возвращает массив всех значений параметров с указанным именем.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра, значения которого нужно получить.'
      }
    ],
    example:
      "const urlParams = new URLSearchParams('name=John&name=Jane');\nconsole.log(urlParams.getAll('name')); // ['John', 'Jane']"
  },
  {
    name: 'URLSearchParams.has(name)',
    description: 'Проверяет, существует ли параметр с указанным именем в объекте URLSearchParams.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра, существование которого нужно проверить.'
      }
    ],
    example:
      "const urlParams = new URLSearchParams('name=John&age=30');\nconsole.log(urlParams.has('name')); // true\nconsole.log(urlParams.has('gender')); // false"
  },
  {
    name: 'URLSearchParams.set(name, value)',
    description:
      'Устанавливает или заменяет значение параметра. Если параметр с таким именем уже существует, он будет заменён новым значением.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра, значение которого нужно установить или изменить.'
      },
      {
        name: 'value',
        description: 'Новое значение параметра.'
      }
    ],
    example:
      "const urlParams = new URLSearchParams('name=John&age=30');\nurlParams.set('age', '25');\nconsole.log(urlParams.toString()); // 'name=John&age=25'"
  },
  {
    name: 'URLSearchParams.sort()',
    description:
      'Сортирует все параметры в алфавитном порядке по их именам. Метод изменяет текущий объект URLSearchParams.',
    params: [],
    example:
      "const urlParams = new URLSearchParams('b=2&a=1&c=3');\nurlParams.sort();\nconsole.log(urlParams.toString()); // 'a=1&b=2&c=3'"
  },
  {
    name: 'URLSearchParams.toString()',
    description: 'Возвращает строку, представляющую все параметры в формате URL.',
    params: [],
    example:
      "const urlParams = new URLSearchParams({name: 'John', age: '30'});\nconsole.log(urlParams.toString()); // 'name=John&age=30'"
  },
  {
    name: 'URLSearchParams[@@iterator]',
    description:
      'Позволяет использовать объект URLSearchParams в циклах for...of. Возвращает итератор, аналогичный методу entries().',
    params: [],
    example:
      "const urlParams = new URLSearchParams('name=John&age=30');\nfor (const [key, value] of urlParams) {\n  console.log(key + ': ' + value);\n}\n// Выводит: \n// name: John\n// age: 30"
  },

  {
    name: 'URLSearchParams.append()',
    description:
      'Метод append() добавляет новую пару имя-значение в конец объекта URLSearchParams. Если параметр с таким именем уже существует, новое значение будет добавлено без удаления предыдущего.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра для добавления'
      },
      {
        name: 'value',
        description: 'Значение параметра для добавления'
      }
    ],
    example: `const params = new URLSearchParams();
params.append('name', 'John');
params.append('age', '30');
console.log(params.toString()); // 'name=John&age=30'

// При добавлении параметра с тем же именем
params.append('tag', 'developer');
params.append('tag', 'designer');
console.log(params.toString()); // 'name=John&age=30&tag=developer&tag=designer'`
  },
  {
    name: 'URLSearchParams.delete()',
    description:
      'Метод delete() удаляет все значения с данным именем из объекта URLSearchParams. Если параметр с указанным именем не существует, метод ничего не делает.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра для удаления'
      }
    ],
    example: `const params = new URLSearchParams('name=John&age=30&name=Jane');
params.delete('name');
console.log(params.toString()); // 'age=30'

// Удаление несуществующего параметра
params.delete('nonexistent');
console.log(params.toString()); // 'age=30' (без изменений)`
  },
  {
    name: 'URLSearchParams.entries()',
    description:
      'Метод entries() возвращает новый итератор, который позволяет пройти по всем парам имя-значение в объекте URLSearchParams в том порядке, в котором они были добавлены.',
    params: [],
    example: `const params = new URLSearchParams('name=John&age=30&city=NYC');
for(const [key, value] of params.entries()) {
  console.log(key + ':' + value);
}
// Выведет:
// name:John
// age:30
// city:NYC

// Использование с Array.from()
const pairs = Array.from(params.entries());
console.log(pairs); // [['name', 'John'], ['age', '30'], ['city', 'NYC']]`
  },
  {
    name: 'URLSearchParams.get()',
    description:
      'Метод get() возвращает первое значение с указанным именем из объекта URLSearchParams или null, если параметр не найден. Возвращает только первое значение, даже если параметр встречается несколько раз.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра для получения значения'
      }
    ],
    example: `const params = new URLSearchParams('name=John&name=Jane&age=30');
console.log(params.get('name')); // 'John'
console.log(params.get('age')); // '30'
console.log(params.get('nonexistent')); // null

// Сравнение с getAll()
console.log(params.getAll('name')); // ['John', 'Jane']`
  },
  {
    name: 'URLSearchParams.getAll()',
    description:
      'Метод getAll() возвращает массив всех значений с указанным именем из объекта URLSearchParams. Если параметр не найден, возвращается пустой массив.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра для получения всех значений'
      }
    ],
    example: `const params = new URLSearchParams('name=John&name=Jane&tag=developer&tag=designer');
console.log(params.getAll('name')); // ['John', 'Jane']
console.log(params.getAll('tag')); // ['developer', 'designer']
console.log(params.getAll('age')); // []

// Проверка количества значений
if(params.getAll('name').length > 1) {
  console.log('Параметр name имеет несколько значений');
}`
  },
  {
    name: 'URLSearchParams.has()',
    description:
      'Метод has() возвращает логическое значение, указывающее, существуют ли какие-либо параметры с указанным именем в объекте URLSearchParams. Полезен для проверки наличия параметра перед его использованием.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра для проверки существования'
      }
    ],
    example: `const params = new URLSearchParams('name=John&age=30');
console.log(params.has('name')); // true
console.log(params.has('age')); // true
console.log(params.has('city')); // false

// Условное выполнение кода
if(params.has('name')) {
  console.log('Имя пользователя:', params.get('name'));
}`
  },
  {
    name: 'URLSearchParams.set()',
    description:
      'Метод set() задает новое значение для параметра с указанным именем. Если параметр существует, все его значения будут заменены на новое значение. Если параметра нет, он будет создан.',
    params: [
      {
        name: 'name',
        description: 'Имя параметра для установки'
      },
      {
        name: 'value',
        description: 'Новое значение параметра'
      }
    ],
    example: `const params = new URLSearchParams('name=John&age=30&name=Jane');
params.set('name', 'Alice');
console.log(params.toString()); // 'name=Alice&age=30' (все значения name заменены)

// Добавление нового параметра
params.set('city', 'NYC');
console.log(params.toString()); // 'name=Alice&age=30&city=NYC'`
  },
  {
    name: 'URLSearchParams.sort()',
    description:
      'Метод sort() сортирует все параметры в объекте URLSearchParams в порядке возрастания по имени. Сортировка происходит на месте, изменяя текущий объект.',
    params: [],
    example: `const params = new URLSearchParams('z=last&a=first&m=middle&b=test');
console.log(params.toString()); // 'z=last&a=first&m=middle&b=test'
params.sort();
console.log(params.toString()); // 'a=first&b=test&m=middle&z=last'

// Полезно для нормализации URL для сравнения
const params1 = new URLSearchParams('b=2&a=1');
const params2 = new URLSearchParams('a=1&b=2');
params1.sort();
params2.sort();
console.log(params1.toString() === params2.toString()); // true`
  },
  {
    name: 'URLSearchParams.toString()',
    description:
      'Метод toString() возвращает строку, содержащую сериализованные параметры запроса в формате application/x-www-form-urlencoded. Результат не включает символ ?, но может быть легко добавлен при необходимости.',
    params: [],
    example: `const params = new URLSearchParams({name: 'John', age: '30'});
console.log(params.toString()); // 'name=John&age=30'

// С параметрами с несколькими значениями
const multiParams = new URLSearchParams();
multiParams.append('tag', 'developer');
multiParams.append('tag', 'designer');
console.log(multiParams.toString()); // 'tag=developer&tag=designer'

// Для использования в URL
const baseUrl = 'https://example.com/api';
const fullUrl = baseUrl + '?' + params.toString();
console.log(fullUrl); // 'https://example.com/api?name=John&age=30'`
  },
  {
    name: 'URLSearchParams[@@iterator]',
    description:
      'Символьный метод @@iterator позволяет итерировать по парам имя-значение объекта URLSearchParams. Это реализация протокола итерации ES6, которая позволяет использовать объект в циклах for...of и других итерационных контекстах.',
    params: [],
    example: `const params = new URLSearchParams('name=John&age=30&city=NYC');

// Использование в for...of
for(const [key, value] of params) {
  console.log(\`\${key}: \${value}\`);
}
// Выведет:
// name: John
// age: 30
// city: NYC

// Эквивалентно вызову params.entries()
const iterator = params[Symbol.iterator]();
console.log(iterator.next()); // {value: ['name', 'John'], done: false}`
  },

  {
    name: 'FormData.append()',
    description:
      'Метод добавляет новую пару ключ/значение в объект FormData. Если ключ уже существует, пара добавляется вместе с существующими значениями.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, которое будет связано с значением value.'
      },
      {
        name: 'value',
        description:
          'Значение, которое будет присвоено полю name. Это может быть строка или объект Blob.'
      },
      {
        name: 'filename',
        description:
          'Необязательный параметр. Имя файла, которое будет использоваться при отправке данных в виде Blob или File. Если не указано, используется "blob".'
      }
    ],
    example:
      'const formData = new FormData();\nformData.append("username", "JohnDoe");\nformData.append("avatar", fileInput.files[0], "profile.jpg");'
  },
  {
    name: 'FormData.delete()',
    description:
      'Метод удаляет пары ключ/значение из объекта FormData, соответствующие указанному ключу.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, которое нужно удалить из FormData.'
      }
    ],
    example:
      'const formData = new FormData(formElement);\nformData.delete("username"); // Удалит все значения с именем "username"'
  },
  {
    name: 'FormData.entries()',
    description:
      'Метод возвращает новый объект Iterator, содержащий пары ключ/значение для всех полей в FormData.',
    params: [],
    example:
      'const formData = new FormData();\nformData.append("username", "John");\nformData.append("email", "john@example.com");\n\nfor (let [key, value] of formData.entries()) {\n  console.log(key, value);\n} // Выведет: username John и email john@example.com'
  },
  {
    name: 'FormData.get()',
    description:
      'Метод возвращает первое значение, связанное с указанным ключом в объекте FormData. Если ключ не существует, возвращается null.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, значение которого нужно получить.'
      }
    ],
    example:
      'const formData = new FormData();\nformData.append("username", "JohnDoe");\nformData.append("username", "JaneDoe");\n\nconsole.log(formData.get("username")); // Выведет: JohnDoe (первое значение)'
  },
  {
    name: 'FormData.getAll()',
    description:
      'Метод возвращает массив всех значений, связанных с указанным ключом в объекте FormData.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, значения которого нужно получить.'
      }
    ],
    example:
      'const formData = new FormData();\nformData.append("user", "John");\nformData.append("user", "Jane");\nformData.append("user", "Bob");\n\nconsole.log(formData.getAll("user")); // Выведет: ["John", "Jane", "Bob"]'
  },
  {
    name: 'FormData.has()',
    description:
      'Метод возвращает логическое значение, указывающее, содержит ли объект FormData указанное имя поля.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, существование которого нужно проверить.'
      }
    ],
    example:
      'const formData = new FormData();\nformData.append("username", "JohnDoe");\n\nconsole.log(formData.has("username")); // Выведет: true\nconsole.log(formData.has("email")); // Выведет: false'
  },
  {
    name: 'FormData.set()',
    description:
      'Метод устанавливает новое значение для существующего ключа внутри объекта FormData, или добавляет пару ключ/значение, если ключ не существует. В отличие от append(), заменяет все существующие значения для данного ключа.',
    params: [
      {
        name: 'name',
        description: 'Имя поля, которое будет связано с значением value.'
      },
      {
        name: 'value',
        description: 'Значение, которое будет присвоено полю name.'
      },
      {
        name: 'filename',
        description:
          'Необязательный параметр. Имя файла, которое будет использоваться при отправке данных в виде Blob или File.'
      }
    ],
    example:
      'const formData = new FormData();\nformData.append("user", "John");\nformData.append("user", "Jane");\nformData.set("user", "Bob"); // Заменит все значения "user" на одно значение "Bob"\n\nconsole.log(formData.getAll("user")); // Выведет: ["Bob"]'
  },
  {
    name: 'FormData[@@iterator]',
    description:
      'Специальный метод, который позволяет использовать FormData в циклах for...of. Возвращает тот же результат, что и entries().',
    params: [],
    example:
      'const formData = new FormData();\nformData.append("username", "John");\nformData.append("email", "john@example.com");\n\nfor (let pair of formData) {\n  console.log(pair[0], pair[1]);\n} // Выведет: username John и email john@example.com'
  },
  {
    name: 'AbortController.abort()',
    description:
      'Метод вызывает прерывание сигнала, уведомляя операции (например, fetch запросы), что они должны быть отменены.',
    params: [
      {
        name: 'reason',
        description:
          'Необязательный параметр. Причина отмены, которая передается в событие abort в виде свойства reason объекта события.'
      }
    ],
    example:
      'const controller = new AbortController();\n\nfetch("/api/data", { signal: controller.signal })\n  .then(response => response.json())\n  .then(data => console.log(data))\n  .catch(err => {\n    if (err.name === "AbortError") {\n      console.log("Запрос был отменен");\n    }\n  });\n\n// Прервать запрос через 2 секунды\nsetTimeout(() => {\n  controller.abort();\n}, 2000);'
  },
  {
    name: 'AbortController.signal',
    description:
      'Свойство возвращает объект AbortSignal, который связан с этим экземпляром AbortController и может быть передан в асинхронные операции для отслеживания прерывания.',
    params: [],
    example:
      'const controller = new AbortController();\nconst signal = controller.signal;\n\nsignal.addEventListener("abort", () => {\n  console.log("Запрос был отменен:", signal.reason);\n});\n\nfetch("/api/data", { signal });'
  },

  {
    name: 'Symbol.asyncIterator',
    description:
      'Символ, который используется для определения асинхронного итератора объекта. Когда объект реализует этот символ, он может быть использован в цикле for await...of.',
    params: [
      {
        name: 'target',
        description: 'Объект, который должен реализовать асинхронный итератор.'
      }
    ],
    example: `
// Пример создания объекта с асинхронным итератором
const myAsyncIterable = {
  async* [Symbol.asyncIterator]() {
    yield 'hello';
    yield 'world';
  }
};

(async () => {
  for await (const word of myAsyncIterable) {
    console.log(word);
  }
})();
// Вывод:
// hello
// world
    `.trim()
  },
  {
    name: 'Symbol.hasInstance',
    description:
      'Символ, который используется для определения поведения оператора instanceof. Когда вызывается выражение obj instanceof Class, вызывается метод Class[Symbol.hasInstance](obj).',
    params: [
      {
        name: 'instance',
        description: 'Объект, который проверяется на принадлежность к классу или конструктору.'
      }
    ],
    example: `
// Пример переопределения поведения instanceof
class MyArray {
  static [Symbol.hasInstance](instance) {
    return Array.isArray(instance);
  }
}

console.log([] instanceof MyArray); // true
console.log([1, 2, 3] instanceof MyArray); // true
console.log('string' instanceof MyArray); // false
    `.trim()
  },
  {
    name: 'Symbol.isConcatSpreadable',
    description:
      'Символ, который используется для указания, следует ли распределять элементы объекта при использовании метода concat(). Если установлено значение true, элементы будут распределены, если false - объект будет добавлен как один элемент.',
    params: [
      {
        name: 'value',
        description:
          'Логическое значение, которое определяет, следует ли распределять элементы при объединении с помощью concat().'
      }
    ],
    example: `
// Пример использования Symbol.isConcatSpreadable
const alpha = ['a', 'b', 'c'];
const numeric = [1, 2, 3];
numeric[Symbol.isConcatSpreadable] = false;

const result = alpha.concat(numeric);
console.log(result); 
// Вывод: ['a', 'b', 'c', [1, 2, 3]] - массив не был распределен

const spreadable = [4, 5, 6];
spreadable[Symbol.isConcatSpreadable] = true;
const result2 = alpha.concat(spreadable);
console.log(result2); 
// Вывод: ['a', 'b', 'c', 4, 5, 6] - элементы были распределены
    `.trim()
  }
]
