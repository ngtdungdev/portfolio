interface ButtonProps {
    href?: string;
    target?: '_self' | '_blank';
    label: string;
    icon?: string;
    classes?: string;
}

// Primary_Button
const ButtonPrimary = ({ href, target = '_self', label, icon, classes = "" }: ButtonProps) => {
    if (href) {
        return (
            <a href={href} target={target} className={`btn btn-primary ${classes}`}>
                {label}
                {icon ? <span className="material-symbols-rounded" aria-hidden="true">
                    {icon}</span> : undefined
                }
            </a>
        )
    } else {
        return (
            <button className={`btn btn-primary ${classes}`}>
                {label}
                {icon ? <span className="material-symbols-rounded" aria-hidden="true">
                    {icon}</span> : undefined
                }
            </button>
        )
    }
}

// Outline_Button
const ButtonOutline = ({ href, target = '_self', label, icon, classes = "" }: ButtonProps) => {
    if (href) {
        return (
            <a href={href} target={target} className={`btn btn-outline ${classes}`}>
                {label}
                {icon ? <span className="material-symbols-rounded" aria-hidden="true">
                    {icon}</span> : undefined
                }
            </a>
        )
    } else {
        return (
            <button className={`btn btn-outline ${classes}`}>
                {label}
                {icon ? <span className="material-symbols-rounded" aria-hidden="true">
                    {icon}</span> : undefined
                }
            </button>
        )
    }
}

export {ButtonPrimary, ButtonOutline}