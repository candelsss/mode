import '../styles/header.css';

const itemsMenu = [
    { label: 'Proyectos', path: '/proyectos' },
    { label: 'Contacto', path: '/contacto' },
];

export const Header = ({ logoSrc }) => {
    return (
        <header className="Header">
            <nav className="Header-nav" aria-label="Navegación principal">
                <ul className="Header-ul">
                    <li className="Logo-container">
                        <a className="Header-logo" href="/proyectos">
                            <img src={logoSrc} alt="Mode Estudio, arquitectura en Valencia" className="Header-logo" width="200" height="61" />
                        </a>
                    </li>

                    <li className="spacer" aria-hidden="true"></li>

                    <li className="Header-nav-links">
                        {itemsMenu.map((item) => (
                            <a key={item.path} href={item.path} className="Header-nav-link">
                                {item.label}
                            </a>
                        ))}
                    </li>
                </ul>
            </nav>
        </header>
    );
};
