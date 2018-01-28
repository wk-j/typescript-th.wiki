## จำลอง Named Parameters ด้วย Object Deconstructuring

```typescript
const getStuffNotBad = (id: number, force: boolean, verbose: boolean) => {
    // do stuff
}

const getStuffAwesome = ({ id, name, force, verbose }: { id: number, name?: string, force: boolean, verbose: boolean }) => {
    // do stuff
}

getStuffNotBad(150, true, true)
getStuffAwesome({ id: 150, force: true, verbose: true })
```

- จากตัวอย่าง getStaffAwesome เป็นฟังก์ชันที่รับพารามิเตอร์เป็น object ตัวเดียว (ต่างจาก getStaffNotBad ที่รับ 3 พารามิเตอร์) 
- ในฟังก์ชัน getStaffAwesome มีการ extract สมาชิกแต่ละตัวด้วย syntax Object Destructuring ณ จุดนี้เราจะสามารถใช้งานสมาชิกของ object ได้เหมือนเหมือนกับฟังก์ชัน getStaffNotBad ได้เลย