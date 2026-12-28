/* Lightweight stub of @jahia/moonstone for unit tests. */
import React from 'react';

export const Button = ({label, onClick, isDisabled, type = 'button'}) => (
    <button type={type} disabled={isDisabled} onClick={onClick}>{label}</button>
);

export const Loader = () => <div data-testid="loader"/>;

export const Typography = ({children}) => <div>{children}</div>;

export const Input = React.forwardRef(({size: _, className, ...props}, ref) => <input ref={ref} className={className} {...props}/>);

export const Header = ({title, mainActions}) => <header><h1>{title}</h1>{mainActions}</header>;

export const LayoutContent = ({header, children}) => <div>{header}{children}</div>;

export const Paper = ({children}) => <section>{children}</section>;
