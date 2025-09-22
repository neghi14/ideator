import { cn } from "../utils/cn"

type CardContent = {
    letter: string
    title: string
    body: string
}
const ServiceSection = () => {
    const card: CardContent[] = [
        {
            letter: "a",
            title: "Software Development",
            body: "Custom application and web development with a focus on clean, scalable, and efficient code tailored to your business needs."
        },
        {
            letter: "b",
            title: "UI/UX Design",
            body: "User-centered design that enhances usability, accessibility, and aesthetics—ensuring digital products are intuitive and engaging."
        },
        {
            letter: "c",
            title: "Full-Stack Solutions",
            body: "End-to-end development covering both front-end and back-end, integrating design and functionality into seamless experiences."
        },
        {
            letter: "d",
            title: "Maintenance & Support",
            body: "Ongoing updates, optimizations, and troubleshooting to keep your applications secure, efficient, and up to date."
        }
    ]
    return (
        <div className="col-span-12 px-6 py-12 bg-white">
            <div className="flex mb-12">
                <h2 className="font-display text-5xl font-semibold italic">02</h2>
                <p className="font-display font-medium text-2xl">ABOUT</p>
            </div>
            <div className="w-40 bg-black h-0.5 mb-12"></div>
            <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-start-4 col-end-10 text-center">
                    <p className="font-text font-normal text-center">I combine technical expertise with creative design to deliver solutions that are both functional and visually engaging.</p>
                </div>
                <div className="col-span-12 grid grid-cols-12 gap-4">
                    {card.map((el, idx) => (
                        <Card invert={(idx + 1) % 2 !== 0} key={idx} letter={el.letter} title={el.title} body={el.body} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ServiceSection

const Card = ({ invert, letter, title, body }: { invert: boolean, letter: string, title: string, body: string }) => {
    return (
        <div className={cn("col-span-3 p-4 rounded-lg flex flex-col gap-8", invert ? "bg-[#D9D9D9]" : "bg-white")}>
            <div className={cn("size-8 rounded-full grid place-content-center", !invert ? "bg-[#D9D9D9]" : "bg-white")}>
                <span className="font-display">{letter}</span>
            </div>
            <div className="flex flex-col gap-4">
                <h3 className="font-display text-xl font-medium">{title}</h3>
                <p className="font-text text-black/60">{body}</p>
            </div>
        </div>
    )
}