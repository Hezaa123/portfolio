export const Header = () => {
    return (
        <header>
            <nav aria-label='Portfolio primary navigation'>
                <a className='skip-link' href='#main-content'>Skip to main content</a>
                <ul>
                    <li>
                        <a href='#home'>Home</a>
                    </li>
                    <li>
                        <a href='#about'>About</a>
                    </li>
                    <li>
                        <a href='#projects'>Projects</a>
                    </li>
                    <li>
                        <a href='#contact'>Contact</a>
                    </li>
                </ul>
            </nav>
        </header>
    )
}