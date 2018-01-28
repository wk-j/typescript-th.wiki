
const getStuffNotBad = (id: number, force: boolean, verbose: boolean) => {
    // do stuff
}

const getStuffAwesome = ({ id, name, force, verbose }: { id: number, name?: string, force: boolean, verbose: boolean }) => {
    // do stuff
}

getStuffNotBad(150, true, true)
getStuffAwesome({ id: 150, force: true, verbose: true })