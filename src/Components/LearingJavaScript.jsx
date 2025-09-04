const person = {
    name: 'Nandu',
    address: {
        street: '123 Main St',
        city: 'Dallas',
        state: 'TX',
    },
    profiles: ['twitter','linkedin','instagram'],
    printProfile:() => {
        person.profiles.map(
        profile => console.log(profile)
     )
    }
}
export default function LearningJavaScript(){
    return (
        <>
        <div>{person.name}</div>
        <div>{person.address.street}</div>
        <div>{person.profile[0]}</div>
        <div>{person.printProfile()}</div>
        </>
    )
}