export const javascriptTerms = [
  {
    name: 'Symbol.search',
    description:
      'Этот метод вызывается функцией String.prototype.search(). Он определяет поведение поиска подстроки в строке. Если объект имеет метод Symbol.search, он будет использован для выполнения поиска.',
    params: [
      {
        name: 'string',
        description: 'Строка, в которой производится поиск.'
      }
    ],
    example:
      "class MySearch {\n  constructor(value) {\n    this.value = value;\n  }\n  [Symbol.search](string) {\n    return string.indexOf(this.value);\n  }\n}\nconsole.log('hello world'.search(new MySearch('world'))); // 6"
  },
  {
    name: 'Symbol.species',
    description:
      'Это свойство-аксессор, которое позволяет конструкторам переопределять конструктор по умолчанию для производных объектов. Часто используется в методах массивов (например, map), чтобы определить тип возвращаемого значения.',
    params: [],
    example:
      'class MyArray extends Array {\n  static get [Symbol.species]() {\n    return Array;\n  }\n}\nconst a = new MyArray(1, 2, 3);\nconst mapped = a.map(x => x * x);\nconsole.log(mapped instanceof MyArray); // false\nconsole.log(mapped instanceof Array);   // true'
  },
  {
    name: 'Symbol.split',
    description:
      'Этот метод вызывается функцией String.prototype.split(). Он определяет, как строка должна быть разделена. Если объект имеет метод Symbol.split, он будет использован вместо стандартного алгоритма разделения.',
    params: [
      {
        name: 'string',
        description: 'Строка, которую нужно разделить.'
      },
      {
        name: 'limit',
        description: 'Максимальное количество элементов в результирующем массиве.'
      }
    ],
    example:
      "class MySplitter {\n  [Symbol.split](string) {\n    return string.split('-');\n  }\n}\nconsole.log('a-b-c'.split(new MySplitter())); // ['a', 'b', 'c']"
  },
  {
    name: 'Symbol.toPrimitive',
    description:
      'Этот метод вызывается при преобразовании объекта в соответствующее примитивное значение. Метод принимает один аргумент hint, который указывает на предпочтительный тип результата (number, string или default).',
    params: [
      {
        name: 'hint',
        description:
          "Строка, указывающая на желаемый тип результата ('number', 'string' или 'default')."
      }
    ],
    example:
      "const obj = {\n  [Symbol.toPrimitive](hint) {\n    if (hint === 'number') return 42;\n    if (hint === 'string') return 'hello';\n    return null;\n  }\n};\nconsole.log(+obj);     // 42\nconsole.log(`${obj}`); // 'hello'"
  },
  {
    name: 'Symbol.toStringTag',
    description:
      'Строковое свойство, которое используется для создания описания объекта по умолчанию. Оно вызывается методом Object.prototype.toString().',
    params: [],
    example:
      "class MyClass {\n  get [Symbol.toStringTag]() {\n    return 'MyCustomClass';\n  }\n}\nconsole.log(Object.prototype.toString.call(new MyClass())); // '[object MyCustomClass]'"
  },
  {
    name: 'Symbol.unscopables',
    description:
      "Объект, чьи собственные и унаследованные имена свойств исключаются из связываний среды 'with' для соответствующего объекта.",
    params: [],
    example:
      "const obj = {\n  foo: 1,\n  bar: 2\n};\nobj[Symbol.unscopables] = {\n  foo: true\n};\nwith (obj) {\n  console.log(bar); // 2\n  try {\n    console.log(foo); // ReferenceError\n  } catch (e) {\n    console.log('foo is unscopable');\n  }\n}"
  },
  {
    name: 'Symbol.iterator',
    description:
      'Метод, который возвращает итератор по умолчанию для объекта. Используется циклом for...of, оператором расширения (...) и другими механизмами итерации.',
    params: [],
    example:
      'const myIterable = {\n  *[Symbol.iterator]() {\n    yield 1;\n    yield 2;\n    yield 3;\n  }\n};\nfor (const value of myIterable) {\n  console.log(value); // 1, 2, 3\n}'
  },
  {
    name: 'Symbol.match',
    description:
      'Этот метод вызывается функцией String.prototype.match(). Он определяет поведение сопоставления строки с объектом. Также используется для проверки, является ли объект регулярным выражением.',
    params: [
      {
        name: 'string',
        description: 'Строка для сопоставления.'
      }
    ],
    example:
      "class MyMatcher {\n  [Symbol.match](string) {\n    return string.includes('hello');\n  }\n}\nconsole.log('hello world'.match(new MyMatcher())); // true"
  },
  {
    name: 'Symbol.matchAll',
    description:
      'Этот метод вызывается функцией String.prototype.matchAll(). Он возвращает итератор, который выдает все совпадения строки с регулярным выражением (или объектом, реализующим этот символ).',
    params: [
      {
        name: 'string',
        description: 'Строка для поиска всех совпадений.'
      }
    ],
    example:
      "const obj = {\n  *[Symbol.matchAll](string) {\n    yield* string.matchAll(/a/g);\n  }\n};\nconsole.log([... 'banana'.matchAll(obj)].length); // 3"
  },
  {
    name: 'Symbol.replace',
    description:
      'Этот метод вызывается функцией String.prototype.replace(). Он определяет, как должна выполняться замена в строке, если объект передан в качестве первого аргумента.',
    params: [
      {
        name: 'string',
        description: 'Исходная строка.'
      },
      {
        name: 'replaceValue',
        description: 'Значение, на которое нужно заменить совпадение.'
      }
    ],
    example:
      "class MyReplacer {\n  [Symbol.replace](string, replaceValue) {\n    return string.split(' ').join(replaceValue);\n  }\n}\nconsole.log('hello world'.replace(new MyReplacer(), '-')); // 'hello-world'"
  },
  {
    name: 'proxy[@@get]',
    description:
      'Ловушка для чтения значения свойства. Вызывается при обращении к свойству объекта через прокси.',
    params: [
      {
        name: 'target',
        description: 'Целевой объект (оригинальный объект, который проксирует Proxy).'
      },
      {
        name: 'property',
        description: 'Имя или Symbol свойства, к которому осуществляется доступ.'
      },
      {
        name: 'receiver',
        description: 'Либо сам прокси, либо объект, наследующий от прокси.'
      }
    ],
    example:
      'const p = new Proxy({}, {\n  get(target, prop, receiver) {\n    console.log(`Reading ${prop}`);\n    return target[prop];\n  }\n});\np.a = 1;\nconsole.log(p.a); // Reading a, затем 1'
  },
  {
    name: 'proxy[@@set]',
    description:
      'Ловушка для установки значения свойства. Должна возвращать true, если установка прошла успешно.',
    params: [
      {
        name: 'target',
        description: 'Целевой объект.'
      },
      {
        name: 'property',
        description: 'Имя или Symbol свойства для установки.'
      },
      {
        name: 'value',
        description: 'Новое значение свойства.'
      },
      {
        name: 'receiver',
        description: 'Объект, которому изначально было назначено присваивание (обычно сам прокси).'
      }
    ],
    example:
      "const p = new Proxy({}, {\n  set(target, prop, value) {\n    if (typeof value !== 'number') return false;\n    target[prop] = value;\n    return true;\n  }\n});\np.count = 10; // Успешно\np.name = 'test'; // Ошибка в strict mode или вернет false"
  },
  {
    name: 'proxy[@@has]',
    description:
      "Ловушка для оператора 'in'. Позволяет скрыть наличие свойства или подтвердить его существование.",
    params: [
      {
        name: 'target',
        description: 'Целевой объект.'
      },
      {
        name: 'property',
        description: 'Имя или Symbol свойства для проверки.'
      }
    ],
    example:
      "const p = new Proxy({ _secret: 42 }, {\n  has(target, prop) {\n    if (prop.startsWith('_')) return false;\n    return prop in target;\n  }\n});\nconsole.log('_secret' in p); // false"
  },
  {
    name: 'proxy[@@deleteProperty]',
    description: 'Ловушка для оператора delete. Должна возвращать true, если удаление разрешено.',
    params: [
      {
        name: 'target',
        description: 'Целевой объект.'
      },
      {
        name: 'property',
        description: 'Имя или Symbol свойства для удаления.'
      }
    ],
    example:
      'const p = new Proxy({ a: 1 }, {\n  deleteProperty(target, prop) {\n    console.log(`Deleting ${prop}`);\n    delete target[prop];\n    return true;\n  }\n});\ndelete p.a;'
  },
  {
    name: 'proxy[@@defineProperty]',
    description:
      'Ловушка для метода Object.defineProperty. Вызывается при попытке определить новое свойство или изменить существующее.',
    params: [
      {
        name: 'target',
        description: 'Целевой объект.'
      },
      {
        name: 'property',
        description: 'Имя или Symbol свойства.'
      },
      {
        name: 'descriptor',
        description: 'Дескриптор определяемого свойства.'
      }
    ],
    example:
      'const p = new Proxy({}, {\n  defineProperty(target, prop, desc) {\n    return Object.defineProperty(target, prop, desc);\n  }\n});'
  },
  {
    name: 'proxy[@@getOwnPropertyDescriptor]',
    description:
      'Ловушка для метода Object.getOwnPropertyDescriptor. Должна возвращать объект дескриптора или undefined.',
    params: [
      {
        name: 'target',
        description: 'Целевой объект.'
      },
      {
        name: 'property',
        description: 'Имя свойства.'
      }
    ],
    example:
      'const p = new Proxy({ a: 1 }, {\n  getOwnPropertyDescriptor(target, prop) {\n    return Object.getOwnPropertyDescriptor(target, prop);\n  }\n});'
  },
  {
    name: 'proxy[@@getPrototypeOf]',
    description:
      'Ловушка для метода Object.getPrototypeOf, оператора instanceof и других случаев получения прототипа.',
    params: [
      {
        name: 'target',
        description: 'Целевой объект.'
      }
    ],
    example:
      'const p = new Proxy({}, {\n  getPrototypeOf(target) {\n    return Array.prototype;\n  }\n});\nconsole.log(Object.getPrototypeOf(p) === Array.prototype); // true'
  },
  {
    name: 'proxy[@@setPrototypeOf]',
    description:
      'Ловушка для метода Object.setPrototypeOf. Должна возвращать true в случае успеха.',
    params: [
      {
        name: 'target',
        description: 'Целевой объект.'
      },
      {
        name: 'prototype',
        description: 'Новый прототип объекта или null.'
      }
    ],
    example:
      "const p = new Proxy({}, {\n  setPrototypeOf(target, proto) {\n    throw new Error('Changing prototype is forbidden');\n  }\n});"
  },
  {
    name: 'proxy[@@isExtensible]',
    description:
      'Ловушка для метода Object.isExtensible. Должна возвращать логическое значение, соответствующее расширяемости целевого объекта.',
    params: [
      {
        name: 'target',
        description: 'Целевой объект.'
      }
    ],
    example:
      'const p = new Proxy({}, {\n  isExtensible(target) {\n    return Object.isExtensible(target);\n  }\n});'
  },
  {
    name: 'proxy[@@preventExtensions]',
    description:
      'Ловушка для метода Object.preventExtensions. Должна возвращать true, если объект успешно сделан нерасширяемым.',
    params: [
      {
        name: 'target',
        description: 'Целевой объект.'
      }
    ],
    example:
      'const p = new Proxy({}, {\n  preventExtensions(target) {\n    Object.preventExtensions(target);\n    return true;\n  }\n});'
  },
  {
    name: 'proxy[@@ownKeys]',
    description:
      'Ловушка для методов Object.getOwnPropertyNames, Object.getOwnPropertySymbols и Object.keys.',
    params: [
      {
        name: 'target',
        description: 'Целевой объект.'
      }
    ],
    example:
      "const p = new Proxy({ a: 1, _b: 2 }, {\n  ownKeys(target) {\n    return Object.keys(target).filter(key => !key.startsWith('_'));\n  }\n});\nconsole.log(Object.keys(p)); // ['a']"
  },
  {
    name: 'proxy[@@apply]',
    description:
      'Ловушка для вызова функции. Используется, когда проксируемый объект является функцией.',
    params: [
      {
        name: 'target',
        description: 'Целевая функция.'
      },
      {
        name: 'thisArg',
        description: 'Контекст this для вызова.'
      },
      {
        name: 'argumentsList',
        description: 'Список аргументов, переданных функции.'
      }
    ],
    example:
      "const p = new Proxy(function() {}, {\n  apply(target, thisArg, args) {\n    return 'I am a proxy';\n  }\n});\nconsole.log(p()); // 'I am a proxy'"
  },
  {
    name: 'proxy[@@construct]',
    description:
      'Ловушка для оператора new. Используется, когда проксируемый объект вызывается как конструктор.',
    params: [
      {
        name: 'target',
        description: 'Целевой конструктор.'
      },
      {
        name: 'argumentsList',
        description: 'Список аргументов для конструктора.'
      },
      {
        name: 'newTarget',
        description: 'Конструктор, который был первоначально вызван (обычно сам прокси).'
      }
    ],
    example:
      'const p = new Proxy(class {}, {\n  construct(target, args) {\n    return { value: args[0] };\n  }\n});\nconsole.log(new p(10)); // { value: 10 }'
  },
  {
    name: 'Reflect.apply(target, thisArgument, argumentsList)',
    description:
      'Вызывает целевую функцию с указанным контекстом this и аргументами. Аналог Function.prototype.apply().',
    params: [
      {
        name: 'target',
        description: 'Целевая функция для вызова.'
      },
      {
        name: 'thisArgument',
        description: 'Значение this, используемое при вызове target.'
      },
      {
        name: 'argumentsList',
        description:
          'Массивоподобный объект, определяющий аргументы, с которыми должна быть вызвана target.'
      }
    ],
    example:
      'const result = Reflect.apply(Math.floor, undefined, [1.75]);\nconsole.log(result); // 1'
  },
  {
    name: 'Reflect.construct(target, argumentsList, newTarget)',
    description:
      'Действует как оператор new. Позволяет вызвать конструктор с произвольным списком аргументов.',
    params: [
      {
        name: 'target',
        description: 'Целевой конструктор для вызова.'
      },
      {
        name: 'argumentsList',
        description: 'Массивоподобный объект, определяющий аргументы для конструктора.'
      },
      {
        name: 'newTarget',
        description:
          'Опционально: конструктор, прототип которого будет использован. Если не указан, используется target.'
      }
    ],
    example:
      'const d = Reflect.construct(Date, [2020, 0, 1]);\nconsole.log(d.getFullYear()); // 2020'
  },
  {
    name: 'Reflect.defineProperty(target, propertyKey, attributes)',
    description:
      'Определяет новое свойство или изменяет существующее. Возвращает true, если операция прошла успешно (в отличие от Object.defineProperty, который выбрасывает ошибку).',
    params: [
      {
        name: 'target',
        description: 'Объект, в котором определяется свойство.'
      },
      {
        name: 'propertyKey',
        description: 'Имя или Symbol свойства.'
      },
      {
        name: 'attributes',
        description: 'Дескриптор определяемого свойства.'
      }
    ],
    example:
      "const obj = {};\nif (Reflect.defineProperty(obj, 'prop', { value: 42 })) {\n  console.log('Success!');\n}"
  },
  {
    name: 'Reflect.deleteProperty(target, propertyKey)',
    description:
      'Удаляет свойство объекта. Аналог оператора delete, но возвращает результат операции в виде логического значения.',
    params: [
      {
        name: 'target',
        description: 'Объект, из которого удаляется свойство.'
      },
      {
        name: 'propertyKey',
        description: 'Имя свойства для удаления.'
      }
    ],
    example:
      "const obj = { x: 1, y: 2 };\nReflect.deleteProperty(obj, 'x');\nconsole.log(obj); // { y: 2 }"
  },
  {
    name: 'Reflect.get(target, propertyKey, receiver)',
    description:
      'Возвращает значение свойства. Аналог обращения к свойству через точку или квадратные скобки.',
    params: [
      {
        name: 'target',
        description: 'Объект, из которого получается свойство.'
      },
      {
        name: 'propertyKey',
        description: 'Имя или Symbol свойства.'
      },
      {
        name: 'receiver',
        description: 'Опционально: значение this при вызове геттера.'
      }
    ],
    example: "const obj = { x: 1, y: 2 };\nconsole.log(Reflect.get(obj, 'x')); // 1"
  },
  {
    name: 'Reflect.getOwnPropertyDescriptor(target, propertyKey)',
    description:
      'Возвращает дескриптор свойства объекта. Аналог Object.getOwnPropertyDescriptor().',
    params: [
      {
        name: 'target',
        description: 'Объект, содержащий свойство.'
      },
      {
        name: 'propertyKey',
        description: 'Имя или Symbol свойства.'
      }
    ],
    example:
      "const obj = { x: 1 };\nconst desc = Reflect.getOwnPropertyDescriptor(obj, 'x');\nconsole.log(desc.value); // 1"
  },
  {
    name: 'Reflect.getPrototypeOf(target)',
    description: 'Возвращает прототип указанного объекта. Аналог Object.getPrototypeOf().',
    params: [
      {
        name: 'target',
        description: 'Объект, прототип которого нужно получить.'
      }
    ],
    example: 'console.log(Reflect.getPrototypeOf([])); // Array.prototype'
  },
  {
    name: 'Reflect.has(target, propertyKey)',
    description:
      'Проверяет наличие свойства в объекте или его цепочке прототипов. Аналог оператора in.',
    params: [
      {
        name: 'target',
        description: 'Объект для проверки.'
      },
      {
        name: 'propertyKey',
        description: 'Имя или Symbol свойства.'
      }
    ],
    example:
      "const obj = { x: 1 };\nconsole.log(Reflect.has(obj, 'x')); // true\nconsole.log(Reflect.has(obj, 'toString')); // true"
  },
  {
    name: 'Reflect.isExtensible(target)',
    description:
      'Проверяет, является ли объект расширяемым (можно ли в него добавлять новые свойства). Аналог Object.isExtensible().',
    params: [
      {
        name: 'target',
        description: 'Объект для проверки.'
      }
    ],
    example: 'const obj = {};\nconsole.log(Reflect.isExtensible(obj)); // true'
  },
  {
    name: 'Reflect.ownKeys(target)',
    description: 'Возвращает массив собственных ключей объекта (и строк, и символов).',
    params: [
      {
        name: 'target',
        description: 'Объект, ключи которого нужно получить.'
      }
    ],
    example:
      "const obj = { a: 1, [Symbol('b')]: 2 };\nconsole.log(Reflect.ownKeys(obj)); // ['a', Symbol(b)]"
  },
  {
    name: 'Reflect.preventExtensions(target)',
    description:
      'Предотвращает добавление новых свойств в объект. Аналог Object.preventExtensions().',
    params: [
      {
        name: 'target',
        description: 'Объект, расширение которого нужно запретить.'
      }
    ],
    example:
      'const obj = {};\nReflect.preventExtensions(obj);\nconsole.log(Reflect.isExtensible(obj)); // false'
  },
  {
    name: 'Reflect.set(target, propertyKey, value, receiver)',
    description:
      'Устанавливает значение свойства объекта. Аналог присваивания через точку или скобки.',
    params: [
      {
        name: 'target',
        description: 'Объект, в котором устанавливается свойство.'
      },
      {
        name: 'propertyKey',
        description: 'Имя или Symbol свойства.'
      },
      {
        name: 'value',
        description: 'Новое значение свойства.'
      },
      {
        name: 'receiver',
        description: 'Опционально: значение this при вызове сеттера.'
      }
    ],
    example: "const obj = {};\nReflect.set(obj, 'prop', 42);\nconsole.log(obj.prop); // 42"
  },
  {
    name: 'Reflect.setPrototypeOf(target, prototype)',
    description: 'Устанавливает прототип объекта. Возвращает true в случае успеха.',
    params: [
      {
        name: 'target',
        description: 'Объект, прототип которого нужно изменить.'
      },
      {
        name: 'prototype',
        description: 'Новый прототип или null.'
      }
    ],
    example:
      'const obj = {};\nReflect.setPrototypeOf(obj, Array.prototype);\nconsole.log(obj instanceof Array); // true'
  },
  {
    name: 'Error.prototype.message',
    description:
      'Свойство message представляет собой текстовое описание ошибки. Оно используется для того, чтобы дать пользователю или разработчику представление о том, что именно пошло не так.',
    params: [],
    example:
      "try {\n  throw new Error('Произошла ошибка!');\n} catch (e) {\n  console.log(e.message); // 'Произошла ошибка!'\n}"
  },
  {
    name: 'Error.prototype.name',
    description:
      'Свойство name указывает на тип ошибки. По умолчанию для объектов Error это значение "Error", но оно может быть изменено в конструкторах подклассов (например, "TypeError").',
    params: [],
    example:
      'try {\n  throw new TypeError("Неверный тип");\n} catch (e) {\n  console.log(e.name); // "TypeError"\n}'
  },
  {
    name: 'Error.prototype.stack',
    description:
      'Нестандартное (но широко поддерживаемое) свойство, которое содержит трассировку стека вызовов, приведших к созданию этой ошибки. Полезно для отладки.',
    params: [],
    example:
      'try {\n  throw new Error("Debug this");\n} catch (e) {\n  console.log(e.stack); // Выведет стек вызовов\n}'
  },
  {
    name: 'EvalError.prototype.message',
    description:
      'Сообщение об ошибке для исключений EvalError. В современных спецификациях JavaScript эта ошибка практически не выбрасывается, но объект оставлен для обратной совместимости.',
    params: [],
    example:
      "try {\n  throw new EvalError('Ошибка eval');\n} catch (e) {\n  console.log(e.message); // 'Ошибка eval'\n}"
  },
  {
    name: 'RangeError.prototype.message',
    description:
      'Сообщение об ошибке, возникающей, когда значение не входит в допустимый диапазон (например, при попытке создать массив недопустимой длины).',
    params: [],
    example:
      "try {\n  new Array(-1);\n} catch (e) {\n  console.log(e.message); // 'Invalid array length'\n}"
  },
  {
    name: 'ReferenceError.prototype.message',
    description:
      'Сообщение об ошибке, возникающей при попытке обратиться к несуществующей переменной или к переменной, которая еще не была инициализирована.',
    params: [],
    example:
      "try {\n  console.log(nonExistentVar);\n} catch (e) {\n  console.log(e.message); // 'nonExistentVar is not defined'\n}"
  },
  {
    name: 'SyntaxError.prototype.message',
    description:
      'Сообщение об ошибке синтаксиса. Возникает, когда движок JavaScript встречает код, который не соответствует правилам языка.',
    params: [],
    example:
      "try {\n  eval('foo bar');\n} catch (e) {\n  console.log(e.message); // 'Unexpected identifier'\n}"
  },
  {
    name: 'TypeError.prototype.message',
    description:
      'Сообщение об ошибке, возникающей, когда операция выполняется над значением несовместимого типа (например, вызов не-функции).',
    params: [],
    example:
      "try {\n  null.f();\n} catch (e) {\n  console.log(e.message); // \"Cannot read properties of null (reading 'f')\"\n}"
  },
  {
    name: 'URIError.prototype.message',
    description:
      'Сообщение об ошибке, возникающей при передаче некорректных аргументов функциям encodeURI() или decodeURI().',
    params: [],
    example:
      "try {\n  decodeURIComponent('%');\n} catch (e) {\n  console.log(e.message); // 'URI malformed'\n}"
  },
  {
    name: 'console.assert(condition, ...data)',
    description:
      'Выводит сообщение об ошибке в консоль, если первое утверждение ложно. Если утверждение истинно, ничего не происходит.',
    params: [
      {
        name: 'condition',
        description: 'Любое логическое выражение. Если оно ложно, сообщение выводится в консоль.'
      },
      {
        name: '...data',
        description: 'Объекты JavaScript для вывода в консоль.'
      }
    ],
    example: 'const x = 5;\nconsole.assert(x > 10, "x не больше 10");'
  },
  {
    name: 'console.clear()',
    description: 'Очищает консоль, если окружение позволяет это сделать.',
    params: [],
    example: 'console.clear();'
  },
  {
    name: 'console.count(label)',
    description:
      'Выводит количество вызовов метода с данной меткой. По умолчанию метка — "default".',
    params: [
      {
        name: 'label',
        description: 'Строка. Если указана, выводит количество вызовов для этой метки.'
      }
    ],
    example: "console.count('myLabel');\nconsole.count('myLabel'); // myLabel: 2"
  },
  {
    name: 'console.countReset(label)',
    description: 'Сбрасывает значение счетчика для указанной метки.',
    params: [
      {
        name: 'label',
        description: 'Строка с именем метки. По умолчанию "default".'
      }
    ],
    example: "console.count('test');\nconsole.countReset('test');\nconsole.count('test'); // test: 1"
  },
  {
    name: 'console.debug(...data)',
    description:
      'Выводит сообщение в консоль с уровнем важности "debug". В некоторых браузерах эти сообщения могут быть скрыты по умолчанию.',
    params: [
      {
        name: '...data',
        description: 'Список объектов для вывода.'
      }
    ],
    example: "console.debug('Отладочная информация', { id: 1 });"
  },
  {
    name: 'console.dir(item)',
    description:
      'Отображает интерактивный список свойств указанного JavaScript-объекта. Список представлен в виде иерархического дерева с возможностью просмотра содержимого дочерних объектов.',
    params: [
      {
        name: 'item',
        description: 'JavaScript-объект, свойства которого должны быть выведены.'
      }
    ],
    example: 'console.dir(document.body);'
  },
  {
    name: 'console.dirxml(...data)',
    description:
      'Отображает XML или HTML представление указанного объекта, если это возможно, или JavaScript представление в противном случае.',
    params: [
      {
        name: '...data',
        description: 'Объекты JavaScript для вывода.'
      }
    ],
    example: 'console.dirxml(document.body);'
  },
  {
    name: 'console.error(...data)',
    description: 'Выводит сообщение об ошибке в консоль. Часто подсвечивается красным цветом.',
    params: [
      {
        name: '...data',
        description: 'Список объектов для вывода в качестве ошибки.'
      }
    ],
    example: "console.error('Критическая ошибка!');"
  },
  {
    name: 'console.group(label)',
    description:
      'Создает новую группу в консоли, сдвигая последующие сообщения вправо. Все сообщения после этого метода будут сгруппированы, пока не будет вызван console.groupEnd().',
    params: [
      {
        name: 'label',
        description: 'Метка для группы.'
      }
    ],
    example: "console.group('Моя группа');\nconsole.log('Сообщение внутри');\nconsole.groupEnd();"
  },
  {
    name: 'console.groupCollapsed(label)',
    description: 'Аналогично console.group(), но созданная группа изначально свернута.',
    params: [
      {
        name: 'label',
        description: 'Метка для группы.'
      }
    ],
    example: "console.groupCollapsed('Свернутая группа');\nconsole.log('Скрыто');\nconsole.groupEnd();"
  },
  {
    name: 'console.groupEnd()',
    description: 'Завершает текущую группу сообщений в консоли.',
    params: [],
    example: 'console.groupEnd();'
  },
  {
    name: 'console.info(...data)',
    description:
      'Выводит информационное сообщение в консоль. В некоторых браузерах помечается иконкой "i".',
    params: [
      {
        name: '...data',
        description: 'Список объектов для вывода.'
      }
    ],
    example: "console.info('Полезная информация');"
  },
  {
    name: 'console.log(...data)',
    description: 'Выводит общее сообщение в консоль. Самый популярный метод для отладки.',
    params: [
      {
        name: '...data',
        description: 'Объекты для вывода.'
      }
    ],
    example: "console.log('Hello', { name: 'World' });"
  },
  {
    name: 'console.table(data)',
    description:
      'Отображает данные в виде таблицы. Хорошо подходит для массивов объектов или обычных объектов.',
    params: [
      {
        name: 'data',
        description: 'Данные для отображения (массив или объект).'
      }
    ],
    example: 'console.table([{ a: 1, b: 2 }, { a: 3, b: 4 }]);'
  },
  {
    name: 'console.time(label)',
    description: 'Запускает таймер с указанной меткой. Позволяет измерять время выполнения кода.',
    params: [
      {
        name: 'label',
        description: 'Имя таймера.'
      }
    ],
    example: "console.time('timer1');\n// какой-то код\nconsole.timeEnd('timer1');"
  },
  {
    name: 'console.timeEnd(label)',
    description: 'Останавливает указанный таймер и выводит в консоль время, прошедшее с его старта.',
    params: [
      {
        name: 'label',
        description: 'Имя останавливаемого таймера.'
      }
    ],
    example: "console.timeEnd('timer1');"
  },
  {
    name: 'console.timeLog(label)',
    description:
      'Выводит текущее значение указанного таймера в консоль, не останавливая сам таймер.',
    params: [
      {
        name: 'label',
        description: 'Имя таймера.'
      }
    ],
    example: "console.time('loop');\nconsole.timeLog('loop');\nconsole.timeEnd('loop');"
  },
  {
    name: 'console.trace(...data)',
    description: 'Выводит трассировку стека в консоль.',
    params: [
      {
        name: '...data',
        description: 'Дополнительные объекты для вывода вместе с трассировкой.'
      }
    ],
    example: 'function a() { b(); }\nfunction b() { console.trace(); }\na();'
  },
  {
    name: 'console.warn(...data)',
    description: 'Выводит предупреждение в консоль. Обычно подсвечивается желтым цветом.',
    params: [
      {
        name: '...data',
        description: 'Список объектов для вывода.'
      }
    ],
    example: "console.warn('Внимание!');"
  },
  {
    name: 'setTimeout(callback, delay, ...args)',
    description:
      'Устанавливает таймер, который выполняет функцию или указанный фрагмент кода после завершения установленного времени (в миллисекундах).',
    params: [
      {
        name: 'callback',
        description: 'Функция, которая будет выполнена по истечении времени.'
      },
      {
        name: 'delay',
        description:
          'Время в миллисекундах (1/1000 секунды), через которое функция будет выполнена.'
      },
      {
        name: '...args',
        description: 'Дополнительные аргументы, которые будут переданы в функцию callback.'
      }
    ],
    example: "setTimeout((name) => {\n  console.log('Привет, ' + name);\n}, 2000, 'Мир');"
  },
  {
    name: 'clearTimeout(timeoutId)',
    description: 'Отменяет выполнение функции, ранее установленной с помощью setTimeout().',
    params: [
      {
        name: 'timeoutId',
        description: 'Идентификатор таймера, возвращенный вызовом setTimeout().'
      }
    ],
    example: 'const timerId = setTimeout(() => console.log("не выполнится"), 1000);\nclearTimeout(timerId);'
  },
  {
    name: 'setInterval(callback, delay, ...args)',
    description:
      'Многократно вызывает функцию или исполняет фрагмент кода через фиксированный промежуток времени (в миллисекундах).',
    params: [
      {
        name: 'callback',
        description: 'Функция, которая будет выполняться каждые delay миллисекунд.'
      },
      {
        name: 'delay',
        description: 'Интервал времени в миллисекундах между вызовами.'
      },
      {
        name: '...args',
        description: 'Аргументы, передаваемые в callback.'
      }
    ],
    example: "const id = setInterval(() => {\n  console.log('Прошла 1 секунда');\n}, 1000);"
  },
  {
    name: 'clearInterval(intervalId)',
    description: 'Останавливает многократные вызовы функции, установленные с помощью setInterval().',
    params: [
      {
        name: 'intervalId',
        description: 'Идентификатор интервала, возвращенный setInterval().'
      }
    ],
    example: 'const id = setInterval(() => {}, 1000);\nclearInterval(id);'
  },
  {
    name: 'setImmediate(callback, ...args)',
    description:
      'Используется для прерывания длительных операций и запуска функции обратного вызова сразу после того, как браузер завершит другие важные задачи (например, события и отрисовку).',
    params: [
      {
        name: 'callback',
        description: 'Функция для выполнения.'
      },
      {
        name: '...args',
        description: 'Аргументы для функции.'
      }
    ],
    example: "setImmediate(() => {\n  console.log('Выполнится после текущих задач');\n});"
  },
  {
    name: 'clearImmediate(immediateId)',
    description: 'Отменяет немедленное выполнение, установленное через setImmediate().',
    params: [
      {
        name: 'immediateId',
        description: 'Идентификатор, возвращенный setImmediate().'
      }
    ],
    example: 'const id = setImmediate(() => {});\nclearImmediate(id);'
  },
  {
    name: 'queueMicrotask(callback)',
    description:
      'Ставит функцию в очередь микрозадач. Микрозадачи выполняются сразу после текущего скрипта и перед тем, как управление вернется в событийный цикл (Event Loop) для отрисовки или макрозадач (таймеров).',
    params: [
      {
        name: 'callback',
        description: 'Функция, которую нужно поместить в очередь микрозадач.'
      }
    ],
    example:
      "console.log('Начало');\nqueueMicrotask(() => {\n  console.log('Микрозадача');\n});\nconsole.log('Конец');\n// Вывод: Начало, Конец, Микрозадача"
  }
];
