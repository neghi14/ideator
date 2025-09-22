
const ContactSection = () => {
    return (
        <div className="col-span-12 px-6 py-12 bg-white rounded-b-lg">
            <div className="flex mb-12">
                <h2 className="font-display text-5xl font-semibold italic">03</h2>
                <p className="font-display font-medium text-2xl">CONTACT</p>
            </div>
            <div className="w-40 bg-black h-0.5 mb-12"></div>
            <div className="grid grid-cols-2 gap-4 items-center">
                <div className="">
                    <h3 className="font-display text-3xl font-medium">Need to Talk?</h3>
                    <p className="font-text text-black/60">Have something in mind? Shoot us a quick email. we usually reply in 24 - 48 hours.</p>
                </div>
                <div className="">
                    <form action="">
                        <div className="grid gap-4 mb-12">
                            <div className="grid gap-2">
                                <label className="font-text" htmlFor="name">Name:</label>
                                <input className="border-2 border-black/40 p-2 rounded-lg" id="name" name="name" type="text" placeholder="jon doe" required />
                            </div>
                            <div className="grid gap-2">
                                <label className="font-text" htmlFor="email">Email:</label>
                                <input className="border-2 border-black/40 p-2 rounded-lg" id="email" name="email" type="email" placeholder="jon@doe.com" required />
                            </div>
                            <div className="grid gap-2">
                                <label className="font-text" htmlFor="message">Message:</label>
                                <textarea className=" resize-none border-2 border-black/40 p-2 rounded-lg" id="message" name="message" required rows={5}></textarea>
                            </div>
                        </div>
                        <button className="rounded-lg px-4 py-2 font-text font-medium bg-blue-500 text-white">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ContactSection