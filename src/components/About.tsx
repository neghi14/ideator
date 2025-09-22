
const AboutSection = () => {
    return (
        <div className="col-span-12 px-6 py-12 bg-white rounded-t-lg">
            <div className="flex mb-12">
                <h2 className="font-display text-5xl font-semibold italic">01</h2>
                <p className="font-display font-medium text-2xl">ABOUT</p>
            </div>
            <div className="w-40 bg-black h-0.5 mb-12"></div>
            <div className="grid grid-cols-2 gap-4 items-center">
                <div className="overflow-hidden h-[291px] rounded-lg">
                    <img src="/image.jpg" alt="human-male" />
                </div>
                <p className="font-text font-normal  text-black/60">I’m a software developer with 3 years of hands-on experience building efficient, reliable, and user-friendly applications, complemented by 1 year of design experience. My background allows me to bridge the gap between clean, maintainable code and intuitive, visually appealing user experiences.
                    Throughout my career, I’ve worked across the full development lifecycle—from planning and designing interfaces to writing scalable backend code and delivering polished products. I enjoy tackling complex problems, learning new technologies, and collaborating with teams to create solutions that are both functional and engaging.
                    With a strong foundation in development and a creative eye for design, I bring a well-rounded approach to every project, ensuring both technical excellence and great user experience.</p>
            </div>
        </div>
    )
}

export default AboutSection