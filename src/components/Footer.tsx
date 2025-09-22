const FooterSection = () => {
    return (
        <footer className="col-start-5 col-end-9 px-6 py-12">
            <div className="grid gap-4">
                <p className="text-center font-display text-2xl font-medium">neghi.dev</p>
                <ul className="grid grid-cols-2 gap-4 font-text underline text-center">
                    <li><a href="https://github.com/neghi14" target="_blank">github.com/neghi14</a></li>
                    <li><a href="https://instagram.com/realneghi" target="_blank">instagram.com/realneghi</a></li>
                </ul>
                <div className="font-text text-center grid gap-2">
                    <p>2025, neghi.dev, all rights reserved.</p>
                    <p>desgined by neghi</p>
                </div>
            </div>
        </footer>
    )
}

export default FooterSection