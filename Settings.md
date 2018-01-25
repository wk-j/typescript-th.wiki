## คอนฟิก compiler ให้ทำงานตามต้องการ

สามารถคอนฟิก compiler ให้ทำงานตามต้องการผ่านไฟล์ `tsconfig.json`

### ตัวอย่างไฟล์ tsconfig.json

```json
{
    "compilerOptions": {
        "lib": [
            "es6",
            "dom"
        ],
        "jsx": "react",
        "target": "ES6",
        "module": "commonjs",
        "moduleResolution": "node",
        "emitDecoratorMetadata": true,
        "experimentalDecorators": true,
        "removeComments": false,
        "noImplicitAny": false,
        "strict": true,
        // "strictPropertyInitialization": true,
        "strictFunctionTypes": true,
        "strictNullChecks": true
    },
    "exclude": [
        "node_modules"
    ]
}
```